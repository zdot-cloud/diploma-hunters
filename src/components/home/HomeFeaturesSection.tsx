'use client';

import { 
  MonitorPlay, 
  FileCheck, 
  MessageSquare, 
  Play, 
  Download, 
  Sparkles, 
  Clock, 
  BarChart3,
  ShieldCheck,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/ScrollReveal';

export function HomeFeaturesSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#070707] text-white relative overflow-hidden border-t border-white/[0.06]">
      
      {/* Background glow elements (Desktop Only) */}
      <div className="hidden md:block absolute top-1/4 left-1/4 w-[35rem] h-[35rem] rounded-full bg-amber-500/[0.06] blur-[130px] pointer-events-none" />
      <div className="hidden md:block absolute bottom-10 right-10 w-[30rem] h-[30rem] rounded-full bg-[#0A1C30]/[0.3] blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-[1240px]">
        
        {/* Header */}
        <FadeInUp className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] text-white/70 text-xs font-semibold border border-white/10 mb-4 md:backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span className="uppercase tracking-wider">আমাদের প্রিমিয়াম সুবিধাসমূহ</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-5 leading-[1.18]">
            কেন পলিটেকনিক শিক্ষার্থীদের সেরা পছন্দ <span className="bg-gradient-to-r from-[#ffd27a] via-[#ffffff] to-[#faac01] bg-clip-text text-transparent">ডিপ্লোমা হান্টার্স?</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed text-balance mx-auto">
            শুধু মুখস্থ নয়, কনসেপ্ট ক্লিয়ার করে বোর্ড পরীক্ষায় A+ ও ডুয়েট এডমিশনের লক্ষ্য পূরণে আমরা দিচ্ছি আধুনিক প্রযুক্তিভিত্তিক লার্নিং প্ল্যাটফর্ম।
          </p>
        </FadeInUp>

        {/* Bento Grid Layout in Card Style with Scroll Reveal */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          
          {/* Card 1: 2-Column Wide - Video Lectures & Recorded Classes */}
          <StaggerItem className="lg:col-span-2 h-full">
            <div className="relative rounded-[24px] bg-[#0A121E] border border-white/[0.08] hover:border-amber-500/40 p-6 sm:p-8 overflow-hidden group hover:shadow-[0_20px_45px_rgba(250,172,1,0.14)] transition-all duration-300 flex flex-col justify-between h-full">
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-400 flex items-center justify-center font-bold">
                    <MonitorPlay className="w-6 h-6" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
                    <Play className="w-3.5 h-3.5 fill-current text-amber-400" />
                    <span>ফুল এইচডি ভিডিও লেকচার</span>
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  অধ্যায়ভিত্তিক কনসেপ্ট-ক্লিয়ারিং এইচডি ভিডিও ক্লাস
                </h3>
                <p className="text-white/65 text-sm sm:text-base leading-relaxed max-w-xl mb-6">
                  প্রতিটি জটিল বিষয়ের পুঙ্খানুপুঙ্খ ব্যাখ্যা, গাণিতিক সমাধান ও থিওরি সহ রেকর্ডেড ক্লাস। তোমার সুবিধামতো সময়ে যেকোনো ডিভাইসে আনলিমিটেড রিভিশন করার সম্পূর্ণ সুবিধা।
                </p>
              </div>

              {/* Visual simulation inside card */}
              <div className="relative z-10 bg-black/50 rounded-2xl p-4 border border-white/10 md:backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="text-xs sm:text-sm font-semibold text-white/90">
                    জনপ্রিয় কোর্স: ম্যাথমেটিক্স-৩ ও বেসিক ইলেকট্রনিক্স
                  </span>
                </div>
                <Link 
                  href="/courses"
                  className="text-xs sm:text-sm font-bold text-amber-400 hover:text-white flex items-center gap-1 transition-colors"
                >
                  <span>সব কোর্স দেখুন</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </StaggerItem>

          {/* Card 2: 1-Column - Handnotes & Suggestions */}
          <StaggerItem className="h-full">
            <div className="relative rounded-[24px] bg-[#0A121E] border border-white/[0.08] hover:border-amber-500/40 p-6 sm:p-7 overflow-hidden group hover:shadow-[0_20px_45px_rgba(250,172,1,0.14)] transition-all duration-300 flex flex-col justify-between h-full">
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-400 flex items-center justify-center font-bold mb-4">
                  <FileCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  অধ্যায়ভিত্তিক সুপার হ্যান্ডনোট ও সাজেশন
                </h3>
                <p className="text-white/60 text-xs sm:text-sm leading-relaxed mb-4">
                  বিটিইবি বিগত ১০ বছরের বোর্ড প্রশ্ন অ্যানালাইসিস করে তৈরি ১০০% কমন প্রশ্নব্যাংক ও ডাউনলোডযোগ্য পিডিএফ নোটস।
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-amber-400 font-semibold">
                <span className="flex items-center gap-1">
                  <Download className="w-3.5 h-3.5" /> PDF অফলাইন সেভ
                </span>
                <Link href="/ebooks" className="hover:underline flex items-center gap-0.5">
                  <span>দেখুন</span> <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </StaggerItem>

          {/* Card 3: 1-Column - 24/7 Problem Solving */}
          <StaggerItem className="h-full">
            <div className="relative rounded-[24px] bg-[#0A121E] border border-white/[0.08] hover:border-amber-500/40 p-6 sm:p-7 overflow-hidden group hover:shadow-[0_20px_45px_rgba(250,172,1,0.14)] transition-all duration-300 flex flex-col justify-between h-full">
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center font-bold mb-4">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  ২৪/৭ প্রাইভেট ডাউট সলভ ও ডিসকাশন
                </h3>
                <p className="text-white/60 text-xs sm:text-sm leading-relaxed mb-4">
                  পড়ার সময় আটকে গেলে শিক্ষক ও সিনিয়র মেন্টরদের সাথে সরাসরি আলোচনার জন্য প্রাইভেট সাপোর্ট ফোরাম।
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-emerald-400 font-semibold">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>গড় উত্তর সময়: ১৫ মিনিটের মধ্যে</span>
              </div>
            </div>
          </StaggerItem>

          {/* Card 4: 2-Column Wide - Model Tests & DUET Preparation */}
          <StaggerItem className="lg:col-span-2 h-full">
            <div className="relative rounded-[24px] bg-[#0A121E] border border-white/[0.08] hover:border-amber-500/40 p-6 sm:p-8 overflow-hidden group hover:shadow-[0_20px_45px_rgba(250,172,1,0.14)] transition-all duration-300 flex flex-col justify-between h-full">
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center font-bold">
                    <BarChart3 className="w-6 h-6" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-500/30">
                    <Clock className="w-3.5 h-3.5" />
                    <span>টাইমার ভিত্তিক অনলাইন এক্সাম</span>
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  অধ্যায়ভিত্তিক কুইজ, মডেল টেস্ট ও মেধাতালিকা
                </h3>
                <p className="text-white/65 text-sm sm:text-base leading-relaxed max-w-xl mb-6">
                  প্রতিটি অধ্যায় শেষে কুইজ এবং সেমিস্টার ফাইনালের পূর্বে বাস্তব পরীক্ষার অনুরূপ পূর্ণাঙ্গ মডেল টেস্ট দিয়ে নিজের প্রস্তুতি যাচাই ও সারাদেশে পজিশন জানুন।
                </p>
              </div>

              <div className="relative z-10 bg-black/50 rounded-2xl p-4 border border-white/10 md:backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-white/90">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>নেগেটিভ মার্কিং ও তাৎক্ষণিক পূর্ণাঙ্গ রেজাল্ট শিট</span>
                </div>
                <Link 
                  href="/exams"
                  className="text-xs sm:text-sm font-bold text-amber-400 hover:text-white flex items-center gap-1 transition-colors"
                >
                  <span>পরীক্ষাসমূহ দেখুন</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </StaggerItem>

        </StaggerContainer>

      </div>
    </section>
  );
}
