import Link from "next/link";
import { CheckCircle2, FileText, LockKeyhole, Star } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { PoweredByZdots } from "@/components/site/powered-by-zdots";
import { ContentProtection } from "@/components/site/content-protection";

const c = {
  home: "Diploma Hunters হোম",
  trusted: "২,৪০০+ শিক্ষার্থীর আস্থা",
  titleA: "তোমার সেমিস্টার নোট,",
  titleB: "শুধু এক লগইন দূরে।",
  blurb:
    "পিডিএফ কিনতে, ম্যানুয়াল পেমেন্ট অনুমোদন ট্র্যাক করতে এবং সুরক্ষিতভাবে অনলাইনে পড়তে ফ্রি অ্যাকাউন্ট খোলো — একটি ডিভাইসে নিরাপদ অ্যাক্সেস।",
  perks: [
    "১০০% নিরাপদ অনলাইন রিডিং (সিঙ্গেল-ডিভাইস সিকিউরিটি)",
    "একবার কিনলেই প্যাকেজের সব পিডিএফ লাইফটাইম অ্যাক্সেস",
    "bKash, Nagad ও Rocket-এ সহজ পেমেন্ট ও দ্রুত অ্যাডমিন যাচাই",
  ],
  quote:
    "“নোটগুলো পরিষ্কার, টু-দ্য-পয়েন্ট এবং সিলেবাস অনুসরণ করে। প্রতিটি টাকার মূল্য।”",
  quoteBy: "রাফিউল · সিভিল টেকনোলজি",
  browse: "পিডিএফ দেখুন",
  terms: "চালিয়ে যাওয়ার মাধ্যমে তুমি আমাদের সিকিউরিটি নীতিতে সম্মত হচ্ছ। ©",
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const icons = [LockKeyhole, FileText, CheckCircle2];

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
      <ContentProtection />
      <aside className="relative hidden overflow-hidden bg-ink p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-14">
        <div className="pointer-events-none absolute inset-0 brand-dots opacity-[0.09]" />
        <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-brand/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full border-[30px] border-white/[0.04]" />

        <div className="relative">
          <Link href="/" aria-label={c.home}>
            <Logo tone="light" />
          </Link>
        </div>

        <div className="relative max-w-md">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
            <Star className="size-3 fill-brand" /> {c.trusted}
          </div>
          <h1 className="mt-6 text-balance font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] xl:text-5xl">
            {c.titleA} <span className="text-brand">{c.titleB}</span>
          </h1>
          <p className="mt-4 text-pretty text-[15px] leading-relaxed text-white/55">{c.blurb}</p>

          <ul className="mt-8 space-y-3 text-sm text-white/70">
            {c.perks.map((text, index) => {
              const Icon = icons[index] ?? CheckCircle2;
              return (
                <li key={text} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand/15 text-brand">
                    <Icon className="size-3.5" />
                  </span>
                  {text}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <div className="flex -space-x-2">
            {["RI", "SA", "TH"].map((t) => (
              <span key={t} className="grid size-8 place-items-center rounded-full border-2 border-ink bg-brand text-[9px] font-bold text-ink">
                {t}
              </span>
            ))}
          </div>
          <p className="text-xs leading-relaxed text-white/55">
            {c.quote}
            <span className="mt-0.5 block font-semibold text-white/80">{c.quoteBy}</span>
          </p>
        </div>
      </aside>

      <main className="flex min-h-screen flex-col bg-background">
        <div className="flex items-center justify-between px-5 py-5 lg:hidden">
          <Link href="/">
            <Logo />
          </Link>
          <Link href="/store" className="text-xs font-semibold text-black/50 hover:text-ink">
            {c.browse}
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center px-5 py-8 sm:px-8">
          <div className="w-full max-w-[430px]">{children}</div>
        </div>
        <div className="px-6 pb-3 pt-4 text-center text-[11px] text-black/35">
          {c.terms} {new Date().getFullYear()} Diploma Hunters.
        </div>
        <PoweredByZdots />
      </main>
    </div>
  );
}
