import { prisma } from '@/lib/db';
import { requireAdminPage } from '@/lib/auth';
import { FaqManager } from './FaqManager';

export const metadata = {
  title: 'FAQs | Admin',
};

export const dynamic = 'force-dynamic';

export default async function AdminFaqsPage() {
  await requireAdminPage('settings.manage');

  const faqs = await prisma.fAQ.findMany({
    orderBy: { order: 'asc' },
  });

  return <FaqManager initialFaqs={faqs as any} />;
}
