import Link from 'next/link';
import { 
  Sparkles, 
  Target, 
  Eye, 
  Award, 
  Users, 
  BookOpen, 
  GraduationCap, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Building2,
  HeartHandshake
} from 'lucide-react';

export const metadata = {
  title: 'আমাদের সম্পর্কে | Diploma Hunters',
  description: 'ডিপ্লোমা হান্টার্স — বাংলাদেশের পলিটেকনিক শিক্ষার্থীদের জন্য আধুনিক, মানসম্মত ও নির্ভরযোগ্য অনলাইন লার্নিং প্ল্যাটফর্ম।',
};

export default function AboutPage() {
  const stats = [
    { label: 'সক্রিয় শিক্ষার্থী', value: '৫০,০০০+', icon: Users },
    { label: 'পলিটেকনিক ইনস্টিটিউট', value: '৮৫+', icon: Building2 },
    { label: 'ভিডিও ক্লাস ও লেকচার', value: '১,২০০+', icon: BookOpen },
    { label: 'বোর্ড পাশের হার', value: '৯৮%', icon: Award },
  ];

  const values = [
    {
      title: 'কনসেপ্ট ক্লিয়ারিং ক্লাস',
      description: 'মুখস্থ নয়, বরং ইঞ্জিনিয়ারিংয়ের জটিল বিষয়গুলো অ্যানিমেশন ও ব্যবহারিক উদাহরণের মাধ্যমে সহজ বাংলায় বুঝিয়ে দেওয়া হয়।',
      icon: Zap,
    },
    {
      title: 'বোর্ড সিলেবাস ও সাজেশন',
      description: 'বিটিইবির নতুন সিলেবাস অনুযায়ী অধ্যায়ভিত্তিক সুপার হ্যান্ডনোট, বিগত ৫ বছরের সমাধান ও ১০০% কার্যকরী সাজেশন।',
      icon: ShieldCheck,
    },
    {
      title: 'ডুয়েট এডমিশন ভিত্তি',
      description: 'সেমিস্টার চলাকালীন এমনভাবে বিষয়গুলো প্রস্তুত করা হয় যাতে পরবর্তীতে ডুয়েট ভর্তি ও সরকারি চাকরির প্রস্তুতি সহজ হয়।',
      icon: GraduationCap,
    },
    {
      title: '২৪/৭ ডেডিকেটেড সাপোর্ট',
      description: 'যেকোনো গাণিতিক সমস্যা বা পড়াশোনার ডাউট সলভের জন্য রয়েছে অভিজ্ঞ ইঞ্জিনিয়ারদের সরাসরি হেল্পলাইন ও গ্রুপ সাপোর্ট।',
      icon: HeartHandshake,
    },
  ];

  return (
    <div className="relative min-h-[85vh] bg-[#070707] text-white py-12 md:py-20 overflow-x-hidden">
      {/* Desktop celestial ambient lights */}
      <div 
        aria-hidden="true" 
        className="hidden md:block pointer-events-none absolute inset-0 -z-10" 
        style={{
          background: `radial-gradient(ellipse 65% 50% at 50% 0%, rgba(250,172,1,0.12), transparent 70%),
                       radial-gradient(ellipse 50% 35% at 90% 90%, rgba(255,255,255,0.03), transparent 60%)`
        }} 
      />

      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-12 md:mb-18">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>আমাদের পরিচিতি</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-white tracking-tight mb-4 leading-tight">
            পলিটেকনিক শিক্ষার্থীদের সেরা ভবিষ্যতের সাথী
          </h1>

          <p className="text-white/60 max-w-2xl mx-auto text-xs sm:text-sm md:text-base leading-relaxed px-2">
            Diploma Hunters প্রতিষ্ঠিত হয়েছে বাংলাদেশের ডিপ্লোমা ইন ইঞ্জিনিয়ারিং শিক্ষার্থীদের একাডেমিক উৎকর্ষতা অর্জন এবং ক্যারিয়ারের সর্বোচ্চ উচ্চতায় পৌঁছানোর অঙ্গীকার নিয়ে।
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 mb-14 md:mb-20">
          {stats.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div 
                key={idx} 
                className="bg-[#0A121E] border border-white/10 rounded-2xl p-5 text-center flex flex-col items-center justify-center hover:border-amber-500/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-2xl sm:text-3xl font-black text-white font-english mb-1">
                  {s.value}
                </span>
                <span className="text-xs text-white/60 font-medium">
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Mission & Vision Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14 md:mb-20">
          <div className="bg-[#0A121E] border border-white/10 rounded-3xl p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-5">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">আমাদের মিশন (Our Mission)</h2>
              <p className="text-white/70 text-sm md:text-base leading-relaxed">
                বাংলাদেশের প্রতিটি পলিটেকনিক শিক্ষার্থীর কাছে আন্তর্জাতিক মানের কারিগরি শিক্ষা সহজে এবং সাশ্রয়ী খরচে পৌঁছে দেওয়া। শিক্ষার্থীদের সেমিস্টার পরীক্ষায় সর্বোচ্চ রেজাল্ট ও বাস্তবমুখী প্রজেক্টের মাধ্যমে সফল উপ-সহকারী প্রকৌশলী হিসেবে গড়ে তোলা।
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-amber-400/90 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>প্রযুক্তিভিত্তিক মানসম্মত পাঠদান</span>
            </div>
          </div>

          <div className="bg-[#0A121E] border border-white/10 rounded-3xl p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-5">
                <Eye className="w-6 h-6" />
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">আমাদের ভিশন (Our Vision)</h2>
              <p className="text-white/70 text-sm md:text-base leading-relaxed">
                দেশের প্রকৌশল শিক্ষার শীর্ষস্থান অধিকার করে প্রতিভাবান ডিপ্লোমা ইঞ্জিনিয়ার তৈরি করা, যারা দেশি ও আন্তর্জাতিক কর্মক্ষেত্রে নেতৃত্ব দেবে এবং কারিগরি দক্ষতায় বাংলাদেশকে আরও এক ধাপ এগিয়ে নিয়ে যাবে।
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-emerald-400/90 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>দক্ষ বাংলাদেশ বিনির্মাণে অঙ্গিকারবদ্ধ</span>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-14 md:mb-20">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3">কেন ডিপ্লোমা হান্টার্স শিক্ষার্থীদের প্রথম পছন্দ?</h2>
            <p className="text-white/60 text-xs sm:text-sm max-w-xl mx-auto">
              আমাদের প্রতিটি ফিচার তৈরি করা হয়েছে পলিটেকনিক শিক্ষার্থীদের বাস্তব চাহিদা ও সেমিস্টার চ্যালেঞ্জ মাথায় রেখে।
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="p-6 rounded-2xl bg-[#0A121E] border border-white/10 hover:border-amber-500/40 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{v.title}</h3>
                  <p className="text-white/60 text-xs sm:text-sm leading-relaxed">{v.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to action */}
        <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-[#0E1828] to-[#0A121E] p-8 md:p-12 text-center flex flex-col items-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-3">
            আজই শুরু হোক আপনার আত্মবিশ্বাসী প্রস্তুতি
          </h2>
          <p className="text-white/60 text-xs sm:text-sm max-w-lg mb-6">
            আপনার ডিপার্টমেন্ট ও সেমিস্টার অনুযায়ী কোর্স নির্বাচন করুন এবং ফ্রি ডেমো ক্লাস দেখে নিশ্চিন্তে এনরোল করুন।
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link 
              href="/courses" 
              prefetch={false}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-[#FAAC01] text-gray-950 font-bold text-sm hover:scale-105 transition-transform"
            >
              <span>কোর্সসমূহ দেখুন</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link 
              href="/contact" 
              prefetch={false}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white font-bold text-sm hover:bg-white/10 transition-colors"
            >
              <span>আমাদের সাথে কথা বলুন</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
