import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { extractYouTubeId } from '@/lib/video';

export async function GET() {
  try {
    await requireAdmin('courses.manage');
    const courses = await prisma.course.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        category: true,
        modules: {
          orderBy: { order: 'asc' },
          include: {
            lessons: { orderBy: { order: 'asc' } },
          },
        },
        _count: {
          select: { enrollments: true, orders: true },
        },
      },
    });
    return NextResponse.json({ courses });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Unauthorized' }, { status: err.status || 500 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin('courses.manage');
    const body = await req.json();

    const {
      title,
      slug,
      shortDescription,
      description,
      thumbnailUrl,
      categoryId,
      instructorName,
      instructorTitle,
      price,
      discountPrice,
      durationText,
      level,
      isPublished,
      isFeatured,
      certificateEnabled,
      modules,
    } = body;

    if (!title || !instructorName) {
      return NextResponse.json({ error: 'Title and Instructor Name are required.' }, { status: 400 });
    }

    const generatedSlug = slug
      ? slug.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
      : title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const course = await prisma.course.create({
      data: {
        title,
        slug: generatedSlug || `course-${Date.now()}`,
        shortDescription: shortDescription || title,
        description: description || `<p>${title}</p>`,
        thumbnailUrl: thumbnailUrl || 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80',
        categoryId: categoryId || null,
        instructorName,
        instructorTitle: instructorTitle || 'Polytechnic Faculty',
        price: Number(price) || 0,
        discountPrice: discountPrice ? Number(discountPrice) : null,
        durationText: durationText || '15 Hours',
        level: level || 'BEGINNER',
        isPublished: Boolean(isPublished),
        isFeatured: Boolean(isFeatured),
        certificateEnabled: Boolean(certificateEnabled),
        learningOutcomes: JSON.stringify(['Master core topics', 'Solve Board Questions']),
        requirements: JSON.stringify(['Basic Diploma Semester Student']),
        ...(modules && Array.isArray(modules)
          ? {
              modules: {
                create: modules.map((m: any, mIdx: number) => ({
                  title: m.title,
                  order: mIdx + 1,
                  lessons: {
                    create: (m.lessons || []).map((l: any, lIdx: number) => ({
                      title: l.title,
                      videoId: extractYouTubeId(l.videoUrl || l.videoId || '') || 'dQw4w9WgXcQ',
                      videoUrl: l.videoUrl || null,
                      order: lIdx + 1,
                      isFreePreview: Boolean(l.isFreePreview),
                      isPublished: l.isPublished !== false,
                    })),
                  },
                })),
              },
            }
          : {}),
      },
    });

    return NextResponse.json({ course });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error creating course' }, { status: err.status || 500 });
  }
}

export async function PUT(req: Request) {
  try {
    await requireAdmin('courses.manage');
    const body = await req.json();
    const { id, modules, ...data } = body;

    if (!id) {
      return NextResponse.json({ error: 'Course ID is required.' }, { status: 400 });
    }

    if (data.price !== undefined) data.price = Number(data.price);
    if (data.discountPrice !== undefined) data.discountPrice = data.discountPrice ? Number(data.discountPrice) : null;
    if (data.isPublished !== undefined) data.isPublished = Boolean(data.isPublished);
    if (data.isFeatured !== undefined) data.isFeatured = Boolean(data.isFeatured);

    const updated = await prisma.course.update({
      where: { id },
      data,
    });

    // If modules were provided to update
    if (modules && Array.isArray(modules)) {
      // Clear existing modules and recreate for clean sync
      await prisma.module.deleteMany({ where: { courseId: id } });
      for (let mIdx = 0; mIdx < modules.length; mIdx++) {
        const m = modules[mIdx];
        await prisma.module.create({
          data: {
            courseId: id,
            title: m.title,
            order: mIdx + 1,
            lessons: {
              create: (m.lessons || []).map((l: any, lIdx: number) => ({
                title: l.title,
                videoId: extractYouTubeId(l.videoUrl || l.videoId || '') || l.videoId || null,
                videoUrl: l.videoUrl || null,
                order: lIdx + 1,
                isFreePreview: Boolean(l.isFreePreview),
                isPublished: l.isPublished !== false,
              })),
            },
          },
        });
      }
    }

    return NextResponse.json({ course: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error updating course' }, { status: err.status || 500 });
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

    const count = await prisma.enrollment.count({ where: { courseId: id } });
    if (count > 0) {
      return NextResponse.json({ error: `Cannot delete: ${count} students are enrolled in this course.` }, { status: 400 });
    }

    await prisma.course.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error deleting course' }, { status: err.status || 500 });
  }
}
