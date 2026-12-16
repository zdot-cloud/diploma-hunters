import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  Clock3,
  Download,
  FileText,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ProductCover } from "@/components/site/product-cover";
import { BuyNowButton } from "@/components/site/buy-now-button";
import { PreviewDialog } from "@/components/site/preview-dialog";
import { ProductCardGrid } from "@/components/site/product-card";
import { SecurityWarnings } from "@/components/site/security-warnings";
import { getProductBySlug, getProducts } from "@/lib/data";
import { getCurrentUser } from "@/lib/auth";
import { hasPurchased, getPendingOrder } from "@/lib/orders";
import { formatBdt, formatFileSize } from "@/lib/format";
import { getLocale } from "@/lib/locale";
import type { Locale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

const copy = {
  bn: {
    back: "স্টোরে ফিরে যাও",
    semester: "প্রথম বর্ষ · প্রথম সেমিস্টার",
    favourite: "শিক্ষার্থীদের পছন্দ",
    owned: "এই পিডিএফটি আপনার",
    ownedDesc: "আপনার সুরক্ষিত অনলাইন রিডিং অ্যাক্সেস প্রস্তুত।",
    download: "অনলাইনে পড়ুন",
    pendingTitle: "অর্ডার অনুমোদনের অপেক্ষায়",
    pendingPaid: "পেমেন্ট জমা হয়েছে — অ্যাডমিন যাচাই করছেন।",
    pendingUnpaid: "এগিয়ে যেতে পেমেন্টের তথ্য সম্পূর্ণ করুন।",
    viewOrder: "অর্ডার দেখুন",
    price: "দাম",
    oneTime: "একবার পেমেন্ট · লাইফটাইম অনলাইন অ্যাক্সেস",
    verifiedSeller: "যাচাইকৃত বিক্রেতা",
    buy: "এখনই কিনুন",
    buyAgain: "অনলাইনে পড়ুন",
    preview: "প্রিভিউ",
    perks: [
      "অ্যাডমিন-যাচাইকৃত পেমেন্ট",
      "১০০% সুরক্ষিত অনলাইন রিডিং",
      "সাধারণত কয়েক ঘণ্টায় অনুমোদন",
      "যখন খুশি অনলাইনে পড়া যাবে",
    ],
    about: "এই পিডিএফ সম্পর্কে",
    inside: "ভেতরে কী আছে",
    highlights: [
      "সিলেবাস-ম্যাপড অধ্যায়, সংক্ষিপ্ত থিওরি",
      "সলভ করা উদাহরণ ও আগের বছরের ধাঁচের প্রশ্ন",
      "দ্রুত রিভিশনের জন্য ফর্মুলা শিট",
      "মোবাইল-বান্ধব ও সহজবোধ্য লেআউট",
    ],
    fileInfo: "ফাইল তথ্য",
    format: "ফরম্যাট",
    pages: "পেজ",
    size: "সাইজ",
    edition: "সংস্করণ",
    access: "অ্যাক্সেস",
    lifetime: "লাইফটাইম",
    delivery: "অ্যাক্সেস কীভাবে পাবেন",
    deliverySteps: [
      "bKash, Nagad বা Rocket-এ সেন্ড মানি করুন।",
      "নাম, TrxID ও সেন্ডার নম্বর জমা দিয়ে হোয়াটসঅ্যাপে স্ক্রিনশট দিন।",
      "অ্যাডমিন অনুমোদন দিলেই ড্যাশবোর্ড থেকে অনলাইনে পড়ুন।",
    ],
    keepGoing: "চালিয়ে যাও",
    alsoStudy: "শিক্ষার্থীরা এগুলোও পড়ে",
    allPdfs: "সব পিডিএফ",
  },
  en: {
    back: "Back to store",
    semester: "First Year · First Semester",
    favourite: "Student favourite",
    owned: "You own this PDF",
    ownedDesc: "Your secure download is ready.",
    download: "Download PDF",
    pendingTitle: "Order pending approval",
    pendingPaid: "Payment submitted — an admin is verifying it.",
    pendingUnpaid: "Complete your payment details to move forward.",
    viewOrder: "View order",
    price: "Price",
    oneTime: "one-time · lifetime access",
    verifiedSeller: "Verified seller",
    buy: "Buy Now",
    buyAgain: "Buy again",
    preview: "Preview PDF",
    perks: [
      "Admin-verified payment",
      "Private signed download",
      "Usually approved in hours",
      "Re-download anytime",
    ],
    about: "About this PDF",
    inside: "What’s inside",
    highlights: [
      "Syllabus-mapped chapters with concise theory",
      "Solved examples and previous-year style questions",
      "Formula / revision sheet for quick recall",
      "Printable, mobile-friendly layout",
    ],
    fileInfo: "File information",
    format: "Format",
    pages: "Pages",
    size: "File size",
    edition: "Edition",
    access: "Access",
    lifetime: "Lifetime",
    delivery: "How delivery works",
    deliverySteps: [
      "Send payment via bKash or Nagad.",
      "Submit TrxID and sender number.",
      "Admin approves, then you download.",
    ],
    keepGoing: "Keep going",
    alsoStudy: "Students also study",
    allPdfs: "All PDFs",
  },
} satisfies Record<Locale, unknown>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "PDF not found" };

  return {
    title: `${product.title} — First Semester PDF`,
    description: product.shortDescription,
    alternates: { canonical: `/store/${product.slug}` },
    openGraph: {
      title: `${product.title} — Diploma Hunters`,
      description: product.shortDescription,
      type: "website",
      images: product.coverUrl ? [{ url: product.coverUrl }] : undefined,
    },
  };
}

export default async function ProductPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: Promise<{ notice?: string }>;
}) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const locale = await getLocale();
  const c = copy[locale];

  const [auth, related] = await Promise.all([getCurrentUser(), getProducts({ limit: 5 })]);
  const purchased = auth ? await hasPurchased(product.id) : false;
  const pending = auth && !purchased ? await getPendingOrder(product.id) : null;
  const relatedProducts = related.filter((p) => p.id !== product.id).slice(0, 4);

  const otherProducts =
    relatedProducts.length >= 3
      ? relatedProducts
      : (await getProducts({ limit: 3 })).filter((p) => p.id !== product.id).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.shortDescription,
    category: product.category,
    brand: { "@type": "Brand", name: "Diploma Hunters" },
    offers: {
      "@type": "Offer",
      price: product.priceBdt,
      priceCurrency: "BDT",
      availability: "https://schema.org/InStock",
      url: `/store/${product.slug}`,
    },
  };

  const bundlePdfs = product.bundlePdfs ?? [];
  const bundleCount = bundlePdfs.length;

  return (
    <div className="relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 brand-grid opacity-35 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="container-page relative pt-6">
        <Link
          href="/store"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-black/45 transition hover:text-ink"
        >
          <ArrowLeft className="size-3.5" /> {c.back}
        </Link>
      </div>

      <section className="container-page relative grid gap-9 py-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:py-12">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="mx-auto max-w-[420px]">
            <div className="relative">
              <ProductCover product={product} className="shadow-lift" rounded="rounded-3xl" />
              <span className="absolute -right-2 -top-2 rotate-6 rounded-full bg-brand px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-ink shadow-sm">
                {product.edition ?? c.semester}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-2xl border border-black/10 bg-white px-2 py-3">
                <p className="font-display text-base font-bold text-ink">{product.pageCount ?? "—"}</p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-black/40">{c.pages}</p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white px-2 py-3">
                <p className="font-display text-base font-bold text-ink">PDF</p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-black/40">{c.format}</p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white px-2 py-3">
                <p className="font-display text-base font-bold text-ink">অনলাইন</p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-black/40">রিডিং</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-brand-soft px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-ink">
              {product.category}
            </span>
            <span className="rounded-full border border-black/10 bg-white px-3 py-1 text-[11px] font-semibold text-black/55">
              {c.semester}
            </span>
            {product.isFeatured && (
              <span className="inline-flex items-center gap-1 rounded-full border border-black/10 bg-white px-3 py-1 text-[11px] font-semibold text-black/55">
                <Sparkles className="size-3 text-amber-500" /> {c.favourite}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-balance font-display text-4xl font-bold leading-[1.1] tracking-[-0.03em] text-ink sm:text-5xl">
            {product.title}
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-[15px] leading-relaxed text-black/60">
            {product.shortDescription}
          </p>

          {purchased && (
            <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-full bg-green-600 text-white">
                  <CheckCircle2 className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-green-900">{c.owned}</p>
                  <p className="text-xs text-green-800/70">{c.ownedDesc}</p>
                </div>
              </div>
              <Link
                href={`/reader/${product.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-black"
              >
                <BookOpen className="size-4" /> অনলাইনে পড়ুন
              </Link>
            </div>
          )}

          {pending && (
            <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-full bg-amber-500 text-white">
                  <Clock3 className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-amber-900">{c.pendingTitle}</p>
                  <p className="text-xs text-amber-800/70">
                    {pending.payments?.length ? c.pendingPaid : c.pendingUnpaid}
                  </p>
                </div>
              </div>
              <Link
                href={`/checkout/${pending.orderCode}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-black"
              >
                {c.viewOrder} <ArrowRight className="size-4" />
              </Link>
            </div>
          )}

          <div className="mt-7 rounded-3xl border border-black/10 bg-white p-5 shadow-soft sm:p-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-black/45">{c.price}</p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold tracking-[-0.03em] text-ink">
                    {formatBdt(product.priceBdt)}
                  </span>
                  <span className="text-xs font-medium text-black/50">{c.oneTime}</span>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-[11px] font-semibold text-green-700">
                <BadgeCheck className="size-3.5" /> {c.verifiedSeller}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-black/8 bg-[#faf9f5] p-3 text-center">
              <div>
                <p className="font-display text-sm font-bold text-ink">{product.pageCount ?? "৮৪"} পৃষ্ঠা</p>
                <p className="text-[11px] text-black/50">মোট পেজ</p>
              </div>
              <div className="border-x border-black/10">
                <p className="font-display text-sm font-bold text-ink">
                  {bundleCount > 0
                    ? locale === "bn"
                      ? `${bundleCount}টি পিডিএফ`
                      : `${bundleCount} PDFs`
                    : locale === "bn"
                      ? "১টি পিডিএফ"
                      : "1 PDF"}
                </p>
                <p className="text-[11px] text-black/50">
                  {locale === "bn" ? "একের ভিতরে সব" : "All-in-one pack"}
                </p>
              </div>
              <div>
                <p className="font-display text-sm font-bold text-ink">{product.edition ?? "২০২৬"}</p>
                <p className="text-[11px] text-black/50">সংস্করণ</p>
              </div>
            </div>

            {query.notice === "order-failed" && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                অর্ডার তৈরি করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।
              </div>
            )}

            <div className="mt-5">
              {purchased ? (
                <Link
                  href={`/reader/${product.slug}`}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-ink px-6 text-sm font-semibold text-white transition hover:bg-black"
                >
                  <BookOpen className="size-4" /> অনলাইনে পড়ুন
                </Link>
              ) : (
                <BuyNowButton
                  slug={product.slug}
                  size="lg"
                  label={`এখনই কিনুন — ${formatBdt(product.priceBdt)}`}
                  className="h-12 w-full rounded-2xl"
                />
              )}
            </div>
          </div>

          {bundleCount > 0 && (
            <div className="mt-8 rounded-3xl border border-black/10 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                  <FileText className="size-4 text-brand" />
                  {locale === "bn"
                    ? `এই প্যাকেজের ভেতরে যে ${bundleCount}টি পিডিএফ থাকছে`
                    : `Included ${bundleCount} PDFs in this Pack`}
                </h2>
                <span className="rounded-full bg-brand-soft px-3 py-1 text-[11px] font-bold text-ink">
                  {locale === "bn" ? "একবার কিনলেই সবগুলো" : "1 purchase unlocks all"}
                </span>
              </div>
              <ul className="mt-4 divide-y divide-black/8 rounded-2xl border border-black/8 bg-[#faf9f5]">
                {bundlePdfs.map((item, idx) => (
                  <li key={item.id} className="flex items-center justify-between gap-3 px-4 py-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-ink text-xs font-bold text-brand">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">{item.title}</p>
                        {item.pageCount ? (
                          <p className="text-[11px] text-black/50">
                            {item.pageCount} {locale === "bn" ? "পৃষ্ঠা" : "pages"}
                          </p>
                        ) : null}
                      </div>
                    </div>
                    {purchased ? (
                      <Link
                        href={`/reader/${product.slug}?pdf=${encodeURIComponent(item.id)}`}
                        className="shrink-0 rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-white hover:bg-black"
                      >
                        {locale === "bn" ? "পড়ুন" : "Read"}
                      </Link>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-black/10 bg-white px-2.5 py-1 text-[11px] font-semibold text-black/55">
                        <LockKeyhole className="size-3" /> PDF
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8">
            <h2 className="font-display text-xl font-bold text-ink">{c.about}</h2>
            <div className="mt-3 space-y-3 text-[14.5px] leading-relaxed text-black/60">
              {product.description
                .split("\n")
                .filter(Boolean)
                .map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
            </div>
            <div className="mt-5 rounded-2xl border border-black/10 bg-[#faf9f5] p-5">
              <h3 className="font-display text-base font-bold text-ink">
                এই পিডিএফটি পড়লে কী কী শিখতে পারবেন
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-black/65">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-green-600" />
                  প্রতিটি অধ্যায়ের মূল ধারণা সহজ ভাষায় ও পরিষ্কারভাবে বুঝতে পারবেন
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-green-600" />
                  থিওরিটিক্যাল ও গুরুত্বপূর্ণ বোর্ড প্রশ্নগুলো দ্রুত মুখস্থ ও আয়ত্ত করতে পারবেন
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-green-600" />
                  পরীক্ষার হলে নির্ভুলভাবে উত্তর লেখার কৌশল ও পূর্ণাঙ্গ প্রস্তুতি নিতে পারবেন
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-black/10 bg-white p-5">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-ink">
                <BookOpen className="size-4" /> এই পিডিএফটি কাদের জন্য
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-black/65">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-green-600" />
                  পলিটেকনিক ডিপ্লোমা ১ম বর্ষ, ১ম সেমিস্টারের শিক্ষার্থীদের জন্য
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-green-600" />
                  যারা কঠিন বইয়ের ভাষা বাদ দিয়ে সহজ ভাষায় গুছিয়ে পড়তে চান
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-green-600" />
                  যারা স্বল্প সময়ে পরীক্ষার সেরা প্রস্তুতি নিতে চান
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-black/10 bg-white p-5">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-ink">
                <Sparkles className="size-4 text-amber-500" /> পিডিএফটি আমি কেন কিনব?
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-black/65">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-green-600" />
                  বইয়ের কঠিন শব্দ বাদ দিয়ে সম্পূর্ণ নিজের হাতে সহজ ভাষায় কাস্টমাইজ করা, যাতে যেকোনো থিওরিটিক্যাল প্রশ্ন সহজেই মুখস্থ রাখতে পারেন
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-green-600" />
                  এখান থেকে পরীক্ষায় ৮০% থেকে ৮৫% কমন পাবেন, ইনশাআল্লাহ
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-green-600" />
                  সেরা প্রস্তুতির জন্য সাদ ভাইয়ের পক্ষ থেকে অন্তত এতটুকু ভরসা রাখতে পারেন
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <SecurityWarnings compact />
          </div>

          <div className="mt-8 rounded-2xl border border-black/10 bg-[#f6f4ee] p-5">
            <h3 className="font-display text-base font-bold text-ink">{c.delivery}</h3>
            <ol className="mt-3 grid gap-3 text-sm text-black/60 sm:grid-cols-3">
              {c.deliverySteps.map((step, index) => (
                <li key={step} className="flex gap-2.5">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-ink text-[10px] font-bold text-brand">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {otherProducts.length > 0 && (
        <section className="container-page border-t border-black/8 py-12 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-black/40">{c.keepGoing}</span>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">{c.alsoStudy}</h2>
            </div>
            <Link href="/store" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:underline">
              {c.allPdfs} <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-7">
            <ProductCardGrid products={otherProducts} locale={locale} />
          </div>
        </section>
      )}
    </div>
  );
}
