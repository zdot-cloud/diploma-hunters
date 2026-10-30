import { Sparkles } from 'lucide-react';

export const metadata = {
  title: 'গোপনীয়তা নীতি (Privacy Policy) | Diploma Hunters',
  description: 'ডিপ্লোমা হান্টার্স প্ল্যাটফর্মের স্টুডেন্ট ডাটা ও গোপনীয়তা সংরক্ষণ নীতিমালা।',
};

export default function PrivacyPage() {
  return (
    <div className="relative min-h-[75vh] bg-[#070707] text-white py-12 md:py-20 overflow-x-hidden">
      {/* Desktop celestial ambient lights */}
      <div 
        aria-hidden="true" 
        className="hidden md:block pointer-events-none absolute inset-0 -z-10" 
        style={{
          background: `radial-gradient(ellipse 60% 45% at 50% 0%, rgba(250,172,1,0.12), transparent 70%),
                       radial-gradient(ellipse 50% 35% at 90% 90%, rgba(255,255,255,0.03), transparent 60%)`
        }} 
      />

      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>ডেটা সুরক্ষা ও নিরাপত্তা</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3">
            গোপনীয়তা নীতি (Privacy Policy)
          </h1>
          <p className="text-white/40 text-xs">সর্বশেষ আপডেট: অক্টোবর ২০২৬</p>
        </div>

        <div className="bg-[#0E0E14] rounded-2xl md:rounded-3xl border border-white/[0.08] p-6 sm:p-10 shadow-sm space-y-6 text-white/70 text-xs sm:text-sm leading-relaxed">
          <section>
            <h2 className="text-base sm:text-lg font-bold text-white mb-2 text-amber-400">১. আমরা কী কী তথ্য সংগ্রহ করি</h2>
            <p>
              রেজিস্ট্রেশনের সময় শিক্ষার্থীর নাম, ইমেইল অ্যাড্রেস, ফোন নম্বর এবং পলিটেকনিক সম্পর্কিত মৌলিক তথ্য সংগ্রহ করা হয়। পাসওয়ার্ডগুলি নিরাপদভাবে ক্রিপ্টোগ্রাফিক হ্যাশ (Bcrypt) আকারে ডাটাবেজে সংরক্ষিত থাকে।
            </p>
          </section>

          <section>
            <h2 className="text-base sm:text-lg font-bold text-white mb-2 text-amber-400">২. তথ্যের ব্যবহার</h2>
            <p>
              আপনার ব্যক্তিগত তথ্য শুধুমাত্র কোর্সের অগ্রগতি ট্র্যাকিং, সার্টিফিকেট ইস্যু, নোটিফিকেশন প্রদান এবং অ্যাকাউন্টের নিরাপত্তা নিশ্চিত করার কাজে ব্যবহৃত হয়।
            </p>
          </section>

          <section>
            <h2 className="text-base sm:text-lg font-bold text-white mb-2 text-amber-400">৩. তথ্যের গোপনীয়তা ও সুরক্ষা</h2>
            <p>
              আমরা কোনো তৃতীয় পক্ষের কাছে আপনার ব্যক্তিগত তথ্য বা ফোন নম্বর বিক্রি কিংবা হস্তান্তর করি না। প্ল্যাটফর্মের সমস্ত লেনদেন ও অ্যাকাউন্টের ডাটা সুরক্ষিত প্রটোকল দ্বারা রক্ষিত।
            </p>
          </section>

          <section>
            <h2 className="text-base sm:text-lg font-bold text-white mb-2 text-amber-400">৪. যোগাযোগ</h2>
            <p>
              আপনার তথ্য সংক্রান্ত যেকোনো প্রশ্ন বা অ্যাকাউন্ট সংক্রান্ত অনুরোধের জন্য আমাদের ইমেইল করুন: <a href="mailto:support@diplomahunters.com" className="text-amber-400 font-bold hover:underline">support@diplomahunters.com</a>।
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
