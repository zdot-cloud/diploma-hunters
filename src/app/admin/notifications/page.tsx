import { prisma } from '@/lib/db';
import { requireAdminPage } from '@/lib/auth';
import { NotificationManager } from './NotificationManager';

export const metadata = {
  title: 'Notifications | Admin',
};

export const dynamic = 'force-dynamic';

export default async function AdminNotificationsPage() {
  await requireAdminPage('settings.manage');

  const notifications = await prisma.notification.findMany({
    orderBy: { createdAt: 'desc' },
    take: 50,
    include: {
      user: { select: { name: true, email: true } },
    },
  });

  return <NotificationManager initialNotifications={notifications as any} />;
}
