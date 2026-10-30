import { getCurrentUser } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { NavbarClient } from './NavbarClient';

export async function Navbar() {
  const [user, logoRow] = await Promise.all([
    getCurrentUser(),
    prisma.siteSetting.findUnique({ where: { key: 'site_logo' } }).catch(() => null),
  ]);

  return <NavbarClient user={user} logoUrl={logoRow?.value || '/logo.jpg'} />;
}
