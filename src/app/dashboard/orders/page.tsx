import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock3, Receipt, RotateCw, XCircle } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { getUserOrders } from "@/lib/orders";
import { formatBdt, formatDateTime } from "@/lib/format";
import { PAYMENT_METHOD_LABELS } from "@/lib/constants";
import { OrderStatusBadge } from "@/components/dashboard/order-status";
import { ProductCover } from "@/components/site/product-cover";
import { getLocale } from "@/lib/locale";
import type { Locale } from "@/lib/i18n";

export const metadata = { title: "আমার অর্ডার", robots: { index: false } };
export const dynamic = "force-dynamic";

type SearchParams = Promise<{ submitted?: string }>;

const copy = {
  bn: {
    history: "কেনাকাটার ইতিহাস",
    title: "আমার অর্ডার",
    subtitle: "ম্যানুয়াল পেমেন্ট যাচাই ও অনলাইন রিডিং অ্যাক্সেস এক জায়গায় ট্র্যাক করো।",
    submittedTitle: "পেমেন্টের তথ্য জমা হয়েছে",
    submittedBody: (code: string) =>
      `অর্ডার ${code} পর্যালোচনার অপেক্ষায়। অনুমোদনে সাধারণত কয়েক ঘণ্টা লাগে। যাচাই হলেই অনলাইনে পড়ার অ্যাক্সেস স্বয়ংক্রিয়ভাবে চালু হবে।`,
    noOrders: "এখনো কোনো অর্ডার নেই",
    noOrdersBody: "একটি পিডিএফ বেছে নাও, bKash, Nagad বা Rocket দিয়ে টাকা পাঠাও, তারপর TrxID জমা দিয়ে অর্ডার শুরু করো।",
    browse: "পিডিএফ দেখুন",
    paidVia: "পেমেন্ট",
    trx: "TrxID",
    from: "থেকে",
    download: "অনলাইনে পড়ুন",
    completePayment: "পেমেন্ট সম্পন্ন করো",
    awaiting: "যাচাইয়ের অপেক্ষায়",
    orderAgain: "আবার অর্ডার",
    rejected: (code: string) =>
      `পেমেন্ট যাচাই করা যায়নি। TrxID আবার দেখে নতুন অর্ডার দাও, অথবা অর্ডার ${code} নম্বরসহ সাপোর্টে যোগাযোগ করো।`,
    steps: ["অর্ডার তৈরি", "পেমেন্ট জমা", "অ্যাডমিন পর্যালোচনা", "অ্যাক্সেস দেওয়া"],
  },
  en: {
    history: "Purchase history",
    title: "My orders",
    subtitle: "Track manual payment verification and download access in one place.",
    submittedTitle: "Payment details submitted",
    submittedBody: (code: string) =>
      `Order ${code} is pending review. Approval usually takes a few hours. Downloads unlock automatically once verified.`,
    noOrders: "No orders yet",
    noOrdersBody: "Choose a PDF, send payment via bKash or Nagad, then submit your TrxID to start an order.",
    browse: "Browse PDFs",
    paidVia: "Paid via",
    trx: "TrxID",
    from: "from",
    download: "Download",
    completePayment: "Complete payment",
    awaiting: "Awaiting verification",
    orderAgain: "Order again",
    rejected: (code: string) =>
      `Payment could not be verified. Double-check your TrxID, then place a new order or contact support with order ${code}.`,
    steps: ["Order created", "Payment submitted", "Admin review", "Access granted"],
  },
} satisfies Record<Locale, unknown>;

export default async function OrdersPage({ searchParams }: { searchParams: SearchParams }) {
  await requireUser("/dashboard/orders");
  const params = await searchParams;
  const locale = await getLocale();
  const c = copy[locale];
  const orders = await getUserOrders();
  const submitted = params.submitted;

  return (
    <div>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/35">{c.history}</p>
        <h1 className="mt-1.5 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">{c.title}</h1>
        <p className="mt-1.5 text-sm text-black/50">{c.subtitle}</p>
      </div>

      {submitted && (
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 px-4 py-3.5">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-green-700" />
          <div>
            <p className="text-sm font-bold text-green-900">{c.submittedTitle}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-green-800/75">{c.submittedBody(submitted)}</p>
          </div>
        </div>
      )}

      {orders.length === 0 ? (
        <div className="mt-8 grid place-items-center rounded-3xl border border-dashed border-black/15 bg-white px-6 py-16 text-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-black/[0.03] text-black/30">
            <Receipt className="size-6" />
          </span>
          <h2 className="mt-5 font-display text-2xl font-bold text-ink">{c.noOrders}</h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-black/50">{c.noOrdersBody}</p>
          <Link href="/store" className="mt-6 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-black">
            {c.browse}
          </Link>
        </div>
      ) : (
        <div className="mt-7 space-y-4">
          {orders.map((order) => {
            const payment = order.payments?.[0];
            const stepIndex =
              order.status === "approved" ? 4 : order.status === "rejected" ? 2 : payment ? 2 : 1;
            return (
              <article key={order.id} className="overflow-hidden rounded-2xl border border-black/8 bg-white shadow-sm">
                <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-5">
                  <div className="flex min-w-0 gap-3.5">
                    <div className="w-14 shrink-0 overflow-hidden rounded-lg">
                      {order.products && <ProductCover product={order.products} rounded="rounded-lg" />}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-display text-base font-bold text-ink">
                          {order.products?.title ?? "PDF"}
                        </h2>
                        <OrderStatusBadge status={order.status} locale={locale} />
                      </div>
                      <p className="mt-1 text-[11px] font-medium text-black/40">
                        {order.orderCode} · {formatDateTime(order.createdAt)} · {formatBdt(order.amountBdt)}
                      </p>
                      {payment && (
                        <p className="mt-2 text-[11px] text-black/50">
                          {c.paidVia} <strong className="text-ink">{PAYMENT_METHOD_LABELS[payment.method] ?? payment.method}</strong> ·{" "}
                          {c.trx} <span className="font-mono font-semibold text-ink">{payment.transactionId}</span> ·{" "}
                          {c.from} {payment.senderNumber} · {formatDateTime(payment.createdAt)}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
                    {order.status === "approved" && order.products && (
                      <Link
                        href={`/reader/${order.products.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-xs font-semibold text-white hover:bg-black"
                      >
                        <BookOpen className="size-3.5" /> {c.download}
                      </Link>
                    )}
                    {order.status === "pending" && !payment && (
                      <Link
                        href={`/checkout/${order.orderCode}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-2 text-xs font-bold text-ink hover:bg-[#ffe14d]"
                      >
                        {c.completePayment} <ArrowRight className="size-3.5" />
                      </Link>
                    )}
                    {order.status === "pending" && payment && (
                      <div className="flex flex-col items-end gap-1.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-[11px] font-semibold text-amber-700">
                          <Clock3 className="size-3.5" /> {c.awaiting}
                        </span>
                        <Link
                          href={`/checkout/${order.orderCode}`}
                          className="text-[11px] font-semibold text-green-700 underline underline-offset-2 hover:text-green-800"
                        >
                          হোয়াটসঅ্যাপে স্ক্রিনশট পাঠান
                        </Link>
                      </div>
                    )}
                    {order.status === "rejected" && (
                      <Link
                        href={order.products ? `/store/${order.products.slug}` : "/store"}
                        className="inline-flex items-center gap-1.5 rounded-full border border-black/15 px-3.5 py-1.5 text-[11px] font-semibold text-ink hover:bg-black/5"
                      >
                        <RotateCw className="size-3.5" /> {c.orderAgain}
                      </Link>
                    )}
                  </div>
                </div>

                <div className="border-t border-black/5 bg-black/[0.015] px-4 py-3 sm:px-5">
                  {order.status === "rejected" ? (
                    <p className="flex items-start gap-2 text-[11px] leading-relaxed text-red-600">
                      <XCircle className="mt-0.5 size-3.5 shrink-0" />
                      {c.rejected(order.orderCode)}
                    </p>
                  ) : (
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      {c.steps.map((label, index) => {
                        const done = index < stepIndex;
                        const current = index === stepIndex && order.status !== "approved";
                        return (
                          <div key={label} className="flex items-center gap-1.5 text-[10px] font-semibold">
                            <span
                              className={
                                "grid size-4 place-items-center rounded-full text-[8px] " +
                                (done
                                  ? "bg-green-600 text-white"
                                  : current
                                    ? "bg-amber-400 text-ink"
                                    : "bg-black/10 text-black/35")
                              }
                            >
                              {done ? "✓" : index + 1}
                            </span>
                            <span className={done ? "text-green-700" : current ? "text-amber-700" : "text-black/35"}>
                              {label}
                            </span>
                            {index < c.steps.length - 1 && <span className="hidden text-black/15 sm:inline">———</span>}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}