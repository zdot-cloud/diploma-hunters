"use client";

import Link from "next/link";
import {
  BookOpen,
  Check,
  CheckCircle2,
  ShoppingBag,
  ShoppingCart,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatBdt } from "@/data/pdfs";
import { PdfCover } from "./PdfCover";

export function CatalogSection() {
  const { books, hasAccessToBook, addToCart, removeFromCart, isInCart } =
    useStore();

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
          মোট {books.length}টি বই পাওয়া যাচ্ছে
        </p>
      </div>

      {books.length === 0 ? (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          এখনো কোনো বই যোগ করা হয়নি।
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {books.map((book) => {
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
