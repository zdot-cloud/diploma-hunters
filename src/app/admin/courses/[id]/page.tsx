import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';
import { requireAdminPage } from '@/lib/auth';
import { CourseFormManager } from '@/components/admin/CourseFormManager';

export const metadata = {
  title: 'Edit Course | Admin',
};

export const dynamic = 'force-dynamic';

export default async function AdminCourseEditPage({ params }: { params: { id: string } }) {
  await requireAdminPage('courses.manage');

  const [course, categories] = await Promise.all([
    prisma.course.findUnique({
      where: { id: params.id },
      include: {
        modules: {
          orderBy: { order: 'asc' },
          include: {
            lessons: {
              orderBy: { order: 'asc' },
            },
          },
        },
      },
    }),
    prisma.category.findMany({
      orderBy: { order: 'asc' },
      select: { id: true, name: true },
    }),
  ]);

  if (!course) {
    notFound();
  }

  return (
    <CourseFormManager
      initialCourse={course}
      categories={categories}
      isNew={false}
    />
  );
}
