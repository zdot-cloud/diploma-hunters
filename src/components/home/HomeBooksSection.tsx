import Link from 'next/link';
import { Download, BookOpen, ArrowRight } from 'lucide-react';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/ScrollReveal';

export function HomeBooksSection() {
  const books = [
    {
      id: 1,
      title: "ডিপ্লোমা ১ম সেমিস্টার ম্যাথ-১ ও ফিজিক্স-১ সুপার হ্যান্ডনোট",
      desc: "বিটিইবি ১ম সেমিস্টার বোর্ড ফাইনাল পরীক্ষার অধ্যায়ভিত্তিক ১০০% কমন উপযোগী সূত্র, প্রমাণ ও সমাধান।",
      dept: "১ম সেমিস্টার সকল বিভাগ",
      pages: "১২০ পৃষ্ঠা (PDF)",
      badge: "জনপ্রিয় সাজেশন",
      thumbnail: "https://img.youtube.com/vi/mTxaCjNOAI0/hqdefault.jpg",
      downloadUrl: "/ebooks",
    },
    {
      id: 2,
      title: "পলিটেকনিক ভর্তি প্রস্তুতি ও ডুয়েট বেসিক ফাউন্ডেশন শিট",
      desc: "ডিপ্লোমা শিক্ষার্থীদের ভর্তি পরীক্ষা ও ডুয়েট প্রস্তুতির প্রয়োজনীয় শর্টকাট টেকনিক ও বিগত বছরের প্রশ্ন সমাধান।",
      dept: "ভর্তি প্রস্তুতি ও ফাউন্ডেশন",
      pages: "৮৫ পৃষ্ঠা (PDF)",
      badge: "এডমিশন স্পেশাল",
      thumbnail: "https://img.youtube.com/vi/hGibqIWHOms/hqdefault.jpg",
      downloadUrl: "/ebooks",
    },
    {
      id: 3,
      title: "ত্রিকোণমিতি জাদুকরী শর্টকাট ও এক্সক্লুসিভ হ্যান্ডনোট",
      desc: "হাতের আঙুল দিয়ে ত্রিকোণমিতির কোণের মান নির্ণয় এবং সংযুক্ত ও যৌগিক কোণের সকল সূত্রের স্পেশাল শিট।",
      dept: "ডিপ্লোমা ম্যাথমেটিক্স",
      pages: "৫০ পৃষ্ঠা (PDF)",
      badge: "সবার জন্য ফ্রি",
      thumbnail: "https://img.youtube.com/vi/shjnoLgbxyk/hqdefault.jpg",
      downloadUrl: "/ebooks",
    },
  ];

  return (
    <section className="w-full flex flex-col items-center mx-auto px-4 py-8 md:px-6 md:py-12 lg:py-16">
      <div className="flex flex-col w-full max-w-[1240px] gap-6 lg:gap-10">
        
        {/* Rifat Academy Celestial Card Container for Books */}
        <div className="w-full overflow-hidden rounded-[28px] md:rounded-[32px] border border-white/[0.09] bg-[#050508] shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9),inset_0_0_80px_rgba(255,255,255,0.02)] relative">
          
          {/* Radial Gradient Aura (Desktop Only for GPU optimization) */}
          <div 
            aria-hidden="true" 
            className="hidden md:block pointer-events-none absolute inset-0" 
            style={{
              background: `radial-gradient(ellipse 90% 70% at 12% -8%, rgba(10,28,48,0.25), transparent 52%),
                           radial-gradient(ellipse 80% 65% at 98% 108%, rgba(250,172,1,0.12), transparent 48%),
                           radial-gradient(ellipse 55% 45% at 50% 45%, rgba(250,172,1,0.05), transparent 62%),
                           radial-gradient(ellipse 100% 90% at 50% 50%, #070D18 0%, #03060B 100%)`
            }}
          />

          {/* Starlight Twinkles (Desktop Only) */}
          <span aria-hidden="true" className="hidden md:block pointer-events-none absolute rounded-full bg-white" style={{ left: '6%', top: '16%', width: '1.5px', height: '1.5px', opacity: 0.28, boxShadow: '0 0 3px rgba(255,255,255,0.35)' }} />
          <span aria-hidden="true" className="hidden md:block pointer-events-none absolute rounded-full bg-white" style={{ left: '18%', top: '55%', width: '2px', height: '2px', opacity: 0.55, boxShadow: '0 0 8px rgba(255,255,255,0.55)' }} />
          <span aria-hidden="true" className="hidden md:block pointer-events-none absolute rounded-full bg-white" style={{ left: '40%', top: '22%', width: '1.5px', height: '1.5px', opacity: 0.28, boxShadow: '0 0 3px rgba(255,255,255,0.35)' }} />
          <span aria-hidden="true" className="hidden md:block pointer-events-none absolute rounded-full bg-white" style={{ left: '72%', top: '75%', width: '2.5px', height: '2.5px', opacity: 0.55, boxShadow: '0 0 10px rgba(255,255,255,0.55)' }} />
          <span aria-hidden="true" className="hidden md:block pointer-events-none absolute rounded-full bg-white" style={{ left: '88%', top: '28%', width: '2px', height: '2px', opacity: 0.55, boxShadow: '0 0 8px rgba(255,255,255,0.55)' }} />

          {/* Inner Highlight Hairline */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[28px] md:rounded-[32px]" style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.07), inset 0 1px 0 rgba(255,255,255,0.12)' }} />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-0 z-[1] h-px bg-gradient-to-r from-transparent via-white/35 to-transparent md:inset-x-10" />

          {/* Inner Content */}
          <div className="relative z-10 p-4 sm:p-7 md:p-9 lg:p-11">
            
            {/* Header */}
            <FadeInUp className="mb-7 flex flex-col gap-3 sm:mb-8 sm:gap-4 md:mb-10">
              <div className="flex w-full items-center justify-between gap-3">
                <div className="inline-flex min-w-0 items-center rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 md:backdrop-blur-md">
                  <span className="font-bengali text-xs sm:text-[13px] font-medium tracking-wide text-white/70">
                    বই ও সুপার হ্যান্ডনোট
                  </span>
                </div>

                <Link 
                  href="/ebooks" 
                  prefetch={false}
                  className="btn-rifat-dark group !h-9 sm:!h-10 !min-w-[110px] sm:!min-w-[130px]"
                >
                  <span aria-hidden="true" className="btn-rifat-dark-border" />
                  <span className="btn-rifat-dark-inner !text-xs sm:!text-[13px] !px-4 !py-1">
                    <span>সব দেখুন</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </div>

              <h2 className="font-bengali text-[22px] sm:text-[28px] md:text-[36px] lg:text-[40px] font-bold leading-[1.25] text-white">
                আমাদের বই ও <span className="text-amber-400">সুপার হ্যান্ডনোটসমূহ</span>
              </h2>
            </FadeInUp>

            {/* Books Grid with Staggered Scroll Reveal */}
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
              {books.map((b) => (
                <StaggerItem key={b.id}>
                  <div 
                    className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#0A121E] md:hover:bg-[#0E1828] md:hover:border-amber-500/40 transition-colors md:transition-all duration-300 shadow-sm md:shadow-xl md:hover:-translate-y-1 h-full"
                  >
                    <div>
                      {/* Thumbnail */}
                      <div className="relative aspect-[16/10] w-full bg-black/60 overflow-hidden">
                        <img 
                          src={b.thumbnail} 
                          alt={b.title}
                          className="w-full h-full object-cover md:group-hover:scale-105 transition-transform duration-500 opacity-85"
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A121E] via-black/20 to-transparent opacity-80" />
                        
                        <div className="absolute top-2.5 left-2.5">
                          <span className="inline-flex items-center rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-black text-gray-950 shadow-sm">
                            {b.badge}
                          </span>
                        </div>

                        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white/90">
                          <span className="bg-black/70 px-2 py-0.5 rounded-md md:backdrop-blur-sm flex items-center gap-1 text-[11px]">
                            <BookOpen className="w-3.5 h-3.5 text-amber-400" /> {b.pages}
                          </span>
                          <span className="bg-black/70 px-2 py-0.5 rounded-md md:backdrop-blur-sm text-white/70 text-[11px] font-medium">
                            {b.dept}
                          </span>
                        </div>
                      </div>

                      {/* Description */}
                      <div className="p-4 sm:p-5">
                        <h3 className="font-bengali text-[16px] sm:text-[17px] font-bold text-white mb-2 leading-snug group-hover:text-amber-400 transition-colors line-clamp-2">
                          {b.title}
                        </h3>

                        <p className="text-xs text-white/55 leading-relaxed line-clamp-2">
                          {b.desc}
                        </p>
                      </div>
                    </div>

                    {/* Footer Action */}
                    <div className="p-4 pt-0">
                      <Link
                        href={b.downloadUrl}
                        prefetch={false}
                        className="w-full h-10 rounded-full bg-white/5 border border-white/10 hover:border-amber-500/40 hover:bg-amber-500/10 text-white font-bengali text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-200"
                      >
                        <Download className="w-3.5 h-3.5 text-amber-400" />
                        <span>পিডিএফ সংগ্রহ করুন</span>
                      </Link>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

          </div>

        </div>

      </div>
    </section>
  );
}
