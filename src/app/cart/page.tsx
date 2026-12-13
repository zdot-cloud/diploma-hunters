"use client";

import Link from "next/link";
import { ArrowRight, ShoppingBag, ShoppingCart, Trash2 } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PdfCover } from "@/components/PdfCover";
import { useStore } from "@/context/StoreContext";
import { formatBdt } from "@/data/pdfs";

export default function CartPage() {
  const { books, cartBookIds, removeFromCart, clearCart } = useStore();

  const cartBooks = books.filter((b) => cartBookIds.includes(b.id));
  const totalAmount = cartBooks.reduce((sum, b) => sum + b.priceBdt, 0);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-heading text-2xl font-bold text-[#0B1628] sm:text-3xl">
              আমার কার্ট ({cartBooks.length})
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              একসাথে একাধিক বই সিলেক্ট করে এক পেমেন্টেই কিনতে পারবেন।
            </p>
          </div>

          {cartBooks.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-red-200 bg-white px-3.5 text-xs font-bold text-red-600"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>কার্ট খালি করুন</span>
            </button>
          )}
        </div>

        {cartBooks.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
              <ShoppingCart className="h-6 w-6" />
            </div>
            <p className="font-heading mt-3 text-lg font-bold text-[#0B1628]">
              আপনার কার্ট এখনো খালি
            </p>
            <p className="mt-1 text-sm text-slate-600">
              ১ম সেমিস্টারের পছন্দের বইগুলো কার্টে যোগ করে একসাথে কিনুন।
            </p>
            <Link
              href="/#books"
              className="mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#0B1628] px-5 text-sm font-bold text-[#F5A623]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>সব বই দেখুন</span>
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Cart Book List */}
            <div className="space-y-3 lg:col-span-7">
              {cartBooks.map((book) => (
                <div
                  key={book.id}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
                >
                  <div className="w-full sm:w-40 sm:shrink-0">
                    <PdfCover book={book} compact />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <Link
                      href={`/pdfs/${book.slug}`}
                      className="font-heading text-base font-bold text-[#0B1628]"
                    >
                      {book.title}
                    </Link>
                    <p className="mt-1 text-xs text-slate-500">
                      কোড: {book.subjectCode} • {book.totalPages} পেজ
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-heading text-xl font-bold text-[#0B1628]">
                        {formatBdt(book.priceBdt)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(book.id)}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-red-200 bg-white px-3 text-xs font-bold text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>বাদ দিন</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <h2 className="font-heading text-lg font-bold text-[#0B1628]">
                  কার্ট সারাংশ
                </h2>

                <div className="mt-4 space-y-2.5 border-b border-slate-100 pb-4 text-sm">
                  {cartBooks.map((b) => (
                    <div
                      key={b.id}
                      className="flex items-start justify-between gap-3 text-slate-600"
                    >
                      <span className="truncate">{b.shortTitle}</span>
                      <span className="shrink-0 font-semibold text-[#0B1628]">
                        {formatBdt(b.priceBdt)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between text-base font-bold text-[#0B1628]">
                  <span>সর্বমোট ({cartBooks.length}টি বই)</span>
                  <span className="font-heading text-2xl">
                    {formatBdt(totalAmount)}
                  </span>
                </div>

                <Link
                  href="/checkout/cart"
                  className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B1628] text-sm font-bold text-[#F5A623]"
                >
                  <span>একসাথে চেকআউট করুন</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/#books"
                  className="mt-3 inline-flex min-h-[42px] w-full items-center justify-center rounded-xl border border-slate-300 bg-white text-xs font-bold text-[#0B1628]"
                >
                  আরও বই যোগ করুন
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
