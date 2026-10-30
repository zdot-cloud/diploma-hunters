import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    await requireAdmin('courses.manage');
    const reviews = await prisma.review.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { id: true, name: true, email: true } },
        course: { select: { id: true, title: true, slug: true } },
      },
    });
    return NextResponse.json({ reviews });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Unauthorized' }, { status: err.status || 500 });
  }
}

export async function PUT(req: Request) {
  try {
    await requireAdmin('courses.manage');
    const body = await req.json();
    const { id, status, showOnHomepage } = body;

    if (!id) {
      return NextResponse.json({ error: 'Review ID is required.' }, { status: 400 });
    }

    const updated = await prisma.review.update({
      where: { id },
      data: {
        ...(status ? { status } : {}),
        ...(showOnHomepage !== undefined ? { showOnHomepage: Boolean(showOnHomepage) } : {}),
      },
      include: {
        user: { select: { id: true, name: true, email: true } },
        course: { select: { id: true, title: true, slug: true } },
      },
    });

    if (status) {
      const approved = await prisma.review.findMany({
        where: { courseId: updated.courseId, status: 'APPROVED' },
        select: { rating: true },
      });
      const avg = approved.length > 0 ? approved.reduce((a, b) => a + b.rating, 0) / approved.length : 0;
      await prisma.course.update({
        where: { id: updated.courseId },
        data: { ratingAvg: avg, ratingCount: approved.length },
      });
    }

    return NextResponse.json({ review: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error updating review' }, { status: err.status || 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    await requireAdmin('courses.manage');
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID is required.' }, { status: 400 });
    }

    await prisma.review.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error deleting review' }, { status: err.status || 500 });
  }
}
