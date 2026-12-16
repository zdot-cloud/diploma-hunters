import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock3, Receipt, XCircle } from "lucide-react";
import { getAdminOrders, getAdminOverview } from "@/lib/admin-data";
import { formatBdt, formatDateTime } from "@/lib/format";
import { OrderStatusBadge } from "@/components/dashboard/order-status";
import { PAYMENT_METHOD_LABELS } from "@/lib/constants";
import { reviewOrderAction } from "@/app/actions/admin";
import type { OrderStatus } from "@/lib/types";
import { getLocale } from "@/lib/locale";
import type { Locale } from "@/lib/i18n";

export const metadata = { title: "Orders", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

type SearchParams = Promise<{ status?: string }>;
const filters = ["all", "pending", "approved", "rejected"] as const;

const copy = {
  bn: {
    payments: "পেমেন্ট",
    title: "অর্ডার ব্যবস্থাপনা",
    subtitle: "bKash, Nagad ও Rocket ট্রানজেকশন আইডি, মাধ্যম ও পেমেন্টের সময় যাচাই করে অনুমোদন বা বাতিল করুন।",
    filter: { all: "সব", pending: "অপেক্ষমাণ", approved: "অনুমোদিত", rejected: "বাতিল" },
    noOrders: "এই ভিউতে কোনো অর্ডার নেই",
    noOrdersBody: "শিক্ষার্থীরা পেমেন্টের তথ্য জমা দিলে তাদের অর্ডার যাচাইয়ের জন্য এখানে আসবে।",
    colStudent: "শিক্ষার্থী",
    colPdf: "পিডিএফ",
    colAmount: "পরিমাণ",
    colPayment: "পেমেন্ট",
    colStatus: "স্ট্যাটাস",
    colAction: "অ্যাকশন",
    notSubmitted: "জমা হয়নি",
    review: "পর্যালোচনা",
    student: "শিক্ষার্থী",
  },
  en: {
    payments: "Payments",
    title: "Order management",
    subtitle: "Verify bKash/Nagad transactions, approve access and keep an internal audit note.",
    filter: { all: "all", pending: "pending", approved: "approved", rejected: "rejected" },
    noOrders: "No orders in this view",
    noOrdersBody: "When students submit payment details, their orders appear here for verification.",
    colStudent: "Student",
    colPdf: "PDF",
    colAmount: "Amount",
    colPayment: "Payment",
    colStatus: "Status",
    colAction: "Action",
    notSubmitted: "Not submitted",
    review: "Review",
    student: "Student",
  },
} satisfies Record<Locale, unknown>;

export default async function AdminOrdersPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const locale = await getLocale();
  const c = copy[locale];
  const status = filters.includes((params.status ?? "all") as (typeof filters)[number])
    ? ((params.status ?? "all") as OrderStatus | "all")
    : "all";

  const [orders, overview] = await Promise.all([getAdminOrders(status), getAdminOverview()]);

  const counts: Record<string, number> = {
    all: overview.totalOrders,
    pending: overview.pendingOrders,
    approved: overview.approvedOrders,
    rejected: overview.rejectedOrders,
  };

  return (
    <div>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/35">{c.payments}</p>
        <h1 className="mt-1.5 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">{c.title}</h1>
        <p className="mt-1.5 text-sm text-black/50">{c.subtitle}</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-1.5">
        {filters.map((filter) => (
          <Link
            key={filter}
            href={filter === "all" ? "/dh-admin/orders" : `/dh-admin/orders?status=${filter}`}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold capitalize transition ${
              status === filter
                ? "border-ink bg-ink text-white"
                : "border-black/10 bg-white text-black/55 hover:border-black/25 hover:text-ink"
            }`}
          >
            {c.filter[filter]}
            <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${status === filter ? "bg-white/15 text-white" : "bg-black/5 text-black/45"}`}>
              {counts[filter]}
            </span>
          </Link>
        ))}
      </div>

      {orders.length === 0 ? (
        <div className="mt-6 grid place-items-center rounded-2xl border border-dashed border-black/15 bg-white px-6 py-16 text-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-black/[0.03] text-black/30">
            <Receipt className="size-6" />
          </span>
          <h2 className="mt-5 font-display text-xl font-bold text-ink">{c.noOrders}</h2>
          <p className="mt-2 max-w-sm text-sm text-black/50">{c.noOrdersBody}</p>
        </div>
      ) : (
        <div className="mt-5 overflow-hidden rounded-2xl border border-black/8 bg-white shadow-sm">
          <div className="hidden grid-cols-[1.5fr_1.2fr_0.7fr_1fr_0.8fr_auto] gap-3 border-b border-black/5 bg-black/[0.015] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-black/35 lg:grid">
            <span>{c.colStudent}</span>
            <span>{c.colPdf}</span>
            <span>{c.colAmount}</span>
            <span>{c.colPayment}</span>
            <span>{c.colStatus}</span>
            <span className="text-right">{c.colAction}</span>
          </div>
          <div className="divide-y divide-black/5">
            {orders.map((order) => {
              const payment = order.payments?.[0];
              return (
                <div key={order.id} className="grid gap-3 px-4 py-4 transition hover:bg-black/[0.015] lg:grid-cols-[1.4fr_1.1fr_0.6fr_1.3fr_0.75fr_auto] lg:items-center lg:gap-3 lg:px-5">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-black/[0.04] text-[9px] font-bold text-black/50">
                      {(order.student?.fullName || order.student?.phone || "S").slice(0, 2).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-ink">{order.student?.fullName || c.student}</p>
                      <p className="truncate text-[10px] text-black/50">
                        {order.student?.phone || order.student?.email}
                      </p>
                      {order.student?.department && (
                        <p className="truncate text-[10px] text-black/40">{order.student.department}</p>
                      )}
                    </div>
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-ink">{order.products?.title ?? "PDF"}</p>
                    <p className="text-[10px] text-black/40">{order.orderCode} · {formatDateTime(order.createdAt)}</p>
                  </div>
                  <p className="text-xs font-bold text-ink">{formatBdt(order.amountBdt)}</p>
                  <div className="text-[11px]">
                    {payment ? (
                      <>
                        <p className="font-bold text-ink">
                          {PAYMENT_METHOD_LABELS[payment.method] ?? payment.method} ·{" "}
                          <span className="font-mono">{payment.transactionId}</span>
                        </p>
                        {payment.payerName && (
                          <p className="text-[10px] font-medium text-ink">নাম: {payment.payerName}</p>
                        )}
                        <p className="text-[10px] text-black/55">নম্বর: {payment.senderNumber}</p>
                        <p className="text-[10px] text-black/45">সময়: {formatDateTime(payment.createdAt)}</p>
                      </>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-black/35">
                        <Clock3 className="size-3" /> {c.notSubmitted}
                      </span>
                    )}
                  </div>
                  <div><OrderStatusBadge status={order.status} locale={locale} /></div>
                  <div className="flex flex-wrap items-center gap-1.5 lg:justify-end">
                    {order.status === "pending" && payment && (
                      <form action={reviewOrderAction} className="inline-flex items-center gap-1">
                        <input type="hidden" name="id" value={order.id} />
                        <button
                          type="submit"
                          name="decision"
                          value="approve"
                          className="inline-flex h-8 items-center gap-1 rounded-lg bg-green-700 px-2.5 text-[11px] font-semibold text-white hover:bg-green-800"
                        >
                          <CheckCircle2 className="size-3" /> এপ্রুভ
                        </button>
                        <button
                          type="submit"
                          name="decision"
                          value="reject"
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 text-[11px] font-semibold text-red-700 hover:bg-red-100"
                        >
                          <XCircle className="size-3" /> রিজেক্ট
                        </button>
                      </form>
                    )}
                    <Link
                      href={`/dh-admin/orders/${order.id}`}
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-black/10 px-2.5 text-[11px] font-semibold text-ink hover:border-ink"
                    >
                      {c.review} <ArrowUpRight className="size-3" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}