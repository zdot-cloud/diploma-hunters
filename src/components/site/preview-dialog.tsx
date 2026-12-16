"use client";

import Link from "next/link";
import { useState } from "react";
import { BookOpen, Eye, FileText, Layers, LockKeyhole, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ProductCover } from "@/components/site/product-cover";
import { CanvasPdfViewer } from "@/components/reader/canvas-pdf-viewer";
import { formatBdt } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import type { Product } from "@/lib/types";

export function PreviewDialog({
  product,
  label,
}: {
  product: Product;
  locale?: Locale;
  label?: string;
}) {
  const [showInlinePdf, setShowInlinePdf] = useState(false);
  const bundlePdfs = product.bundlePdfs ?? [];

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) setShowInlinePdf(false);
      }}
    >
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="rounded-full border-black/15 bg-transparent text-xs font-semibold text-ink hover:bg-black/5"
        >
          <Eye className="size-3.5" />
          {label ?? "প্রিভিউ"}
        </Button>
      </DialogTrigger>
      <DialogContent
        className="max-h-[92vh] overflow-y-auto sm:max-w-3xl select-none"
        onContextMenu={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle className="font-display text-xl">{product.title}</DialogTitle>
          <DialogDescription>
            {product.pageCount
              ? `এই ${product.pageCount} পৃষ্ঠার পিডিএফ প্যাকের সুরক্ষিত অনলাইন প্রিভিউ (ডাউনলোড বন্ধ)।`
              : "এই পিডিএফ প্যাকের সুরক্ষিত অনলাইন প্রিভিউ (ডাউনলোড বন্ধ)।"}
          </DialogDescription>
        </DialogHeader>

        {showInlinePdf ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-ink">
                <LockKeyhole className="size-3.5" /> সুরক্ষিত অনলাইন প্রিভিউ (সর্বোচ্চ ৩ পেজ)
              </span>
              <button
                type="button"
                onClick={() => setShowInlinePdf(false)}
                className="rounded-full border border-black/15 px-3 py-1 text-xs font-semibold text-ink hover:bg-black/5"
              >
                তথ্যে ফিরে যান
              </button>
            </div>
            <div className="h-[60vh] overflow-hidden rounded-2xl border border-black/10">
              <CanvasPdfViewer
                url={`/api/preview/${product.id}`}
                cacheKey={`preview:${product.id}:${product.previewPath ?? "sample"}`}
                userSeed="public-preview"
                watermarkText="Diploma Hunters Preview"
                maxPages={3}
                compact
                enablePrivacyShield={false}
              />
            </div>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-[190px_1fr]">
            <ProductCover product={product} />
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-ink">
                  {formatBdt(product.priceBdt)}
                </span>
                <span className="rounded-full border border-black/10 px-3 py-1 text-xs font-semibold text-black/60">
                  {product.category}
                </span>
                {bundlePdfs.length > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-brand">
                    <Layers className="size-3" /> {bundlePdfs.length}টি পিডিএফ একসাথে
                  </span>
                )}
              </div>

              <p className="text-sm leading-relaxed text-black/65">{product.shortDescription}</p>

              {bundlePdfs.length > 0 && (
                <div className="rounded-2xl border border-black/10 bg-[#faf9f5] p-3.5">
                  <p className="mb-2 flex items-center gap-1.5 text-xs font-bold text-ink">
                    <FileText className="size-3.5 text-brand" /> ভেতরে যে পিডিএফগুলো থাকছে:
                  </p>
                  <ul className="space-y-1 text-xs text-black/70">
                    {bundlePdfs.map((item, idx) => (
                      <li key={item.id}>
                        {idx + 1}. {item.title}
                        {item.pageCount ? ` (${item.pageCount} পৃষ্ঠা)` : ""}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex items-start gap-2 rounded-2xl border border-black/10 bg-black/[0.02] p-3.5 text-xs text-black/60">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-green-700" />
                <span>
                  সম্পূর্ণ পিডিএফ প্রাইভেট এবং অ্যাডমিন-যাচাইকৃত পেমেন্টের পরেই ড্যাশবোর্ডে ১০০%
                  অনলাইনে পড়ার জন্য আনলক হয়।
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  onClick={() => setShowInlinePdf(true)}
                  className="rounded-full bg-ink text-white hover:bg-black"
                >
                  <BookOpen className="size-4" /> অনলাইন প্রিভিউ দেখুন
                </Button>
                <Button asChild variant="outline" className="rounded-full">
                  <Link href={`/store/${product.slug}`}>বিস্তারিত ও কিনুন</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
