import { BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { brandAccent } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductCover({
  product,
  className,
  rounded = "rounded-2xl",
}: {
  product: Pick<Product, "title" | "coverUrl" | "category" | "pageCount" | "accent" | "edition">;
  className?: string;
  rounded?: string;
}) {
  const accent = product.accent ?? brandAccent(product.title);

  return (
    <div
      className={cn(
        "relative aspect-[3/4] w-full overflow-hidden border border-black/10 bg-[#f7f5ee]",
        rounded,
        className
      )}
    >
      {product.coverUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={product.coverUrl}
          alt={`${product.title} cover`}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      ) : (
        <>
          <div className="absolute inset-0 brand-grid opacity-60" />
          <div
            className="absolute -right-12 -top-12 size-44 rounded-full opacity-80 blur-[1px]"
            style={{ backgroundColor: accent }}
          />
          <div
            className="absolute -left-10 top-1/3 size-28 rotate-12 rounded-3xl opacity-40"
            style={{ backgroundColor: accent }}
          />
          <div className="relative flex h-full flex-col justify-between p-4 sm:p-5">
            <div className="flex items-start justify-between gap-2">
              <span className="rounded-full border border-black/15 bg-white/70 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-black/70 backdrop-blur">
                DH Notes
              </span>
              <span className="rounded-full bg-ink px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-brand">
                PDF
              </span>
            </div>

            <div className="flex flex-1 items-center justify-center py-4">
              <span className="grid size-16 place-items-center rounded-2xl border border-black/10 bg-white/60 text-ink backdrop-blur-sm sm:size-20">
                <BookOpen className="size-7 sm:size-8" strokeWidth={1.6} />
              </span>
            </div>

            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-black/55">
                {product.category || "First Semester"}
              </p>
              <h3 className="mt-1 font-display text-lg font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-xl">
                {product.title}
              </h3>
              <div className="mt-3 h-px w-full bg-black/10" />
              <div className="mt-2 flex items-center justify-between text-[9px] font-medium uppercase tracking-[0.14em] text-black/55">
                <span>Diploma Hunters</span>
                <span>{product.pageCount ? `${product.pageCount} pages` : product.edition || "Notes"}</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
