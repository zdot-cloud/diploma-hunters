import { prisma } from '@/lib/db';
import { Users, BookOpen, CreditCard, TrendingUp, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { formatBDT } from '@/lib/utils';

export const metadata = {
  title: 'Admin Dashboard | Diploma Hunters',
};

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const [totalUsers, totalCourses, totalOrders, recentOrders] = await Promise.all([
    prisma.user.count({ where: { type: 'STUDENT' } }),
    prisma.course.count(),
    prisma.order.count(),
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { name: true, email: true } },
        course: { select: { title: true } },
      }
    }),
  ]);

  const approvedOrders = await prisma.order.findMany({
    where: { status: 'APPROVED' },
    select: { finalAmount: true },
  });
  const totalRevenue = approvedOrders.reduce((sum, o) => sum + o.finalAmount, 0);

  const stats = [
    { title: 'Total Students', value: totalUsers, icon: Users, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-950/60' },
    { title: 'Total Courses', value: totalCourses, icon: BookOpen, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-950/60' },
    { title: 'Total Orders', value: totalOrders, icon: CreditCard, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-50 dark:bg-purple-950/60' },
    { title: 'Total Revenue', value: formatBDT(totalRevenue), icon: TrendingUp, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-950/60' },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">Welcome back! Here is a summary of platform activity.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${stat.bg} ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-0.5">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Recent Orders</h2>
          <Link href="/admin/payments" className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1">
            View All Orders <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {recentOrders.length === 0 ? (
            <div className="p-8 text-center text-gray-500 dark:text-gray-400 text-sm">
              No recent orders found.
            </div>
          ) : (
            recentOrders.map((order) => (
              <div key={order.id} className="p-4 sm:px-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{order.course.title}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{order.user.name} ({order.user.email})</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{formatBDT(order.finalAmount)}</p>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase
                    ${order.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400' : ''}
                    ${order.status === 'PENDING' ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400' : ''}
                    ${order.status === 'REJECTED' ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400' : ''}
                  `}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
