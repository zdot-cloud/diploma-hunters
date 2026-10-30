'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application Error:', error);
  }, [error]);

  return (
    <div className="relative min-h-[80vh] flex items-center justify-center bg-[#070707] text-white px-4 py-16 overflow-x-hidden">
      <div className="max-w-md w-full bg-[#0A121E] border border-white/10 rounded-3xl p-8 sm:p-10 text-center shadow-2xl">
        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-7 h-7" />
        </div>

        <h1 className="text-xl sm:text-2xl font-bold text-white mb-2">
          কিছু একটা অপ্রত্যাশিত সমস্যা হয়েছে!
        </h1>

        <p className="text-white/60 text-xs sm:text-sm leading-relaxed mb-6">
          পেজটি লোড করার সময় সাময়িক ত্রুটি দেখা দিয়েছে। নিচের বোতামে চাপ দিয়ে পুনরায় চেষ্টা করুন।
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-[#FAAC01] text-gray-950 font-bold text-xs sm:text-sm shadow-md active:scale-95 transition-transform cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>পুনরায় চেষ্টা করুন</span>
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-xs sm:text-sm transition-colors"
          >
            <Home className="w-4 h-4 text-amber-400" />
            <span>হোমে ফিরুন</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
