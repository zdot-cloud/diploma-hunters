import Link from "next/link";
import { AlertTriangle, ArrowUpRight, BookOpen, Check, EyeOff, Plus, Sparkles } from "lucide-react";
import { getAdminProducts } from "@/lib/admin-data";
import { formatBdt } from "@/lib/format";
import { ProductCover } from "@/components/site/product-cover";
import { DeleteProductButton } from "@/components/admin/delete-product";
import { toggleProductActiveAction } from "@/app/actions/admin";
import { getLocale } from "@/lib/locale";
import type { Locale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ error?: string; deleted?: string }>;

const copy = {
  bn: {
    catalogue: "ক্যাটালগ",
    title: "পিডিএফ ব্যবস্থাপনা",
    count: (total: number, active: number) => `${total}টি মোট · ${active}টি স্টোরফ্রন্টে সক্রিয়`,
    upload: "পিডিএফ আপলোড",
    deleted: "পিডিএফ সফলভাবে মুছে ফেলা হয়েছে।",
    noPdfs: "এখনো কোনো পিডিএফ নেই",
    noPdfsBody: "প্রথম স্টাডি প্যাক আপলোড করুন, কভার যোগ করুন ও দাম সেট করে স্টোরে প্রকাশ করুন।",
    uploadFirst: "একটি পিডিএফ আপলোড করুন",
    colPdf: "পিডিএফ",
    colPrice: "মূল্য",
    colStatus: "স্ট্যাটাস",
    colVisibility: "দৃশ্যমানতা",
    colActions: "অ্যাকশন",
    active: "সক্রিয়",
    hidden: "লুকানো",
    deactivate: "নিষ্ক্রিয় করুন",
    activate: "সক্রিয় করুন",
    hide: "লুকান",
    show: "দেখান",
    edit: "এডিট",
    pages: (n?: number | null) => `${n ?? "—"} পৃষ্ঠা`,
    note: "একটি পিডিএফ নিষ্ক্রিয় করলে সেটি স্টোর থেকে লুকিয়ে যায় এবং নতুন অর্ডার বন্ধ হয়, তবে যারা আগে কিনেছেন তাদের ডাউনলোড অ্যাক্সেস থাক থাকে।",
  },
  en: {
    catalogue: "Catalogue",
    title: "PDF management",
    count: (total: number, active: number) => `${total} total · ${active} active in the storefront`,
    upload: "Upload PDF",
    deleted: "PDF deleted successfully.",
    noPdfs: "No PDFs yet",
    noPdfsBody: "Upload your first study pack, add a cover and set the price to publish it in the store.",
    uploadFirst: "Upload a PDF",
    colPdf: "PDF",
    colPrice: "Price",
    colStatus: "Status",
    colVisibility: "Visibility",
    colActions: "Actions",
    active: "Active",
    hidden: "Hidden",
    deactivate: "Deactivate",
    activate: "Activate",
    hide: "Hide",
    show: "Show",
    edit: "Edit",
    pages: (n?: number | null) => `${n ?? "—"} pages`,
    note: "Deactivating a PDF hides it from the store and blocks new orders, but students who already bought it keep their download access.",
  },
} satisfies Record<Locale, unknown>;

export default async function AdminProductsPage({ searchParams }: { searchParams: SearchParams }) {
  const [products, params] = await Promise.all([getAdminProducts(), searchParams]);
  const locale = await getLocale();
  const c = copy[locale];
  const activeCount = products.filter((p) => p.isActive).length;

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/35">{c.catalogue}</p>
          <h1 className="mt-1.5 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">{c.title}</h1>
          <p className="mt-1.5 text-sm text-black/50">{c.count(products.length, activeCount)}</p>
        </div>
        <Link href="/dh-admin/products/new" className="inline-flex items-center gap-1.5 self-start rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-black">
          <Plus className="size-4" /> {c.upload}
        </Link>
      </div>

      {params.error && (
        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" /> {params.error}
        </div>
      )}
      {params.deleted && (
        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-green-200 bg-green-50 px-3.5 py-3 text-sm text-green-800">
          <Check className="mt-0.5 size-4 shrink-0" /> {c.deleted}
        </div>
      )}

      {products.length === 0 ? (
        <div className="mt-7 grid place-items-center rounded-2xl border border-dashed border-black/15 bg-white px-6 py-16 text-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-brand-soft">
            <BookOpen className="size-6" />
          </span>
          <h2 className="mt-5 font-display text-2xl font-bold text-ink">{c.noPdfs}</h2>
          <p className="mt-2 max-w-sm text-sm text-black/50">{c.noPdfsBody}</p>
          <Link href="/dh-admin/products/new" className="mt-6 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-black">
            {c.uploadFirst}
          </Link>
        </div>
      ) : (
        <div className="mt-6 overflow-hidden rounded-2xl border border-black/8 bg-white shadow-sm">
          <div className="hidden grid-cols-[1.9fr_0.7fr_0.7fr_0.8fr_auto] gap-3 border-b border-black/5 bg-black/[0.015] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-black/35 md:grid">
            <span>{c.colPdf}</span>
            <span>{c.colPrice}</span>
            <span>{c.colStatus}</span>
            <span>{c.colVisibility}</span>
            <span className="text-right">{c.colActions}</span>
          </div>
          <div className="divide-y divide-black/5">
            {products.map((product) => (
              <div key={product.id} className="grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-4 transition hover:bg-black/[0.015] md:grid-cols-[1.9fr_0.7fr_0.7fr_0.8fr_auto] md:px-5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="w-10 shrink-0">
                    <ProductCover product={product} rounded="rounded-lg" />
                  </div>
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 truncate text-sm font-bold text-ink">
                      {product.title}
                      {product.isFeatured && <Sparkles className="size-3 shrink-0 text-amber-500" />}
                    </p>
                    <p className="truncate text-[11px] text-black/40">
                      /{product.slug} · {c.pages(product.pageCount)}
                    </p>
                  </div>
                </div>

                <div className="hidden md:block">
                  <p className="text-sm font-semibold text-ink">{formatBdt(product.priceBdt)}</p>
                  <p className="text-[10px] text-black/35">{product.category}</p>
                </div>

                <div className="hidden md:block">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${product.isActive ? "bg-green-50 text-green-700" : "bg-black/5 text-black/40"}`}>
                    {product.isActive ? <Check className="size-2.5" /> : <EyeOff className="size-2.5" />}
                    {product.isActive ? c.active : c.hidden}
                  </span>
                </div>

                <div className="hidden md:block">
                  <form action={toggleProductActiveAction}>
                    <input type="hidden" name="id" value={product.id} />
                    <input type="hidden" name="next" value={String(!product.isActive)} />
                    <button type="submit" className="text-xs font-semibold text-black/45 underline-offset-2 hover:text-ink hover:underline">
                      {product.isActive ? c.deactivate : c.activate}
                    </button>
                  </form>
                </div>

                <div className="flex items-center justify-end gap-1.5">
                  <form action={toggleProductActiveAction} className="md:hidden">
                    <input type="hidden" name="id" value={product.id} />
                    <input type="hidden" name="next" value={String(!product.isActive)} />
                    <button
                      type="submit"
                      className={`h-8 rounded-lg border px-2.5 text-[11px] font-semibold ${
                        product.isActive
                          ? "border-black/10 text-black/45 hover:border-ink hover:text-ink"
                          : "border-green-200 bg-green-50 text-green-700"
                      }`}
                    >
                      {product.isActive ? c.hide : c.show}
                    </button>
                  </form>
                  <Link
                    href={`/dh-admin/products/${product.id}`}
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-black/10 px-2.5 text-[11px] font-semibold text-ink hover:border-ink"
                  >
                    {c.edit} <ArrowUpRight className="size-3" />
                  </Link>
                  <DeleteProductButton id={product.id} title={product.title} locale={locale} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-black/8 bg-white px-4 py-3.5 text-xs leading-relaxed text-black/50">
        <EyeOff className="mt-0.5 size-4 shrink-0 text-black/30" />
        {c.note}
      </div>
    </div>
  );
}