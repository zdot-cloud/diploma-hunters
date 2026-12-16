import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, ShieldCheck } from "lucide-react";
import { SecurityWarnings } from "@/components/site/security-warnings";
import { requireUser } from "@/lib/auth";
import { getUserOrders, getUserPurchases } from "@/lib/orders";
import { formatBdt } from "@/lib/format";
import { PAYMENT_METHOD_LABELS } from "@/lib/constants";
import { OrderStatusBadge } from "@/components/dashboard/order-status";

export const metadata = { title: "স্টুডেন্ট ড্যাশবোর্ড" };
export const dynamic = "force-dynamic";

export default async function StudentDashboardPage() {
  const auth = await requireUser("/dashboard");
  const [purchases, orders] = await Promise.all([getUserPurchases(), getUserOrders()]);

  const studentName = auth.profile?.fullName || "শিক্ষার্থী";

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-black/45">স্টুডেন্ট ড্যাশবোর্ড</p>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
            স্বাগতম, {studentName}
          </h1>
          <p className="mt-1 text-sm text-black/60">
            আপনার কেনা বইগুলো এখান থেকে সরাসরি অনলাইনে পড়তে পারবেন।
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-bold text-green-700">
          <ShieldCheck className="size-4" /> অ্যাকাউন্ট সক্রিয়
        </div>
      </div>

      {/* My Books */}
      <section>
        <h2 className="font-display text-lg font-bold text-ink">আমার বইসমূহ</h2>
        {purchases.length === 0 ? (
          <div className="mt-4 rounded-3xl border border-dashed border-black/15 bg-white p-8 text-center">
            <p className="font-display text-lg font-bold text-ink">এখনো কোনো বই আনলক হয়নি</p>
            <p className="mt-1 text-sm text-black/55">
              স্টোর থেকে বই অর্ডার করে পেমেন্ট জমা দিন — অ্যাডমিন যাচাই করলেই এখানে চলে আসবে।
            </p>
            <Link
              href="/store"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-black"
            >
              পিডিএফ স্টোর দেখুন <ArrowRight className="size-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {purchases.map((item) => {
              const product = item.product;
              if (!product) return null;
              const bundleCount = product.bundlePdfs?.length ?? 0;
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-3xl border border-black/10 bg-white p-6 shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/35 px-3 py-1 text-xs font-bold text-ink">
                        <BookOpen className="size-3.5" />{" "}
                        {bundleCount > 0 ? `${bundleCount}টি পিডিএফ একসাথে` : "১ম সেমিস্টার"}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">
                        <CheckCircle2 className="size-3.5" /> অ্যাক্সেস চালু
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-ink">{product.title}</h3>
                    <p className="mt-1 text-sm text-black/60">{product.shortDescription}</p>
                  </div>

                  <div className="mt-6">
                    <Link
                      href={`/reader/${product.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-black"
                    >
                      <BookOpen className="size-4" /> অনলাইনে পড়ুন
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Order Status */}
      <section>
        <h2 className="font-display text-lg font-bold text-ink">পেমেন্ট ও অর্ডার স্ট্যাটাস</h2>
        <div className="mt-4 overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm">
          {orders.length === 0 ? (
            <div className="p-8 text-center text-sm text-black/50">এখনো কোনো অর্ডার করা হয়নি।</div>
          ) : (
            <>
              {/* Mobile Cards */}
              <div className="divide-y divide-black/8 sm:hidden">
                {orders.map((order) => {
                  const payment = order.payments?.[0];
                  return (
                    <Link
                      key={order.id}
                      href={`/checkout/${order.orderCode}`}
                      className="block space-y-2 p-4 transition hover:bg-black/[0.02]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-ink">
                          {order.orderCode}
                        </span>
                        <OrderStatusBadge status={order.status} locale="bn" />
                      </div>
                      <p className="text-sm font-semibold text-ink">
                        {order.products?.title ?? "PDF প্যাক"}
                      </p>
                      <div className="flex items-center justify-between text-xs text-black/60">
                        <span>
                          মাধ্যম:{" "}
                          <strong className="text-ink">
                            {payment
                              ? PAYMENT_METHOD_LABELS[payment.method] ?? payment.method
                              : "বাকি"}
                          </strong>
                        </span>
                        <span className="font-bold text-ink">{formatBdt(order.amountBdt)}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* Desktop Table */}
              <div className="hidden overflow-x-auto sm:block">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-black/8 bg-[#faf9f5] text-xs font-bold text-black/55">
                    <tr>
                      <th className="px-5 py-3.5">অর্ডার নং</th>
                      <th className="px-5 py-3.5">বইয়ের নাম</th>
                      <th className="px-5 py-3.5">মাধ্যম</th>
                      <th className="px-5 py-3.5">মূল্য</th>
                      <th className="px-5 py-3.5">অবস্থা</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/8">
                    {orders.map((order) => {
                      const payment = order.payments?.[0];
                      return (
                        <tr key={order.id}>
                          <td className="px-5 py-4 font-semibold text-ink">
                            <Link href={`/checkout/${order.orderCode}`} className="hover:underline">
                              {order.orderCode}
                            </Link>
                          </td>
                          <td className="px-5 py-4 text-black/75">
                            {order.products?.title ?? "PDF প্যাক"}
                          </td>
                          <td className="px-5 py-4 text-black/65">
                            {payment
                              ? PAYMENT_METHOD_LABELS[payment.method] ?? payment.method
                              : "বাকি"}
                          </td>
                          <td className="px-5 py-4 font-semibold text-ink">
                            {formatBdt(order.amountBdt)}
                          </td>
                          <td className="px-5 py-4">
                            <OrderStatusBadge status={order.status} locale="bn" />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Security Warnings */}
      <SecurityWarnings />
    </div>
  );
}
