import { prisma } from '@/lib/db';
import { requireAdminPage } from '@/lib/auth';
import { formatBDT, formatDateTime } from '@/lib/utils';
import { CheckCircle, XCircle } from 'lucide-react';

export const metadata = {
  title: 'Payments & Orders | Admin',
};

export const dynamic = 'force-dynamic';

export default async function AdminPaymentsPage() {
  await requireAdminPage('orders.manage');

  const orders = await prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      user: { select: { name: true, email: true } },
      course: { select: { title: true } },
      payments: true,
    },
  });

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/40">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Recent Payments & Orders</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Verify and approve manual bKash/Nagad transactions.</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-600 dark:text-gray-400">
          <thead className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4 font-semibold">Order ID / Date</th>
              <th className="px-6 py-4 font-semibold">Student</th>
              <th className="px-6 py-4 font-semibold">Course</th>
              <th className="px-6 py-4 font-semibold">Amount</th>
              <th className="px-6 py-4 font-semibold">TrxID / Phone</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                  No orders found.
                </td>
              </tr>
            ) : orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-mono text-xs font-semibold text-gray-900 dark:text-white mb-0.5">{order.id}</div>
                  <div className="text-xs text-gray-400 dark:text-gray-500">{formatDateTime(order.createdAt)}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900 dark:text-white">{order.user.name}</div>
                  <div className="text-xs text-gray-400 dark:text-gray-500">{order.user.email}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="truncate max-w-[200px] text-gray-800 dark:text-gray-200 font-medium" title={order.course.title}>
                    {order.course.title}
                  </div>
                </td>
                <td className="px-6 py-4 font-bold text-gray-900 dark:text-white">
                  {formatBDT(order.finalAmount)}
                </td>
                <td className="px-6 py-4">
                  <div className="font-mono text-xs font-bold text-brand-700 dark:text-brand-amber mb-0.5">
                    {order.payments[0]?.transactionId || '—'}
                  </div>
                  <div className="text-xs text-gray-400 dark:text-gray-500">
                    {order.payments[0]?.senderPhone || '—'}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold
                    ${order.status === 'PENDING' ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400 ring-1 ring-inset ring-amber-200 dark:ring-amber-800' : ''}
                    ${order.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 ring-1 ring-inset ring-emerald-200 dark:ring-emerald-800' : ''}
                    ${order.status === 'REJECTED' ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400 ring-1 ring-inset ring-rose-200 dark:ring-rose-800' : ''}
                  `}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  {order.status === 'PENDING' && (
                    <div className="flex items-center justify-end gap-1.5">
                      <form action={`/api/admin/orders/${order.id}/approve`} method="POST">
                        <button type="submit" className="p-1.5 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 rounded-lg transition-colors" title="Approve">
                          <CheckCircle className="w-5 h-5" />
                        </button>
                      </form>
                      <form action={`/api/admin/orders/${order.id}/reject`} method="POST">
                        <button type="submit" className="p-1.5 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-lg transition-colors" title="Reject">
                          <XCircle className="w-5 h-5" />
                        </button>
                      </form>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
