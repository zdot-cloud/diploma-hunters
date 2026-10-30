import { prisma } from '@/lib/db';
import { requireAdminPage } from '@/lib/auth';
import { LiveClassManager } from './LiveClassManager';

export const metadata = {
  title: 'Live Classes | Admin',
};

export const dynamic = 'force-dynamic';

export default async function AdminLiveClassesPage() {
  await requireAdminPage('courses.manage');

  const [liveClasses, courses] = await Promise.all([
    prisma.liveClass.findMany({
      orderBy: { scheduledAt: 'desc' },
      include: {
        course: { select: { id: true, title: true, slug: true } }
      }
    }),
    prisma.course.findMany({
      orderBy: { title: 'asc' },
      select: { id: true, title: true, slug: true }
    })
  ]);

  return <LiveClassManager initialClasses={liveClasses as any} courses={courses} />;
}
