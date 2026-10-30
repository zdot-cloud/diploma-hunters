import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    await requireAdmin('courses.manage');
    const categories = await prisma.category.findMany({
      orderBy: { order: 'asc' },
      include: {
        _count: {
          select: { courses: true }
        }
      }
    });
    return NextResponse.json({ categories });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Unauthorized' }, { status: err.status || 500 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin('courses.manage');
    const body = await req.json();
    const { name, slug, description, order } = body;

    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }

    const generatedSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const category = await prisma.category.create({
      data: {
        name,
        slug: generatedSlug,
        description: description || null,
        order: Number(order) || 0,
      }
    });

    return NextResponse.json({ category });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error creating category' }, { status: err.statusCode || 500 });
  }
}

export async function PUT(req: Request) {
  try {
    await requireAdmin('courses.manage');
    const body = await req.json();
    const { id, name, slug, description, order, isActive } = body;

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    const updated = await prisma.category.update({
      where: { id },
      data: {
        ...(name ? { name } : {}),
        ...(slug ? { slug } : {}),
        ...(description !== undefined ? { description } : {}),
        ...(order !== undefined ? { order: Number(order) } : {}),
        ...(isActive !== undefined ? { isActive: Boolean(isActive) } : {}),
      }
    });

    return NextResponse.json({ category: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error updating category' }, { status: err.statusCode || 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    await requireAdmin('courses.manage');
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    // Check if category has courses
    const count = await prisma.course.count({ where: { categoryId: id } });
    if (count > 0) {
      return NextResponse.json({ error: `Cannot delete: category has ${count} courses attached.` }, { status: 400 });
    }

    await prisma.category.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error deleting category' }, { status: err.statusCode || 500 });
  }
}
