import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    const user = await getCurrentUser();
    
    // Broadcast notifications + user specific notifications
    const notifications = await prisma.notification.findMany({
      where: {
        OR: [
          { audience: 'USER' },
          ...(user ? [{ userId: user.id }] : []),
        ],
      },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });

    const unreadCount = notifications.filter((n) => !n.isRead).length;

    return NextResponse.json({ notifications, unreadCount });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error fetching notifications' }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const user = await getCurrentUser();
    const body = await req.json();
    const { id, markAllAsRead } = body;

    if (markAllAsRead) {
      if (user) {
        await prisma.notification.updateMany({
          where: {
            OR: [
              { audience: 'USER' },
              { userId: user.id },
            ],
          },
          data: { isRead: true },
        });
      }
      return NextResponse.json({ success: true });
    }

    if (id) {
      await prisma.notification.update({
        where: { id },
        data: { isRead: true },
      });
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error updating notifications' }, { status: 500 });
  }
}
