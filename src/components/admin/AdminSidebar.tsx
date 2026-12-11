'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Settings,
  CreditCard,
  Tag,
  MessageSquare,
  HelpCircle,
  Bell,
  GraduationCap,
  Layers,
  ExternalLink,
  Megaphone,
  RotateCcw,
  LogOut,
  RefreshCw,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useDemoStore } from '@/lib/demo-store';
import { toast } from 'sonner';

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, db, logout, resetDemoData } = useDemoStore();

  const pendingOrdersCount = db.orders.filter((o) => o.status === 'PENDING').length;

  const navItems = [
    { label: 'ড্যাশবোর্ড', href: '/admin', icon: LayoutDashboard },
    { label: 'কোর্সসমূহ', href: '/admin/courses', icon: BookOpen },
    { label: 'ক্যাটাগরি', href: '/admin/categories', icon: Layers },
    { label: 'পেমেন্ট ও অর্ডার', href: '/admin/payments', icon: CreditCard, badge: pendingOrdersCount },
    { label: 'এনরোলমেন্ট', href: '/admin/enrollments', icon: GraduationCap },
    { label: 'শিক্ষার্থীবৃন্দ', href: '/admin/students', icon: Users },
    { label: 'কুপন ও অফার', href: '/admin/coupons', icon: Tag },
    { label: 'নোটিশ বোর্ড', href: '/admin/notices', icon: Megaphone },
    { label: 'রিভিউ মডারেশন', href: '/admin/reviews', icon: MessageSquare },
    { label: 'সাধারণ জিজ্ঞাসা', href: '/admin/faqs', icon: HelpCircle },
    { label: 'বিজ্ঞপ্তি পাঠান', href: '/admin/notifications', icon: Bell },
    { label: 'সেটিংস', href: '/admin/settings', icon: Settings },
  ];

  const handleReset = () => {
    if (!confirm('সকল পরিবর্তন রিসেট করে প্রাথমিক ডেমো ডাটায় ফিরে যেতে চান?')) return;
    resetDemoData();
    toast.success('ডেমো ডাটা রিসেট হয়েছে!');
  };

  return (
    <>
      {/* Mobile Admin Top Bar */}
      <div className="md:hidden bg-[#0A121E] border-b border-white/10 shrink-0">
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <img src="/logo.jpg" alt="DH" className="w-7 h-7 rounded-full border border-amber-500/40" />
            <span className="font-extrabold text-sm text-white">অ্যাডমিন প্যানেল</span>
          </div>
          <Link
            href="/"
            target="_blank"
            className="text-xs font-bold text-amber-400 flex items-center gap-1"
          >
            ওয়েবসাইট <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto px-3 py-2.5 scrollbar-none">
          {navItems.map((item) => {
            const isActive = item.href === '/admin' ? pathname === '/admin' : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors',
                  isActive
                    ? 'bg-amber-500 text-gray-950 font-bold'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                )}
              >
                <item.icon className="w-3.5 h-3.5" />
                {item.label}
                {item.badge ? (
                  <span className="px-1.5 py-0.2 rounded-full bg-rose-500 text-white text-[10px] font-bold">
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Desktop Sidebar */}
      <aside className="w-64 bg-[#0A121E] border-r border-white/10 hidden md:flex flex-col shrink-0">
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-amber-400/90 uppercase tracking-wider">
              অ্যাডমিন কন্ট্রোল
            </span>
            <Link
              href="/"
              target="_blank"
              className="text-xs text-white/70 hover:text-amber-400 flex items-center gap-1 transition-colors"
            >
              লাইভ সাইট <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-gray-950 flex items-center justify-center font-black text-sm shrink-0">
              {(currentUser?.name || 'A').charAt(0)}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-bold text-white truncate">
                {currentUser?.name || 'Super Admin'}
              </span>
              <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                <RefreshCw className="w-2.5 h-2.5" /> লোকাল সিঙ্ক চালু
              </span>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-3 flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = item.href === '/admin' ? pathname === '/admin' : pathname?.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all',
                  isActive
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-gray-950 font-bold shadow-sm'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                )}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <item.icon className={cn('w-4 h-4 shrink-0', isActive ? 'text-gray-950' : 'text-amber-400/80')} />
                  <span className="truncate">{item.label}</span>
                </div>
                {item.badge ? (
                  <span
                    className={cn(
                      'px-2 py-0.5 rounded-full text-[10px] font-extrabold shrink-0',
                      isActive ? 'bg-gray-950 text-amber-400' : 'bg-rose-500 text-white'
                    )}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-1.5">
          <button
            type="button"
            onClick={handleReset}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-white/70 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
            ডেমো ডাটা রিসেট করুন
          </button>
          <button
            type="button"
            onClick={() => {
              logout();
              toast.info('লগআউট সম্পন্ন হয়েছে');
              router.push('/');
            }}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            লগআউট
          </button>
        </div>
      </aside>
    </>
  );
}
