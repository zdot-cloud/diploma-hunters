import { prisma } from '@/lib/db';
import { requireAdminPage } from '@/lib/auth';
import { CourseFormManager } from '@/components/admin/CourseFormManager';

export const metadata = {
  title: 'Create Course | Admin',
};

export const dynamic = 'force-dynamic';

export default async function AdminNewCoursePage() {
  await requireAdminPage('courses.manage');

  const categories = await prisma.category.findMany({
    orderBy: { order: 'asc' },
    select: { id: true, name: true },
  });

  return (
    <CourseFormManager
      categories={categories}
      isNew={true}
    />
  );
}
