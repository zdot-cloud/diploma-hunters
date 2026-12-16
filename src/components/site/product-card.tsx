import Link from "next/link";
import { Layers, Sparkles } from "lucide-react";
import { ProductCover } from "@/components/site/product-cover";
import { BuyNowButton } from "@/components/site/buy-now-button";
import { PreviewDialog } from "@/components/site/preview-dialog";
import { formatBdt } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import type { Product } from "@/lib/types";

const cardCopy = {
  bn: {
    popular: "জনপ্রিয়",
    oneTime: "একবারে",
    buyNow: "কিনুন",
    bundleCount: (n: number) => `${n}টি পিডিএফ একসাথে`,
  },
  en: {
    popular: "Popular",
    oneTime: "One-time",
    buyNow: "Buy Now",
    bundleCount: (n: number) => `${n} PDFs included`,
  },
};

export function ProductCard({ product, locale = "bn" }: { product: Product; locale?: Locale }) {
  const c = cardCopy[locale];
  const bundleCount = product.bundlePdfs?.length ?? 0;
  return (
    <article className="group relative flex flex-col rounded-[1.6rem] border border-black/8 bg-card p-3 transition-all duration-300 hover:-translate-y-1 hover:border-black/15 hover:shadow-lift">
      <div className="relative">
        <Link href={`/store/${product.slug}`} aria-label={`View ${product.title}`}>
          <ProductCover product={product} className="transition-transform duration-500 group-hover:scale-[1.015]" />
        </Link>
        {product.isFeatured && (
          <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-brand px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-ink shadow-sm">
            <Sparkles className="size-3" />
            {c.popular}
          </span>
        )}
        {bundleCount > 0 && (
          <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-ink/90 px-2.5 py-1 text-[10px] font-bold text-white shadow-sm backdrop-blur-sm">
            <Layers className="size-3 text-brand" />
            {c.bundleCount(bundleCount)}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-1.5 pb-1 pt-4">
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-black/45">
          <span>{product.category}</span>
          <span>{product.edition ?? "PDF"}</span>
        </div>
        <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-[-0.02em] text-ink">
          <Link href={`/store/${product.slug}`} className="hover:underline hover:decoration-brand hover:decoration-2 hover:underline-offset-4">
            {product.title}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-black/55">
          {product.shortDescription}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-dashed border-black/10 pt-4">
          <div>
            <p className="font-display text-xl font-bold tracking-[-0.03em] text-ink">
              {formatBdt(product.priceBdt)}
            </p>
            <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-black/40">{c.oneTime}</p>
          </div>
          <div className="flex items-center gap-1.5">
            <PreviewDialog product={product} locale={locale} />
            <BuyNowButton slug={product.slug} size="sm" label={c.buyNow} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProductCardGrid({ products, locale = "bn" }: { products: Product[]; locale?: Locale }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} locale={locale} />
      ))}
    </div>
  );
}
