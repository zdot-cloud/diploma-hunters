import { Sparkles } from 'lucide-react';

export const metadata = {
  title: 'ব্যবহারের শর্তাবলী (Terms of Service) | Diploma Hunters',
  description: 'ডিপ্লোমা হান্টার্স প্ল্যাটফর্মের ব্যবহারের নিয়ম ও শর্তাবলী।',
};

export default function TermsPage() {
  return (
    <div className="relative min-h-[75vh] bg-[#070707] text-white py-12 md:py-20 overflow-x-hidden">
      {/* Desktop celestial ambient lights */}
      <div 
        aria-hidden="true" 
        className="hidden md:block pointer-events-none absolute inset-0 -z-10" 
        style={{
          background: `radial-gradient(ellipse 60% 45% at 50% 0%, rgba(250,172,1,0.12), transparent 70%),
                       radial-gradient(ellipse 50% 35% at 10% 90%, rgba(255,255,255,0.03), transparent 60%)`
        }} 
      />

      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>আইনি নীতিমালা</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3">
            ব্যবহারের শর্তাবলী (Terms of Service)
          </h1>
          <p className="text-white/40 text-xs">সর্বশেষ আপডেট: অক্টোবর ২০২৬</p>
        </div>

        <div className="bg-[#0E0E14] rounded-2xl md:rounded-3xl border border-white/[0.08] p-6 sm:p-10 shadow-sm space-y-6 text-white/70 text-xs sm:text-sm leading-relaxed">
          <section>
            <h2 className="text-base sm:text-lg font-bold text-white mb-2 text-amber-400">১. সাধারণ পরিচিতি ও একাউন্ট তৈরি</h2>
            <p>
              ডিপ্লোমা হান্টার্স (Diploma Hunters) একটি পলিটেকনিক শিক্ষা বিষয়ক অনলাইন কোর্স ও রিসোর্স প্ল্যাটফর্ম। আমাদের প্ল্যাটফর্মে যেকোনো কোর্স বা রিসোর্স ব্যবহার করতে আপনাকে একটি সক্রিয় একাউন্ট রেজিস্টার করতে হবে এবং সঠিক তথ্য প্রদান করতে হবে।
            </p>
          </section>

          <section>
            <h2 className="text-base sm:text-lg font-bold text-white mb-2 text-amber-400">২. কোর্স এক্সেস ও কপিরাইট</h2>
            <p>
              কোর্সের সকল ভিডিও লেকচার, সুপার হ্যান্ডনোট, কুইজ এবং স্টাডি ম্যাটেরিয়াল ডিপ্লোমা হান্টার্সের নিজস্ব সম্পত্তি। কোর্স ম্যাটেরিয়াল অন্য কারো সাথে শেয়ার করা, বাণিজ্যিক উদ্দেশ্যে পুনঃবিক্রি করা বা কোনো মাধ্যমে আপলোড করা সম্পূর্ণভাবে নিষিদ্ধ।
            </p>
          </section>

          <section>
            <h2 className="text-base sm:text-lg font-bold text-white mb-2 text-amber-400">৩. পেমেন্ট ও এনরোলমেন্ট</h2>
            <p>
              ম্যানুয়াল পেমেন্ট (বিকাশ, নগদ, রকেট) এর মাধ্যমে ফি পরিশোধ করে ট্রানজেকশন আইডি প্রদান করার পর অ্যাডমিন ভেরিফাই করে কোর্সের এক্সেস প্রদান করবেন। অসত্য বা ভুল ট্রানজেকশন আইডি প্রদান করলে একাউন্ট সাময়িকভাবে স্থগিত হতে পারে।
            </p>
          </section>

          <section>
            <h2 className="text-base sm:text-lg font-bold text-white mb-2 text-amber-400">৪. রিফান্ড পলিসি</h2>
            <p>
              ডিজিটাল কন্টেন্ট ও ভিডিও লেকচারের প্রকৃতির কারণে কোর্স আনলক হওয়ার পর সাধারণত ফি অফেরতযোগ্য। তবে কোনো প্রযুক্তিগত বা প্ল্যাটফর্মজনিত সমস্যার ক্ষেত্রে ২৪ ঘণ্টার মধ্যে আমাদের সাপোর্টে যোগাযোগ করলে বিবেচনা করা হবে।
            </p>
          </section>

          <section>
            <h2 className="text-base sm:text-lg font-bold text-white mb-2 text-amber-400">৫. সার্টিফিকেট প্রদান</h2>
            <p>
              কোর্সের ১০০% লেকচার সম্পন্ন করার পর স্বয়ংক্রিয়ভাবে একটি ভেরিফায়েবল সার্টিফিকেট ইস্যু করা হবে। প্রতিটি সার্টিফিকেটের একটি ইউনিক ট্র্যাকিং নম্বর থাকবে যা পাবলিকলি ভেরিফাই করা যাবে।
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
