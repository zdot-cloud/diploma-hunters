import { prisma } from '@/lib/db';
import { requireAdminPage } from '@/lib/auth';
import { ReviewManager } from './ReviewManager';

export const metadata = {
  title: 'Course Reviews | Admin',
};

export const dynamic = 'force-dynamic';

export default async function AdminReviewsPage() {
  await requireAdminPage('courses.manage');

  const reviews = await prisma.review.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      user: { select: { name: true, email: true } },
      course: { select: { title: true, slug: true } },
    },
  });

  return <ReviewManager initialReviews={reviews as any} />;
}
