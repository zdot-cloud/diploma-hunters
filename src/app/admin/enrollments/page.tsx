import { prisma } from '@/lib/db';
import { requireAdminPage } from '@/lib/auth';
import { EnrollmentManager } from './EnrollmentManager';

export const metadata = {
  title: 'Course Enrollments | Admin',
};

export const dynamic = 'force-dynamic';

export default async function AdminEnrollmentsPage() {
  await requireAdminPage('enrollments.manage');

  const [enrollments, students, courses] = await Promise.all([
    prisma.enrollment.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { id: true, name: true, email: true } },
        course: { select: { id: true, title: true, slug: true, certificateEnabled: true } },
      },
    }),
    prisma.user.findMany({
      where: { type: 'STUDENT' },
      select: { id: true, name: true, email: true },
      orderBy: { name: 'asc' },
    }),
    prisma.course.findMany({
      select: { id: true, title: true },
      orderBy: { title: 'asc' },
    }),
  ]);

  return (
    <EnrollmentManager
      initialEnrollments={enrollments as any}
      students={students}
      courses={courses}
    />
  );
}
