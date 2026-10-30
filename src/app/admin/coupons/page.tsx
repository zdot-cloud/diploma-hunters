import { prisma } from '@/lib/db';
import { requireAdminPage } from '@/lib/auth';
import { CouponManager } from './CouponManager';

export const metadata = {
  title: 'Discount Coupons | Admin',
};

export const dynamic = 'force-dynamic';

export default async function AdminCouponsPage() {
  await requireAdminPage('orders.manage');

  const coupons = await prisma.coupon.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return <CouponManager initialCoupons={coupons as any} />;
}
