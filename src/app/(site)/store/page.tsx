import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, SlidersHorizontal } from "lucide-react";
import { ProductCardGrid } from "@/components/site/product-card";
import { SecurityWarnings } from "@/components/site/security-warnings";
import { getProducts } from "@/lib/data";
import { getLocale } from "@/lib/locale";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "পিডিএফ স্টোর — ১ম সেমিস্টার অল-ইন-ওয়ান হ্যান্ডনোট",
  description:
    "ডিপ্লোমা প্রথম সেমিস্টারের অল-ইন-ওয়ান স্পেশাল হ্যান্ডনোট পিডিএফ প্যাক। bKash, Nagad বা Rocket-এ পেমেন্ট করে সরাসরি অনলাইনে পড়ুন।",
  alternates: { canonical: "/store" },
};

type SearchParams = Promise<{ notice?: string }>;

export default async function StorePage({ searchParams }: { searchParams: SearchParams }) {
  const [params, locale, products] = await Promise.all([
    searchParams,
    getLocale(),
    getProducts(),
  ]);

  const notices: Record<string, string> = {
    "not-configured": "চেকআউট এখনো কনফিগার করা হয়নি।",
    "order-failed": "অর্ডার শুরু করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।",
  };

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 brand-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <section className="container-page relative pt-10 md:pt-14">
        <div className="max-w-3xl">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-black/45">
            পিডিএফ স্টোর · প্রথম বর্ষ, প্রথম সেমিস্টার
          </span>
          <h1 className="mt-3 text-balance font-display text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-ink sm:text-5xl">
            প্রতিটি বিষয়, একটাই পরিচ্ছন্ন{" "}
            <span className="yellow-highlight">অল-ইন-ওয়ান প্যাক।</span>
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-[15px] leading-relaxed text-black/60">
            ডিপ্লোমা প্রথম সেমিস্টারের অল-ইন-ওয়ান পিডিএফ প্যাক। ভেতরে কী কী আছে দেখুন, bKash,
            Nagad বা Rocket-এ পেমেন্ট করুন এবং দ্রুত যাচাইয়ের পর সরাসরি আপনার ড্যাশবোর্ডে ১০০%
            অনলাইনে পড়ুন।
          </p>
        </div>

        {params.notice && notices[params.notice] && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-300/60 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <SlidersHorizontal className="mt-0.5 size-4 shrink-0" />
            <p>{notices[params.notice]}</p>
          </div>
        )}
      </section>

      <section className="container-page py-8 md:py-12">
        {products.length > 0 ? (
          <ProductCardGrid products={products} locale={locale} />
        ) : (
          <div className="grid place-items-center rounded-3xl border border-dashed border-black/15 bg-white/60 px-6 py-20 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-brand-soft">
              <BookOpen className="size-6 text-ink" />
            </span>
            <h2 className="mt-5 font-display text-2xl font-bold text-ink">
              এখনো কোনো পিডিএফ প্যাক প্রকাশিত হয়নি
            </h2>
            <p className="mt-2 max-w-md text-sm text-black/55">
              খুব শীঘ্রই নতুন পিডিএফ প্যাক যুক্ত করা হবে।
            </p>
            <Link
              href="/"
              className="mt-6 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-black"
            >
              হোমে ফিরে যান
            </Link>
          </div>
        )}

        <div className="mt-10">
          <SecurityWarnings />
        </div>
      </section>
    </div>
  );
}
