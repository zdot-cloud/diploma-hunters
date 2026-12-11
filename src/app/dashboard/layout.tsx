'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BookOpen, User, LayoutDashboard, ShieldCheck, LogOut, GraduationCap } from 'lucide-react';
import { useDemoStore } from '@/lib/demo-store';
import { toast } from 'sonner';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { currentUser, hydrated, loginAsDemoStudent, logout } = useDemoStore();
  const pathname = usePathname();
  const router = useRouter();

  if (hydrated && !currentUser) {
    return (
      <div className="min-h-[85vh] bg-[#070707] text-white flex items-center justify-center px-4 pt-24">
        <div className="bg-[#0E0E14] border border-white/10 rounded-3xl p-7 max-w-md w-full text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto">
            <GraduationCap className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-bold">শিক্ষার্থী ড্যাশবোর্ডে প্রবেশ করুন</h1>
          <p className="text-xs sm:text-sm text-white/60">
            আপনার এনরোল করা কোর্স, অর্ডার স্ট্যাটাস ও সার্টিফিকেট দেখতে লগইন করুন।
          </p>
          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                loginAsDemoStudent();
                toast.success('ডেমো শিক্ষার্থী হিসেবে প্রবেশ করা হয়েছে!');
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] text-gray-950 font-extrabold text-sm cursor-pointer"
            >
              ১ ক্লিকে ডেমো শিক্ষার্থী লগইন
            </button>
            <Link
              href="/login?next=/dashboard"
              className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-bold"
            >
              লগইন পেজে যান
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navLinks = [
    { href: '/dashboard', label: 'ওভারভিউ', icon: LayoutDashboard },
    { href: '/dashboard/enrolled', label: 'আমার কোর্সসমূহ', icon: BookOpen },
    { href: '/dashboard/profile', label: 'প্রোফাইল সেটিংস', icon: User },
  ];

  return (
    <div className="bg-[#070707] text-white min-h-screen pt-[74px] md:pt-[84px] pb-20 overflow-x-hidden">
      <div className="bg-[#0A0A0E] border-b border-white/[0.08] sticky top-[62px] md:top-[76px] z-30">
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between h-14 max-w-6xl">
          <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`min-h-[40px] flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 text-amber-400" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {currentUser?.type === 'ADMIN' && (
              <Link
                href="/admin"
                className="min-h-[38px] px-3.5 py-2 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center gap-1.5 hover:bg-amber-500/25"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                অ্যাডমিন
              </Link>
            )}
            <button
              type="button"
              onClick={() => {
                logout();
                toast.info('সফলভাবে লগআউট হয়েছে');
                router.push('/');
              }}
              className="min-h-[38px] px-3.5 py-2 rounded-lg border border-rose-500/30 text-rose-400 text-xs font-bold hover:bg-rose-500/10 flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              লগআউট
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 pt-6 max-w-6xl">{children}</div>
    </div>
  );
}
