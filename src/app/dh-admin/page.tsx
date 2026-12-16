import Link from "next/link";
import { ArrowRight, Ban, BookOpen, CheckCircle2, Clock3, ShieldCheck, UserCheck, Users, Wallet, XCircle } from "lucide-react";
import { getAdminOrders, getAdminOverview, getAdminStudents } from "@/lib/admin-data";
import { formatBdt, formatDateTime } from "@/lib/format";
import { PAYMENT_METHOD_LABELS } from "@/lib/constants";
import { reviewOrderAction, suspendStudentAction } from "@/app/actions/admin";
import { OrderStatusBadge } from "@/components/dashboard/order-status";

export const metadata = {
  title: "অ্যাডমিন প্যানেল — Diploma Hunters",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ updated?: string; error?: string }>;
}) {
  const [params, overview, recentOrders, students] = await Promise.all([
    searchParams,
    getAdminOverview().catch(() => ({
      totalStudents: 0,
      totalProducts: 0,
      totalOrders: 0,
      pendingOrders: 0,
      approvedOrders: 0,
      rejectedOrders: 0,
      totalRevenue: 0,
    })),
    getAdminOrders("all").catch(() => []),
    getAdminStudents().catch(() => []),
  ]);

  const latestOrders = recentOrders.slice(0, 10);
  const bannedStudents = students.filter((s) => s.isSuspended);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-black/45">অ্যাডমিন প্যানেল</p>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
            ওভারভিউ ও অর্ডার যাচাই
          </h1>
          <p className="mt-1 text-sm text-black/60">
            লাইভ শিক্ষার্থী, অর্ডার, পেমেন্ট যাচাই এবং পিডিএফ বান্ডেল পরিচালনা করুন।
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-brand/35 px-4 py-2 text-xs font-bold text-ink">
          <ShieldCheck className="size-4" /> লাইভ অ্যাডমিন মোড
        </div>
      </div>

      {params.updated && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
          শিক্ষার্থীর অ্যাকাউন্ট সফলভাবে আনব্যান ও ডিভাইস লক রিসেট করা হয়েছে।
        </div>
      )}
      {params.error && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <XCircle className="mt-0.5 size-4 shrink-0" /> {params.error}
        </div>
      )}

      {bannedStudents.length > 0 && (
        <section className="rounded-3xl border border-red-200 bg-red-50/75 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-red-900">
              <Ban className="size-5 text-red-600" />
              ব্যান হওয়া শিক্ষার্থী ({bannedStudents.length})
            </h2>
            <Link
              href="/dh-admin/students"
              className="text-xs font-bold text-red-800 hover:underline"
            >
              সব শিক্ষার্থী দেখুন →
            </Link>
          </div>
          <div className="mt-3 divide-y divide-red-200/70 rounded-2xl border border-red-200 bg-white">
            {bannedStudents.map((s) => (
              <div
                key={s.id}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-ink">
                    {s.fullName || "শিক্ষার্থী"}{" "}
                    <span className="font-normal text-black/55">({s.phone || s.email})</span>
                  </p>
                  {s.banReason && (
                    <p className="mt-0.5 text-xs text-red-700">{s.banReason}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <form action={suspendStudentAction}>
                    <input type="hidden" name="id" value={s.id} />
                    <input type="hidden" name="suspend" value="false" />
                    <input type="hidden" name="returnTo" value="/dh-admin" />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-full bg-green-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-green-800"
                    >
                      <UserCheck className="size-3.5" /> আনব্যান করুন (ডিভাইস রিসেট)
                    </button>
                  </form>
                  <Link
                    href={`/dh-admin/students/${s.id}`}
                    className="rounded-full border border-black/15 px-3 py-2 text-xs font-semibold text-ink hover:bg-black/5"
                  >
                    প্রোফাইল
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm">
          <p className="flex items-center gap-2 text-xs font-bold text-black/50">
            <Users className="size-4" /> মোট শিক্ষার্থী
          </p>
          <p className="mt-2 font-display text-3xl font-bold text-ink">{overview.totalStudents}</p>
        </div>
        <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm">
          <p className="flex items-center gap-2 text-xs font-bold text-amber-700">
            <Clock3 className="size-4" /> অপেক্ষমাণ অর্ডার
          </p>
          <p className="mt-2 font-display text-3xl font-bold text-ink">{overview.pendingOrders}</p>
        </div>
        <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm">
          <p className="flex items-center gap-2 text-xs font-bold text-green-700">
            <CheckCircle2 className="size-4" /> অনুমোদিত অর্ডার
          </p>
          <p className="mt-2 font-display text-3xl font-bold text-ink">{overview.approvedOrders}</p>
        </div>
        <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm">
          <p className="flex items-center gap-2 text-xs font-bold text-black/50">
            <Wallet className="size-4" /> মোট আয়
          </p>
          <p className="mt-2 font-display text-3xl font-bold text-ink">
            {formatBdt(overview.totalRevenue)}
          </p>
        </div>
      </div>

      <section>
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-ink">সাম্প্রতিক অর্ডারসমূহ</h2>
          <Link
            href="/dh-admin/orders"
            className="inline-flex items-center gap-1 text-xs font-bold text-ink hover:underline"
          >
            সব অর্ডার দেখুন <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="mt-4 overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm">
          {latestOrders.length === 0 ? (
            <div className="p-10 text-center text-sm text-black/50">
              এখনো কোনো অর্ডার আসেনি। শিক্ষার্থীরা অর্ডার করলে এখানে দেখা যাবে।
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-black/8 bg-[#faf9f5] text-xs font-bold text-black/55">
                  <tr>
                    <th className="px-5 py-3.5">অর্ডার নং</th>
                    <th className="px-5 py-3.5">শিক্ষার্থী</th>
                    <th className="px-5 py-3.5">বই</th>
                    <th className="px-5 py-3.5">পেমেন্ট ও TrxID</th>
                    <th className="px-5 py-3.5">অবস্থা</th>
                    <th className="px-5 py-3.5 text-right">যাচাই</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/8">
                  {latestOrders.map((order) => {
                    const payment = order.payments?.[0];
                    return (
                      <tr key={order.id}>
                        <td className="px-5 py-4 font-semibold text-ink">
                          <div>{order.orderCode}</div>
                          <div className="text-[11px] font-normal text-black/45">
                            {formatDateTime(order.createdAt)}
                          </div>
                        </td>
                        <td className="px-5 py-4 text-black/75">
                          <div className="font-semibold text-ink">
                            {order.student?.fullName || "শিক্ষার্থী"}
                          </div>
                          <div className="text-[11px] text-black/55">
                            {order.student?.phone || order.student?.email}
                          </div>
                          {order.student?.department && (
                            <div className="text-[10px] text-black/40">{order.student.department}</div>
                          )}
                        </td>
                        <td className="px-5 py-4 text-black/70">
                          {order.products?.title ?? "PDF প্যাক"}
                        </td>
                        <td className="px-5 py-4">
                          {payment ? (
                            <>
                              <span className="font-bold text-ink">
                                {PAYMENT_METHOD_LABELS[payment.method] ?? payment.method}
                              </span>{" "}
                              · <span className="font-mono text-xs font-semibold">{payment.transactionId}</span>
                              {payment.payerName && (
                                <div className="text-[11px] font-medium text-ink">
                                  নাম: {payment.payerName}
                                </div>
                              )}
                              <div className="text-[11px] text-black/55">
                                নম্বর: {payment.senderNumber} · {formatBdt(order.amountBdt)}
                              </div>
                              <div className="text-[10px] text-black/45">
                                সময়: {formatDateTime(payment.createdAt)}
                              </div>
                            </>
                          ) : (
                            <span className="text-xs text-black/45">পেমেন্ট জমা হয়নি</span>
                          )}
                        </td>
                        <td className="px-5 py-4">
                          <OrderStatusBadge status={order.status} locale="bn" />
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                            {order.status === "pending" && payment && (
                              <form action={reviewOrderAction} className="inline-flex items-center gap-1">
                                <input type="hidden" name="id" value={order.id} />
                                <button
                                  type="submit"
                                  name="decision"
                                  value="approve"
                                  className="inline-flex items-center gap-1 rounded-full bg-green-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-800"
                                >
                                  <CheckCircle2 className="size-3" /> এপ্রুভ
                                </button>
                                <button
                                  type="submit"
                                  name="decision"
                                  value="reject"
                                  className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                                >
                                  <XCircle className="size-3" /> রিজেক্ট
                                </button>
                              </form>
                            )}
                            <Link
                              href={`/dh-admin/orders/${order.id}`}
                              className="inline-flex items-center gap-1 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-black"
                            >
                              বিস্তারিত
                            </Link>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-3">
        <Link
          href="/dh-admin/products"
          className="flex items-center justify-between rounded-2xl border border-black/10 bg-white p-5 shadow-sm transition hover:border-ink"
        >
          <div>
            <p className="font-display text-base font-bold text-ink">পিডিএফ প্যাক ({overview.totalProducts})</p>
            <p className="mt-0.5 text-xs text-black/50">বান্ডেল পিডিএফ যোগ বা এডিট করুন</p>
          </div>
          <BookOpen className="size-5 text-brand" />
        </Link>
        <Link
          href="/dh-admin/students"
          className="flex items-center justify-between rounded-2xl border border-black/10 bg-white p-5 shadow-sm transition hover:border-ink"
        >
          <div>
            <p className="font-display text-base font-bold text-ink">শিক্ষার্থী ({overview.totalStudents})</p>
            <p className="mt-0.5 text-xs text-black/50">অ্যাকাউন্ট দেখুন ও আনব্যান করুন</p>
          </div>
          <Users className="size-5 text-brand" />
        </Link>
        <Link
          href="/dh-admin/settings"
          className="flex items-center justify-between rounded-2xl border border-black/10 bg-white p-5 shadow-sm transition hover:border-ink"
        >
          <div>
            <p className="font-display text-base font-bold text-ink">সেটিংস ও পাসওয়ার্ড</p>
            <p className="mt-0.5 text-xs text-black/50">নম্বর, ভিডিও লিংক ও ইমেইল/পাসওয়ার্ড</p>
          </div>
          <ShieldCheck className="size-5 text-brand" />
        </Link>
      </div>
    </div>
  );
}
