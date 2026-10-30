import Link from "next/link";
import { HeroSection } from "@/components/home/HeroSection";
import { PolytechnicMarquee } from "@/components/home/PolytechnicMarquee";
import { FeaturedCourses } from "@/components/home/FeaturedCourses";
import { HomeBooksSection } from "@/components/home/HomeBooksSection";
import { HomeFeaturesSection } from "@/components/home/HomeFeaturesSection";
import { HomeToolsSection } from "@/components/home/HomeToolsSection";
import { HomeCommunitySection } from "@/components/home/HomeCommunitySection";
import { HomeFAQ } from "@/components/home/HomeFAQ";
import { FadeInUp, StaggerContainer, StaggerItem } from "@/components/ui/ScrollReveal";
import { BookOpen, Sparkles, ArrowRight, Laptop, Zap, Building2, Wrench, GraduationCap } from "lucide-react";
import { prisma } from "@/lib/db";

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [categories, siteSettings, faqs] = await Promise.all([
    prisma.category.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' },
      include: {
        _count: {
          select: { courses: true }
        }
      }
    }),
    prisma.siteSetting.findMany(),
    prisma.fAQ.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' },
      take: 8,
    }),
  ]);

  const settingsMap: Record<string, string> = {};
  siteSettings.forEach((s) => {
    settingsMap[s.key] = s.value;
  });

  // Helper for Category icons
  const getCategoryIcon = (name: string) => {
    if (name.includes('কম্পিউটার')) return <Laptop className="w-5 h-5 text-cyan-400" />;
    if (name.includes('ইলেকট্রিক্যাল')) return <Zap className="w-5 h-5 text-amber-400" />;
    if (name.includes('সিভিল')) return <Building2 className="w-5 h-5 text-emerald-400" />;
    if (name.includes('মেকানিক্যাল')) return <Wrench className="w-5 h-5 text-indigo-400" />;
    if (name.includes('ডুয়েট')) return <GraduationCap className="w-5 h-5 text-amber-400" />;
    return <BookOpen className="w-5 h-5 text-amber-400" />;
  };

  return (
    <>
      {/* 1. Hero Section (Rifat Celestial Arched Glow & Metrics) */}
      <HeroSection settings={settingsMap} />
      
      {/* 2. Polytechnic Institutes Trust Marquee */}
      <PolytechnicMarquee />

      {/* 3. BTEB Categories & Departments (Dark Cards) */}
      {categories.length > 0 && (
        <section className="py-16 sm:py-24 bg-[#070707] border-y border-white/[0.06]">
          <div className="container mx-auto px-4 md:px-6 max-w-[1240px]">
            <FadeInUp className="text-center mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] text-white/70 text-xs font-semibold mb-4 border border-white/10 md:backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span className="uppercase tracking-wider">ডিপ্লোমা সেমিস্টার ও টেকনোলজি</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4 leading-tight">
                বিভাগ ও সেমিস্টার অনুযায়ী কোর্স এক্সপ্লোর করুন
              </h2>
              <p className="text-white/60 max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-balance">
                আপনার ডিপার্টমেন্ট ও সেমিস্টার নির্বাচন করে প্রয়োজনীয় সকল বিষয়ের ভিডিও লেকচার ও সিলেবাস প্রস্তুতি নিন।
              </p>
            </FadeInUp>
            
            <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-5">
              {categories.map((cat) => (
                <StaggerItem key={cat.id}>
                  <Link
                    href={`/courses?category=${cat.id}`}
                    className="p-3.5 sm:p-5 md:p-6 rounded-2xl border border-white/[0.08] bg-[#0A121E] hover:bg-[#0E1828] hover:border-amber-500/40 md:hover:shadow-[0_12px_28px_rgba(250,172,1,0.14)] md:hover:-translate-y-1 transition-all duration-300 cursor-pointer group text-center flex flex-col items-center justify-between gap-2.5 sm:gap-3 h-full"
                    prefetch={false}
                  >
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 group-hover:border-amber-500/40">
                      {getCategoryIcon(cat.name)}
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-xs sm:text-base group-hover:text-amber-400 transition-colors mb-1 line-clamp-1">
                        {cat.name}
                      </h3>
                      <span className="inline-block text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded-full bg-white/[0.05] text-white/60 group-hover:bg-amber-500/10 group-hover:text-amber-300 transition-colors">
                        {cat._count.courses} টি কোর্স
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* 5. Featured Courses Section */}
      <FeaturedCourses />

      {/* 6. Our Books & Handnotes */}
      <HomeBooksSection />

      {/* 7. Why Choose Us (Bento Grid) */}
      <HomeFeaturesSection />

      {/* 7.5. Polytechnic Student Tools & Academic Resources */}
      <HomeToolsSection />

      {/* 8. Frequently Asked Questions (FAQ) */}
      <HomeFAQ faqs={faqs} />

      {/* 9. High-Converting Call-To-Action Banner */}
      <section className="w-full flex flex-col items-center mx-auto px-4 py-8 md:px-6 md:py-12 lg:py-14">
        <FadeInUp className="w-full max-w-[1240px] overflow-hidden rounded-[24px] sm:rounded-[28px] md:rounded-[32px] border border-white/[0.09] bg-[#070D18] p-5 sm:p-10 md:p-16 text-center relative shadow-xl">
          {/* Radial Mesh (Desktop Only for GPU optimization) */}
          <div 
            aria-hidden="true" 
            className="hidden md:block pointer-events-none absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(250,172,1,0.16), transparent 70%), linear-gradient(180deg, #070D18 0%, #050A14 100%)'
            }}
          />

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-white/70 text-xs font-semibold mb-6">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>আজই প্রস্তুতি শুরু করো</span>
            </div>

            <h2 className="font-bengali text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
              এখন আর মুখস্থ নয়, বরং বুঝে বুঝে আত্মবিশ্বাসের সাথে এগিয়ে যাওয়ার সময়!
            </h2>

            <p className="font-bengali text-sm sm:text-base text-white/60 mb-8 max-w-xl leading-relaxed">
              প্রতিদিন নতুন কিছু শিখে এগিয়ে যান সফলতার পথে। ফ্রি একাউন্ট খুলে ফ্রিতে ক্লাস দেখা শুরু করুন অথবা আপনার পছন্দের কোর্সে যুক্ত হন।
            </p>

            <Link href="/courses" prefetch={false} className="btn-rifat-primary group">
              <span aria-hidden="true" className="btn-rifat-primary-border" />
              <span className="btn-rifat-primary-inner">
                <span>শেখা শুরু করুন</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </FadeInUp>
      </section>

      {/* 10. Social Community & Helpline Support (Rifat Section 8) */}
      <HomeCommunitySection settings={settingsMap} />
    </>
  );
}
