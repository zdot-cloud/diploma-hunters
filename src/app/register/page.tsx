'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { useDemoStore } from '@/lib/demo-store';

function RegisterFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get('next');
  const { register } = useDemoStore();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = register(formData);
    if (!res.ok) {
      toast.error(res.error || 'রেজিস্ট্রেশন সম্পন্ন করা যায়নি');
      return;
    }
    toast.success('অ্যাকাউন্ট সফলভাবে তৈরি ও সিঙ্ক হয়েছে!');
    router.push(nextUrl || '/dashboard');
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
        <div className="flex flex-col items-center mb-6 sm:mb-8 text-center">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border border-white/20 shadow-md mb-4 bg-white">
            <img src="/logo.jpg" alt="Diploma Hunters" className="w-full h-full object-cover" decoding="async" />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>ফ্রি রেজিস্ট্রেশন</span>
          </div>

          <h1 className="text-xl sm:text-2xl font-extrabold text-white">নতুন অ্যাকাউন্ট খুলুন</h1>
          <p className="text-white/60 text-xs sm:text-sm mt-1">ডিপ্লোমা হান্টার্সে আজই ফ্রি রেজিস্ট্রেশন করুন</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="register-name" className="block text-xs font-semibold text-white/80 mb-1.5">
              আপনার নাম
            </label>
            <input
              type="text"
              id="register-name"
              required
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white placeholder:text-white/30 focus:outline-none focus:border-amber-400 text-base sm:text-sm"
              placeholder="আরিফুল ইসলাম"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="register-email" className="block text-xs font-semibold text-white/80 mb-1.5">
              ইমেইল এড্রেস
            </label>
            <input
              type="email"
              id="register-email"
              required
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white placeholder:text-white/30 focus:outline-none focus:border-amber-400 text-base sm:text-sm"
              placeholder="student@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="register-phone" className="block text-xs font-semibold text-white/80 mb-1.5">
              মোবাইল নম্বর
            </label>
            <input
              type="tel"
              id="register-phone"
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white placeholder:text-white/30 focus:outline-none focus:border-amber-400 text-base sm:text-sm font-mono"
              placeholder="017XXXXXXXX"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="register-password" className="block text-xs font-semibold text-white/80 mb-1.5">
              পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)
            </label>
            <input
              type="password"
              id="register-password"
              required
              minLength={6}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white placeholder:text-white/30 focus:outline-none focus:border-amber-400 text-base sm:text-sm"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          <button
            type="submit"
            className="w-full min-h-[46px] mt-2 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#D97706] text-gray-950 font-extrabold rounded-xl px-4 py-3 active:scale-[0.98] transition-all flex items-center justify-center text-sm shadow-md shadow-amber-500/20 cursor-pointer"
          >
            অ্যাকাউন্ট তৈরি করুন
          </button>
        </form>

        <p className="text-center text-xs sm:text-sm text-white/60 mt-6">
          ইতিমধ্যে অ্যাকাউন্ট আছে?{' '}
          <Link
            href={nextUrl ? `/login?next=${encodeURIComponent(nextUrl)}` : '/login'}
            className="text-amber-400 font-bold hover:underline"
            prefetch={false}
          >
            লগইন করুন
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#070707]" />}>
      <RegisterFormContent />
    </Suspense>
  );
}
