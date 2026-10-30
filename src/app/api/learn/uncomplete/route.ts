import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { setLessonCompleted } from '@/lib/services/progress';

export async function POST(req: Request) {
  try {
    const user = await requireUser();
    const { lessonId } = await req.json();

    if (!lessonId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const result = await setLessonCompleted(user.id, lessonId, false);
    return NextResponse.json({ success: true, ...result });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}
