import { Sparkles, Calculator, HelpCircle } from 'lucide-react';
import { CgpaCalculatorClient } from '@/components/calculator/CgpaCalculatorClient';

export const metadata = {
  title: 'BTEB ডিপ্লোমা সিজিপিএ ক্যালকুলেটর | Diploma Hunters',
  description: 'বাংলাদেশ কারিগরি শিক্ষা বোর্ডের (BTEB) ডিপ্লোমা ইন ইঞ্জিনিয়ারিং ২০১৬ ও ২০২২ প্রবিধান অনুযায়ী নিখুঁত CGPA ও গ্রেড ক্যালকুলেটর।',
};

export default function CgpaCalculatorPage() {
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
            ডিপ্লোমা ইন ইঞ্জিনিয়ারিং সিজিপিএ ক্যালকুলেটর
          </h1>

          <p className="text-white/60 max-w-2xl mx-auto text-xs sm:text-sm md:text-base leading-relaxed px-2">
            BTEB ২০১৬ ও ২০২২ প্রবিধানের নির্ধারিত ওয়েটেজ অনুযায়ী প্রতিটি পর্বের জিপিএ প্রদান করে আপনার চূড়ান্ত ও রানিং সিজিপিএ তাৎক্ষণিকভাবে জানুন।
          </p>
        </div>

        {/* Client Calculator Component */}
        <CgpaCalculatorClient />

        {/* Educational Note */}
        <div className="mt-12 p-6 rounded-2xl bg-[#0A121E] border border-white/10 text-xs sm:text-sm text-white/60 flex items-start gap-3">
          <HelpCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-white">হিসাব নিয়মাবলী:</strong> বিটিইবি নিয়ম অনুযায়ী ১ম, ২য় ও ৩য় পর্বের প্রতিটির ওয়েটেজ ৫% (মোট ১৫%), ৪র্থ পর্ব ১০%, ৫ম পর্ব ১৫%, ৬ষ্ঠ পর্ব ২০%, ৭ম পর্ব ২৫% এবং ৮ম পর্ব (ইন্টার্নশিপ) ১৫% গণনা করা হয়। আংশিক পর্বে আপনি যতগুলো পর্বের রেজাল্ট দেবেন, তার ওপর ভিত্তি করে আপনার চলতি গড় সিজিপিএ স্বয়ংক্রিয়ভাবে প্রদর্শিত হবে।
          </p>
        </div>
      </div>
    </div>
  );
}
