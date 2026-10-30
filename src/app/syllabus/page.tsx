import { Sparkles, BookOpen } from 'lucide-react';
import { SyllabusClient } from '@/components/syllabus/SyllabusClient';

export const metadata = {
  title: 'বিটিইবি সিলেবাস ও সাবজেক্ট গাইড | Diploma Hunters',
  description: 'বাংলাদেশ কারিগরি শিক্ষা বোর্ডের ডিপ্লোমা ইন ইঞ্জিনিয়ারিং সকল ডিপার্টমেন্ট ও সেমিস্টারের বিষয়ভিত্তিক পূর্ণাঙ্গ সিলেবাস ও ক্রেডিট তথ্য।',
};

export default function SyllabusPage() {
  return (
    <div className="relative min-h-[85vh] bg-[#070707] text-white py-10 sm:py-16 md:py-20 overflow-x-hidden">
      {/* Desktop celestial ambient lights */}
      <div 
        aria-hidden="true" 
        className="hidden md:block pointer-events-none absolute inset-0 -z-10" 
        style={{
          background: `radial-gradient(ellipse 60% 45% at 50% 0%, rgba(250,172,1,0.12), transparent 70%),
                       radial-gradient(ellipse 50% 35% at 90% 90%, rgba(255,255,255,0.03), transparent 60%)`
        }} 
      />

      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>বাংলাদেশ কারিগরি শিক্ষা বোর্ড</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            ডিপ্লোমা ইন ইঞ্জিনিয়ারিং সিলেবাস ডিরেক্টরি
          </h1>

          <p className="text-white/60 max-w-2xl mx-auto text-xs sm:text-sm md:text-base leading-relaxed px-2">
            কম্পিউটার, ইলেকট্রিক্যাল, সিভিল ও মেকানিক্যাল টেকনোলজির ১ম থেকে ৮ম পর্বের বিষয়ভিত্তিক পূর্ণাঙ্গ সিলেবাস ও মার্কস ডিস্ট্রিবিউশন।
          </p>
        </div>

        {/* Syllabus Client Component */}
        <SyllabusClient />
      </div>
    </div>
  );
}
