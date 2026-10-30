import Link from 'next/link';
import { requireUserPage } from '@/lib/auth';
import { BookOpen, User, LayoutDashboard, ShieldCheck, LogOut } from 'lucide-react';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUserPage('/login');

  return (
    <div className="bg-[#070707] text-white min-h-screen pb-16 overflow-x-hidden">
      {/* Student Sub-Navigation Header */}
      <div className="bg-[#0A0A0E] border-b border-white/[0.08] sticky top-[60px] md:top-[72px] z-30">
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between h-14">
          <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar overscroll-contain">
            <Link
              href="/dashboard"
              className="min-h-[44px] flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white/70 hover:text-white hover:bg-white/5 active:bg-white/10 transition-colors whitespace-nowrap touch-manipulation"
            >
              <LayoutDashboard className="w-4 h-4 text-amber-400" />
              <span>ওভারভিউ</span>
            </Link>
            <Link
              href="/dashboard/enrolled"
              className="min-h-[44px] flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white/70 hover:text-white hover:bg-white/5 active:bg-white/10 transition-colors whitespace-nowrap touch-manipulation"
            >
              <BookOpen className="w-4 h-4 text-amber-400" />
              <span>আমার কোর্সসমূহ</span>
            </Link>
            <Link
              href="/dashboard/profile"
              className="min-h-[44px] flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white/70 hover:text-white hover:bg-white/5 active:bg-white/10 transition-colors whitespace-nowrap touch-manipulation"
            >
              <User className="w-4 h-4 text-amber-400" />
              <span>প্রোফাইল সেটিংস</span>
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {user.type === 'ADMIN' && (
              <Link
                href="/admin"
                className="min-h-[40px] px-3.5 py-2 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-bold flex items-center gap-1.5 hover:bg-purple-500/20 active:scale-95 transition-transform touch-manipulation"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                অ্যাডমিন
              </Link>
            )}
            <form action="/api/auth/logout" method="POST">
              <button
                type="submit"
                className="min-h-[40px] px-3.5 py-2 rounded-lg border border-red-500/30 text-red-400 text-xs font-bold hover:bg-red-500/10 active:scale-95 transition-transform flex items-center gap-1.5 touch-manipulation cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                লগআউট
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 pt-6">
        {children}
      </div>
    </div>
  );
}
