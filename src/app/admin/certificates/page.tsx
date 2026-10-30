import { prisma } from '@/lib/db';
import { requireAdminPage } from '@/lib/auth';
import { CertificateManager } from './CertificateManager';

export const metadata = {
  title: 'Certificates | Admin',
};

export const dynamic = 'force-dynamic';

export default async function AdminCertificatesPage() {
  await requireAdminPage('courses.manage');

  const certificates = await prisma.certificate.findMany({
    orderBy: { issuedAt: 'desc' },
    include: {
      user: { select: { name: true, email: true } },
      course: { select: { title: true, slug: true } },
    },
  });

  return <CertificateManager initialCertificates={certificates as any} />;
}
