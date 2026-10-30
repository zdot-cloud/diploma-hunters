import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    await requireAdmin('orders.manage');
    const coupons = await prisma.coupon.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        _count: { select: { usages: true, orders: true } },
      },
    });
    return NextResponse.json({ coupons });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Unauthorized' }, { status: err.status || 500 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin('orders.manage');
    const body = await req.json();
    const {
      code,
      description,
      discountType,
      discountValue,
      maxDiscount,
      minOrderAmount,
      usageLimit,
      perUserLimit,
      expiresAt,
      isActive,
    } = body;

    if (!code || !discountType || discountValue === undefined) {
      return NextResponse.json({ error: 'Code, Discount Type and Value are required.' }, { status: 400 });
    }

    const cleanCode = code.trim().toUpperCase();

    const existing = await prisma.coupon.findUnique({ where: { code: cleanCode } });
    if (existing) {
      return NextResponse.json({ error: 'এই কোডের একটি কুপন ইতিমধ্যে বিদ্যমান।' }, { status: 409 });
    }

    const coupon = await prisma.coupon.create({
      data: {
        code: cleanCode,
        description: description || null,
        discountType: discountType || 'PERCENT',
        discountValue: Number(discountValue),
        maxDiscount: maxDiscount ? Number(maxDiscount) : null,
        minOrderAmount: minOrderAmount ? Number(minOrderAmount) : 0,
        usageLimit: usageLimit ? Number(usageLimit) : null,
        perUserLimit: perUserLimit ? Number(perUserLimit) : 1,
        expiresAt: expiresAt ? new Date(expiresAt) : null,
        isActive: isActive !== false,
      },
    });

    return NextResponse.json({ coupon });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error creating coupon' }, { status: err.status || 500 });
  }
}

export async function PUT(req: Request) {
  try {
    await requireAdmin('orders.manage');
    const body = await req.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json({ error: 'Coupon ID is required.' }, { status: 400 });
    }

    if (updates.code) updates.code = updates.code.trim().toUpperCase();
    if (updates.discountValue !== undefined) updates.discountValue = Number(updates.discountValue);
    if (updates.maxDiscount !== undefined) updates.maxDiscount = updates.maxDiscount ? Number(updates.maxDiscount) : null;
    if (updates.minOrderAmount !== undefined) updates.minOrderAmount = Number(updates.minOrderAmount);
    if (updates.expiresAt) updates.expiresAt = new Date(updates.expiresAt);
    if (updates.isActive !== undefined) updates.isActive = Boolean(updates.isActive);

    const updated = await prisma.coupon.update({
      where: { id },
      data: updates,
    });

    return NextResponse.json({ coupon: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error updating coupon' }, { status: err.status || 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    await requireAdmin('orders.manage');
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID is required.' }, { status: 400 });
    }

    await prisma.coupon.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error deleting coupon' }, { status: err.status || 500 });
  }
}
