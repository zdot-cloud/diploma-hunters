import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Download,
  GraduationCap,
  KeyRound,
  Phone,
  ShieldOff,
  UserCheck,
  Wallet,
} from "lucide-react";
import { getAdminStudent } from "@/lib/admin-data";
import { formatBdt, formatDate, initials } from "@/lib/format";
import { OrderStatusBadge } from "@/components/dashboard/order-status";
import { resetStudentPasswordAction, suspendStudentAction } from "@/app/actions/admin";
import { getLocale } from "@/lib/locale";
import type { Locale } from "@/lib/i18n";

export const metadata = { title: "Student profile", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ updated?: string; passwordReset?: string; error?: string }>;
};

const copy = {
  bn: {
    back: "শিক্ষার্থীতে ফিরে যান",
    updated: "শিক্ষার্থী অ্যাকাউন্ট আপডেট হয়েছে।",
    unnamed: "নামহীন শিক্ষার্থী",
    noPhone: "ফোন যোগ করা হয়নি",
    suspended: "স্থগিত",
    active: "সক্রিয়",
    purchases: "কেনাকাটা",
    orders: "অর্ডার",
    spend: "অনুমোদিত খরচ",
    joined: "যোগদান",
    orderHistory: "অর্ডার ইতিহাস",
    noOrders: "এখনো কোনো অর্ডার নেই।",
    owned: "মালিকানাধীন পিডিএফ",
    noPurchases: "কোনো অনুমোদিত কেনাকাটা নেই।",
    unlocked: "আনলক",
    access: "অ্যাকাউন্ট অ্যাক্সেস ও ডিভাইস লক",
    accessBody:
      "অন্য ডিভাইস থেকে লগইন করলে অ্যাকাউন্ট স্বয়ংক্রিয়ভাবে ব্যান হয়। আনব্যান করলে ডিভাইস লক রিসেট হয়ে শিক্ষার্থী আবার লগইন করতে পারবে।",
    reactivate: "অ্যাকাউন্ট আনব্যান করুন (ডিভাইস রিসেট)",
    suspend: "অ্যাকাউন্ট ব্যান / স্থগিত করুন",
    support: "সাপোর্ট অ্যাকশন",
    email: "শিক্ষার্থীকে ইমেইল",
    call: "শিক্ষার্থীকে কল",
  },
  en: {
    back: "Back to students",
    updated: "Student account updated.",
    unnamed: "Unnamed student",
    noPhone: "No phone added",
    suspended: "Suspended",
    active: "Active",
    purchases: "Purchases",
    orders: "Orders",
    spend: "Approved spend",
    joined: "Joined",
    orderHistory: "Order history",
    noOrders: "No orders yet.",
    owned: "Owned PDFs",
    noPurchases: "No approved purchases.",
    unlocked: "Unlocked",
    access: "Account access & device lock",
    accessBody:
      "Accounts auto-ban on multi-device login. Unbanning resets the locked device so the student can sign in again.",
    reactivate: "Unban account (reset device)",
    suspend: "Ban / suspend account",
    support: "Support actions",
    email: "Email student",
    call: "Call student",
  },
} satisfies Record<Locale, unknown>;

export default async function AdminStudentDetailPage({ params, searchParams }: Props) {
  const [{ id }, query, locale] = await Promise.all([params, searchParams, getLocale()]);
  const c = copy[locale];
  const data = await getAdminStudent(id);
  if (!data) notFound();

  const { profile, orders, purchases } = data;
  const approved = orders.filter((o) => o.status === "approved");
  const totalSpent = approved.reduce((sum, o) => sum + o.amountBdt, 0);

  return (
    <div className="pb-10">
      <Link href="/dh-admin/students" className="inline-flex items-center gap-1.5 text-xs font-semibold text-black/45 hover:text-ink">
        <ArrowLeft className="size-3.5" /> {c.back}
      </Link>

      {query.updated && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-green-200 bg-green-50 px-3.5 py-3 text-sm text-green-800">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" /> {c.updated}
        </div>
      )}
      {query.passwordReset && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-green-200 bg-green-50 px-3.5 py-3 text-sm text-green-800">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" /> শিক্ষার্থীর পাসওয়ার্ড সফলভাবে রিসেট করা হয়েছে।
        </div>
      )}
      {query.error && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" /> {query.error}
        </div>
      )}

      <div className="mt-4 grid gap-5 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="space-y-5">
          <section className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="grid size-14 place-items-center rounded-2xl bg-ink text-lg font-bold text-brand">
                  {initials(profile.fullName || profile.email)}
                </span>
                <div>
                  <h1 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink">{profile.fullName || c.unnamed}</h1>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-black/60"><Phone className="size-3" /> {profile.phone || c.noPhone}</p>
                  {profile.department && (
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-black/50">
                      <GraduationCap className="size-3" /> {profile.department}
                    </p>
                  )}
                </div>
              </div>
              <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${profile.isSuspended ? "bg-red-50 text-red-600" : "bg-green-50 text-green-700"}`}>
                {profile.isSuspended ? c.suspended : c.active}
              </span>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 border-t border-black/5 pt-4 text-center">
              <div>
                <p className="font-display text-xl font-bold text-ink">{purchases.length}</p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-black/35">{c.purchases}</p>
              </div>
              <div>
                <p className="font-display text-xl font-bold text-ink">{orders.length}</p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-black/35">{c.orders}</p>
              </div>
              <div>
                <p className="font-display text-xl font-bold text-ink">{formatBdt(totalSpent)}</p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-black/35">{c.spend}</p>
              </div>
            </div>
            <p className="mt-4 text-[11px] text-black/35">{c.joined} {formatDate(profile.createdAt)}</p>
          </section>

          <section className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink">
              <Wallet className="size-4" /> {c.orderHistory}
            </h2>
            {orders.length === 0 ? (
              <p className="mt-4 text-sm text-black/45">{c.noOrders}</p>
            ) : (
              <div className="mt-3 divide-y divide-black/5">
                {orders.map((order) => (
                  <Link key={order.id} href={`/dh-admin/orders/${order.id}`} className="flex items-center justify-between gap-3 py-3 transition hover:opacity-80">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-ink">{order.products?.title ?? "PDF"}</p>
                      <p className="text-[10px] text-black/40">{order.orderCode} · {formatDate(order.createdAt)} · {formatBdt(order.amountBdt)}</p>
                    </div>
                    <OrderStatusBadge status={order.status} locale={locale} />
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink">
              <BookOpen className="size-4" /> {c.owned}
            </h2>
            {purchases.length === 0 ? (
              <p className="mt-4 text-sm text-black/45">{c.noPurchases}</p>
            ) : (
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {purchases.map((purchase) => (
                  <div key={purchase.id} className="flex items-center justify-between gap-2 rounded-xl border border-black/8 px-3 py-2.5">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-ink">{purchase.product?.title ?? "PDF"}</p>
                      <p className="text-[10px] text-black/35">{c.unlocked} {formatDate(purchase.createdAt)}</p>
                    </div>
                    <a
                      href={`/api/download/${purchase.productId}`}
                      className="grid size-7 shrink-0 place-items-center rounded-lg border border-black/10 text-black/45 hover:border-ink hover:text-ink"
                      aria-label="Download"
                    >
                      <Download className="size-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <div className="space-y-4">
          <section className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm">
            <h2 className="font-display text-base font-bold text-ink">{c.access}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-black/45">{c.accessBody}</p>
            {profile.banReason && (
              <p className="mt-3 rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-relaxed text-red-800">
                {profile.banReason}
              </p>
            )}
            <form action={suspendStudentAction} className="mt-4">
              <input type="hidden" name="id" value={profile.id} />
              <input type="hidden" name="suspend" value={String(!profile.isSuspended)} />
              <button
                type="submit"
                className={
                  profile.isSuspended
                    ? "flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-green-700 text-xs font-semibold text-white hover:bg-green-800"
                    : "flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 text-xs font-semibold text-red-700 hover:bg-red-100"
                }
              >
                {profile.isSuspended ? <UserCheck className="size-4" /> : <ShieldOff className="size-4" />}
                {profile.isSuspended ? c.reactivate : c.suspend}
              </button>
            </form>
          </section>

          <section className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm">
            <h3 className="flex items-center gap-1.5 font-display text-base font-bold text-ink">
              <KeyRound className="size-4 text-brand" /> পাসওয়ার্ড রিসেট
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-black/45">
              শিক্ষার্থী পাসওয়ার্ড ভুলে গেলে এখান থেকে নতুন পাসওয়ার্ড সেট করে দিন।
            </p>
            <form action={resetStudentPasswordAction} className="mt-3 space-y-2.5">
              <input type="hidden" name="id" value={profile.id} />
              <input
                name="newPassword"
                type="text"
                minLength={6}
                required
                placeholder="নতুন পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)"
                className="h-10 w-full rounded-xl border border-black/15 bg-white px-3 text-xs text-ink outline-none focus:border-ink"
              />
              <button
                type="submit"
                className="flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-ink text-xs font-semibold text-white hover:bg-black"
              >
                <KeyRound className="size-3.5" /> পাসওয়ার্ড আপডেট করুন
              </button>
            </form>
          </section>

          {profile.phone && (
            <section className="rounded-2xl border border-black/8 bg-[#f6f4ee] p-5">
              <h3 className="text-sm font-bold text-ink">{c.support}</h3>
              <a href={`tel:${profile.phone}`} className="mt-3 flex h-9 items-center justify-center gap-1.5 rounded-lg border border-black/10 bg-white text-xs font-semibold text-ink hover:border-ink">
                <Phone className="size-3.5" /> {c.call} ({profile.phone})
              </a>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}