'use client';

import { useState } from 'react';
import { formatBDT, formatDateTime } from '@/lib/utils';
import { CheckCircle, XCircle } from 'lucide-react';
import { useDemoStore } from '@/lib/demo-store';
import { toast } from 'sonner';

export default function AdminPaymentsPage() {
  const { db, approveOrder, rejectOrder } = useDemoStore();
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED'>('ALL');

  const filtered = db.orders.filter((o) => (filter === 'ALL' ? true : o.status === filter));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">পেমেন্ট ও অর্ডার ভেরিফিকেশন</h1>
          <p className="text-xs sm:text-sm text-white/55 mt-1">
            বিকাশ / নগদ / রকেট ট্রানজেকশন যাচাই করে অনুমোদন করলেই শিক্ষার্থীর কোর্স আনলক হয়ে যাবে।
          </p>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { id: 'ALL' as const, label: `সকল (${db.orders.length})` },
            { id: 'PENDING' as const, label: `অপেক্ষমাণ (${db.orders.filter((o) => o.status === 'PENDING').length})` },
            { id: 'APPROVED' as const, label: `অনুমোদিত (${db.orders.filter((o) => o.status === 'APPROVED').length})` },
            { id: 'REJECTED' as const, label: `বাতিল (${db.orders.filter((o) => o.status === 'REJECTED').length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                filter === tab.id
                  ? 'bg-amber-500 text-gray-950'
                  : 'bg-[#0E0E14] text-white/70 border border-white/10 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#0E0E14] rounded-2xl border border-white/[0.08] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-white/70">
            <thead className="bg-[#0A121E] border-b border-white/10 text-white/60 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3.5">অর্ডার ও তারিখ</th>
                <th className="px-5 py-3.5">শিক্ষার্থী</th>
                <th className="px-5 py-3.5">কোর্স</th>
                <th className="px-5 py-3.5">পরিমাণ</th>
                <th className="px-5 py-3.5">TrxID / ফোন</th>
                <th className="px-5 py-3.5">স্ট্যাটাস</th>
                <th className="px-5 py-3.5 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-white/50">
                    কোনো অর্ডার পাওয়া যায়নি।
                  </td>
                </tr>
              ) : (
                filtered.map((order) => {
                  const user = db.users.find((u) => u.id === order.userId);
                  const course = db.courses.find((c) => c.id === order.courseId);
                  return (
                    <tr key={order.id} className="hover:bg-white/[0.02]">
                      <td className="px-5 py-4">
                        <div className="font-mono text-xs font-bold text-white">{order.orderNumber}</div>
                        <div className="text-[11px] text-white/45 mt-0.5">{formatDateTime(order.createdAt)}</div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-semibold text-white">{user?.name || 'শিক্ষার্থী'}</div>
                        <div className="text-xs text-white/45">{user?.email}</div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="truncate max-w-[210px] text-white font-medium" title={course?.title}>
                          {course?.title || 'কোর্স'}
                        </div>
                        {order.couponCode && (
                          <span className="text-[10px] text-emerald-400 font-mono">কুপন: {order.couponCode}</span>
                        )}
                      </td>
                      <td className="px-5 py-4 font-bold text-white font-english">{formatBDT(order.finalAmount)}</td>
                      <td className="px-5 py-4">
                        <div className="font-mono text-xs font-bold text-amber-400">{order.transactionId}</div>
                        <div className="text-xs text-white/50 font-mono">
                          {order.senderPhone} ({order.provider.replace('_manual', '').toUpperCase()})
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            order.status === 'PENDING'
                              ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                              : order.status === 'APPROVED'
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                              : 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                          }`}
                        >
                          {order.status === 'PENDING' ? 'অপেক্ষমাণ' : order.status === 'APPROVED' ? 'অনুমোদিত' : 'বাতিল'}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        {order.status === 'PENDING' ? (
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                approveOrder(order.id);
                                toast.success('পেমেন্ট অনুমোদিত ও শিক্ষার্থীর কোর্স আনলক হয়েছে!');
                              }}
                              className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <CheckCircle className="w-3.5 h-3.5" /> অনুমোদন
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                rejectOrder(order.id);
                                toast.info('অর্ডার বাতিল করা হয়েছে');
                              }}
                              className="p-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/25 cursor-pointer"
                              title="বাতিল করুন"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-white/35">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
