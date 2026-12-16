import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MessageSquare,
  RotateCcw,
  ShieldCheck,
  UserRound,
  XCircle,
} from "lucide-react";
import { getAdminOrder } from "@/lib/admin-data";
import { formatBdt, formatDateTime } from "@/lib/format";
import { PAYMENT_METHOD_LABELS } from "@/lib/constants";
import { OrderStatusBadge } from "@/components/dashboard/order-status";
import { ProductCover } from "@/components/site/product-cover";
import { reviewOrderAction } from "@/app/actions/admin";
import { getLocale } from "@/lib/locale";
import type { Locale } from "@/lib/i18n";

export const metadata = { title: "Review order", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ reviewed?: string; error?: string }>;
};

const copy = {
  bn: {
    back: "অর্ডারে ফিরে যান",
    order: "অর্ডার",
    created: "তৈরি",
    openPdf: "পিডিএফ ফাইল খুলুন",
    reviewed: "পর্যালোচনা সংরক্ষিত হয়েছে। অ্যাক্সেস ও ড্যাশবোর্ড স্ট্যাটাস আপডেট হয়েছে।",
    student: "শিক্ষার্থী",
    unnamed: "নামহীন শিক্ষার্থী",
    profile: "শিক্ষার্থী প্রোফাইল",
    pdfOrdered: "অর্ডার করা পিডিএফ",
    pages: "পৃষ্ঠা",
    viewStore: "স্টোর পেজ দেখুন",
    verification: "পেমেন্ট যাচাই",
    method: "কোন মাধ্যমে পেমেন্ট করা হয়েছে",
    trx: "ট্রানজেকশন আইডি (TrxID)",
    sender: "সেন্ডার মোবাইল নম্বর",
    submitted: "কখন পেমেন্ট করা হয়েছে",
    expected: "প্রত্যাশিত পরিমাণ",
    noPayment: "শিক্ষার্থী এখনো এই অর্ডারের পেমেন্টের তথ্য জমা দেয়নি। অনুমোদনের আগে যোগাযোগ করুন, অথবা আবার চেষ্টার সুযোগ দিতে অর্ডার বাতিল করুন।",
    match: "অনুমোদনের আগে আপনার bKash, Nagad বা Rocket স্টেটমেন্টের সাথে TrxID ও সেন্ডার নম্বর মিলিয়ে দেখুন। অনুমোদন করলে শিক্ষার্থী অনলাইনে সব পিডিএফ পড়ার অ্যাক্সেস পাবে।",
    note: "অভ্যন্তরীণ অ্যাডমিন নোট",
    decision: "অ্যাডমিন সিদ্ধান্ত",
    decisionBody: "ট্রানজেকশন যাচাইয়ের পরেই অনুমোদন করো। নোট অভ্যন্তরীণ এবং শিক্ষার্থীকে কখনো দেখানো হয় না।",
    notePlaceholder: "যেমন bKash স্টেটমেন্টে যাচাই হয়েছে — TrxID মিলেছে।",
    approve: "অনুমোদন ও অ্যাক্সেস দিন",
    reject: "পেমেন্ট বাতিল",
    approveHint: "পেমেন্টের তথ্য জমা দিলেই অনুমোদন আনলক হবে।",
    complete: "পর্যালোচনা সম্পন্ন",
    completeBody: "এই অর্ডার ইতিমধ্যে পর্যালোচনা করা হয়েছে। অনুমোদন ও বাতিল চূড়ান্ত — শিক্ষার্থীকে আবার পেমেন্ট করতে হলে নতুন অর্ডার তৈরি করুন।",
    timeline: "অর্ডার টাইমলাইন",
    tCreated: "তৈরি",
    tPayment: "পেমেন্ট",
    tReviewed: "পর্যালোচিত",
    notSubmitted: "জমা হয়নি",
    pending: "অপেক্ষমাণ",
  },
  en: {
    back: "Back to orders",
    order: "Order",
    created: "Created",
    openPdf: "Open PDF file",
    reviewed: "Review saved. Access and dashboard statuses are updated.",
    student: "Student",
    unnamed: "Unnamed student",
    profile: "Student profile",
    pdfOrdered: "PDF ordered",
    pages: "pages",
    viewStore: "View store page",
    verification: "Payment verification",
    method: "Method",
    trx: "Transaction ID",
    sender: "Sender number",
    submitted: "Submitted",
    expected: "Expected amount",
    noPayment: "The student hasn’t submitted payment details for this order yet. Reach out before approving, or reject the order to let them try again.",
    match: "Match the TrxID and sender number against your bKash/Nagad statement before approving. Approval permanently grants this student download access.",
    note: "Internal admin note",
    decision: "Admin decision",
    decisionBody: "Approve only after verifying the transaction. Notes are internal and never shown to the student.",
    notePlaceholder: "e.g. Verified in bKash statement — TrxID matches.",
    approve: "Approve & grant access",
    reject: "Reject payment",
    approveHint: "Approval unlocks once payment details are submitted.",
    complete: "Review complete",
    completeBody: "This order was already reviewed. Approval and rejection are final — create a new order if the student needs to pay again.",
    timeline: "Order timeline",
    tCreated: "Created",
    tPayment: "Payment",
    tReviewed: "Reviewed",
    notSubmitted: "not submitted",
    pending: "pending",
  },
} satisfies Record<Locale, unknown>;

export default async function AdminOrderDetailPage({ params, searchParams }: Props) {
  const [{ id }, query, locale] = await Promise.all([params, searchParams, getLocale()]);
  const c = copy[locale];
  const order = await getAdminOrder(id);
  if (!order) notFound();

  const payment = order.payments?.[0];
  const isPending = order.status === "pending";

  return (
    <div className="pb-10">
      <Link href="/dh-admin/orders" className="inline-flex items-center gap-1.5 text-xs font-semibold text-black/45 hover:text-ink">
        <ArrowLeft className="size-3.5" /> {c.back}
      </Link>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl">{c.order} {order.orderCode}</h1>
            <OrderStatusBadge status={order.status} locale={locale} />
          </div>
          <p className="mt-1 text-xs text-black/45">{c.created} {formatDateTime(order.createdAt)}</p>
        </div>
        {order.products && (
          <a
            href={`/api/download/${order.productId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-2 text-xs font-semibold text-ink hover:border-ink"
          >
            <Download className="size-3.5" /> {c.openPdf}
          </a>
        )}
      </div>

      {query.reviewed && (
        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-green-200 bg-green-50 px-3.5 py-3 text-sm text-green-800">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" /> {c.reviewed}
        </div>
      )}
      {query.error && (
        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" /> {query.error}
        </div>
      )}

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-5">
          <section className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink">
              <UserRound className="size-4" /> {c.student}
            </h2>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-ink text-sm font-bold text-brand">
                  {(order.student?.fullName || order.student?.email || "S").slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">{order.student?.fullName || c.unnamed}</p>
                  <p className="flex items-center gap-1 text-xs text-black/55">
                    <Mail className="size-3" /> {order.student?.phone || order.student?.email}
                  </p>
                  {order.student?.department && (
                    <p className="text-[11px] text-black/45">ডিপার্টমেন্ট: {order.student.department}</p>
                  )}
                </div>
              </div>
              <Link href={`/dh-admin/students/${order.userId}`} className="inline-flex items-center gap-1 rounded-full border border-black/10 px-3 py-1.5 text-[11px] font-semibold text-black/55 hover:border-ink hover:text-ink">
                {c.profile} <ExternalLink className="size-3" />
              </Link>
            </div>
          </section>

          <section className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink">
              <FileText className="size-4" /> {c.pdfOrdered}
            </h2>
            <div className="mt-4 flex gap-4">
              <div className="w-20 shrink-0">
                {order.products && <ProductCover product={order.products} rounded="rounded-lg" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-display text-base font-bold text-ink">{order.products?.title}</p>
                <p className="mt-0.5 text-xs text-black/45">{order.products?.category} · {order.products?.pageCount ?? "—"} {c.pages}</p>
                <p className="mt-2 text-sm font-bold text-ink">{formatBdt(order.amountBdt)}</p>
                {order.products && (
                  <Link href={`/store/${order.products.slug}`} target="_blank" className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-black/45 hover:text-ink">
                    {c.viewStore} <ExternalLink className="size-3" />
                  </Link>
                )}
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink">
              <ShieldCheck className="size-4" /> {c.verification}
            </h2>
            {payment ? (
              <dl className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                {payment.payerName && (
                  <div className="sm:col-span-2">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/35">
                      পেমেন্টকারীর নাম
                    </dt>
                    <dd className="mt-0.5 font-semibold text-ink">{payment.payerName}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/35">{c.method}</dt>
                  <dd className="mt-0.5 font-semibold text-ink">{PAYMENT_METHOD_LABELS[payment.method]}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/35">{c.trx}</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-ink">{payment.transactionId}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/35">{c.sender}</dt>
                  <dd className="mt-0.5 font-semibold text-ink">{payment.senderNumber}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/35">{c.submitted}</dt>
                  <dd className="mt-0.5 font-semibold text-ink">{formatDateTime(payment.createdAt)}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/35">{c.expected}</dt>
                  <dd className="mt-0.5 font-semibold text-ink">{formatBdt(order.amountBdt)}</dd>
                </div>
              </dl>
            ) : (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-xs leading-relaxed text-amber-900">
                <AlertTriangle className="mt-0.5 size-4 shrink-0" />
                {c.noPayment}
              </div>
            )}
            <p className="mt-4 rounded-xl bg-black/[0.025] px-3.5 py-2.5 text-[11px] leading-relaxed text-black/45">{c.match}</p>
          </section>

          {order.adminNote && (
            <section className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm">
              <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink">
                <MessageSquare className="size-4" /> {c.note}
              </h2>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-black/60">{order.adminNote}</p>
            </section>
          )}
        </div>

        <div className="space-y-4">
          {isPending ? (
            <form action={reviewOrderAction} className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm">
              <input type="hidden" name="id" value={order.id} />
              <h2 className="font-display text-base font-bold text-ink">{c.decision}</h2>
              <p className="mt-1 text-xs leading-relaxed text-black/45">{c.decisionBody}</p>
              <textarea
                name="note"
                rows={4}
                maxLength={1000}
                placeholder={c.notePlaceholder}
                className="mt-4 w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-black/30"
              />
              <div className="mt-4 space-y-2">
                <button
                  type="submit"
                  name="decision"
                  value="approve"
                  disabled={!payment}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-green-700 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <CheckCircle2 className="size-4" /> {c.approve}
                </button>
                <button
                  type="submit"
                  name="decision"
                  value="reject"
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 text-sm font-semibold text-red-700 transition hover:bg-red-100"
                >
                  <XCircle className="size-4" /> {c.reject}
                </button>
              </div>
              {!payment && (
                <p className="mt-3 text-[11px] leading-relaxed text-black/40">{c.approveHint}</p>
              )}
            </form>
          ) : (
            <div className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm">
              <h2 className="font-display text-base font-bold text-ink">{c.complete}</h2>
              <div className="mt-3 flex items-center gap-2">
                <OrderStatusBadge status={order.status} locale={locale} />
                <span className="text-xs text-black/45">{formatDateTime(order.reviewedAt)}</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-black/45">{c.completeBody}</p>
              {order.adminNote && (
                <p className="mt-3 rounded-xl bg-black/[0.025] px-3 py-2 text-[11px] text-black/50">{order.adminNote}</p>
              )}
            </div>
          )}

          <div className="rounded-2xl border border-black/8 bg-[#f6f4ee] p-5">
            <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
              <RotateCcw className="size-4" /> {c.timeline}
            </h3>
            <ul className="mt-3 space-y-2.5 text-[11px] text-black/50">
              <li>{c.tCreated} · {formatDateTime(order.createdAt)}</li>
              <li>{c.tPayment} · {payment ? formatDateTime(payment.createdAt) : c.notSubmitted}</li>
              <li>{c.tReviewed} · {order.reviewedAt ? formatDateTime(order.reviewedAt) : c.pending}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}