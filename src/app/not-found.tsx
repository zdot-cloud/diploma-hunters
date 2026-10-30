import Link from 'next/link';
import { Sparkles, ArrowLeft, BookOpen, Home } from 'lucide-react';

export const metadata = {
  title: '৪MD৪ পেজ পাওয়া যায়নি | Diploma Hunters',
};

export default function NotFound() {
  return (
    <div className="relative min-h-[80vh] flex items-center justify-center bg-[#070707] text-white px-4 py-16 overflow-x-hidden">
      {/* Desktop celestial ambient lights */}
      <div 
        aria-hidden="true" 
        className="hidden md:block pointer-events-none absolute inset-0 -z-10" 
        style={{
          background: `radial-gradient(ellipse 50% 40% at 50% 30%, rgba(250,172,1,0.12), transparent 70%),
                       radial-gradient(ellipse 40% 30% at 80% 80%, rgba(255,255,255,0.03), transparent 60%)`
        }} 
      />

      <div className="max-w-md w-full bg-[#0A121E] border border-white/10 rounded-3xl p-8 sm:p-10 text-center shadow-2xl relative">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-6">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>ত্রুটি ৪০৪</span>
        </div>

        <h1 className="text-6xl sm:text-7xl font-black text-amber-400 font-english mb-3 tracking-tight">
          404
        </h1>

        <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
          পেজটি খুঁজে পাওয়া যায়নি
        </h2>

        <p className="text-white/60 text-xs sm:text-sm leading-relaxed mb-8">
          আপনি যে পেজটিতে প্রবেশ করতে চেয়েছেন সেটি হয়তো সরানো হয়েছে অথবা ঠিকানাটি ভুল লেখা হয়েছে।
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-[#FAAC01] text-gray-950 font-bold text-xs sm:text-sm shadow-md active:scale-95 transition-transform"
          >
            <Home className="w-4 h-4" />
            <span>হোমে ফিরুন</span>
          </Link>
          <Link
            href="/courses"
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-xs sm:text-sm transition-colors"
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>কোর্সসমূহ দেখুন</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
