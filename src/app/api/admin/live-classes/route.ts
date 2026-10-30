import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { extractYouTubeId } from '@/lib/youtube';

export async function GET() {
  try {
    await requireAdmin('courses.manage');
    const liveClasses = await prisma.liveClass.findMany({
      orderBy: { scheduledAt: 'desc' },
      include: {
        course: { select: { id: true, title: true, slug: true } }
      }
    });
    return NextResponse.json({ liveClasses });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Unauthorized' }, { status: err.status || 500 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin('courses.manage');
    const body = await req.json();
    const {
      courseId,
      title,
      description,
      instructorName,
      subject,
      department,
      platform,
      joinUrl,
      meetingId,
      password,
      scheduledAt,
      durationMinutes,
      status,
    } = body;

    if (!title || !instructorName || !joinUrl || !scheduledAt || !courseId) {
      return NextResponse.json({ error: 'Title, Instructor, Join URL, Scheduled Time and Course are required. প্রতিটি লাইভ ক্লাস অবশ্যই একটি কোর্সের অন্তর্ভুক্ত হতে হবে।' }, { status: 400 });
    }

    const cleanedJoin = (platform === 'YOUTUBE_LIVE' || !platform) 
      ? (extractYouTubeId(joinUrl) || joinUrl.trim()) 
      : joinUrl.trim();

    const cleanedRecording = body.recordingUrl 
      ? (extractYouTubeId(body.recordingUrl) || body.recordingUrl.trim()) 
      : null;

    const liveClass = await prisma.liveClass.create({
      data: {
        courseId: courseId || null,
        title,
        description: description || null,
        instructorName,
        subject: subject || null,
        department: department || 'All Departments',
        platform: platform || 'YOUTUBE_LIVE',
        joinUrl: cleanedJoin,
        meetingId: meetingId || null,
        password: password || null,
        scheduledAt: new Date(scheduledAt),
        durationMinutes: Number(durationMinutes) || 60,
        status: status || 'UPCOMING',
        thumbnailUrl: body.thumbnailUrl || null,
        recordingUrl: cleanedRecording,
      },
      include: {
        course: { select: { id: true, title: true, slug: true } }
      }
    });

    return NextResponse.json({ liveClass });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error creating live class' }, { status: err.status || 500 });
  }
}

export async function PUT(req: Request) {
  try {
    await requireAdmin('courses.manage');
    const body = await req.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json({ error: 'Live Class ID is required' }, { status: 400 });
    }

    if (updates.scheduledAt) {
      updates.scheduledAt = new Date(updates.scheduledAt);
    }
    if (updates.durationMinutes) {
      updates.durationMinutes = Number(updates.durationMinutes);
    }
    if (updates.courseId === '') {
      updates.courseId = null;
    }
    if (updates.joinUrl) {
      const ytId = extractYouTubeId(updates.joinUrl);
      if (ytId) updates.joinUrl = ytId;
    }
    if (updates.recordingUrl) {
      const ytId = extractYouTubeId(updates.recordingUrl);
      if (ytId) updates.recordingUrl = ytId;
    }

    const updated = await prisma.liveClass.update({
      where: { id },
      data: updates,
      include: {
        course: { select: { id: true, title: true, slug: true } }
      }
    });

    return NextResponse.json({ liveClass: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error updating live class' }, { status: err.status || 500 });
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

    await prisma.liveClass.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error deleting live class' }, { status: err.status || 500 });
  }
}
