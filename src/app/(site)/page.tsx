import { AlertTriangle, ArrowRight, CheckCircle2, LockKeyhole, Sparkles } from "lucide-react";
import { ProductCardGrid } from "@/components/site/product-card";
import { SectionHeading } from "@/components/site/section-heading";
import { HowToBuyVideo } from "@/components/site/how-to-buy-video";
import { SecurityWarnings } from "@/components/site/security-warnings";
import { getProducts, getSiteSettings } from "@/lib/data";
import { formatBdt } from "@/lib/format";
import { PAYMENT_METHOD_LABELS } from "@/lib/constants";
import { getLocale } from "@/lib/locale";
import type { Locale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

const copy = {
  bn: {
    badge: "পলিটেকনিক ডিপ্লোমা · ১ম বর্ষ ১ম সেমিস্টার",
    heroTitleA: "পিডিএফটি আমি",
    heroTitleB: "কেন কিনব?",
    heroDescBefore:
      "ডিপ্লোমা ১ম সেমিস্টারের এই স্পেশাল হ্যান্ডনোটে গুরুত্বপূর্ণ প্রশ্ন ও উত্তর সহজ ভাষায় সাজানো হয়েছে, যাতে যেকোনো থিওরি সহজেই মুখস্থ রাখা যায়। এখান থেকে ",
    heroDescHighlight: "পরীক্ষায় ৮০% থেকে ৮৫% কমন পাবেন",
    heroDescAfter:
      ", ইনশাআল্লাহ — সেরা প্রস্তুতির জন্য সাদ ভাইয়ের ওপর ভরসা রাখতে পারেন।",
    buyBook: "বই কিনুন",
    howToBuy: "কিভাবে কিনবেন",
    warningTitle: "সতর্কবার্তা",
    warningGlimpse:
      "আপনার কেনা PDF-এর ফোন নম্বর ও পাসওয়ার্ড অন্য কারো সাথে শেয়ার করবেন না—শেয়ার করলে অ্যাক্সেস স্বয়ংক্রিয়ভাবে বন্ধ হয়ে যাবে।",
    warningFullBefore: "আপনার কেনা ",
    warningFullPdf: "PDF",
    warningFullMid1: "-এ লগইন করার জন্য ব্যবহৃত ",
    warningFullCreds: "ফোন নম্বর ও পাসওয়ার্ড",
    warningFullMid2: " অন্য কারো সঙ্গে, এমনকি বন্ধুর সঙ্গেও ",
    warningFullNoShare: "শেয়ার করবেন না।",
    warningFullMid3: " শেয়ার করলে আপনার অ্যাক্সেস স্বয়ংক্রিয়ভাবে বন্ধ হয়ে যাবে। তাই নিজের লগইন তথ্য ",
    warningFullSecret: "গোপন রাখুন।",
    wantToBuyPdf: "পিডিএফ কিনতে চাই",
    collectionEyebrow: "পিডিএফ স্টোর",
    collectionTitleA: "একটি সম্পূর্ণ গাইড,",
    collectionTitleB: "প্রস্তুতি হবে শতভাগ।",
    collectionDesc:
      "বইটিতে ক্লিক করে ভেতরের অধ্যায় ও বিষয়বস্তু দেখে নিন এবং bKash, Nagad বা Rocket-এ সহজেই কিনুন।",
    exploreAll: "বিস্তারিত দেখুন",
    howEyebrow: "কীভাবে কিনবেন",
    howTitleA: "পেমেন্ট থেকে পড়া শুরু,",
    howTitleB: "মাত্র তিন ধাপে।",
    howDesc:
      "কোনো জটিলতা নেই। bKash, Nagad বা Rocket-এ পেমেন্ট করে TrxID জমা দিন — অ্যাডমিন যাচাই করলেই অনলাইনে পড়তে পারবেন।",
    accepted: "গৃহীত পেমেন্ট মাধ্যম",
    sendMoney: "সেন্ড মানি · দ্রুত ভেরিফিকেশন",
    secure: "নিরাপদ অনলাইন রিডিং",
    steps: [
      {
        number: "০১",
        title: "বইটি দেখুন",
        text: "স্টোর থেকে বইটিতে ক্লিক করে ভেতরে কী কী অধ্যায় ও পিডিএফ আছে, পেজ সংখ্যা ও মূল্য দেখে নিন।",
      },
      {
        number: "০২",
        title: "পেমেন্ট পাঠান",
        text: "bKash, Nagad বা Rocket-এ সেন্ড মানি করে পেমেন্ট করুন, এরপর আপনার TrxID ও সেন্ডার নম্বর জমা দিন।",
      },
      {
        number: "০৩",
        title: "অনলাইনে পড়ুন",
        text: "অ্যাডমিন পেমেন্ট যাচাই করলেই আপনার ড্যাশবোর্ড থেকে সরাসরি অনলাইনে বইটি পড়তে পারবেন।",
      },
    ],
  },
  en: {
    badge: "Polytechnic Diploma · 1st Year 1st Semester",
    heroTitleA: "Why Should I Buy",
    heroTitleB: "This PDF?",
    heroDescBefore:
      "This special Diploma 1st Semester handnote organizes key questions and answers in simple language for easy memorization. You will get ",
    heroDescHighlight: "80% to 85% common in the exam",
    heroDescAfter:
      ", InshaAllah — trust Saad Bhai for your best preparation.",
    buyBook: "Buy Book",
    howToBuy: "How to Buy",
    warningTitle: "Warning",
    warningGlimpse:
      "Do not share your purchased PDF phone number & password with anyone—sharing will automatically disable your access.",
    warningFullBefore: "Do not share the ",
    warningFullPdf: "PDF",
    warningFullMid1: " login ",
    warningFullCreds: "phone number and password",
    warningFullMid2: " with anyone, not even a friend — ",
    warningFullNoShare: "never share it.",
    warningFullMid3: " Sharing will automatically terminate your access. Keep your login details ",
    warningFullSecret: "strictly private.",
    wantToBuyPdf: "I Want to Buy the PDF",
    collectionEyebrow: "PDF Store",
    collectionTitleA: "One complete guide,",
    collectionTitleB: "everything you need.",
    collectionDesc:
      "Click the book below to see all included chapters and topics, and purchase easily via bKash or Nagad.",
    exploreAll: "View Details",
    howEyebrow: "How it works",
    howTitleA: "From payment to reading,",
    howTitleB: "in three simple steps.",
    howDesc:
      "No hassle. Pay via bKash or Nagad and submit your TrxID — once verified by admin, read online anytime.",
    accepted: "Accepted payment methods",
    sendMoney: "Send Money · Fast verification",
    secure: "Secure Online Reading",
    steps: [
      {
        number: "01",
        title: "Check the book",
        text: "Open the book to see all included chapters, page count, and price (200 BDT).",
      },
      {
        number: "02",
        title: "Send payment",
        text: "Pay via bKash or Nagad Send Money, then submit your TrxID and sender number.",
      },
      {
        number: "03",
        title: "Read online",
        text: "Once admin verifies your payment, read the full book online directly in your dashboard.",
      },
    ],
  },
} satisfies Record<Locale, Record<string, unknown>>;

export default async function HomePage() {
  const [products, settings, locale] = await Promise.all([
    getProducts(),
    getSiteSettings(),
    getLocale(),
  ]);
  const c = copy[locale];

  const activeProducts = products.filter((p) => p.isActive);
  const featuredProducts = activeProducts.slice(0, 3);
  const startingPrice = featuredProducts[0]?.priceBdt ?? 200;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-black/8 bg-white">
        <div className="pointer-events-none absolute inset-0 brand-grid opacity-35 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <div className="pointer-events-none absolute -right-24 -top-20 hidden size-[380px] rounded-full bg-brand/20 blur-3xl sm:block" />

        <div className="container-page relative grid items-center gap-10 py-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:py-20">
          <div className="animate-rise order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#faf9f5] px-3.5 py-1.5 text-xs font-semibold text-black/70">
              <span className="grid size-4 place-items-center rounded-full bg-brand text-ink">
                <Sparkles className="size-2.5" />
              </span>
              {c.badge}
            </div>

            <h1 className="mt-5 text-balance font-display text-[2.4rem] font-bold leading-[1.12] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.6rem]">
              {c.heroTitleA}
              <br />
              <span className="yellow-highlight">{c.heroTitleB}</span>
            </h1>

            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-black/65 sm:text-lg">
              {c.heroDescBefore}
              <span className="yellow-highlight font-semibold text-ink">
                {c.heroDescHighlight}
              </span>
              {c.heroDescAfter}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#collection"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-black"
              >
                {c.buyBook}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-black/15 bg-white px-7 py-3.5 text-sm font-semibold text-ink transition hover:border-black/30 hover:bg-black/5"
              >
                {c.howToBuy}
              </a>
            </div>

            <div className="mt-8 border-t border-black/8 pt-6">
              <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50/85 px-4 py-3">
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-red-600" />
                <p className="text-xs leading-relaxed text-black/80 sm:text-sm">
                  <span className="font-bold text-red-600">
                    {c.warningTitle}:{" "}
                  </span>
                  {c.warningGlimpse}
                </p>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative order-1 mx-auto w-full max-w-[440px] lg:order-2">
            <div className="relative overflow-hidden rounded-3xl border border-black/8 bg-[#faf9f5] p-3 shadow-soft">
              <img
                src="/hero-diploma-hunters.png"
                alt="Diploma Hunters PDF"
                className="block h-auto w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>


      {/* Why Buy */}
      <section className="border-b border-black/8 bg-[#faf9f5] py-14 md:py-20">
        <div className="container-page">
          <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-brand/35 px-3.5 py-1 text-xs font-bold text-ink">
                <CheckCircle2 className="size-3.5" />
                পিডিএফটি আমি কেন কিনব?
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                ডিপ্লোমা ১ম সেমিস্টারের <span className="yellow-highlight">স্পেশাল হ্যান্ডনোট</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-black/75">
                ডিপ্লোমা ১ম সেমিস্টারের এই স্পেশাল হ্যান্ডনোটটিতে গুরুত্বপূর্ণ প্রশ্নসহ উত্তর সুন্দরভাবে সাজানো রয়েছে। বইয়ের কঠিন শব্দ বাদ দিয়ে সম্পূর্ণ নিজের হাতে সহজ ভাষায় কাস্টমাইজ করে এটি তৈরি করেছি, যাতে যেকোনো থিওরিটিক্যাল প্রশ্ন আপনি খুব সহজেই মুখস্থ রাখতে পারেন।
              </p>
              <div className="mt-6 flex items-center gap-4 rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
                <div className="grid size-14 shrink-0 place-items-center rounded-xl bg-brand/35 font-display text-base font-bold text-ink">
                  ৮০-৮৫%
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">
                    এখান থেকে পরীক্ষায় ৮০% থেকে ৮৫% কমন পাবেন, ইনশাআল্লাহ।
                  </p>
                  <p className="mt-0.5 text-xs text-black/65">
                    সেরা প্রস্তুতির জন্য সাদ ভাইয়ের পক্ষ থেকে অন্তত এতটুকু ভরসা রাখতে পারেন।
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
                <h3 className="font-display text-base font-bold text-ink">১. গুরুত্বপূর্ণ প্রশ্নসহ উত্তর</h3>
                <p className="mt-1 text-sm text-black/65">
                  ডিপ্লোমা ১ম সেমিস্টারের এই স্পেশাল হ্যান্ডনোটটিতে গুরুত্বপূর্ণ প্রশ্নসহ উত্তর সুন্দরভাবে সাজানো রয়েছে।
                </p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
                <h3 className="font-display text-base font-bold text-ink">২. নিজের হাতে সহজ ভাষায় কাস্টমাইজড</h3>
                <p className="mt-1 text-sm text-black/65">
                  বইয়ের কঠিন শব্দ বাদ দিয়ে সম্পূর্ণ নিজের হাতে সহজ ভাষায় কাস্টমাইজ করে তৈরি, যাতে যেকোনো থিওরিটিক্যাল প্রশ্ন খুব সহজেই মুখস্থ রাখতে পারেন।
                </p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
                <h3 className="font-display text-base font-bold text-ink">৩. ৮০% থেকে ৮৫% কমন পাওয়ার ভরসা</h3>
                <p className="mt-1 text-sm text-black/65">
                  সেরা প্রস্তুতির জন্য সাদ ভাইয়ের পক্ষ থেকে অন্তত এতটুকু ভরসা রাখতে পারেন — ইনশাআল্লাহ।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Collection */}
      <section className="container-page scroll-mt-24 py-16 md:py-20" id="collection">
        <SectionHeading
          eyebrow={c.collectionEyebrow}
          title={
            <>
              {c.collectionTitleA} <span className="yellow-highlight">{c.collectionTitleB}</span>
            </>
          }
          description={c.collectionDesc}
          action={{ href: "/store", label: c.exploreAll }}
        />
        <div className="mt-10">
          <ProductCardGrid products={featuredProducts} locale={locale} />
        </div>
      </section>


      {/* How to buy Video Preview */}
      <HowToBuyVideo
        videoUrl={settings.howToBuyVideoUrl}
        youtubeUrl={settings.socialLinks.youtube}
        locale={locale}
      />

      {/* How it works (Light Theme) */}
      <section
        id="how-it-works"
        className="scroll-mt-20 border-t border-black/8 bg-[#faf9f5] py-16 text-ink md:py-20"
      >
        <div className="container-page">
          <SectionHeading
            eyebrow={c.howEyebrow}
            title={
              <>
                {c.howTitleA} <span className="yellow-highlight">{c.howTitleB}</span>
              </>
            }
            description={c.howDesc}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {c.steps.map((step) => (
              <div
                key={step.number}
                className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft"
              >
                <span className="inline-flex rounded-xl bg-brand/30 px-3 py-1 font-display text-lg font-bold text-ink">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-black/60">{step.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-black/10 bg-white px-5 py-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ink">{c.accepted}</p>
              <p className="mt-0.5 text-sm text-black/60">{c.sendMoney}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {Object.entries(PAYMENT_METHOD_LABELS).map(([key, label]) => (
                <span
                  key={key}
                  className="rounded-xl border border-black/12 bg-[#faf9f5] px-3.5 py-2 text-xs font-bold text-ink"
                >
                  {label}
                </span>
              ))}
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-brand/35 px-3.5 py-2 text-xs font-bold text-ink">
                <LockKeyhole className="size-3.5" /> {c.secure}
              </span>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
