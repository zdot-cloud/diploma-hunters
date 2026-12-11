'use client';

import { useState } from 'react';
import { ChevronDown, HelpCircle, PhoneCall } from 'lucide-react';
import Link from 'next/link';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/ScrollReveal';

import { useDemoStore } from '@/lib/demo-store';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export function HomeFAQ({ faqs }: { faqs: FAQItem[] }) {
  const { db } = useDemoStore();
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="relative w-full overflow-hidden py-16 sm:py-20 md:py-24 bg-[#070707] border-t border-white/[0.06]">
      {/* Background Radial Glow (Desktop Only for GPU optimization) */}
      <div aria-hidden="true" className="hidden md:block pointer-events-none absolute inset-0 overflow-hidden">
        <div 
          className="absolute inset-0" 
          style={{
            background: `radial-gradient(ellipse 55% 42% at 16% 38%, rgba(250,172,1,0.12), transparent 64%),
                         radial-gradient(ellipse 48% 38% at 88% 72%, rgba(10,28,48,0.25), transparent 60%),
                         radial-gradient(ellipse 38% 28% at 52% 12%, rgba(250,172,1,0.06), transparent 55%)`
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 max-w-[1240px]">
        
        {/* Header */}
        <FadeInUp className="mb-8 md:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] text-white/70 text-xs font-semibold border border-white/10 mb-3 md:backdrop-blur-md">
            <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
            <span className="uppercase tracking-wider">সহায়তা ও জিজ্ঞাসা</span>
          </div>
          <h2 className="font-bengali text-[24px] sm:text-[30px] md:text-[38px] font-bold leading-[1.25] text-white">
            সাধারণ জিজ্ঞাসা
          </h2>
          <p className="mt-2 max-w-2xl font-bengali text-sm md:text-base leading-relaxed text-white/65">
            ভর্তি, পেমেন্ট, সাপোর্ট ও অ্যাকাউন্ট—শিক্ষার্থীদের সবচেয়ে বেশি জিজ্ঞাসিত প্রশ্নগুলোর সহজ উত্তর এখানে পাবেন।
          </p>
        </FadeInUp>

        {/* 2-Column Responsive FAQ Accordion Grid with Scroll Reveal */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 items-start">
          {faqs.map((faq, index) => {
            const isOpen = openId === faq.id;
            const itemNumber = (index + 1).toString().padStart(2, '0');

            return (
              <StaggerItem key={faq.id} className="w-full">
                <div
                  className={`relative overflow-hidden rounded-xl border transition-all duration-300 self-start w-full ${
                    isOpen
                      ? 'border-amber-500/40 bg-white/[0.06] shadow-[0_12px_32px_-18px_rgba(250,172,1,0.35)]'
                      : 'border-white/[0.06] bg-white/[0.03] hover:bg-white/[0.05]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex w-full items-center gap-3 px-4 py-4 text-left outline-none sm:gap-4 sm:px-5"
                    aria-expanded={isOpen}
                  >
                    <span className={`shrink-0 font-english text-[13px] sm:text-sm font-semibold tracking-wider ${
                      isOpen ? 'text-amber-400' : 'text-white/40'
                    }`}>
                      {itemNumber}
                    </span>

                    <span className="min-w-0 flex-1 font-bengali text-[15px] sm:text-[16px] font-medium leading-[1.45] text-white">
                      {faq.question}
                    </span>

                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? 'border-amber-500/40 bg-amber-500/15 text-amber-400'
                        : 'border-white/15 bg-white/[0.04] text-white/70'
                    }`}>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 sm:px-5 sm:pb-5">
                      <div className="mb-3 flex items-center gap-3">
                        <span className="h-px flex-1 bg-gradient-to-r from-amber-500/50 via-white/20 to-transparent" />
                        <span className="shrink-0 font-bengali text-[11px] font-medium text-amber-400">
                          উত্তর
                        </span>
                        <span className="h-px w-10 bg-amber-500/30" />
                      </div>
                      <p className="font-bengali text-[13px] sm:text-[14px] leading-[1.75] text-white/75 sm:pl-7">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Bottom Help Card */}
        <FadeInUp delay={0.15} className="mt-10 p-5 sm:p-6 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left md:backdrop-blur-md">
          <div>
            <h4 className="font-bengali font-bold text-white text-sm sm:text-base">
              আপনার প্রশ্নের উত্তর খুঁজে পাননি?
            </h4>
            <p className="font-bengali text-xs sm:text-sm text-white/60 mt-0.5">
              আমাদের সাপোর্ট টিম সার্বক্ষণিক সহায়তার জন্য প্রস্তুত রয়েছে।
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${db.settings.helpline_phone}`}
              className="px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-gray-950 font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-transform hover:-translate-y-0.5 shadow-sm"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>কল করুন</span>
            </a>
            <Link
              href="/contact"
              className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 font-semibold text-xs sm:text-sm hover:bg-white/10 transition-colors"
            >
              যোগাযোগ পেজ
            </Link>
          </div>
        </FadeInUp>

      </div>
    </section>
  );
}
