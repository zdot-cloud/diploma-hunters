"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, Check, Copy, Lock } from "lucide-react";
import { CustomSelect } from "@/components/CustomSelect";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PdfCover } from "@/components/PdfCover";
import { useStore } from "@/context/StoreContext";
import { DIPLOMA_DEPARTMENTS, formatBdt } from "@/data/pdfs";
import { PaymentMethod } from "@/types/store";

function CheckoutContent() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const {
    user,
    books,
    cartBookIds,
    clearCart,
    paymentSettings,
    submitOrder,
    getBookBySlug,
  } = useStore();

  const isCartCheckout = params.slug === "cart";
  const checkoutBooks = isCartCheckout
    ? books.filter((b) => cartBookIds.includes(b.id))
    : (() => {
        const single = getBookBySlug(params.slug);
        return single ? [single] : [];
      })();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("bkash");
  const [buyerName, setBuyerName] = useState(user?.fullName ?? "");
  const [buyerPhone, setBuyerPhone] = useState(
    user?.phone && /^01\d{9}$/.test(user.phone) ? user.phone : ""
  );
  const [buyerEmail, setBuyerEmail] = useState(user?.email ?? "");
  const [buyerDepartment, setBuyerDepartment] = useState(
    user?.department ?? DIPLOMA_DEPARTMENTS[0]
  );
  const [senderNumber, setSenderNumber] = useState("");
  const [trxId, setTrxId] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (checkoutBooks.length === 0) {
    return (
      <main className="mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="font-heading text-2xl font-bold text-[#0B1628]">
          {isCartCheckout ? "আপনার কার্ট খালি" : "বইটি পাওয়া যায়নি"}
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

  const totalAmount = checkoutBooks.reduce((sum, b) => sum + b.priceBdt, 0);
  const activeNumber =
    paymentMethod === "bkash"
      ? paymentSettings.bkashNumber
      : paymentSettings.nagadNumber;
  const activeType =
    paymentMethod === "bkash"
      ? paymentSettings.bkashType
      : paymentSettings.nagadType;

  const handleCopyNumber = async () => {
    const cleanNum = activeNumber.replace(/[^0-9]/g, "");
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(cleanNum);
      } else {
        const ta = document.createElement("textarea");
        ta.value = cleanNum;
        ta.dataset.allowCopy = "true";
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (user?.role === "admin") {
      setError("অ্যাডমিন অ্যাকাউন্ট থেকে কোনো বই কেনা যাবে না।");
      return;
    }

    const cleanPhone = buyerPhone.replace(/\D/g, "");
    const cleanSender = senderNumber.replace(/\D/g, "");
    const bdPhoneRegex = /^01\d{9}$/;

    if (!buyerName.trim()) {
      setError("আপনার পুরো নাম লিখুন।");
      return;
    }
    if (!bdPhoneRegex.test(cleanPhone)) {
      setError("আপনার মোবাইল নম্বর অবশ্যই 01 দিয়ে শুরু এবং ১১ ডিজিটের হতে হবে।");
      return;
    }
    if (!buyerEmail.trim() || !buyerEmail.includes("@")) {
      setError("সঠিক ইমেইল ঠিকানা দেওয়া বাধ্যতামূলক।");
      return;
    }
    if (!bdPhoneRegex.test(cleanSender)) {
      setError("Sender মোবাইল নম্বর অবশ্যই 01 দিয়ে শুরু এবং ১১ ডিজিটের হতে হবে।");
      return;
    }

    setSubmitting(true);
    const res = await submitOrder({
      items: checkoutBooks.map((b) => ({
        bookId: b.id,
        bookSlug: b.slug,
        bookTitle: b.title,
        priceBdt: b.priceBdt,
      })),
      paymentMethod,
      senderNumber: cleanSender,
      trxId,
      buyerName,
      buyerPhone: cleanPhone,
      buyerEmail: buyerEmail.trim(),
      buyerDepartment,
    });
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error ?? "অর্ডার জমা দেওয়া যায়নি।");
      return;
    }

    if (isCartCheckout) {
      clearCart();
    }

    router.push(`/dashboard?submitted=${res.order?.orderCode ?? ""}`);
  };

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
      <Link
        href={isCartCheckout ? "/cart" : `/pdfs/${checkoutBooks[0].slug}`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{isCartCheckout ? "কার্টে ফিরে যান" : "বইয়ের পেজে ফিরে যান"}</span>
      </Link>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Payment Form */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-7 lg:col-span-7">
          <h1 className="font-heading text-2xl font-bold text-[#0B1628]">
            চেকআউট (bKash / Nagad)
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            পেমেন্ট করে নিচে Sender নম্বর ও TrxID জমা দিন।
          </p>

          {/* Method Toggle */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setPaymentMethod("bkash")}
              className={`min-h-[48px] rounded-xl border-2 text-sm font-bold ${
                paymentMethod === "bkash"
                  ? "border-[#E2136E] bg-[#E2136E]/5 text-[#E2136E]"
                  : "border-slate-200 bg-white text-slate-600"
              }`}
            >
              bKash (বিকাশ)
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod("nagad")}
              className={`min-h-[48px] rounded-xl border-2 text-sm font-bold ${
                paymentMethod === "nagad"
                  ? "border-[#F26522] bg-[#F26522]/5 text-[#F26522]"
                  : "border-slate-200 bg-white text-slate-600"
              }`}
            >
              Nagad (নগদ)
            </button>
          </div>

          {/* Number Box */}
          <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  {paymentMethod === "bkash" ? "বিকাশ" : "নগদ"} {activeType}
                </p>
                <p className="font-heading mt-0.5 text-2xl font-bold text-[#0B1628]">
                  {activeNumber}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyNumber}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-bold text-[#0B1628]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>কপি হয়েছে</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>কপি</span>
                  </>
                )}
              </button>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
              মোট টাকা:{" "}
              <strong className="text-[#0B1628]">
                {formatBdt(totalAmount)}
              </strong>{" "}
              ({checkoutBooks.length}টি বই)। {paymentSettings.instruction}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  আপনার নাম *
                </label>
                <input
                  type="text"
                  required
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="আপনার পুরো নাম"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 text-sm outline-none focus:border-[#0B1628]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  মোবাইল নম্বর *
                </label>
                <input
                  type="tel"
                  required
                  maxLength={11}
                  pattern="^01[0-9]{9}$"
                  value={buyerPhone}
                  onChange={(e) =>
                    setBuyerPhone(e.target.value.replace(/\D/g, "").slice(0, 11))
                  }
                  placeholder="01XXXXXXXXX"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 text-sm outline-none focus:border-[#0B1628]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  ডিপার্টমেন্ট *
                </label>
                <div className="mt-1">
                  <CustomSelect
                    value={buyerDepartment}
                    onChange={setBuyerDepartment}
                    options={DIPLOMA_DEPARTMENTS}
                    ariaLabel="ডিপার্টমেন্ট নির্বাচন করুন"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  ইমেইল *
                </label>
                <input
                  type="email"
                  required
                  value={buyerEmail}
                  onChange={(e) => setBuyerEmail(e.target.value)}
                  placeholder="example@gmail.com"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 text-sm outline-none focus:border-[#0B1628]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  যে নম্বর থেকে টাকা পাঠিয়েছেন *
                </label>
                <input
                  type="tel"
                  required
                  maxLength={11}
                  pattern="^01[0-9]{9}$"
                  value={senderNumber}
                  onChange={(e) =>
                    setSenderNumber(
                      e.target.value.replace(/\D/g, "").slice(0, 11)
                    )
                  }
                  placeholder="01XXXXXXXXX"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 text-sm outline-none focus:border-[#0B1628]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Transaction ID (TrxID) *
                </label>
                <input
                  type="text"
                  required
                  value={trxId}
                  onChange={(e) => setTrxId(e.target.value.toUpperCase())}
                  placeholder="যেমন: BKA8X42M9Q"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 text-sm font-semibold uppercase outline-none focus:border-[#0B1628]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="min-h-[48px] w-full rounded-xl bg-[#0B1628] text-sm font-bold text-[#F5A623] disabled:opacity-60"
            >
              {submitting
                ? "সাবমিট হচ্ছে..."
                : `অর্ডার কনফার্ম করুন (${formatBdt(totalAmount)})`}
            </button>
          </form>
        </div>

        {/* Order Summary (1 book or multiple cart books) */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
            <h2 className="font-heading text-base font-bold text-[#0B1628]">
              অর্ডার সারাংশ ({checkoutBooks.length}টি বই)
            </h2>

            {checkoutBooks.length === 1 ? (
              <>
                <div className="mt-3">
                  <PdfCover book={checkoutBooks[0]} compact />
                </div>
                <h3 className="font-heading mt-3 text-base font-bold text-[#0B1628]">
                  {checkoutBooks[0].title}
                </h3>
              </>
            ) : (
              <div className="mt-3 space-y-2.5">
                {checkoutBooks.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-start justify-between gap-2 rounded-xl border border-slate-100 bg-[#F8FAFC] p-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-[#0B1628]">{b.shortTitle}</p>
                      <p className="text-slate-500">
                        কোড: {b.subjectCode} • {b.totalPages} পেজ
                      </p>
                    </div>
                    <span className="font-bold text-[#0B1628]">
                      {formatBdt(b.priceBdt)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-4 flex justify-between border-t border-slate-100 pt-3 text-base font-bold text-[#0B1628]">
              <span>সর্বমোট মূল্য</span>
              <span className="font-heading text-xl">
                {formatBdt(totalAmount)}
              </span>
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs text-slate-700">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#C97F0A]" />
              <span>
                অ্যাডমিন অ্যাপ্রুভ করার পর সবগুলো বই একসাথে ব্রাউজারে পড়তে
                পারবেন।
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <Suspense
        fallback={
          <div className="mx-auto max-w-5xl flex-1 px-4 py-12 text-sm text-slate-500">
            চেকআউট লোড হচ্ছে...
          </div>
        }
      >
        <CheckoutContent />
      </Suspense>
      <Footer />
    </div>
  );
}
