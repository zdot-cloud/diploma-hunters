'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Facebook, Youtube, Phone, Mail, MapPin, FileText, ChevronRight } from 'lucide-react';

export function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  if (pathname?.startsWith('/learn') || pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="relative z-20 w-full overflow-hidden rounded-t-[32px] border-t border-white/[0.06] bg-[#050505] lg:rounded-t-[40px]">
      {/* Background Radial Lights (Desktop Only for GPU optimization) */}
      <div 
        aria-hidden="true" 
        className="hidden md:block pointer-events-none absolute inset-0" 
        style={{
          background: `radial-gradient(ellipse 55% 40% at 12% 0%, rgba(255,255,255,0.04), transparent 55%),
                       radial-gradient(ellipse 45% 35% at 90% 100%, rgba(255,255,255,0.03), transparent 50%)`
        }} 
      />

      {/* Top Hairline Highlight */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="relative z-10 flex w-full flex-col items-center px-4 pt-10 pb-28 sm:pb-24 md:px-6 md:py-12 lg:pb-10 lg:pt-16">
        <div className="flex w-full max-w-[1240px] flex-col">
          
          {/* Main Columns */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 xl:gap-12">
            
            {/* Col 1: Brand & Social */}
            <div className="flex flex-col gap-4">
              <Link href="/" className="inline-flex items-center gap-3 w-fit group" prefetch={false}>
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-amber-500/30 bg-[#0A121E] shrink-0 group-hover:scale-105 transition-transform">
                  <img src="/logo.jpg" alt="Diploma Hunters" className="w-full h-full object-cover" decoding="async" />
                </div>
                <div className="flex flex-col">
                  <span className="font-extrabold text-white text-lg sm:text-xl tracking-tight leading-none group-hover:text-amber-400 transition-colors">
                    Diploma Hunters
                  </span>
                  <span className="text-[11px] text-amber-400/80 font-medium mt-0.5">
                    পলিটেকনিক লার্নিং প্ল্যাটফর্ম
                  </span>
                </div>
              </Link>

              <p className="font-bengali text-xs sm:text-sm leading-relaxed text-white/55">
                Diploma Hunters — বাংলাদেশের পলিটেকনিক শিক্ষার্থীদের জন্য আধুনিক, মানসম্মত ও নির্ভরযোগ্য অনলাইন প্রকৌশল শিক্ষা প্ল্যাটফর্ম।
              </p>

              <div className="flex flex-col gap-2 pt-2">
                <h4 className="font-bengali font-semibold text-sm text-white">
                  সোশ্যাল মিডিয়া
                </h4>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    aria-label="Facebook — Diploma Hunters" 
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/80 transition-all hover:scale-110 hover:border-blue-500 hover:text-blue-400 hover:bg-blue-500/10" 
                    href="https://www.facebook.com/engineering.education.byShad"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                  <a 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    aria-label="YouTube — Diploma Hunters" 
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/80 transition-all hover:scale-110 hover:border-red-500 hover:text-red-400 hover:bg-red-500/10" 
                    href="https://www.youtube.com/@Diplomahunters"
                  >
                    <Youtube className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div className="flex flex-col gap-3">
              <h4 className="font-bengali font-semibold text-base text-white">
                কুইক লিংক
              </h4>
              <ul className="flex flex-col gap-2">
                <li>
                  <Link className="font-bengali text-xs sm:text-sm text-white/65 transition-colors hover:text-amber-400 flex items-center gap-1.5" href="/courses">
                    <ChevronRight className="w-3.5 h-3.5 text-amber-500/60" />
                    <span>কোর্সসমূহ</span>
                  </Link>
                </li>
                <li>
                  <Link className="font-bengali text-xs sm:text-sm text-white/65 transition-colors hover:text-amber-400 flex items-center gap-1.5" href="/ebooks">
                    <ChevronRight className="w-3.5 h-3.5 text-amber-500/60" />
                    <span>বই ও সুপার হ্যান্ডনোট</span>
                  </Link>
                </li>
                <li>
                  <Link className="font-bengali text-xs sm:text-sm text-white/65 transition-colors hover:text-amber-400 flex items-center gap-1.5" href="/exams">
                    <ChevronRight className="w-3.5 h-3.5 text-amber-500/60" />
                    <span>মডেল টেস্ট ও কুইজ</span>
                  </Link>
                </li>
                <li>
                  <Link className="font-bengali text-xs sm:text-sm text-white/65 transition-colors hover:text-amber-400 flex items-center gap-1.5" href="/cgpa-calculator">
                    <ChevronRight className="w-3.5 h-3.5 text-amber-500/60" />
                    <span>সিজিপিএ ক্যালকুলেটর</span>
                  </Link>
                </li>
                <li>
                  <Link className="font-bengali text-xs sm:text-sm text-white/65 transition-colors hover:text-amber-400 flex items-center gap-1.5" href="/notices">
                    <ChevronRight className="w-3.5 h-3.5 text-amber-500/60" />
                    <span>পলিটেকনিক নোটিশ বোর্ড</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Academic & Resources */}
            <div className="flex flex-col gap-3">
              <h4 className="font-bengali font-semibold text-base text-white">
                একাডেমিক ও রিসোর্স
              </h4>
              <ul className="flex flex-col gap-2">
                <li>
                  <Link className="font-bengali text-xs sm:text-sm text-white/65 transition-colors hover:text-amber-400 flex items-center gap-1.5" href="/syllabus">
                    <ChevronRight className="w-3.5 h-3.5 text-amber-500/60" />
                    <span>বিটিইবি সিলেবাস ডিরেক্টরি</span>
                  </Link>
                </li>
                <li>
                  <Link className="font-bengali text-xs sm:text-sm text-white/65 transition-colors hover:text-amber-400 flex items-center gap-1.5" href="/board-result">
                    <ChevronRight className="w-3.5 h-3.5 text-amber-500/60" />
                    <span>বোর্ড রেজাল্ট পোর্টাল</span>
                  </Link>
                </li>
                <li>
                  <Link className="font-bengali text-xs sm:text-sm text-white/65 transition-colors hover:text-amber-400 flex items-center gap-1.5" href="/testimonials">
                    <ChevronRight className="w-3.5 h-3.5 text-amber-500/60" />
                    <span>সাফল্যের গল্প ও রিভিউ</span>
                  </Link>
                </li>
                <li>
                  <Link className="font-bengali text-xs sm:text-sm text-white/65 transition-colors hover:text-amber-400 flex items-center gap-1.5" href="/instructors">
                    <ChevronRight className="w-3.5 h-3.5 text-amber-500/60" />
                    <span>অভিজ্ঞ শিক্ষকবৃন্দ</span>
                  </Link>
                </li>
                <li>
                  <Link className="font-bengali text-xs sm:text-sm text-white/65 transition-colors hover:text-amber-400 flex items-center gap-1.5" href="/about">
                    <ChevronRight className="w-3.5 h-3.5 text-amber-500/60" />
                    <span>আমাদের সম্পর্কে</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 4: Contact & App */}
            <div className="flex flex-col gap-3">
              <h4 className="font-bengali font-semibold text-base text-white">
                যোগাযোগ ও সাপোর্ট
              </h4>
              <ul className="flex flex-col gap-2.5 text-white/65 text-xs sm:text-sm">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>মিরপুর, ঢাকা - ১২১৬, বাংলাদেশ</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                  <a className="font-mono hover:text-white" href="tel:+8801700000000">
                    +880 1700-000000
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                  <a className="font-mono hover:text-white truncate" href="mailto:support@diplomahunters.com">
                    support@diplomahunters.com
                  </a>
                </li>
              </ul>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 text-xs font-bold text-amber-400 transition-colors"
                >
                  <span>সরাসরি মেসেজ দিন</span>
                </Link>
              </div>
            </div>

          </div>

          {/* Bottom Copyright & Policy Links */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 lg:flex-row">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 lg:justify-start">
              <Link className="font-english text-[13px] text-white/55 transition-colors hover:text-amber-400" href="/privacy">
                Privacy Policy
              </Link>
              <span className="h-3 w-px bg-white/15" />
              <Link className="font-english text-[13px] text-white/55 transition-colors hover:text-amber-400" href="/terms">
                Terms &amp; Conditions
              </Link>
              <span className="h-3 w-px bg-white/15" />
              <Link className="font-english text-[13px] text-white/55 transition-colors hover:text-amber-400" href="/faq">
                Refund &amp; FAQ
              </Link>
            </div>
            
            <p className="text-center font-english text-[13px] text-white/45 lg:text-right">
              Copyright &copy; {currentYear} Diploma Hunters. All rights reserved.
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}
