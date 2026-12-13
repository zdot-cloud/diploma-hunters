"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useParams } from "next/navigation";
import { ArrowLeft, Ban, Lock, ShieldCheck, ShoppingBag } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ProtectedPdfReader } from "@/components/ProtectedPdfReader";
import { useStore } from "@/context/StoreContext";

function ReadBookContent() {
  const params = useParams<{ slug: string }>();
  const { getBookBySlug, hasAccessToBook, user } = useStore();
  const book = getBookBySlug(params.slug);

  if (!book) {
    return (
      <main className="mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="font-heading text-2xl font-bold text-white">
          বইটি পাওয়া যায়নি
        </h1>
        <Link
          href="/dashboard"
          className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-[#F5A623] px-5 text-sm font-bold text-[#0B1628]"
        >
          ড্যাশবোর্ডে যান
        </Link>
      </main>
    );
  }

  const unlocked = hasAccessToBook(book.id);

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>ড্যাশবোর্ড</span>
        </Link>

        <div className="flex items-center gap-1.5 text-xs text-[#F5A623]">
          <ShieldCheck className="h-4 w-4" />
          <span>{user?.fullName || "Diploma Student"}</span>
        </div>
      </div>

      {user?.isBanned ? (
        <div className="mx-auto my-10 max-w-md rounded-2xl border border-red-400/30 bg-[#14233C] p-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/20 text-red-400">
            <Ban className="h-6 w-6" />
          </div>
          <h1 className="font-heading mt-3 text-xl font-bold text-white">
            অ্যাকাউন্ট ব্যান করা হয়েছে
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            আপনার অ্যাকাউন্টটি ব্যান থাকায় এই PDF পড়ার অনুমতি নেই।
          </p>
        </div>
      ) : !unlocked ? (
        <div className="mx-auto my-10 max-w-md rounded-2xl border border-white/15 bg-[#14233C] p-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5A623]/20 text-[#F5A623]">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="font-heading mt-3 text-xl font-bold text-white">
            বইটি এখনো আনলক হয়নি
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            পেমেন্ট করে অ্যাপ্রুভ হলেই সরাসরি ব্রাউজারে পড়তে পারবেন।
          </p>
          <Link
            href={`/checkout/${book.slug}`}
            className="mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#F5A623] px-5 text-sm font-bold text-[#0B1628]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>এখনই কিনুন</span>
          </Link>
        </div>
      ) : (
        <div>
          <h1 className="font-heading mb-4 text-lg font-bold text-white sm:text-2xl">
            {book.title}
          </h1>
          <ProtectedPdfReader book={book} />
        </div>
      )}
    </main>
  );
}

export default function ReadPdfPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#060D18] text-white">
      <Navbar />
      <Suspense
        fallback={
          <div className="mx-auto max-w-5xl flex-1 px-4 py-12 text-sm text-slate-400">
            রিডার লোড হচ্ছে...
          </div>
        }
      >
        <ReadBookContent />
      </Suspense>
    </div>
  );
}
