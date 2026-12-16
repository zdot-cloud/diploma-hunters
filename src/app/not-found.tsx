import Link from "next/link";
import { ArrowLeft, FileQuestion } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { PoweredByZdots } from "@/components/site/powered-by-zdots";
import { getLocale } from "@/lib/locale";
import type { Locale } from "@/lib/i18n";

const copy = {
  bn: {
    title: "এই পেজটি সিলেবাসে নেই",
    body: "লিংকটি ভাঙা হতে পারে, অথবা পিডিএফটি সরানো হয়েছে। স্টোরে ফিরে গিয়ে তোমার স্টাডি প্যাক খুঁজে নাও।",
    browse: "পিডিএফ স্টোর দেখুন",
    home: "হোমে ফিরে যাও",
  },
  en: {
    title: "This page isn’t in the syllabus",
    body: "The link may be broken, or the PDF may have been moved. Head back to the store and find your study pack.",
    browse: "Browse the PDF store",
    home: "Back home",
  },
} satisfies Record<Locale, unknown>;

export default async function NotFound() {
  const locale = await getLocale();
  const c = copy[locale];
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="grid flex-1 place-items-center px-5 py-10">
        <div className="w-full max-w-lg text-center">
          <Link href="/" className="inline-flex">
            <Logo />
          </Link>
          <div className="mx-auto mt-10 grid size-16 place-items-center rounded-2xl bg-brand-soft text-ink">
            <FileQuestion className="size-7" />
          </div>
          <p className="mt-6 font-display text-6xl font-bold tracking-[-0.05em] text-ink">404</p>
          <h1 className="mt-2 font-display text-2xl font-bold text-ink">{c.title}</h1>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-black/50">{c.body}</p>
          <div className="mt-7 flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
            <Link href="/store" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-ink px-5 text-sm font-semibold text-white hover:bg-black">
              {c.browse}
            </Link>
            <Link href="/" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-black/15 px-5 text-sm font-semibold text-ink hover:bg-black/5">
              <ArrowLeft className="size-4" /> {c.home}
            </Link>
          </div>
        </div>
      </div>
      <PoweredByZdots />
    </div>
  );
}