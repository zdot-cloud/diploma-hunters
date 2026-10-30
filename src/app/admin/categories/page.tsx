import { requireAdminPage } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { CategoryManager } from '@/components/admin/CategoryManager';

export const metadata = {
  title: 'Manage Categories | Admin',
};

export const dynamic = 'force-dynamic';

export default async function AdminCategoriesPage() {
  await requireAdminPage('courses.manage');

  const categories = await prisma.category.findMany({
    orderBy: { order: 'asc' },
    include: {
      _count: {
        select: { courses: true }
      }
    }
  });

  return <CategoryManager initialCategories={categories} />;
}
