'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Settings, 
  CreditCard, 
  Radio, 
  Tag, 
  Award, 
  MessageSquare, 
  HelpCircle, 
  Bell, 
  ShieldCheck, 
  GraduationCap,
  Layers,
  ExternalLink
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface AdminSidebarProps {
  user: {
    name: string;
    email: string;
    adminRole?: string;
  };
}

export function AdminSidebar({ user }: AdminSidebarProps) {
  const pathname = usePathname();

  const navItems = [
    { label: 'ড্যাশবোর্ড', href: '/admin', icon: LayoutDashboard },
    { label: 'লাইভ ক্লাস', href: '/admin/live-classes', icon: Radio },
    { label: 'কোর্সসমূহ', href: '/admin/courses', icon: BookOpen },
    { label: 'ক্যাটাগরি', href: '/admin/categories', icon: Layers },
    { label: 'এনরোলমেন্ট', href: '/admin/enrollments', icon: GraduationCap },
    { label: 'শিক্ষার্থীবৃন্দ', href: '/admin/students', icon: Users },
    { label: 'পেমেন্ট ও অর্ডার', href: '/admin/payments', icon: CreditCard },
    { label: 'ডিসকাউন্ট কুপন', href: '/admin/coupons', icon: Tag },
    { label: 'সার্টিফিকেট', href: '/admin/certificates', icon: Award },
    { label: 'রিভিউ মডারেশন', href: '/admin/reviews', icon: MessageSquare },
    { label: 'সাধারণ জিজ্ঞাসা (FAQ)', href: '/admin/faqs', icon: HelpCircle },
    { label: 'বিজ্ঞপ্তি পাঠান', href: '/admin/notifications', icon: Bell },
    { label: 'পেমেন্ট ও সাপোর্ট সেটিংস', href: '/admin/settings', icon: Settings },
    { label: 'অডিট লগ', href: '/admin/logs', icon: ShieldCheck },
  ];

  return (
    <>
      {/* Mobile admin sub-navigation bar */}
      <div className="md:hidden flex items-center gap-1.5 overflow-x-auto px-4 py-2.5 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shrink-0">
        {navItems.map((item) => {
          const isActive =
            item.href === '/admin'
              ? pathname === '/admin'
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors",
                isActive
                  ? "bg-brand-navy text-white dark:bg-brand-amber dark:text-gray-950 shadow-2xs"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              )}
            >
              <item.icon className="w-3.5 h-3.5" />
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* Desktop Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 hidden md:flex flex-col shrink-0">
        <div className="p-4 border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              এডমিন কন্ট্রোল প্যানেল
            </span>
            <Link
              href="/"
              target="_blank"
              className="text-xs text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
            >
              ওয়েবসাইট <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-navy text-white flex items-center justify-center font-bold text-sm shadow-2xs">
              {user.name.charAt(0)}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-bold text-gray-900 dark:text-gray-100 truncate">
                {user.name}
              </span>
              <span className="text-[11px] text-brand-amber font-semibold truncate">
                {user.adminRole || 'SUPER_ADMIN'}
              </span>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-3 flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive =
              item.href === '/admin'
                ? pathname === '/admin'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all",
                  isActive
                    ? "bg-brand-navy text-white dark:bg-brand-amber dark:text-gray-950 font-bold shadow-xs"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/80 hover:text-gray-900 dark:hover:text-white"
                )}
              >
                <item.icon
                  className={cn(
                    "w-4 h-4 shrink-0",
                    isActive
                      ? "text-white dark:text-gray-950"
                      : "text-gray-500 dark:text-gray-400"
                  )}
                />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
