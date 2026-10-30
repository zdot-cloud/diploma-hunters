import { requireAdminPage } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { SettingsManager } from '@/components/admin/SettingsManager';

export const metadata = {
  title: 'Platform Settings | Admin',
};

export const dynamic = 'force-dynamic';

export default async function AdminSettingsPage() {
  await requireAdminPage();

  const settings = await prisma.siteSetting.findMany();
  const map: Record<string, string> = {};
  settings.forEach((s) => {
    map[s.key] = s.value;
  });

  return <SettingsManager initialSettings={map} />;
}
