'use client';

import {
  Users,
  BookOpen,
  CreditCard,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Plus,
  ExternalLink,
  RefreshCw,
} from 'lucide-react';
import Link from 'next/link';
import { formatBDT } from '@/lib/utils';
import { useDemoStore } from '@/lib/demo-store';
import { toast } from 'sonner';

export default function AdminDashboard() {
  const { db, approveOrder, rejectOrder } = useDemoStore();

  const totalStudents = db.users.filter((u) => u.type === 'STUDENT').length;
  const publishedCourses = db.courses.filter((c) => c.isPublished).length;
  const pendingOrders = db.orders.filter((o) => o.status === 'PENDING');
  const totalRevenue = db.orders
    .filter((o) => o.status === 'APPROVED')
    .reduce((sum, o) => sum + o.finalAmount, 0);

  const recentOrders = db.orders.slice(0, 6);

  const stats = [
    {
      title: 'মোট শিক্ষার্থী',
      value: totalStudents,
      sub: `${db.enrollments.length} টি সক্রিয় এনরোলমেন্ট`,
      icon: Users,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 border-blue-500/20',
    },
    {
      title: 'প্রকাশিত কোর্স',
      value: publishedCourses,
      sub: `মোট ${db.courses.length} টি কোর্স`,
      icon: BookOpen,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/20',
    },
    {
      title: 'পেন্ডিং পেমেন্ট',
      value: pendingOrders.length,
      sub: `মোট ${db.orders.length} টি অর্ডার`,
      icon: CreditCard,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10 border-amber-500/20',
    },
    {
      title: 'মোট আয় (Approved)',
      value: formatBDT(totalRevenue),
      sub: 'অনুমোদিত অর্ডার হতে',
      icon: TrendingUp,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10 border-purple-500/20',
    },
  ];

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-bold mb-2">
            <RefreshCw className="w-3 h-3" />
            <span>রিয়েল-টাইম লোকাল সিঙ্ক সক্রিয় (কোনো ডাটাবেস ছাড়াই)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">অ্যাডমিন ড্যাশবোর্ড ওভারভিউ</h1>
          <p className="text-white/55 text-xs sm:text-sm mt-1">
            এখান থেকে করা যেকোনো পরিবর্তন (কোর্স, পেমেন্ট, সেটিংস, নোটিশ) সাথে সাথে ওয়েবসাইটে ও শিক্ষার্থী ড্যাশবোর্ডে আপডেট হবে।
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/admin/courses/new"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] text-gray-950 font-extrabold text-xs sm:text-sm shadow-md"
          >
            <Plus className="w-4 h-4" /> নতুন কোর্স যোগ করুন
          </Link>
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs sm:text-sm font-semibold"
          >
            নতুন ট্যাবে সাইট খুলুন <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-[#0E0E14] p-5 rounded-2xl border border-white/[0.08] flex items-center gap-4"
          >
            <div className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${stat.bg} ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white/55">{stat.title}</p>
              <p className="text-2xl font-black text-white mt-0.5 font-english">{stat.value}</p>
              <p className="text-[11px] text-white/40 mt-0.5 truncate">{stat.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders with 1-Click Live Approve */}
      <div className="bg-[#0E0E14] rounded-2xl border border-white/[0.08] overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-white">সাম্প্রতিক পেমেন্ট ও অর্ডার</h2>
            <p className="text-xs text-white/50 mt-0.5">
              পেন্ডিং অর্ডার অনুমোদন করলেই শিক্ষার্থীর ড্যাশবোর্ডে কোর্সটি সাথে সাথে আনলক হয়ে যাবে।
            </p>
          </div>
          <Link href="/admin/payments" className="text-xs font-bold text-amber-400 hover:underline flex items-center gap-1">
            সব অর্ডার দেখুন <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-white/[0.06]">
          {recentOrders.length === 0 ? (
            <div className="p-8 text-center text-white/50 text-sm">কোনো অর্ডার পাওয়া যায়নি।</div>
          ) : (
            recentOrders.map((order) => {
              const student = db.users.find((u) => u.id === order.userId);
              const course = db.courses.find((c) => c.id === order.courseId);
              return (
                <div
                  key={order.id}
                  className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white truncate">{course?.title || 'কোর্স'}</p>
                    <p className="text-xs text-white/55 mt-0.5">
                      {student?.name || 'শিক্ষার্থী'} ({student?.email}) •{' '}
                      <span className="font-mono text-amber-300">{order.transactionId}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                    <div className="text-right">
                      <p className="text-sm font-bold text-white font-english">{formatBDT(order.finalAmount)}</p>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                          order.status === 'APPROVED'
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : order.status === 'PENDING'
                            ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                            : 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                        }`}
                      >
                        {order.status === 'APPROVED' ? 'অনুমোদিত' : order.status === 'PENDING' ? 'অপেক্ষমাণ' : 'বাতিল'}
                      </span>
                    </div>

                    {order.status === 'PENDING' && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            approveOrder(order.id);
                            toast.success('অর্ডার অনুমোদিত! শিক্ষার্থীর কোর্স আনলক হয়ে গেছে।');
                          }}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 text-xs font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> অনুমোদন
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
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
