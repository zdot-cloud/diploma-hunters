import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    await requireAdmin('settings.manage');
    const faqs = await prisma.fAQ.findMany({
      orderBy: { order: 'asc' },
    });
    return NextResponse.json({ faqs });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Unauthorized' }, { status: err.status || 500 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin('settings.manage');
    const body = await req.json();
    const { question, answer, order, isActive, showOnCourses } = body;

    if (!question || !answer) {
      return NextResponse.json({ error: 'Question and answer are required.' }, { status: 400 });
    }

    const faq = await prisma.fAQ.create({
      data: {
        question,
        answer,
        order: Number(order) || 0,
        isActive: isActive !== false,
        showOnCourses: Boolean(showOnCourses),
      },
    });

    return NextResponse.json({ faq });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error creating FAQ' }, { status: err.status || 500 });
  }
}

export async function PUT(req: Request) {
  try {
    await requireAdmin('settings.manage');
    const body = await req.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json({ error: 'FAQ ID is required.' }, { status: 400 });
    }

    if (updates.order !== undefined) updates.order = Number(updates.order);
    if (updates.isActive !== undefined) updates.isActive = Boolean(updates.isActive);
    if (updates.showOnCourses !== undefined) updates.showOnCourses = Boolean(updates.showOnCourses);

    const updated = await prisma.fAQ.update({
      where: { id },
      data: updates,
    });

    return NextResponse.json({ faq: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error updating FAQ' }, { status: err.status || 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    await requireAdmin('settings.manage');
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID is required.' }, { status: 400 });
    }

    await prisma.fAQ.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error deleting FAQ' }, { status: err.status || 500 });
  }
}
