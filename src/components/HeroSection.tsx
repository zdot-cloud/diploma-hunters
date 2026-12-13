import Image from "next/image";
import Link from "next/link";
import { BookOpen, ExternalLink, ShieldCheck } from "lucide-react";
import { CHANNEL_INFO } from "@/data/pdfs";
import { assetUrl } from "@/lib/assetPath";
import { YoutubeIcon } from "./YoutubeIcon";

export function HeroSection() {
  return (
    <section className="border-b border-slate-200 bg-[#0B1628] text-white">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-14">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          {/* Left: Clean 4-line hierarchy matching user's sketch */}
          <div className="md:col-span-7">
            <a
              href={CHANNEL_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#F5A623]/40 bg-[#14233C] px-3.5 py-1 text-xs font-semibold text-amber-200"
            >
              <YoutubeIcon className="h-3.5 w-3.5 text-red-500" />
              <span>ডিপ্লোমা ১ম সেমিস্টার • {CHANNEL_INFO.handle}</span>
            </a>

            <h1 className="font-heading mt-4 text-2xl font-bold leading-snug text-white sm:text-4xl">
              ডিপ্লোমা <span className="text-[#F5A623]">১ম সেমিস্টারের</span>{" "}
              সাজেশন ও হ্যান্ডনোটস PDF
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
              bKash বা Nagad-এ কিনুন এবং ডাউনলোড ছাড়াই সরাসরি ব্রাউজারে নিরাপদে
              পড়ুন।
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="#books"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#F5A623] px-5 py-2.5 text-sm font-bold text-[#0B1628]"
              >
                <BookOpen className="h-4 w-4" />
                <span>সব বই দেখুন</span>
              </Link>

              <a
                href="https://result.bteb.gov.bd/result-search"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#F5A623]/40 bg-[#14233C] px-4 py-2.5 text-sm font-semibold text-[#F5A623]"
              >
                <span>BTEB রেজাল্ট</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <a
                href={CHANNEL_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/20 bg-[#14233C] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <YoutubeIcon className="h-4 w-4 text-red-500" />
                <span>YouTube</span>
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300">
              <span>bKash ও Nagad পেমেন্ট</span>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-[#F5A623]" />
                ব্রাউজারে সুরক্ষিত রিডার
              </span>
            </div>
          </div>

          {/* Right: Creator Photo Box (Clean, Zero Animation/Tilt/Blur) */}
          <div className="flex justify-center md:col-span-5 md:justify-end">
            <div className="w-full max-w-[320px] overflow-hidden rounded-2xl border-2 border-[#F5A623]/50 bg-[#14233C]">
              <div className="relative aspect-[4/4.2] w-full">
                <Image
                  src={assetUrl("/images/creator-panjabi.jpg")}
                  alt="Diploma Hunters"
                  fill
                  priority
                  sizes="(max-width: 768px) 85vw, 320px"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between border-t border-white/10 bg-[#0B1628] px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-[#F5A623]">
                    <Image
                      src={assetUrl("/images/channel-logo.jpg")}
                      alt="Logo"
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  </div>
                  <div className="leading-tight">
                    <p className="text-sm font-bold text-white">
                      Diploma <span className="text-[#F5A623]">Hunters</span>
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {CHANNEL_INFO.handle}
                    </p>
                  </div>
                </div>
                <span className="rounded-md bg-[#F5A623]/15 px-2 py-1 text-[11px] font-bold text-[#F5A623]">
                  ১ম সেমিস্টার
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
