import type { Metadata } from "next";
import Link from "next/link";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCardGrid } from "@/components/site/product-card";
import { getProducts } from "@/lib/data";
import { CATEGORIES } from "@/lib/constants";
import { getLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "PDF Store — First Semester Notes",
  description:
    "Browse all Diploma Hunters PDF notes for Polytechnic Diploma First Year, First Semester. Filter by subject, preview each pack and buy securely with bKash or Nagad.",
  alternates: { canonical: "/store" },
};

type SearchParams = Promise<{ q?: string; category?: string; notice?: string }>;

const copy = {
  bn: {
    eyebrow: "পিডিএফ স্টোর · প্রথম বর্ষ, প্রথম সেমিস্টার",
    titleA: "প্রতিটি বিষয়, একটাই পরিচ্ছন্ন",
    titleB: "স্টাডি প্যাক।",
    desc:
      "ডিপ্লোমা প্রথম সেমিস্টারের অল-ইন-ওয়ান পিডিএফ প্যাক। ভেতরে কী কী আছে দেখুন, bKash, Nagad বা Rocket-এ পেমেন্ট করুন এবং দ্রুত যাচাইয়ের পর সরাসরি অনলাইনে পড়ুন।",
    notConfigured: "চেকআউট এখনো কানেক্টেড নয়। কেনাকাটা চালু করতে Supabase keys যোগ করো।",
    orderFailed: "অর্ডার শুরু করা যায়নি। আবার চেষ্টা করো বা সাপোর্টে যোগাযোগ করো।",
    searchPlaceholder: "বিষয় খুঁজো, যেমন physics, drawing…",
    clear: "সার্চ মুছুন",
    packs: "টি প্যাক পাওয়া যাচ্ছে",
    all: "সব বিষয়",
    noTitle: "এই সার্চে কোনো পিডিএফ নেই",
    noDesc: "অন্য বিষয়ের নাম দিয়ে খোঁজো, ফিল্টার মুছে দাও, অথবা পুরো প্রথম সেমিস্টার কালেকশন দেখো।",
    reset: "ফিল্টার রিসেট",
    startTitle: "কোথা থেকে শুরু করবে বুঝতে পারছ না?",
    startDesc:
      "বেশিরভাগ প্রথম সেমিস্টারের শিক্ষার্থী শুরু করে Mathematics-1 আর Engineering Drawing দিয়ে, তারপর Physics ও Chemistry যোগ করে। প্রতিটি পিডিএফ আলাদা, তাই এক বিষয় করে কিনতে পারো।",
  },
  en: {
    eyebrow: "PDF Store · First Year, First Semester",
    titleA: "Every subject, one clean",
    titleB: "study pack.",
    desc:
      "Twelve exam-focused PDFs built for the Diploma First Semester syllabus. Preview the scope, pay with bKash or Nagad, and download after quick admin verification.",
    notConfigured: "Checkout isn’t connected yet. Add your Supabase keys to enable purchases.",
    orderFailed: "We couldn’t start that order. Please try again or contact support.",
    searchPlaceholder: "Search subjects, e.g. physics, drawing…",
    clear: "Clear search",
    packs: "packs available",
    all: "All subjects",
    noTitle: "No PDFs match that search",
    noDesc: "Try a different subject name, clear the filters, or browse the full First Semester collection.",
    reset: "Reset filters",
    startTitle: "Not sure where to start?",
    startDesc:
      "Most first-semester students begin with Mathematics-1 and Engineering Drawing, then add Physics and Chemistry. Each PDF is standalone, so you can buy one subject at a time.",
  },
} satisfies Record<Locale, unknown>;

const CATEGORY_LABELS: Record<string, { bn: string; en: string }> = {
  All: { bn: "সব বিষয়", en: "All subjects" },
  Engineering: { bn: "ইঞ্জিনিয়ারিং", en: "Engineering" },
  Science: { bn: "বিজ্ঞান", en: "Science" },
  Computer: { bn: "কম্পিউটার", en: "Computer" },
  Language: { bn: "ভাষা", en: "Language" },
  Common: { bn: "কমন", en: "Common" },
};

function categoryLabel(value: string, locale: Locale) {
  return CATEGORY_LABELS[value]?.[locale] ?? value;
}

export default async function StorePage({ searchParams }: { searchParams: SearchParams }) {
  const [params, locale] = await Promise.all([searchParams, getLocale()]);
  const c = copy[locale];
  const search = (params.q ?? "").trim();
  const category = params.category ?? "All";

  const products = await getProducts({ search, category });

  const notices: Record<string, string> = {
    "not-configured": c.notConfigured,
    "order-failed": c.orderFailed,
  };

  function categoryHref(value: string) {
    const query = new URLSearchParams();
    if (search) query.set("q", search);
    if (value !== "All") query.set("category", value);
    const qs = query.toString();
    return qs ? `/store?${qs}` : "/store";
  }

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 brand-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <section className="container-page relative pt-10 md:pt-14">
        <div className="max-w-3xl">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-black/45">
            {c.eyebrow}
          </span>
          <h1 className="mt-3 text-balance font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">
            {c.titleA} <span className="yellow-highlight">{c.titleB}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-[15px] leading-relaxed text-black/55">
            {c.desc}
          </p>
        </div>

        {params.notice && notices[params.notice] && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-300/60 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <SlidersHorizontal className="mt-0.5 size-4 shrink-0" />
            <p>{notices[params.notice]}</p>
          </div>
        )}

        <div className="mt-9 flex flex-col gap-4 rounded-3xl border border-black/10 bg-white p-4 shadow-soft sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <form action="/store" className="relative w-full lg:max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-black/35" />
              <input
                type="search"
                name="q"
                defaultValue={search}
                placeholder={c.searchPlaceholder}
                className="h-11 w-full rounded-full border border-black/10 bg-black/[0.025] pl-11 pr-10 text-sm text-ink outline-none transition placeholder:text-black/35 focus:border-black/25 focus:bg-white"
              />
              {category !== "All" && <input type="hidden" name="category" value={category} />}
              {search && (
                <Link
                  href={category !== "All" ? `/store?category=${encodeURIComponent(category)}` : "/store"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-black/35 hover:text-ink"
                  aria-label={c.clear}
                >
                  <X className="size-4" />
                </Link>
              )}
            </form>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-black/40">
              {products.length} {c.packs}
            </p>
          </div>

          <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
            {CATEGORIES.map((item) => (
              <Link
                key={item}
                href={categoryHref(item)}
                className={cn(
                  "shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition",
                  category.toLowerCase() === item.toLowerCase()
                    ? "border-ink bg-ink text-white"
                    : "border-black/10 bg-white text-black/60 hover:border-black/25 hover:text-ink"
                )}
              >
                {categoryLabel(item, locale)}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-9 md:py-12">
        {products.length > 0 ? (
          <ProductCardGrid products={products} locale={locale} />
        ) : (
          <div className="grid place-items-center rounded-3xl border border-dashed border-black/15 bg-white/60 px-6 py-20 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-brand-soft">
              <Search className="size-6 text-ink" />
            </span>
            <h2 className="mt-5 font-display text-2xl font-bold text-ink">{c.noTitle}</h2>
            <p className="mt-2 max-w-md text-sm text-black/55">{c.noDesc}</p>
            <Link
              href="/store"
              className="mt-6 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-black"
            >
              {c.reset}
            </Link>
          </div>
        )}

        <div className="mt-10 rounded-3xl border border-black/10 bg-white p-6 md:p-8">
          <h2 className="font-display text-xl font-bold text-ink">{c.startTitle}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-black/55">{c.startDesc}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["mathematics-1", "engineering-drawing", "physics-1", "basic-electricity"].map((slug) => (
              <Link
                key={slug}
                href={`/store/${slug}`}
                className="rounded-full border border-black/10 px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-ink hover:bg-ink hover:text-white"
              >
                {slug.replace(/-/g, " ")}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
