import { NextResponse } from 'next/server';
import { getCurrentUser, createSession } from '@/lib/auth';
import { prisma } from '@/lib/db';
import bcrypt from 'bcryptjs';

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userData = await prisma.user.findUnique({
      where: { id: user.id },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        avatarUrl: true,
        type: true,
        status: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ user: userData });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error fetching profile' }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { name, phone, avatarUrl, currentPassword, newPassword } = body;

    const dataToUpdate: any = {};

    if (name && typeof name === 'string') {
      dataToUpdate.name = name.trim();
    }

    if (phone !== undefined) {
      dataToUpdate.phone = phone ? String(phone).trim() : null;
    }

    if (avatarUrl !== undefined) {
      dataToUpdate.avatarUrl = avatarUrl ? String(avatarUrl).trim() : null;
    }

    // Handle password change if requested
    if (newPassword) {
      if (!currentPassword) {
        return NextResponse.json({ error: 'বর্তমান পাসওয়ার্ড প্রদান করুন।' }, { status: 400 });
      }
      if (newPassword.length < 6) {
        return NextResponse.json({ error: 'নতুন পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।' }, { status: 400 });
      }

      const dbUser = await prisma.user.findUnique({ where: { id: user.id } });
      if (!dbUser) return NextResponse.json({ error: 'User not found' }, { status: 404 });

      const isMatch = await bcrypt.compare(currentPassword, dbUser.passwordHash);
      if (!isMatch) {
        return NextResponse.json({ error: 'বর্তমান পাসওয়ার্ডটি সঠিক নয়।' }, { status: 400 });
      }

      dataToUpdate.passwordHash = await bcrypt.hash(newPassword, 10);
      dataToUpdate.tokenVersion = { increment: 1 };
    }

    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: dataToUpdate,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        avatarUrl: true,
        type: true,
        tokenVersion: true,
        updatedAt: true,
      },
    });

    if (newPassword) {
      await createSession({
        id: updatedUser.id,
        type: updatedUser.type,
        tokenVersion: updatedUser.tokenVersion,
        adminRole: user.adminRole ?? undefined,
      });
    }

    return NextResponse.json({
      success: true,
      user: updatedUser,
      message: 'প্রোফাইল সফলভাবে আপডেট করা হয়েছে!',
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error updating profile' }, { status: 500 });
  }
}
