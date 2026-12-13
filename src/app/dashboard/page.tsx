"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  Ban,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  LogOut,
  Mail,
  Phone,
  ShoppingBag,
  User,
  Wallet,
  XCircle,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PdfCover } from "@/components/PdfCover";
import { useStore } from "@/context/StoreContext";
import { formatBdt } from "@/data/pdfs";

function StudentDashboardContent() {
  const searchParams = useSearchParams();
  const submittedCode = searchParams.get("submitted");
  const { user, logout, books, orders, hasAccessToBook, changeStudentPassword } =
    useStore();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [pwMessage, setPwMessage] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMessage(null);
    if (newPassword.length < 6) {
      setPwMessage({
        type: "err",
        text: "নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।",
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwMessage({
        type: "err",
        text: "দুটি পাসওয়ার্ড মেলেনি।",
      });
      return;
    }
    const res = await changeStudentPassword(newPassword);
    if (res.ok) {
      setNewPassword("");
      setConfirmPassword("");
      setPwMessage({
        type: "ok",
        text: "আপনার পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে।",
      });
    } else {
      setPwMessage({
        type: "err",
        text: res.error || "পাসওয়ার্ড পরিবর্তন করা যায়নি।",
      });
    }
  };

  const myOrders = user
    ? orders.filter(
        (o) =>
          o.userId === user.id ||
          o.userEmail.toLowerCase() === user.email.toLowerCase()
      )
    : [];

  const unlockedBooks = books.filter((b) => hasAccessToBook(b.id));
  const pendingCount = myOrders.filter((o) => o.status === "pending").length;
  const totalSpent = myOrders
    .filter((o) => o.status === "approved")
    .reduce((sum, o) => sum + o.amountBdt, 0);

  if (!user) {
    return (
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-4 py-14 text-center">
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1628] text-[#F5A623]">
            <GraduationCap className="h-6 w-6" />
          </div>
          <h1 className="font-heading mt-4 text-2xl font-bold text-[#0B1628]">
            স্টুডেন্ট ড্যাশবোর্ড
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            আপনার কেনা PDF বইগুলো পড়তে এবং অর্ডার দেখতে সাইন ইন করুন।
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              href="/login"
              className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#0B1628] text-sm font-bold text-[#F5A623]"
            >
              সাইন ইন করুন
            </Link>
            <Link
              href="/signup"
              className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-slate-300 bg-white text-sm font-bold text-[#0B1628]"
            >
              নতুন অ্যাকাউন্ট খুলুন
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
      {/* Student Profile Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0B1628] text-[#F5A623]">
              <User className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-heading text-xl font-bold text-[#0B1628] sm:text-2xl">
                  {user.fullName}
                </h1>
                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-[#C97F0A]">
                  ১ম সেমিস্টার
                </span>
              </div>
              <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <GraduationCap className="h-3.5 w-3.5 text-[#C97F0A]" />
                  {user.department}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5 text-slate-400" />
                  {user.email}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  {user.phone}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={logout}
            className="inline-flex min-h-[42px] w-fit items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-xs font-bold text-[#0B1628]"
          >
            <LogOut className="h-4 w-4" />
            <span>লগআউট</span>
          </button>
        </div>

        {/* Student Quick Metrics */}
        <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5">
          <div className="rounded-xl bg-[#F8FAFC] p-3.5">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>আমার বই</span>
              <BookOpen className="h-4 w-4 text-[#0B1628]" />
            </div>
            <p className="font-heading mt-1 text-xl font-bold text-[#0B1628]">
              {unlockedBooks.length}টি
            </p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-3.5">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>পেন্ডিং</span>
              <Clock className="h-4 w-4 text-amber-600" />
            </div>
            <p className="font-heading mt-1 text-xl font-bold text-[#0B1628]">
              {pendingCount}টি
            </p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-3.5">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>মোট ক্রয়</span>
              <Wallet className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="font-heading mt-1 text-xl font-bold text-[#0B1628]">
              {formatBdt(totalSpent)}
            </p>
          </div>
        </div>
      </section>

      {user.isBanned && (
        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          <Ban className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <div>
            <p className="font-bold">আপনার অ্যাকাউন্ট ব্যান করা হয়েছে</p>
            <p className="mt-0.5 text-xs text-red-800">
              বিস্তারিত জানতে অ্যাডমিনের সাথে যোগাযোগ করুন।
            </p>
          </div>
        </div>
      )}

      {submittedCode && (
        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <p className="font-bold">অর্ডার ({submittedCode}) জমা হয়েছে!</p>
            <p className="mt-0.5 text-xs text-emerald-800">
              পেমেন্ট যাচাই হয়ে অ্যাপ্রুভ হলে নিচে আপনার বই আনলক হয়ে যাবে।
            </p>
          </div>
        </div>
      )}

      {/* My Unlocked Books */}
      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-[#0B1628]">
            আমার কেনা বই ({unlockedBooks.length})
          </h2>
          <Link
            href="/#books"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#C97F0A]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>আরও বই দেখুন</span>
          </Link>
        </div>

        {unlockedBooks.length === 0 ? (
          <div className="mt-3 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <p className="text-sm text-slate-600">
              আপনার ড্যাশবোর্ডে এখনো কোনো বই আনলক হয়নি।
            </p>
            <Link
              href="/#books"
              className="mt-3 inline-flex min-h-[42px] items-center rounded-xl bg-[#0B1628] px-4 text-xs font-bold text-[#F5A623]"
            >
              সব বই দেখুন
            </Link>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {unlockedBooks.map((book) => (
              <div
                key={book.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs"
              >
                <PdfCover book={book} compact />
                <h3 className="font-heading mt-3 text-base font-bold text-[#0B1628]">
                  {book.title}
                </h3>
                <Link
                  href={`/read/${book.slug}`}
                  className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B1628] text-sm font-bold text-[#F5A623]"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>ব্রাউজারে পড়ুন</span>
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* My Orders */}
      <section className="mt-10">
        <h2 className="font-heading text-lg font-bold text-[#0B1628]">
          আমার অর্ডারসমূহ ({myOrders.length})
        </h2>

        {myOrders.length === 0 ? (
          <div className="mt-3 rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            এখনো কোনো অর্ডার করা হয়নি।
          </div>
        ) : (
          <div className="mt-3 space-y-3">
            {myOrders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded bg-slate-100 px-2 py-0.5 font-bold text-[#0B1628]">
                          {order.orderCode}
                        </span>
                        <span
                          className={`rounded px-2 py-0.5 font-bold uppercase ${
                            order.paymentMethod === "bkash"
                              ? "bg-[#E2136E]/10 text-[#E2136E]"
                              : "bg-[#F26522]/10 text-[#F26522]"
                          }`}
                        >
                          {order.paymentMethod}
                        </span>
                        <span className="text-slate-500">
                          TrxID: {order.trxId}
                        </span>
                      </div>
                      <p className="font-heading mt-1 text-sm font-bold text-[#0B1628]">
                        {order.bookTitle}
                      </p>
                      <p className="text-xs text-slate-500">
                        {formatBdt(order.amountBdt)} • Sender:{" "}
                        {order.senderNumber}
                      </p>
                      {order.status === "rejected" && order.rejectionReason && (
                        <p className="mt-1 text-xs font-semibold text-red-600">
                          কারণ: {order.rejectionReason}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {order.status === "pending" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                          <Clock className="h-3.5 w-3.5" />
                          পেন্ডিং
                        </span>
                      )}
                      {order.status === "approved" && (
                        <>
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            অ্যাপ্রুভড
                          </span>
                          {order.items[0] && (
                            <Link
                              href={`/read/${order.items[0].bookSlug}`}
                              className="inline-flex min-h-[36px] items-center rounded-lg bg-[#0B1628] px-3 text-xs font-bold text-[#F5A623]"
                            >
                              পড়ুন
                            </Link>
                          )}
                        </>
                      )}
                      {order.status === "rejected" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-700">
                          <XCircle className="h-3.5 w-3.5" />
                          বাতিল
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Visual 3-Step Order Progress Timeline */}
                  <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-[11px] font-semibold">
                    <div className="flex items-center gap-1.5 text-emerald-700">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      <span>১. অর্ডার জমা</span>
                    </div>
                    <div
                      className={`flex items-center gap-1.5 ${
                        order.status === "approved"
                          ? "text-emerald-700"
                          : order.status === "rejected"
                          ? "text-red-600"
                          : "text-amber-700"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          order.status === "approved"
                            ? "bg-emerald-500"
                            : order.status === "rejected"
                            ? "bg-red-500"
                            : "bg-amber-500"
                        }`}
                      />
                      <span>২. পেমেন্ট যাচাই</span>
                    </div>
                    <div
                      className={`flex items-center gap-1.5 ${
                        order.status === "approved"
                          ? "text-emerald-700"
                          : order.status === "rejected"
                          ? "text-red-600"
                          : "text-slate-400"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          order.status === "approved"
                            ? "bg-emerald-500"
                            : order.status === "rejected"
                            ? "bg-red-500"
                            : "bg-slate-300"
                        }`}
                      />
                      <span>
                        {order.status === "rejected"
                          ? "৩. বাতিল হয়েছে"
                          : "৩. বই আনলকড"}
                      </span>
                    </div>
                  </div>
                </div>
            ))}
          </div>
        )}
      </section>

      {/* Student Password Change */}
      <section className="mt-10 max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="flex items-center gap-2">
          <KeyRound className="h-4 w-4 text-[#C97F0A]" />
          <h2 className="font-heading text-base font-bold text-[#0B1628]">
            পাসওয়ার্ড পরিবর্তন করুন
          </h2>
        </div>

        <form onSubmit={handlePasswordChange} className="mt-4 space-y-3">
          <div>
            <label className="block text-xs font-bold text-slate-700">
              নতুন পাসওয়ার্ড
            </label>
            <div className="relative mt-1">
              <input
                type={showNewPw ? "text" : "password"}
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="কমপক্ষে ৬ অক্ষর"
                className="min-h-[42px] w-full rounded-xl border border-slate-300 pr-10 pl-3.5 text-sm outline-none focus:border-[#0B1628]"
              />
              <button
                type="button"
                onClick={() => setShowNewPw((v) => !v)}
                aria-label={showNewPw ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন"}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400"
              >
                {showNewPw ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700">
              পাসওয়ার্ড নিশ্চিত করুন
            </label>
            <div className="relative mt-1">
              <input
                type={showConfirmPw ? "text" : "password"}
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="আবার লিখুন"
                className="min-h-[42px] w-full rounded-xl border border-slate-300 pr-10 pl-3.5 text-sm outline-none focus:border-[#0B1628]"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPw((v) => !v)}
                aria-label={showConfirmPw ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন"}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400"
              >
                {showConfirmPw ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {pwMessage && (
            <p
              className={`text-xs font-bold ${
                pwMessage.type === "ok" ? "text-emerald-700" : "text-red-600"
              }`}
            >
              {pwMessage.text}
            </p>
          )}

          <button
            type="submit"
            className="min-h-[44px] w-full rounded-xl bg-[#0B1628] text-sm font-bold text-[#F5A623]"
          >
            পাসওয়ার্ড আপডেট করুন
          </button>
        </form>
      </section>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <Suspense
        fallback={
          <div className="mx-auto max-w-5xl flex-1 px-4 py-12 text-sm text-slate-500">
            ড্যাশবোর্ড লোড হচ্ছে...
          </div>
        }
      >
        <StudentDashboardContent />
      </Suspense>
      <Footer />
    </div>
  );
}
