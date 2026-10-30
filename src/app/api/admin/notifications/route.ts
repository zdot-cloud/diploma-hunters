import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    await requireAdmin('settings.manage');
    const notifications = await prisma.notification.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
      include: {
        user: { select: { name: true, email: true } },
      },
    });
    return NextResponse.json({ notifications });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Unauthorized' }, { status: err.status || 500 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin('settings.manage');
    const body = await req.json();
    const { title, message, link, audience, userId } = body;

    if (!title || !message) {
      return NextResponse.json({ error: 'Title and message are required.' }, { status: 400 });
    }

    const notification = await prisma.notification.create({
      data: {
        title,
        message,
        link: link || null,
        audience: audience || 'USER',
        type: 'ADMIN_ANNOUNCEMENT',
        userId: userId || null,
      },
    });

    return NextResponse.json({ notification });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error creating notification' }, { status: err.status || 500 });
  }
}
