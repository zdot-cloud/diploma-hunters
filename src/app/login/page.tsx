'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Sparkles, ShieldCheck, GraduationCap } from 'lucide-react';
import { toast } from 'sonner';
import { useDemoStore } from '@/lib/demo-store';

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get('next');
  const { login, loginAsDemoStudent, loginAsDemoAdmin } = useDemoStore();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = login(formData.email, formData.password);
    if (!res.ok || !res.user) {
      toast.error(res.error || 'লগইন সম্পন্ন করা যায়নি');
      return;
    }
    toast.success(`স্বাগতম, ${res.user.name}!`);
    const destination = nextUrl || (res.user.type === 'ADMIN' ? '/admin' : '/dashboard');
    router.push(destination);
  };

  const handleQuickStudent = () => {
    const user = loginAsDemoStudent();
    toast.success(`ডেমো শিক্ষার্থী (${user.name}) হিসেবে লগইন হয়েছে!`);
    router.push(nextUrl || '/dashboard');
  };

  const handleQuickAdmin = () => {
    const admin = loginAsDemoAdmin();
    toast.success(`অ্যাডমিন প্যানেলে (${admin.name}) লগইন হয়েছে!`);
    router.push('/admin');
  };

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center bg-[#070707] text-white px-4 pt-24 pb-16 overflow-x-hidden">
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `radial-gradient(ellipse 50% 40% at 50% 20%, rgba(250,172,1,0.12), transparent 70%),
                       radial-gradient(ellipse 40% 30% at 80% 80%, rgba(255,255,255,0.03), transparent 60%)`,
        }}
      />

      <div className="w-full max-w-md bg-[#0E0E14] rounded-2xl sm:rounded-3xl shadow-xl border border-white/[0.08] p-6 sm:p-8">
        <div className="flex flex-col items-center mb-6 text-center">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border border-white/20 shadow-md mb-4 bg-white">
            <img src="/logo.jpg" alt="Diploma Hunters" className="w-full h-full object-cover" decoding="async" />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>লগইন পোর্টাল</span>
          </div>

          <h1 className="text-xl sm:text-2xl font-extrabold text-white">অ্যাকাউন্টে লগইন করুন</h1>
          <p className="text-white/60 text-xs sm:text-sm mt-1">১ ক্লিকে ডেমো অ্যাকাউন্ট অথবা ইমেইল দিয়ে প্রবেশ করুন</p>
        </div>

        {/* 1-Click Client Demo Login Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6 p-3 rounded-2xl bg-white/[0.03] border border-amber-500/20">
          <button
            type="button"
            onClick={handleQuickStudent}
            className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-bold transition-all active:scale-95 cursor-pointer"
          >
            <GraduationCap className="w-4 h-4 shrink-0" />
            <span>ডেমো শিক্ষার্থী</span>
          </button>
          <button
            type="button"
            onClick={handleQuickAdmin}
            className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 text-xs font-bold transition-all active:scale-95 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>ডেমো অ্যাডমিন</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="login-email" className="block text-xs font-semibold text-white/80 mb-1.5">
              ইমেইল এড্রেস
            </label>
            <input
              type="email"
              id="login-email"
              name="email"
              autoComplete="email"
              required
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white placeholder:text-white/30 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 text-base sm:text-sm transition-colors"
              placeholder="student@diplomahunters.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="login-password" className="block text-xs font-semibold text-white/80 mb-1.5">
              পাসওয়ার্ড
            </label>
            <input
              type="password"
              id="login-password"
              name="password"
              autoComplete="current-password"
              required
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white placeholder:text-white/30 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 text-base sm:text-sm transition-colors"
              placeholder="password123"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[46px] mt-2 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#D97706] text-gray-950 font-extrabold rounded-xl px-4 py-3 active:scale-[0.98] transition-all flex items-center justify-center text-sm shadow-md shadow-amber-500/20 cursor-pointer"
          >
            লগইন করুন
          </button>
        </form>

        <div className="mt-5 p-3 rounded-xl bg-[#14141E] border border-white/10 text-[11px] text-white/55 space-y-1 font-mono">
          <p>Admin: <span className="text-amber-300">admin@diplomahunters.com</span> / password123</p>
          <p>Student: <span className="text-emerald-300">student@diplomahunters.com</span> / password123</p>
        </div>

        <p className="text-center text-xs sm:text-sm text-white/60 mt-5">
          অ্যাকাউন্ট নেই?{' '}
          <Link
            href={nextUrl ? `/register?next=${encodeURIComponent(nextUrl)}` : '/register'}
            className="text-amber-400 font-bold hover:underline"
            prefetch={false}
          >
            নতুন অ্যাকাউন্ট খুলুন
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#070707]" />}>
      <LoginFormContent />
    </Suspense>
  );
}
