import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { nanoid } from 'nanoid';

export async function GET() {
  try {
    await requireAdmin('enrollments.manage');
    const enrollments = await prisma.enrollment.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { id: true, name: true, email: true } },
        course: { select: { id: true, title: true, slug: true, certificateEnabled: true } },
      },
    });
    return NextResponse.json({ enrollments });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Unauthorized' }, { status: err.status || 500 });
  }
}

export async function POST(req: Request) {
  try {
    const admin = await requireAdmin('enrollments.manage');
    const body = await req.json();
    const { userId, courseId, note } = body;

    if (!userId || !courseId) {
      return NextResponse.json({ error: 'User and Course are required.' }, { status: 400 });
    }

    const existing = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
    });

    if (existing) {
      if (existing.status === 'REVOKED') {
        const reactivated = await prisma.enrollment.update({
          where: { id: existing.id },
          data: { status: 'ACTIVE', note: note || 'Re-activated by admin' },
          include: {
            user: { select: { id: true, name: true, email: true } },
            course: { select: { id: true, title: true, slug: true } },
          },
        });
        return NextResponse.json({ enrollment: reactivated });
      }
      return NextResponse.json({ error: 'এই শিক্ষার্থী ইতিমধ্যে এই কোর্সে যুক্ত রয়েছে।' }, { status: 409 });
    }

    const enrollment = await prisma.enrollment.create({
      data: {
        userId,
        courseId,
        source: 'MANUAL',
        status: 'ACTIVE',
        grantedById: admin.id,
        note: note || 'Manually enrolled by admin',
      },
      include: {
        user: { select: { id: true, name: true, email: true } },
        course: { select: { id: true, title: true, slug: true } },
      },
    });

    return NextResponse.json({ enrollment });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error creating enrollment' }, { status: err.status || 500 });
  }
}

export async function PUT(req: Request) {
  try {
    await requireAdmin('enrollments.manage');
    const body = await req.json();
    const { id, markCompleted } = body;

    if (!id) {
      return NextResponse.json({ error: 'Enrollment ID is required.' }, { status: 400 });
    }

    if (markCompleted) {
      const enrollment = await prisma.enrollment.findUnique({
        where: { id },
        include: { user: true, course: true },
      });

      if (!enrollment) {
        return NextResponse.json({ error: 'Enrollment not found.' }, { status: 404 });
      }

      const updated = await prisma.enrollment.update({
        where: { id },
        data: {
          progressPercent: 100,
          completedAt: new Date(),
        },
        include: {
          user: { select: { id: true, name: true, email: true } },
          course: { select: { id: true, title: true, slug: true } },
        },
      });

      // Issue Certificate if enabled
      if (enrollment.course.certificateEnabled) {
        const certNumber = `DH-CERT-${nanoid(8).toUpperCase()}`;
        await prisma.certificate.upsert({
          where: {
            userId_courseId: {
              userId: enrollment.userId,
              courseId: enrollment.courseId,
            },
          },
          update: { status: 'VALID' },
          create: {
            certificateNo: certNumber,
            userId: enrollment.userId,
            courseId: enrollment.courseId,
            studentName: enrollment.user.name,
            courseTitle: enrollment.course.title,
            status: 'VALID',
          },
        });
      }

      return NextResponse.json({ enrollment: updated });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error updating enrollment' }, { status: err.status || 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    await requireAdmin('enrollments.manage');
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID is required.' }, { status: 400 });
    }

    await prisma.enrollment.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error removing enrollment' }, { status: err.status || 500 });
  }
}
