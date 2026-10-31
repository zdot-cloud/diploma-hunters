'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Play, Star, Users, BookOpen, Sparkles, GraduationCap, X } from 'lucide-react';
import { FadeInUp } from '@/components/ui/ScrollReveal';

interface HeroSectionProps {
  settings?: Record<string, string>;
}

export function HeroSection({ settings }: HeroSectionProps) {
  const [showVideoModal, setShowVideoModal] = useState(false);
  const guideVideoId = settings?.guide_video_id || "BAFMXDA17tk";

  return (
    <>
      <section className="relative isolate w-full overflow-hidden bg-[#070707] pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28">
        {/* Background Celestial Mesh & Radial Lights */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-[#070707]">
          {/* Top Elliptical Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_42%_at_50%_-5%,rgba(255,255,255,0.06),transparent_67%)]" />
          
          {/* Arched Celestial Ring (Desktop Only) */}
          <div 
            className="hidden md:block absolute left-1/2 top-[-25%] h-[520px] w-[min(1000px,105vw)] -translate-x-1/2 rounded-[50%] border border-white/[0.06] opacity-60 blur-[1px]" 
            style={{
              boxShadow: '0 40px 100px rgba(250,172,1,0.15), inset 0 -20px 70px rgba(255,255,255,0.02)'
            }}
          />

          {/* Golden Radial Center Glow (Desktop Rich, Mobile Static Soft Radial) */}
          <div 
            className="hidden md:block absolute left-1/2 top-[6%] h-[340px] w-[min(720px,88vw)] -translate-x-1/2 rounded-full blur-[110px] opacity-60" 
            style={{
              background: 'radial-gradient(ellipse, rgba(250,172,1,0.18), transparent 68%)'
            }}
          />

          {/* Mobile Lightweight Soft Glow */}
          <div className="md:hidden absolute left-1/2 top-4 h-52 w-72 -translate-x-1/2 rounded-full bg-amber-500/[0.08]" />

          {/* Ambient Corner Blooms (Desktop Only) */}
          <div className="hidden md:block absolute left-[-10%] top-[30%] h-80 w-80 rounded-full bg-[#0A1C30]/40 blur-[120px]" />
          <div className="hidden md:block absolute right-[-10%] top-[35%] h-72 w-72 rounded-full bg-amber-500/[0.08] blur-[110px]" />

          {/* Starlight Grid Mesh (Desktop Only) */}
          <div 
            className="hidden md:block absolute inset-0 opacity-[0.025]" 
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.55) 1px, transparent 1px)',
              backgroundSize: '72px 72px',
              maskImage: 'linear-gradient(to bottom, black 0%, transparent 75%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 75%)'
            }}
          />

          {/* Bottom Gradient Fade */}
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#070707] to-transparent" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 mx-auto max-w-[1240px] px-4 md:px-6">
          
          {/* Main Hero Center Column */}
          <div className="relative z-20 mx-auto flex max-w-[820px] flex-col items-center text-center">
            
            {/* Sparkles Pill Badge */}
            <FadeInUp delay={0.05} yOffset={16}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.035] px-4 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,.06)] backdrop-blur-xl">
                <Sparkles className="h-4 w-4 text-amber-400" />
                <span className="font-bengali text-xs md:text-sm font-medium text-white/75">
                  স্মার্ট প্রস্তুতি, আত্মবিশ্বাসী ভবিষ্যৎ
                </span>
              </div>
            </FadeInUp>

            {/* Headline with Gold/White Gradient */}
            <FadeInUp delay={0.12} yOffset={20}>
              <h1 className="font-bengali text-[32px] sm:text-[44px] md:text-[54px] lg:text-[62px] font-bold leading-[1.18] tracking-[-0.025em] text-white">
                শেখার প্রতিটি ধাপ হোক<br />
                <span className="bg-gradient-to-r from-[#ffd27a] via-[#ffffff] to-[#faac01] bg-clip-text text-transparent">
                  স্বপ্নপূরণের শুরু
                </span>
              </h1>
            </FadeInUp>

            {/* Subtitle */}
            <FadeInUp delay={0.18} yOffset={20}>
              <p className="mt-5 max-w-[620px] font-bengali text-sm md:text-base font-normal leading-[1.8] text-white/60">
                BTEB ডিপ্লোমা ইঞ্জিনিয়ারিং ও ডুয়েট এডমিশন—কনসেপ্ট-ভিত্তিক ভিডিও লেকচার, অধ্যায়ভিত্তিক সুপার হ্যান্ডনোট এবং অভিজ্ঞ শিক্ষকদের সার্বক্ষণিক গাইডলাইনে সম্পূর্ণ প্রস্তুতি নাও এক প্ল্যাটফর্মে।
              </p>
            </FadeInUp>

            {/* Dual Conic Action Buttons */}
            <FadeInUp delay={0.24} yOffset={20}>
              <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4 px-2 sm:px-0">
                
                {/* Primary: শিখা শুরু করুন */}
                <Link 
                  href="/courses" 
                  prefetch={false}
                  className="btn-rifat-primary group w-full max-w-[280px] sm:w-auto justify-center"
                >
                  <span aria-hidden="true" className="btn-rifat-primary-border" />
                  <span className="btn-rifat-primary-inner">
                    <span aria-hidden="true" className="absolute inset-x-4 top-px h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                    <span>শেখা শুরু করুন</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>

                {/* Secondary: ভর্তি হওয়ার নিয়ম (Video Modal) */}
                <button
                  type="button"
                  onClick={() => setShowVideoModal(true)}
                  className="btn-rifat-dark group w-full max-w-[280px] sm:w-auto justify-center"
                >
                  <span aria-hidden="true" className="btn-rifat-dark-border" />
                  <span className="btn-rifat-dark-inner">
                    <span aria-hidden="true" className="absolute inset-x-4 top-px h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                    <span>ভর্তি হওয়ার নিয়ম</span>
                    <Play className="h-4 w-4 fill-white" />
                  </span>
                </button>
              </div>
            </FadeInUp>

            {/* Device Compatibility Line */}
            <FadeInUp delay={0.3} yOffset={16}>
              <div className="mt-6 flex items-center gap-2 font-bengali text-[12px] text-white/45">
                <GraduationCap className="h-4 w-4 text-white/50" />
                <span>যেকোনো ডিভাইস থেকে আজই শেখা শুরু করো</span>
              </div>
            </FadeInUp>
          </div>

          {/* Desktop Floating Badges (Visual Accents) */}
          <div className="hidden lg:block relative mt-6 pointer-events-none">
            {/* Left Accent Badge */}
            <div className="absolute -top-40 left-4 rounded-2xl border border-white/10 bg-[#0A121E]/90 px-3.5 py-2.5 backdrop-blur-md shadow-xl flex items-center gap-2.5 animate-bounce-slow">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <div className="text-left font-bengali">
                <p className="text-xs font-bold text-white">এইচডি ভিডিও ক্লাস</p>
                <p className="text-[10px] text-white/50">যেকোনো সময় যেকোনো ডিভাইসে</p>
              </div>
            </div>

            {/* Right Accent Badge */}
            <div className="absolute -top-40 right-4 rounded-2xl border border-white/10 bg-[#0A121E]/90 px-3.5 py-2.5 backdrop-blur-md shadow-xl flex items-center gap-2.5 animate-bounce-slow">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <div className="text-left font-bengali">
                <p className="text-xs font-bold text-white">১০০% BTEB সিলেবাস</p>
                <p className="text-[10px] text-white/50">অধ্যায়ভিত্তিক নোটস</p>
              </div>
            </div>
          </div>

          {/* 4-Column Metric Stats Strip */}
          <FadeInUp delay={0.36} yOffset={24} className="relative z-30 mx-auto mt-12 sm:mt-16 md:mt-20 max-w-[1080px]">
            <div className="relative overflow-hidden p-px shadow-lg md:shadow-[0_30px_90px_rgba(0,0,0,.5)] rounded-[24px]">
              
              {/* Conic Aura on Border (Desktop Only) */}
              <div 
                aria-hidden="true" 
                className="hidden md:block absolute -inset-[120%]" 
                style={{
                  background: 'conic-gradient(from 0deg, transparent 0deg, rgba(250,172,1,.5) 45deg, rgba(255,255,255,.3) 80deg, transparent 130deg, transparent 280deg, rgba(10,28,48,.6) 320deg, transparent 360deg)'
                }}
              />

              {/* Inner 4-Grid Surface - Solid on Mobile, Glass on Desktop */}
              <div 
                className="relative grid grid-cols-2 lg:grid-cols-4 overflow-hidden border border-white/[0.08] bg-[#0A121E] md:bg-[linear-gradient(120deg,rgba(255,255,255,.05),rgba(255,255,255,.015),rgba(250,172,1,.03))] md:backdrop-blur-2xl rounded-[23px]"
              >
                {/* Hairline highlight */}
                <div 
                  aria-hidden="true" 
                  className="pointer-events-none absolute inset-x-[10%] top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" 
                />

                {/* Stat 1: Students */}
                <div className="group relative flex flex-col items-center justify-center gap-2 sm:gap-3 px-3 py-4 sm:px-4 sm:py-6 md:py-7 text-center">
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-[linear-gradient(160deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.03)_55%,rgba(250,172,1,0.16)_100%)] text-amber-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-colors duration-300 group-hover:border-amber-500/40 group-hover:text-amber-400">
                    <Users className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div className="flex min-w-0 flex-col items-center gap-0.5 sm:gap-1">
                    <div className="font-bengali text-[20px] sm:text-[26px] md:text-[30px] font-bold leading-none tracking-tight text-white">
                      ১০,০০০<span className="bg-gradient-to-b from-[#ffd27a] to-[#faac01] bg-clip-text text-transparent">+</span>
                    </div>
                    <p className="font-bengali text-xs sm:text-[14px] font-semibold text-white/90">শিক্ষার্থী</p>
                    <p className="font-bengali text-[10px] sm:text-[11px] font-medium text-white/50">শেখার কমিউনিটি</p>
                  </div>
                </div>

                {/* Stat 2: YouTube / Syllabus */}
                <div className="group relative flex flex-col items-center justify-center gap-2 sm:gap-3 px-3 py-4 sm:px-4 sm:py-6 md:py-7 text-center border-l border-white/[0.08]">
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-[linear-gradient(160deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.03)_55%,rgba(250,172,1,0.16)_100%)] text-amber-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-colors duration-300 group-hover:border-amber-500/40 group-hover:text-amber-400">
                    <Play className="h-4 w-4 sm:h-5 sm:w-5 fill-current" />
                  </div>
                  <div className="flex min-w-0 flex-col items-center gap-0.5 sm:gap-1">
                    <div className="font-bengali text-[20px] sm:text-[26px] md:text-[30px] font-bold leading-none tracking-tight text-white">
                      ১০০<span className="bg-gradient-to-b from-[#ffd27a] to-[#faac01] bg-clip-text text-transparent">%</span>
                    </div>
                    <p className="font-bengali text-xs sm:text-[14px] font-semibold text-white/90">সিলেবাস কাভারেজ</p>
                    <p className="font-bengali text-[10px] sm:text-[11px] font-medium text-white/50">ভিডিও লেকচার ও নোট</p>
                  </div>
                </div>

                {/* Stat 3: Courses */}
                <div className="group relative flex flex-col items-center justify-center gap-2 sm:gap-3 px-3 py-4 sm:px-4 sm:py-6 md:py-7 text-center border-t lg:border-t-0 lg:border-l border-white/[0.08]">
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-[linear-gradient(160deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.03)_55%,rgba(250,172,1,0.16)_100%)] text-amber-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-colors duration-300 group-hover:border-amber-500/40 group-hover:text-amber-400">
                    <BookOpen className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div className="flex min-w-0 flex-col items-center gap-0.5 sm:gap-1">
                    <div className="font-bengali text-[20px] sm:text-[26px] md:text-[30px] font-bold leading-none tracking-tight text-white">
                      ৫০<span className="bg-gradient-to-b from-[#ffd27a] to-[#faac01] bg-clip-text text-transparent">+</span>
                    </div>
                    <p className="font-bengali text-xs sm:text-[14px] font-semibold text-white/90">কোর্স ও রিসোর্স</p>
                    <p className="font-bengali text-[10px] sm:text-[11px] font-medium text-white/50">ডিপ্লোমা ও ডুয়েট</p>
                  </div>
                </div>

                {/* Stat 4: Rating */}
                <div className="group relative flex flex-col items-center justify-center gap-2 sm:gap-3 px-3 py-4 sm:px-4 sm:py-6 md:py-7 text-center border-l border-t lg:border-t-0 border-white/[0.08]">
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-[linear-gradient(160deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.03)_55%,rgba(250,172,1,0.16)_100%)] text-amber-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-colors duration-300 group-hover:border-amber-500/40 group-hover:text-amber-400">
                    <Star className="h-4 w-4 sm:h-5 sm:w-5 fill-current" />
                  </div>
                  <div className="flex min-w-0 flex-col items-center gap-0.5 sm:gap-1">
                    <div className="font-bengali text-[20px] sm:text-[26px] md:text-[30px] font-bold leading-none tracking-tight text-white flex items-center justify-center gap-1">
                      <span>৪.৯</span>
                      <Star className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 fill-amber-400 inline shrink-0" />
                    </div>
                    <p className="font-bengali text-xs sm:text-[14px] font-semibold text-white/90">রেটিং</p>
                    <p className="font-bengali text-[10px] sm:text-[11px] font-medium text-white/50">শিক্ষার্থী সন্তুষ্টি</p>
                  </div>
                </div>

              </div>
            </div>
          </FadeInUp>

        </div>
      </section>

      {/* Guide Video Modal */}
      {showVideoModal && (
        <div 
          onClick={() => setShowVideoModal(false)}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 md:backdrop-blur-md p-4 animate-fade-in"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-[#0B0B0B] p-2 shadow-2xl"
          >
            <div className="flex items-center justify-between p-3 border-b border-white/10">
              <span className="font-bengali text-sm font-semibold text-white">
                ভর্তি হওয়ার নিয়ম ও নির্দেশিকা
              </span>
              <button 
                type="button" 
                onClick={() => setShowVideoModal(false)}
                className="rounded-full p-1 text-white/60 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
              <iframe 
                src={`https://www.youtube-nocookie.com/embed/${guideVideoId}?autoplay=1`}
                title="ভর্তি হওয়ার নিয়ম"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
