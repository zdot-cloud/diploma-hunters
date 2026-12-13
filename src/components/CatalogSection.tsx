"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BookOpen,
  Check,
  CheckCircle2,
  Search,
  ShoppingBag,
  ShoppingCart,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatBdt } from "@/data/pdfs";
import { PdfCover } from "./PdfCover";

export function CatalogSection() {
  const { books, hasAccessToBook, addToCart, removeFromCart, isInCart } =
    useStore();

  const [query, setQuery] = useState("");
  const [selectedCode, setSelectedCode] = useState<string>("all");

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((b) => {
      const matchesCode = selectedCode === "all" || b.id === selectedCode;
      if (!matchesCode) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.shortTitle.toLowerCase().includes(q) ||
        b.subjectCode.toLowerCase().includes(q) ||
        b.subtitle.toLowerCase().includes(q)
      );
    });
  }, [books, query, selectedCode]);

  return (
    <section id="books" className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold text-[#C97F0A]">
            ডিপ্লোমা ১ম সেমিস্টার
          </span>
          <h2 className="font-heading text-2xl font-bold text-[#0B1628] sm:text-3xl">
            সকল বিষয় ও PDF বই
          </h2>
        </div>
        <p className="text-xs text-slate-600 sm:text-sm">
          দেখানো হচ্ছে {filteredBooks.length}টি / মোট {books.length}টি বই
        </p>
      </div>

      {/* Live Search & Quick Subject Filter */}
      {books.length > 0 && (
        <div className="mt-5 space-y-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="বইয়ের নাম বা বিষয় কোড দিয়ে খুঁজুন (যেমন: 25911, Mathematics, Physics)..."
              className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white pr-10 pl-10 text-sm outline-none focus:border-[#0B1628]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="সার্চ মুছুন"
                className="absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCode("all")}
              className={`min-h-[36px] rounded-full px-3.5 text-xs font-bold ${
                selectedCode === "all"
                  ? "bg-[#0B1628] text-[#F5A623]"
                  : "border border-slate-200 bg-white text-slate-700"
              }`}
            >
              সব বিষয় ({books.length})
            </button>
            {books.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedCode(b.id)}
                className={`min-h-[36px] rounded-full px-3.5 text-xs font-bold ${
                  selectedCode === b.id
                    ? "bg-[#0B1628] text-[#F5A623]"
                    : "border border-slate-200 bg-white text-slate-700"
                }`}
              >
                {b.shortTitle}
              </button>
            ))}
          </div>
        </div>
      )}

      {books.length === 0 ? (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          এখনো কোনো বই যোগ করা হয়নি।
        </div>
      ) : filteredBooks.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="text-sm font-semibold text-slate-700">
            &ldquo;{query}&rdquo; নামে কোনো বই পাওয়া যায়নি।
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCode("all");
            }}
            className="mt-3 inline-flex min-h-[40px] items-center rounded-xl bg-[#0B1628] px-4 text-xs font-bold text-[#F5A623]"
          >
            সব বই দেখান
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {filteredBooks.map((book) => {
            const unlocked = hasAccessToBook(book.id);
            const inCart = isInCart(book.id);

            return (
              <article
                key={book.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs"
              >
                <Link href={`/pdfs/${book.slug}`} className="block">
                  <PdfCover book={book} />
                </Link>

                <div className="mt-4 flex flex-1 flex-col">
                  <Link href={`/pdfs/${book.slug}`}>
                    <h3 className="font-heading text-lg font-bold leading-snug text-[#0B1628]">
                      {book.title}
                    </h3>
                  </Link>

                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {book.subtitle}
                  </p>

                  <div className="mt-auto pt-4">
                    <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                      <span className="font-heading text-2xl font-bold text-[#0B1628]">
                        {formatBdt(book.priceBdt)}
                      </span>
                      {unlocked ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          কেনা আছে
                        </span>
                      ) : (
                        <Link
                          href={`/pdfs/${book.slug}`}
                          className="text-xs font-bold text-slate-600 underline underline-offset-2"
                        >
                          বিস্তারিত
                        </Link>
                      )}
                    </div>

                    {unlocked ? (
                      <Link
                        href={`/read/${book.slug}`}
                        className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 text-sm font-bold text-white"
                      >
                        <BookOpen className="h-4 w-4" />
                        <span>ব্রাউজারে পড়ুন</span>
                      </Link>
                    ) : (
                      <div className="mt-3 grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            inCart
                              ? removeFromCart(book.id)
                              : addToCart(book.id)
                          }
                          className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-bold sm:text-sm ${
                            inCart
                              ? "border-amber-400 bg-amber-50 text-[#0B1628]"
                              : "border-slate-300 bg-white text-[#0B1628]"
                          }`}
                        >
                          {inCart ? (
                            <>
                              <Check className="h-4 w-4 text-[#C97F0A]" />
                              <span>কার্টে আছে</span>
                            </>
                          ) : (
                            <>
                              <ShoppingCart className="h-4 w-4" />
                              <span>কার্টে যোগ</span>
                            </>
                          )}
                        </button>

                        <Link
                          href={`/checkout/${book.slug}`}
                          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#0B1628] px-3 text-xs font-bold text-[#F5A623] sm:text-sm"
                        >
                          <ShoppingBag className="h-4 w-4" />
                          <span>এখনই কিনুন</span>
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
