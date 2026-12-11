'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { ShieldCheck, GraduationCap, RotateCcw, RefreshCw, ChevronUp, ChevronDown, LogOut, Sparkles } from 'lucide-react';
import { useDemoStore } from '@/lib/demo-store';
import { toast } from 'sonner';

export function DemoModeSwitcher() {
  const { currentUser, loginAsDemoAdmin, loginAsDemoStudent, logout, resetDemoData, db } = useDemoStore();
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Hide inside distraction-free video classroom
  if (pathname?.startsWith('/learn')) return null;

  const pendingOrdersCount = db.orders.filter((o) => o.status === 'PENDING').length;

  const handleAdminSwitch = () => {
    loginAsDemoAdmin();
    setOpen(false);
    toast.success('অ্যাডমিন প্যানেলে সুইচ করা হয়েছে (লোকাল সিঙ্ক সক্রিয়)');
    router.push('/admin');
  };

  const handleStudentSwitch = () => {
    loginAsDemoStudent();
    setOpen(false);
    toast.success('শিক্ষার্থী অ্যাকাউন্টে সুইচ করা হয়েছে');
    router.push('/dashboard');
  };

  const handleReset = () => {
    if (!confirm('সকল পরিবর্তন রিসেট করে প্রাথমিক ডেমো ডাটায় ফিরে যেতে চান?')) return;
    resetDemoData();
    toast.success('ডেমো ডাটা সফলভাবে রিসেট হয়েছে!');
    setOpen(false);
  };

  return (
    <div className="fixed left-3 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] lg:left-5 lg:bottom-5 z-50 flex flex-col items-start">
      {open && (
        <div className="mb-2.5 w-72 rounded-2xl bg-[#0A121E]/95 border border-amber-500/30 shadow-2xl p-3.5 backdrop-blur-xl text-white animate-in fade-in slide-in-from-bottom-2 duration-150">
          <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-bold text-white">ক্লায়েন্ট ডেমো কন্ট্রোল</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold">
              লোকাল সিঙ্ক চালু
            </span>
          </div>

          <p className="text-[11px] text-white/60 leading-relaxed mb-3">
            কোনো ডাটাবেস ছাড়াই যেকোনো পরিবর্তন ব্রাউজারে ও অন্য ট্যাবে সাথে সাথে সিঙ্ক হবে।
          </p>

          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={handleAdminSwitch}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currentUser?.type === 'ADMIN'
                  ? 'bg-amber-500 text-gray-950'
                  : 'bg-white/5 hover:bg-amber-500/20 text-white border border-white/10'
              }`}
            >
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                অ্যাডমিন প্যানেল দেখুন
              </span>
              {pendingOrdersCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-500 text-white">
                  {pendingOrdersCount} পেন্ডিং
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={handleStudentSwitch}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currentUser?.type === 'STUDENT'
                  ? 'bg-emerald-500 text-gray-950'
                  : 'bg-white/5 hover:bg-emerald-500/20 text-white border border-white/10'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              শিক্ষার্থী ড্যাশবোর্ড দেখুন
            </button>

            <div className="grid grid-cols-2 gap-1.5 pt-1.5 border-t border-white/10 mt-1">
              <button
                type="button"
                onClick={handleReset}
                className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/75 text-[11px] font-semibold border border-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                ডাটা রিসেট
              </button>
              {currentUser ? (
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setOpen(false);
                    toast.info('লগআউট করা হয়েছে');
                    router.push('/');
                  }}
                  className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 text-[11px] font-semibold border border-rose-500/20 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  লগআউট
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    router.push('/courses');
                  }}
                  className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/75 text-[11px] font-semibold border border-white/10 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  কোর্স দেখুন
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0A121E]/95 border border-amber-500/40 text-white shadow-xl backdrop-blur-md hover:border-amber-400 transition-all active:scale-95 cursor-pointer"
      >
        <RefreshCw className="w-3.5 h-3.5 text-emerald-400" />
        <span className="text-xs font-bold font-bengali">
          {currentUser?.type === 'ADMIN'
            ? 'ডেমো: অ্যাডমিন'
            : currentUser?.type === 'STUDENT'
            ? 'ডেমো: শিক্ষার্থী'
            : 'ডেমো কন্ট্রোল'}
        </span>
        {open ? <ChevronDown className="w-3.5 h-3.5 text-amber-400" /> : <ChevronUp className="w-3.5 h-3.5 text-amber-400" />}
      </button>
    </div>
  );
}
