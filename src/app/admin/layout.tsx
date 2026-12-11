'use client';

import Link from 'next/link';
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { useDemoStore } from '@/lib/demo-store';
import { toast } from 'sonner';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { currentUser, hydrated, loginAsDemoAdmin } = useDemoStore();

  if (hydrated && currentUser?.type !== 'ADMIN') {
    return (
      <div className="min-h-screen bg-[#070707] text-white flex items-center justify-center px-4">
        <div className="bg-[#0E0E14] border border-white/10 rounded-3xl p-8 max-w-md w-full text-center space-y-4 shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-extrabold text-white">অ্যাডমিন কন্ট্রোল প্যানেল</h1>
          <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
            কোর্স, পেমেন্ট অনুমোদন, শিক্ষার্থী, কুপন ও সাইট সেটিংস পরিচালনা করতে ১ ক্লিকে ডেমো অ্যাডমিন হিসেবে প্রবেশ করুন।
          </p>
          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                loginAsDemoAdmin();
                toast.success('অ্যাডমিন প্যানেলে স্বাগতম!');
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] text-gray-950 font-extrabold text-sm cursor-pointer"
            >
              ১ ক্লিকে অ্যাডমিন লগইন করুন
            </button>
            <Link
              href="/"
              className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 text-xs font-semibold inline-flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> হোমপেজে ফিরে যান
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#070707] text-white">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
