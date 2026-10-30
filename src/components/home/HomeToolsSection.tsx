import Link from 'next/link';
import { 
  Calculator, 
  Bell, 
  BookOpen, 
  GraduationCap, 
  Sparkles, 
  ArrowRight, 
  FileText, 
  Award,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/ScrollReveal';

export function HomeToolsSection() {
  const tools = [
    {
      title: 'BTEB সিজিপিএ ক্যালকুলেটর',
      desc: '২০১৬ ও ২০২২ প্রবিধানের নির্ধারিত ওয়েটেজ অনুযায়ী প্রতিটি পর্বের জিপিএ দিয়ে ফাইনাল ও রানিং সিজিপিএ হিসাব করুন।',
      icon: Calculator,
      href: '/cgpa-calculator',
      badge: 'জনপ্রিয় টুল',
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
      actionText: 'সিজিপিএ হিসাব করুন',
    },
    {
      title: 'পলিটেকনিক নোটিশ বোর্ড',
      desc: 'কারিগরি শিক্ষা বোর্ডের পরীক্ষার রুটিন, ফরম পূরণ, রেজাল্ট ও সর্বশেষ অফিশিয়াল প্রজ্ঞাপন সবার আগে জানুন।',
      icon: Bell,
      href: '/notices',
      badge: 'সর্বশেষ আপডেট',
      badgeColor: 'bg-red-500/20 text-red-300 border-red-500/30',
      actionText: 'সকল নোটিশ দেখুন',
    },
    {
      title: 'বিটিইবি সিলেবাস ডিরেক্টরি',
      desc: 'কম্পিউটার, ইলেকট্রিক্যাল, সিভিল ও মেকানিক্যাল সকল টেকনোলজির ১ম থেকে ৮ম পর্বের বিষয়ভিত্তিক পূর্ণাঙ্গ সিলেবাস ও ক্রেডিট।',
      icon: GraduationCap,
      href: '/syllabus',
      badge: 'নতুন সিলেবাস',
      badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
      actionText: 'সিলেবাস এক্সপ্লোর করুন',
    },
    {
      title: 'সাফল্যের গল্প ও রিভিউ',
      desc: 'বিভিন্ন সরকারি ও বেসরকারি পলিটেকনিকের ৩.৮০+ সিজিপিএ প্রাপ্ত এবং ডুয়েট চান্সপ্রাপ্ত শিক্ষার্থীদের অভিজ্ঞতা পড়ুন।',
      icon: Award,
      href: '/testimonials',
      badge: 'কৃতী শিক্ষার্থী',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
      actionText: 'সাফল্যের গল্প পড়ুন',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#050505] border-t border-white/[0.06] relative overflow-hidden">
      {/* Ambient background glow (Desktop) */}
      <div 
        aria-hidden="true" 
        className="hidden md:block pointer-events-none absolute inset-0 -z-10" 
        style={{
          background: `radial-gradient(ellipse 55% 40% at 50% 50%, rgba(250,172,1,0.08), transparent 70%)`
        }} 
      />

      <div className="container mx-auto px-4 md:px-6 max-w-[1240px]">
        {/* Section Header */}
        <FadeInUp className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] text-white/70 text-xs font-semibold mb-4 border border-white/10 md:backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span className="uppercase tracking-wider">পলিটেকনিক স্টুডেন্ট টুলস</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4 leading-tight">
            শিক্ষার্থীদের প্রয়োজনীয় সকল রিসোর্স ও টুলস
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed text-balance">
            পড়াশোনা, সেমিস্টার হিসাব এবং কারিগরি শিক্ষা বোর্ডের সর্বশেষ তথ্য পেতে আমাদের ফ্রি টুলসগুলো ব্যবহার করুন।
          </p>
        </FadeInUp>

        {/* 4 Cards Grid with Staggered Scroll Reveal */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {tools.map((t, idx) => {
            const Icon = t.icon;
            return (
              <StaggerItem key={idx} className="h-full">
                <Link
                  href={t.href}
                  prefetch={false}
                  className="bg-[#0A121E] border border-white/10 hover:border-amber-500/40 rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 group shadow-lg h-full"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${t.badgeColor}`}>
                        {t.badge}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                      {t.title}
                    </h3>

                    <p className="text-white/60 text-xs sm:text-sm leading-relaxed mb-6">
                      {t.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-amber-400 group-hover:text-amber-300">
                    <span>{t.actionText}</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
