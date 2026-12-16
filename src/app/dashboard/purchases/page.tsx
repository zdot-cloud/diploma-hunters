import Link from "next/link";
import { ArrowRight, BookOpen, Download, FileText } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { getUserPurchases } from "@/lib/orders";
import { formatBdt, formatDate } from "@/lib/format";
import { ProductCover } from "@/components/site/product-cover";
import { getLocale } from "@/lib/locale";
import type { Locale } from "@/lib/i18n";

export const metadata = { title: "আমার কেনাকাটা", robots: { index: false } };
export const dynamic = "force-dynamic";

const copy = {
  bn: {
    library: "লাইব্রেরি",
    title: "আমার কেনাকাটা",
    count: (n: number) => `${n}টি অনুমোদিত পিডিএফ · সারাজীবনের অ্যাক্সেস`,
    addMore: "আরও পিডিএফ যোগ করো",
    emptyTitle: "এখনো কিছু নেই",
    emptyBody: "অ্যাডমিন তোমার পেমেন্ট অনুমোদন করলে তোমার কেনা পিডিএফগুলো এখানে চলে আসবে এবং সরাসরি অনলাইনে পড়তে পারবে।",
    explore: "পিডিএফ স্টোর ঘুরে দেখো",
    owned: "মালিকানা",
    pages: (n?: number | null) => `${n ?? "—"} পৃষ্ঠা · PDF`,
    download: "অনলাইনে পড়ুন",
    details: "বিস্তারিত",
    note: "নিরাপত্তার জন্য পিডিএফ ডাউনলোড বন্ধ রাখা হয়েছে। আপনার কেনা সব পিডিএফ সরাসরি ড্যাশবোর্ড থেকে অনলাইনে পড়তে পারবেন।",
  },
  en: {
    library: "Library",
    title: "My purchases",
    count: (n: number) => `${n} approved ${n === 1 ? "PDF" : "PDFs"} · lifetime access`,
    addMore: "Add more PDFs",
    emptyTitle: "Nothing here yet",
    emptyBody: "Once an admin approves your payment, the PDF appears here with a secure download button.",
    explore: "Explore the PDF store",
    owned: "Owned",
    pages: (n?: number | null) => `${n ?? "—"} pages · PDF`,
    download: "Download PDF",
    details: "Details",
    note: "Downloads use short-lived signed links tied to your account. Links expire for your security — if one expires, simply click download again.",
  },
} satisfies Record<Locale, unknown>;

export default async function PurchasesPage() {
  await requireUser("/dashboard/purchases");
  const locale = await getLocale();
  const c = copy[locale];
  const purchases = await getUserPurchases();

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/35">{c.library}</p>
          <h1 className="mt-1.5 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">{c.title}</h1>
          <p className="mt-1.5 text-sm text-black/50">{c.count(purchases.length)}</p>
        </div>
        <Link href="/store" className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:border-ink">
          {c.addMore} <ArrowRight className="size-4" />
        </Link>
      </div>

      {purchases.length === 0 ? (
        <div className="mt-8 grid place-items-center rounded-3xl border border-dashed border-black/15 bg-white px-6 py-16 text-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-brand-soft text-ink">
            <BookOpen className="size-6" />
          </span>
          <h2 className="mt-5 font-display text-2xl font-bold text-ink">{c.emptyTitle}</h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-black/50">{c.emptyBody}</p>
          <Link href="/store" className="mt-6 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-black">
            {c.explore}
          </Link>
        </div>
      ) : (
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {purchases.map((purchase) => {
            const product = purchase.product;
            if (!product) return null;
            return (
              <article key={purchase.id} className="flex gap-4 rounded-2xl border border-black/8 bg-white p-3.5 shadow-sm">
                <div className="w-[92px] shrink-0">
                  <ProductCover product={product} rounded="rounded-xl" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-green-700">
                      {c.owned}
                    </span>
                    <span className="text-[10px] text-black/35">{formatDate(purchase.createdAt)}</span>
                  </div>
                  <h2 className="mt-1.5 font-display text-base font-bold leading-snug text-ink">{product.title}</h2>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-black/40">
                    <FileText className="size-3" /> {c.pages(product.pageCount)} · {formatBdt(product.priceBdt)}
                  </p>
                  <div className="mt-auto flex items-center gap-2 pt-3">
                    <Link
                      href={`/reader/${product.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-xs font-semibold text-white hover:bg-black"
                    >
                      <BookOpen className="size-3.5" /> অনলাইনে পড়ুন
                    </Link>
                    <Link
                      href={`/store/${product.slug}`}
                      className="inline-flex items-center rounded-full border border-black/10 px-3 py-2 text-xs font-semibold text-black/55 hover:border-ink hover:text-ink"
                    >
                      {c.details}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-black/8 bg-white px-4 py-3.5 text-xs leading-relaxed text-black/50">
        <FileText className="mt-0.5 size-4 shrink-0 text-black/35" />
        {c.note}
      </div>
    </div>
  );
}