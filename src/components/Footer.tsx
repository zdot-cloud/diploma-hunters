import Image from "next/image";
import Link from "next/link";
import { CHANNEL_INFO } from "@/data/pdfs";
import { assetUrl } from "@/lib/assetPath";
import { YoutubeIcon } from "./YoutubeIcon";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-[#0B1628] text-slate-300">
      <div className="mx-auto flex max-w-5xl flex-col justify-between gap-6 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-3">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-white ring-2 ring-[#F5A623]">
            <Image
              src={assetUrl("/images/channel-logo.jpg")}
              alt="Diploma Hunters"
              fill
              sizes="36px"
              className="object-cover"
            />
          </div>
          <div className="leading-tight">
            <p className="font-heading text-sm font-bold text-white">
              Diploma <span className="text-[#F5A623]">Hunters</span>
            </p>
            <p className="text-xs text-slate-400">
              ডিপ্লোমা ১ম সেমিস্টার PDF স্টোর
            </p>
          </div>
        </div>

        {/* Zero Admin/Dev links in Footer */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
          <Link href="/#books" className="text-slate-200">
            সব বই
          </Link>
          <Link href="/dashboard" className="text-slate-200">
            ড্যাশবোর্ড
          </Link>
          <a
            href="https://result.bteb.gov.bd/result-search"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-300"
          >
            BTEB রেজাল্ট
          </a>
          <a
            href={CHANNEL_INFO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-red-400"
          >
            <YoutubeIcon className="h-3.5 w-3.5" />
            <span>YouTube</span>
          </a>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-slate-400">
        <p>© ২০২৬ Diploma Hunters ({CHANNEL_INFO.handle}) • পেমেন্ট: bKash ও Nagad</p>
        <p className="mt-1 text-[11px] text-slate-500">
          এটি শিক্ষার্থীদের জন্য তৈরি স্বাধীন নোটস প্ল্যাটফর্ম; BTEB-এর সাথে সরাসরি
          কোনো প্রাতিষ্ঠানিক সম্পর্ক নেই।
        </p>
        <p className="mt-1.5 text-[11px] text-slate-500">
          Made by{" "}
          <a
            href="https://zdots.net"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-slate-300 underline decoration-[#F5A623]/60 underline-offset-2"
          >
            zdots.net
          </a>
        </p>
      </div>
    </footer>
  );
}
