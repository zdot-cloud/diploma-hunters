"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  FileText,
  Lock,
  ShoppingBag,
  ShoppingCart,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PdfCover } from "@/components/PdfCover";
import { useStore } from "@/context/StoreContext";
import { formatBdt } from "@/data/pdfs";

function BookDetailContent() {
  const params = useParams<{ slug: string }>();
  const { getBookBySlug, hasAccessToBook, addToCart, removeFromCart, isInCart } =
    useStore();
  const book = getBookBySlug(params.slug);

  if (!book) {
    return (
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="font-heading text-2xl font-bold text-[#0B1628]">
          বইটি পাওয়া যায়নি
        </h1>
        <Link
          href="/#books"
          className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-[#0B1628] px-5 text-sm font-bold text-[#F5A623]"
        >
          সব বই দেখুন
        </Link>
      </main>
    );
  }

  const unlocked = hasAccessToBook(book.id);
  const inCart = isInCart(book.id);

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
      <Link
        href="/#books"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>সব বইয়ের তালিকা</span>
      </Link>

      <div className="mt-5 grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <PdfCover book={book} />
          <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs font-semibold text-slate-700">
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
              <FileText className="h-4 w-4 text-[#C97F0A]" />
              <span>মোট {book.totalPages} পেজ</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
              <Lock className="h-4 w-4 text-[#C97F0A]" />
              <span>ইন-ব্রাউজার রিডার</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-amber-50 px-2.5 py-1 text-xs font-bold text-[#C97F0A]">
              ডিপ্লোমা ১ম সেমিস্টার
            </span>
            <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
              কোড: {book.subjectCode}
            </span>
          </div>

          <h1 className="font-heading mt-3 text-2xl font-bold leading-snug text-[#0B1628] sm:text-3xl">
            {book.title}
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            {book.subtitle}
          </p>

          <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
            <h2 className="font-heading text-sm font-bold text-[#0B1628]">
              এই বইয়ে যা যা থাকছে
            </h2>
            <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
              {book.topics.map((topic) => (
                <li key={topic} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C97F0A]" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            পেমেন্ট অ্যাপ্রুভ হওয়ার পর সরাসরি ব্রাউজারের ভেতর PDF-টি ওপেন করে
            পড়তে পারবেন (ডাউনলোড ও শেয়ার বন্ধ)।
          </p>

          <div className="mt-auto flex flex-col items-stretch justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
            <div>
              <span className="block text-xs text-slate-500">মূল্য</span>
              <span className="font-heading text-3xl font-bold text-[#0B1628]">
                {formatBdt(book.priceBdt)}
              </span>
            </div>

            {unlocked ? (
              <Link
                href={`/read/${book.slug}`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 text-sm font-bold text-white"
              >
                <BookOpen className="h-4 w-4" />
                <span>ব্রাউজারে পড়ুন</span>
              </Link>
            ) : (
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() =>
                    inCart ? removeFromCart(book.id) : addToCart(book.id)
                  }
                  className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border px-4 text-sm font-bold ${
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
                      <span>কার্টে যোগ করুন</span>
                    </>
                  )}
                </button>

                <Link
                  href={`/checkout/${book.slug}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0B1628] px-6 text-sm font-bold text-[#F5A623]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>এখনই কিনুন</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function PdfDetailPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <Suspense
        fallback={
          <div className="mx-auto max-w-5xl flex-1 px-4 py-12 text-sm text-slate-500">
            লোড হচ্ছে...
          </div>
        }
      >
        <BookDetailContent />
      </Suspense>
      <Footer />
    </div>
  );
}
