import { ArrowUpRight, Clock, PhoneCall, Youtube, Facebook } from 'lucide-react';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/ScrollReveal';

interface HomeCommunitySectionProps {
  settings?: Record<string, string>;
}

export function HomeCommunitySection({ settings }: HomeCommunitySectionProps) {
  const youtubeUrl = settings?.youtube_url || "https://www.youtube.com/@Diplomahunters";
  const facebookUrl = settings?.facebook_url || "https://www.facebook.com/engineering.education.byShad";
  const helplinePhone = settings?.helpline_phone || "01700000000";

  return (
    <section className="w-full flex flex-col items-center mx-auto px-4 py-8 md:px-6 md:py-12 lg:py-16">
      <div className="flex flex-col w-full max-w-[1240px] gap-6 lg:gap-10">
        
        {/* Outer Container with Ambient Radial Glows */}
        <FadeInUp 
          className="relative w-full overflow-hidden rounded-[24px] border border-white/[0.08] p-4 sm:rounded-[28px] sm:p-5 md:rounded-[32px] md:p-6 lg:p-7 bg-[#0A121E]"
        >
          {/* Radial Mesh (Desktop Only for GPU optimization) */}
          <div 
            aria-hidden="true" 
            className="hidden md:block pointer-events-none absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse 85% 65% at 50% -10%, rgba(250,172,1,0.14), transparent 55%), linear-gradient(180deg, #0A121E 0%, #060B12 100%)',
              boxShadow: '0 0 0 1px rgba(255,255,255,0.08), 0 28px 70px -40px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.06)'
            }}
          />
          {/* Hairline highlight */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
          <div aria-hidden="true" className="hidden md:block pointer-events-none absolute -left-20 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-amber-500/[0.08] blur-3xl" />
          <div aria-hidden="true" className="hidden md:block pointer-events-none absolute -right-16 top-8 h-48 w-48 rounded-full bg-amber-500/[0.06] blur-3xl" />

          {/* Grid Layout: Left Column (2 Social Cards) + Right Column (Helpline Card) */}
          <div className="relative z-10 grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5 lg:items-stretch">
            
            {/* Left Column: YouTube & Facebook Cards */}
            <div className="flex flex-col gap-4">
              
              {/* Card 1: YouTube */}
              <div 
                className="relative flex min-h-[180px] flex-col justify-between overflow-hidden rounded-[20px] border border-white/[0.09] bg-[#0E1828] p-5 sm:min-h-[190px] sm:rounded-[22px] sm:p-6"
                style={{
                  boxShadow: '0 22px 50px -28px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.09)'
                }}
              >
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.07),transparent_70%)]" />
                <div aria-hidden="true" className="hidden md:block pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full blur-3xl bg-amber-500/20" />

                <div className="relative z-10 flex flex-1 flex-col justify-between gap-3 pr-20 sm:pr-28">
                  <div>
                    <h3 className="font-bengali text-[16px] sm:text-[18px] md:text-[20px] font-bold leading-[1.35] text-white">
                      প্রতিদিন নতুন কিছু শিখে এগিয়ে যান{' '}
                      <span className="text-amber-400">সফলতার পথে।</span>
                    </h3>
                    <p className="mt-1 font-bengali text-xs sm:text-[13px] text-white/65 leading-relaxed">
                      ফ্রি ভিডিও ক্লাস ও গাইডলাইন দেখুন আমাদের YouTube চ্যানেলে।
                    </p>
                  </div>

                  <div className="pt-2">
                    <a 
                      href={youtubeUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="group inline-flex h-11 items-center gap-2.5 rounded-full border border-white/10 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 px-2 pr-5 text-gray-950 font-bold shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_12px_28px_-12px_rgba(250,172,1,.55)] transition-transform hover:-translate-y-0.5 active:scale-95"
                    >
                      <span className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-gray-950/20 text-gray-950">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                      <span className="font-bengali text-xs sm:text-[13px] font-bold text-gray-950">YouTube চ্যানেল</span>
                    </a>
                  </div>
                </div>

                {/* Tilted Floating Icon */}
                <div className="pointer-events-none absolute bottom-4 right-4 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-md rotate-[7deg] shadow-lg text-amber-400">
                  <Youtube className="h-8 w-8 sm:h-9 sm:w-9" />
                </div>
              </div>

              {/* Card 2: Facebook */}
              <div 
                className="relative flex min-h-[180px] flex-col overflow-hidden rounded-[20px] border border-white/[0.09] bg-[#0E1828] p-5 sm:min-h-[190px] sm:rounded-[22px] sm:p-6"
                style={{
                  boxShadow: '0 22px 50px -28px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.09)'
                }}
              >
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.07),transparent_70%)]" />
                <div aria-hidden="true" className="hidden md:block pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full blur-3xl bg-blue-600/20" />

                <div className="relative z-10 flex flex-1 flex-col justify-between gap-3 pr-20 sm:pr-28">
                  <div>
                    <h3 className="font-bengali text-[16px] sm:text-[18px] md:text-[20px] font-bold leading-[1.35] text-white">
                      শেখার নতুন সব আপডেট, এখন আমাদের{' '}
                      <span className="text-amber-400">Facebook পেজে।</span>
                    </h3>
                    <p className="mt-1 font-bengali text-xs sm:text-[13px] text-white/65 leading-relaxed">
                      কমিউনিটি আপডেট, গুরুত্বপূর্ণ নোটিশ ও শেখার টিপস এক জায়গায়।
                    </p>
                  </div>

                  <div className="pt-2">
                    <a 
                      href={facebookUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="group inline-flex h-11 items-center gap-2.5 rounded-full border border-white/10 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 px-2 pr-5 text-gray-950 font-bold shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_12px_28px_-12px_rgba(250,172,1,.55)] transition-transform hover:-translate-y-0.5 active:scale-95"
                    >
                      <span className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-gray-950/20 text-gray-950">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                      <span className="font-bengali text-xs sm:text-[13px] font-bold text-gray-950">Facebook পেজ</span>
                    </a>
                  </div>
                </div>

                {/* Tilted Floating Icon */}
                <div className="pointer-events-none absolute bottom-4 right-4 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-md rotate-[7deg] shadow-lg text-blue-500">
                  <Facebook className="h-8 w-8 sm:h-9 sm:w-9" />
                </div>
              </div>

            </div>

            {/* Right Column: Helpline Contact Card */}
            <div 
              className="relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-[20px] border border-white/[0.09] bg-[#0E1828] p-6 sm:rounded-[22px] sm:p-7 md:p-8"
              style={{
                boxShadow: '0 22px 50px -28px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.09)'
              }}
            >
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.07),transparent_70%)]" />
              <div aria-hidden="true" className="hidden md:block pointer-events-none absolute -right-12 top-4 h-44 w-44 rounded-full bg-amber-500/[0.04] blur-3xl" />

              <div className="relative z-10 flex flex-col pr-0 sm:pr-12">
                <h3 className="font-bengali text-[20px] sm:text-[24px] md:text-[26px] font-bold leading-[1.35] text-white">
                  আমাদের সাথে <span className="text-amber-400">যোগাযোগ করুন</span>
                </h3>
                <p className="mt-3 font-bengali text-xs sm:text-sm text-white/70 leading-relaxed max-w-md">
                  কোর্স, পেমেন্ট অথবা যেকোনো সহায়তার জন্য কল করুন। আমাদের সাপোর্ট টিম আপনাকে সার্বক্ষণিক সাহায্য করতে প্রস্তুত।
                </p>
              </div>

              <div className="relative z-10 mt-8 flex flex-col gap-4">
                {/* Support Time Pill */}
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-white/75 w-fit">
                  <Clock className="h-3.5 w-3.5 text-amber-400" />
                  <span className="font-bengali text-xs">
                    সাপোর্ট টাইম: সকাল ১০টা থেকে রাত ১০টা
                  </span>
                </div>

                {/* Call Button */}
                <a 
                  href={`tel:${helplinePhone}`}
                  className="group inline-flex h-12 w-full sm:w-auto sm:min-w-[200px] items-center gap-2.5 rounded-full border border-white/10 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 px-2.5 pr-6 text-gray-950 font-bold shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_12px_28px_-12px_rgba(250,172,1,.55)] transition-transform hover:-translate-y-0.5 active:scale-95"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-950/20 text-gray-950">
                    <PhoneCall className="h-4 w-4" />
                  </span>
                  <span className="font-bengali text-xs sm:text-sm font-bold text-gray-950">কল করতে ক্লিক</span>
                  <ArrowUpRight className="ml-auto sm:ml-2 h-4 w-4 text-gray-950 opacity-80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              {/* Tilted Helpline Icon */}
              <div className="pointer-events-none absolute bottom-5 right-5 hidden sm:flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] rotate-[7deg] shadow-lg text-amber-400">
                <PhoneCall className="h-8 w-8 md:h-10 md:w-10" />
              </div>
            </div>

          </div>

        </FadeInUp>

      </div>
    </section>
  );
}
