import { Sparkles } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'ইন্সট্রাক্টরবৃন্দ | Diploma Hunters',
  description: 'ডিপ্লোমা ইন ইঞ্জিনিয়ারিং ও ডুয়েট এডমিশনের অভিজ্ঞ শিক্ষক ও মেন্টরদের পরিচিতি।',
};

export default function InstructorsPage() {
  const instructors = [
    {
      name: 'Engr. Rakibul Hasan',
      role: 'প্রধান প্রশিক্ষক (কম্পিউটার টেকনোলজি)',
      dept: 'কম্পিউটার সায়েন্স ও আইটি',
      experience: '৮+ বছরের শিক্ষকতা অভিজ্ঞতা',
      bio: 'সিনিয়র সফটওয়্যার আর্কিটেক্ট ও ডিপ্লোমা শিক্ষার্থীদের পাইথন, সি প্রোগ্রামিং এবং ডাটা স্ট্রাকচার মেন্টর।',
      initial: 'R',
    },
    {
      name: 'Engr. Tanvir Ahmed',
      role: 'সিনিয়র লেকচারার (সিভিল টেকনোলজি)',
      dept: 'সিভিল ইঞ্জিনিয়ারিং ও সার্ভেয়িং',
      experience: '১০+ বছরের শিক্ষকতা অভিজ্ঞতা',
      bio: 'ডিপ্লোমা ও ডুয়েট এডমিশন শিক্ষার্থীদের স্ট্রাকচারাল মেকানিক্স, হাইড্রোলিক্স ও এস্টিমেটিং স্পেশালিস্ট।',
      initial: 'T',
    },
    {
      name: 'Engr. Mahmudul Karim',
      role: 'এক্সপার্ট মেন্টর (ইলেকট্রিক্যাল টেকনোলজি)',
      dept: 'ইলেকট্রিক্যাল সার্কিট ও মেশিনারি',
      experience: '৭+ বছরের শিক্ষকতা অভিজ্ঞতা',
      bio: 'বেসিক ইলেকট্রিসিটি, এসি/ডিসি মেশিনারি, পাওয়ার সিস্টেম এবং বিটিইবি গাণিতিক সমাধান স্পেশালিস্ট।',
      initial: 'M',
    },
  ];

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

      <div className="container mx-auto px-4 text-center max-w-5xl">
        {/* Header */}
        <div className="text-center mb-10 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>অভিজ্ঞ শিক্ষক মণ্ডলী</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            আমাদের সেরা শিক্ষক ও মেন্টরবৃন্দ
          </h1>

          <p className="text-white/60 max-w-xl mx-auto text-xs sm:text-sm md:text-base leading-relaxed px-2">
            পলিটেকনিকের বোর্ড সিলেবাস ও বাস্তব ইঞ্জিনিয়ারিং প্রজেক্টের সমন্বয়ে আপনাকে গাইড করবেন দেশের শীর্ষ প্রকৌশলী ও শিক্ষকগণ।
          </p>
        </div>
        
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {instructors.map((ins, i) => (
            <div 
              key={i} 
              className="bg-[#0E0E14] rounded-2xl md:rounded-3xl border border-white/[0.08] p-6 sm:p-7 text-center shadow-sm hover:border-amber-500/40 md:hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-amber-500 to-[#FAAC01] text-gray-950 font-black text-2xl flex items-center justify-center mx-auto mb-5 shadow-lg shadow-amber-500/20 md:group-hover:scale-105 transition-transform">
                  {ins.initial}
                </div>
                
                <h3 className="font-extrabold text-lg text-white mb-1 group-hover:text-amber-400 transition-colors">
                  {ins.name}
                </h3>
                
                <p className="text-amber-400 text-xs sm:text-sm font-semibold mb-2">
                  {ins.role}
                </p>

                <span className="inline-block text-[11px] font-semibold text-white/70 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-md mb-4">
                  {ins.experience}
                </span>

                <p className="text-white/60 text-xs sm:text-sm leading-relaxed mb-6">
                  {ins.bio}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.08]">
                <Link
                  href="/courses"
                  className="min-h-[44px] w-full inline-flex items-center justify-center py-2.5 rounded-xl bg-white/5 hover:bg-gradient-to-r hover:from-[#FAAC01] hover:to-[#F59E0B] hover:text-gray-950 text-white text-xs sm:text-sm font-bold border border-white/10 hover:border-transparent transition-all touch-manipulation active:scale-[0.98]"
                  prefetch={false}
                >
                  কোর্সসমূহ দেখুন
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
