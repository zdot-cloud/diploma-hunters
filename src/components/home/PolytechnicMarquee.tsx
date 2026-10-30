'use client';

import { Marquee } from '@/components/magicui/marquee';
import { Sparkles, CheckCircle2 } from 'lucide-react';

const polytechnics = [
  { name: 'ঢাকা পলিটেকনিক ইনস্টিটিউট', short: 'DPI', est: '১৯৫৫', city: 'ঢাকা' },
  { name: 'চট্টগ্রাম পলিটেকনিক ইনস্টিটিউট', short: 'CPI', est: '১৯৬২', city: 'চট্টগ্রাম' },
  { name: 'রাজশাহী পলিটেকনিক ইনস্টিটিউট', short: 'RPI', est: '১৯৬৩', city: 'রাজশাহী' },
  { name: 'খুলনা পলিটেকনিক ইনস্টিটিউট', short: 'KPI', est: '১৯৬৩', city: 'খুলনা' },
  { name: 'বরিশাল পলিটেকনিক ইনস্টিটিউট', short: 'BPI', est: '১৯৬২', city: 'বরিশাল' },
  { name: 'সিলেট পলিটেকনিক ইনস্টিটিউট', short: 'SPI', est: '১৯৫৫', city: 'সিলেট' },
  { name: 'রংপুর পলিটেকনিক ইনস্টিটিউট', short: 'RngPI', est: '১৯৬৮', city: 'রংপুর' },
  { name: 'ময়মনসিংহ পলিটেকনিক ইনস্টিটিউট', short: 'MPI', est: '১৯৬৩', city: 'ময়মনসিংহ' },
  { name: 'বগুড়া পলিটেকনিক ইনস্টিটিউট', short: 'BogPI', est: '১৯৬২', city: 'বগুড়া' },
  { name: 'কুমিল্লা পলিটেকনিক ইনস্টিটিউট', short: 'CoPI', est: '১৯৬২', city: 'কুমিল্লা' },
  { name: 'দিনাজপুর পলিটেকনিক ইনস্টিটিউট', short: 'DinPI', est: '১৯৬৪', city: 'দিনাজপুর' },
  { name: 'ফেনী পলিটেকনিক ইনস্টিটিউট', short: 'FPI', est: '১৯৬৩', city: 'ফেনী' },
  { name: 'বাংলাদেশ সুইডেন পলিটেকনিক', short: 'BSPI', est: '১৯৬৩', city: 'কাপ্তাই' },
  { name: 'ঢাকা মহিলা পলিটেকনিক', short: 'DMPI', est: '১৯৮৫', city: 'ঢাকা' },
];

export function PolytechnicMarquee() {
  return (
    <section className="py-10 bg-[#070707] border-b border-white/[0.06] overflow-hidden">
      <div className="container mx-auto px-4 mb-6 text-center max-w-[1240px]">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] text-white/70 text-xs font-semibold border border-white/10 mb-2.5 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span className="uppercase tracking-wider">সারাদেশের শিক্ষার্থীদের আস্থার ঠিকানা</span>
        </div>
        <p className="text-xs sm:text-sm font-medium text-white/55">
          বাংলাদেশের সরকারি ও বেসরকারি পলিটেকনিকের শিক্ষার্থীরা শিখছে ডিপ্লোমা হান্টার্সে
        </p>
      </div>

      <div className="relative w-full">
        {/* Left and Right Fade Gradients */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#070707] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#070707] to-transparent z-10" />

        <Marquee repeat={2} pauseOnHover className="[--duration:45s] py-2 will-change-transform">
          {polytechnics.map((poly) => (
            <div
              key={poly.short}
              className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#0A121E] border border-white/[0.08] hover:border-amber-500/40 hover:shadow-[0_8px_20px_rgba(250,172,1,0.12)] transition-all cursor-default select-none shrink-0"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-gray-950 flex items-center justify-center font-black text-xs shrink-0 shadow-sm">
                {poly.short}
              </div>
              <div className="flex flex-col text-left">
                <span className="font-bengali font-bold text-white text-xs sm:text-sm whitespace-nowrap">
                  {poly.name}
                </span>
                <span className="text-[10px] text-white/45 flex items-center gap-1 font-bengali">
                  <CheckCircle2 className="w-3 h-3 text-amber-400 inline" />
                  সরকারি পলিটেকনিক • {poly.city}
                </span>
              </div>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
