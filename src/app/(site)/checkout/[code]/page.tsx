import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock3,
  Copy,
  LockKeyhole,
  ShieldCheck,
  Smartphone,
  Wallet,
} from "lucide-react";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { requireUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getOrderByCode, hasPurchased } from "@/lib/orders";
import { getProductBySlug, getSiteSettings } from "@/lib/data";
import { formatBdt, formatDate, orderCode as makeOrderCode } from "@/lib/format";
import { PAYMENT_METHOD_LABELS } from "@/lib/constants";
import { getLocale } from "@/lib/locale";
import type { Locale } from "@/lib/i18n";
import { ProductCover } from "@/components/site/product-cover";
import { PaymentForm } from "@/components/site/payment-form";
import { WhatsAppSendBox } from "@/components/site/whatsapp-send-box";
import { CopyButton } from "@/components/site/copy-button";
import { OrderStatusBadge } from "@/components/dashboard/order-status";

export const metadata: Metadata = { title: "Checkout", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const copy = {
  bn: {
    back: "পিডিএফে ফিরে যান",
    secure: "সুরক্ষিত চেকআউট",
    title: "পেমেন্ট সম্পন্ন করুন",
    order: "অর্ডার",
    pages: (n?: number | null) => `${n ?? "—"} পৃষ্ঠা · PDF`,
    price: "পিডিএফ মূল্য",
    orderDate: "অর্ডারের তারিখ",
    status: "স্ট্যাটাস",
    total: "মোট পরিশেয়",
    whyTitle: "ম্যানুয়াল যাচাই কেন?",
    why: [
      "কার্ড বা গেটওয়ে লাগে না — bKash, Nagad ও Rocket সবার জন্য সহজ।",
      "অ্যাক্সেস আনলক করার আগে অ্যাডমিন প্রতিটি TrxID যাচাই করেন।",
      "অনুমোদনের পর সরাসরি আপনার ড্যাশবোর্ডে ১০০% অনলাইনে পড়তে পারবেন।",
    ],
    rejectedTitle: "পেমেন্ট যাচাই করা যায়নি",
    rejectedBody:
      "এই ট্রানজেকশনটি কোনো bKash, Nagad বা Rocket পেমেন্টের সাথে মেলানো যায়নি। TrxID ও সেন্ডার নম্বর আবার দেখে নতুন অর্ডার করুন — অথবা অর্ডার রেফারেন্সসহ সাপোর্টে যোগাযোগ করুন।",
    tryAgain: "আবার চেষ্টা করুন",
    contactSupport: "সাপোর্টে যোগাযোগ",
    approvedTitle: "পেমেন্ট অনুমোদিত",
    approvedBody: "তোমার পিডিএফ অ্যাক্সেস ড্যাশবোর্ডে প্রস্তুত।",
    goDownloads: "ড্যাশবোর্ডে গিয়ে পড়ুন",
    reviewTitle: "পেমেন্ট পর্যালোচনাধীন",
    reviewBody:
      "আমরা তোমার পেমেন্টের তথ্য পেয়েছি। অ্যাডমিন সাধারণত কয়েক ঘণ্টার মধ্যে যাচাই করেন। অনুমোদন হলেই অনলাইনে পড়তে পারবে।",
    method: "মাধ্যম",
    trx: "TrxID",
    sender: "প্রেরক",
    submitted: "জমা দেওয়া হয়েছে",
    duplicate: "একই TrxID দুইবার জমা দিও না। টাকা দিয়ে ভুল অর্ডারে থাকলে অর্ডার নম্বরসহ সাপোর্টে যোগাযোগ করুন।",
    track: "ড্যাশবোর্ডে ট্র্যাক করুন",
    payTitle: "bKash, Nagad বা Rocket দিয়ে পেমেন্ট করুন",
    payBodyPre: "সঠিক পরিমাণ",
    payBodyMid: "দিয়ে Send Money করো, তারপর নিচে ট্রানজেকশনের তথ্য দাও।",
    sendMoney: "সেন্ড মানি",
    bKashNumber: "bKash নম্বর",
    nagadNumber: "Nagad নম্বর",
    rocketNumber: "Rocket নম্বর",
    instructions: "পেমেন্ট নির্দেশনা",
    amountSend: (amount: string) => `পাঠানোর পরিমাণ: ${amount} (হুবহু)`,
    protected: "সুরক্ষিত অর্ডার · শুধু তুমি এই পেজ দেখতে পারবে",
  },
  en: {
    back: "Back to PDF",
    secure: "Secure checkout",
    title: "Complete your payment",
    order: "Order",
    pages: (n?: number | null) => `${n ?? "—"} pages · PDF`,
    price: "PDF price",
    orderDate: "Order date",
    status: "Status",
    total: "Total payable",
    whyTitle: "Why manual verification?",
    why: [
      "No card or gateway needed — bKash and Nagad work for everyone.",
      "An admin checks every TrxID before unlocking files.",
      "Your PDF is delivered as a private, expiring signed download.",
    ],
    rejectedTitle: "Payment could not be verified",
    rejectedBody:
      "We couldn’t match this transaction to a bKash or Nagad payment. Your download was not unlocked. Double-check the TrxID and sender number, then place a fresh order — or contact support with your order reference.",
    tryAgain: "Try again",
    contactSupport: "Contact support",
    approvedTitle: "Payment approved",
    approvedBody: "Your PDF access is ready in the dashboard.",
    goDownloads: "Go to my downloads",
    reviewTitle: "Payment under review",
    reviewBody:
      "We received your payment details. An admin usually verifies transactions within a few hours. You’ll be able to download as soon as it’s approved.",
    method: "Method",
    trx: "TrxID",
    sender: "Sender",
    submitted: "Submitted",
    duplicate: "Never submit the same TrxID twice. If you paid but used the wrong order, contact support with order",
    track: "Track in dashboard",
    payTitle: "Pay with bKash or Nagad",
    payBodyPre: "Send the exact amount using",
    payBodyMid: ", then enter the transaction details below.",
    sendMoney: "Send Money",
    bKashNumber: "bKash number",
    nagadNumber: "Nagad number",
    rocketNumber: "Rocket number",
    instructions: "Payment instructions",
    amountSend: (amount: string) => `Amount to send: ${amount} (exact)`,
    protected: "Protected order · only you can see this page",
  },
} satisfies Record<Locale, unknown>;

type Params = Promise<{ code: string }>;

export default async function CheckoutPage({ params }: { params: Params }) {
  const { code } = await params;

  const auth = isSupabaseConfigured ? await requireUser(`/checkout/${code}`) : null;

  let existingOrder = await getOrderByCode(code).catch(() => null);

  if (isSupabaseConfigured && existingOrder && auth && existingOrder.userId !== auth.user.id && !auth.isAdmin) {
    notFound();
  }

  if (isSupabaseConfigured && !existingOrder && auth) {
    const productBySlug = await getProductBySlug(code);
    if (productBySlug) {
      const owned = await hasPurchased(productBySlug.id);
      if (owned) redirect("/dashboard");

      const supabase = await createSupabaseServerClient();
      const { data: pendingOrder } = await supabase
        .from("orders")
        .select("order_code")
        .eq("user_id", auth.user.id)
        .eq("product_id", productBySlug.id)
        .eq("status", "pending")
        .maybeSingle();

      if (pendingOrder?.order_code) {
        redirect(`/checkout/${pendingOrder.order_code}`);
      }

      const { data: createdOrder } = await supabase
        .from("orders")
        .insert({
          order_code: makeOrderCode(),
          user_id: auth.user.id,
          product_id: productBySlug.id,
          amount_bdt: productBySlug.priceBdt,
          status: "pending",
        })
        .select("order_code")
        .single();

      if (createdOrder?.order_code) {
        redirect(`/checkout/${createdOrder.order_code}`);
      }
    }
    notFound();
  }

  const { demoProducts } = await import("@/lib/demo-data");
  const demoProduct = demoProducts.find((p) => p.slug === code) ?? demoProducts[0];

  const order = existingOrder ?? {
    id: "demo-order-id",
    orderCode: "DH-2026-001",
    userId: "demo-user",
    productId: demoProduct.id,
    amountBdt: demoProduct.priceBdt,
    status: "pending" as const,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    products: demoProduct,
    payments: [],
  };

  const product = order.products;
  if (!product) notFound();

  const settings = await getSiteSettings();
  const locale = await getLocale();
  const c = copy[locale];
  const payment = order.payments?.[0] ?? null;
  const isRejected = order.status === "rejected";
  const isApproved = order.status === "approved";

  return (
    <div className="container-page max-w-5xl py-8 md:py-12">
      <Link
        href={`/store/${product.slug}`}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-black/45 transition hover:text-ink"
      >
        <ArrowLeft className="size-3.5" /> {c.back}
      </Link>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-black/40">{c.secure}</span>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-[-0.04em] text-ink sm:text-4xl">
            {c.title}
          </h1>
        </div>
        <div className="rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-semibold text-black/55">
          {c.order} <span className="font-bold text-ink">{order.orderCode}</span>
        </div>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Summary */}
        <div className="space-y-4">
          <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-soft">
            <div className="flex gap-4">
              <div className="w-24 shrink-0">
                <ProductCover product={product} rounded="rounded-xl" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-black/40">{product.category}</p>
                <h2 className="mt-1 font-display text-lg font-bold leading-tight text-ink">{product.title}</h2>
                <p className="mt-1 text-xs text-black/45">{c.pages(product.pageCount)}</p>
              </div>
            </div>
            <div className="mt-5 space-y-2.5 border-t border-dashed border-black/10 pt-4 text-sm">
              <div className="flex justify-between"><span className="text-black/45">{c.price}</span><span className="font-medium text-ink">{formatBdt(order.amountBdt)}</span></div>
              <div className="flex justify-between"><span className="text-black/45">{c.orderDate}</span><span className="font-medium text-ink">{formatDate(order.createdAt)}</span></div>
              <div className="flex justify-between"><span className="text-black/45">{c.status}</span>
                <OrderStatusBadge status={order.status} locale={locale} />
              </div>
              <div className="flex items-end justify-between border-t border-black/10 pt-3">
                <span className="text-sm font-semibold text-black/60">{c.total}</span>
                <span className="font-display text-2xl font-bold text-ink">{formatBdt(order.amountBdt)}</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-black/10 bg-[#f6f4ee] p-5">
            <h3 className="flex items-center gap-2 font-display text-sm font-bold text-ink">
              <ShieldCheck className="size-4" /> {c.whyTitle}
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-black/55">
              {c.why.map((item) => (
                <li key={item} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-green-600" /> {item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Action panel */}
        <div className="rounded-3xl border border-black/10 bg-white p-5 shadow-soft sm:p-7">
          {isRejected ? (
            <div>
              <span className="grid size-12 place-items-center rounded-2xl bg-red-50 text-red-600">
                <AlertTriangle className="size-6" />
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold text-ink">{c.rejectedTitle}</h2>
              <p className="mt-2 text-sm leading-relaxed text-black/55">{c.rejectedBody}</p>
              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <Link href={`/store/${product.slug}`} className="flex h-11 items-center justify-center rounded-xl bg-ink px-5 text-sm font-semibold text-white hover:bg-black">
                  {c.tryAgain}
                </Link>
                <a
                  href={`https://wa.me/${encodeURIComponent((settings.whatsappUsername || "@diplomahunters.byshad").replace(/^@+/, ""))}?text=${encodeURIComponent(`আসসালামু আলাইকুম, আমার অর্ডার ${order.orderCode} সম্পর্কে সহায়তা প্রয়োজন।`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 items-center justify-center rounded-xl border border-black/15 px-5 text-sm font-semibold text-ink hover:bg-black/5"
                >
                  {c.contactSupport} (WhatsApp)
                </a>
              </div>
            </div>
          ) : isApproved ? (
            <div>
              <span className="grid size-12 place-items-center rounded-2xl bg-green-50 text-green-700">
                <CheckCircle2 className="size-6" />
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold text-ink">{c.approvedTitle}</h2>
              <p className="mt-2 text-sm text-black/55">{c.approvedBody}</p>
              <Link href="/dashboard" className="mt-5 flex h-11 items-center justify-center rounded-xl bg-ink text-sm font-semibold text-white hover:bg-black">
                {c.goDownloads}
              </Link>
            </div>
          ) : payment ? (
            <div>
              <span className="grid size-12 place-items-center rounded-2xl bg-green-50 text-green-700">
                <CheckCircle2 className="size-6" />
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold text-ink">
                অর্ডার সাবমিট হয়েছে!
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-black/60">
                আপনার অর্ডারের তথ্য ওয়েবসাইটে সংরক্ষিত হয়েছে। এখন নিচের হোয়াটসঅ্যাপ বাটনে ক্লিক করে
                তথ্য ও পেমেন্টের স্ক্রিনশট পাঠিয়ে দিন — অ্যাডমিন দেখে অর্ডার অ্যাপ্রুভ করবেন।
              </p>

              <WhatsAppSendBox
                whatsappUsername={settings.whatsappUsername || "@diplomahunters.byshad"}
                orderCode={order.orderCode}
                payerName={payment.payerName || auth?.profile?.fullName || "শিক্ষার্থী"}
                productTitle={product.title}
                amountLabel={formatBdt(order.amountBdt)}
                methodLabel={PAYMENT_METHOD_LABELS[payment.method] ?? payment.method}
                transactionId={payment.transactionId}
                senderNumber={payment.senderNumber}
              />

              <div className="mt-5 space-y-2 rounded-2xl border border-black/10 bg-black/[0.02] p-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-black/45">নাম</span>
                  <span className="font-semibold text-ink">
                    {payment.payerName || auth?.profile?.fullName || "—"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black/45">{c.method}</span>
                  <span className="font-semibold text-ink">
                    {PAYMENT_METHOD_LABELS[payment.method] ?? payment.method}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black/45">{c.trx}</span>
                  <span className="font-mono font-semibold text-ink">{payment.transactionId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black/45">{c.sender}</span>
                  <span className="font-semibold text-ink">{payment.senderNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black/45">{c.submitted}</span>
                  <span className="font-semibold text-ink">{formatDate(payment.createdAt)}</span>
                </div>
              </div>

              <Link
                href="/dashboard/orders"
                className="mt-5 flex h-11 items-center justify-center rounded-xl border border-black/15 bg-white text-sm font-semibold text-ink hover:bg-black/5"
              >
                {c.track}
              </Link>
            </div>
          ) : (
            <div>
              <h2 className="font-display text-2xl font-bold text-ink">{c.payTitle}</h2>
              <p className="mt-2 text-sm leading-relaxed text-black/55">
                {c.payBodyPre} <strong>{c.sendMoney}</strong>{c.payBodyMid}
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-black/10 bg-[#fff5f9] p-4">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs font-bold text-[#E2136E]">
                      <Smartphone className="size-4" /> bKash
                    </span>
                    <span className="rounded-full bg-[#E2136E]/10 px-2 py-0.5 text-[10px] font-bold text-[#E2136E]">{c.sendMoney}</span>
                  </div>
                  <p className="mt-2 font-display text-base font-bold tracking-wide text-ink">{settings.bkashNumber}</p>
                  <div className="mt-2"><CopyButton value={settings.bkashNumber} label={c.bKashNumber} locale={locale} /></div>
                </div>
                <div className="rounded-2xl border border-black/10 bg-[#fff8ef] p-4">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs font-bold text-[#F6921E]">
                      <Smartphone className="size-4" /> Nagad
                    </span>
                    <span className="rounded-full bg-[#F6921E]/10 px-2 py-0.5 text-[10px] font-bold text-[#F6921E]">{c.sendMoney}</span>
                  </div>
                  <p className="mt-2 font-display text-base font-bold tracking-wide text-ink">{settings.nagadNumber}</p>
                  <div className="mt-2"><CopyButton value={settings.nagadNumber} label={c.nagadNumber} locale={locale} /></div>
                </div>
                <div className="rounded-2xl border border-black/10 bg-[#f9f2fc] p-4">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs font-bold text-[#8C3494]">
                      <Smartphone className="size-4" /> Rocket
                    </span>
                    <span className="rounded-full bg-[#8C3494]/10 px-2 py-0.5 text-[10px] font-bold text-[#8C3494]">{c.sendMoney}</span>
                  </div>
                  <p className="mt-2 font-display text-base font-bold tracking-wide text-ink">{settings.rocketNumber}</p>
                  <div className="mt-2"><CopyButton value={settings.rocketNumber} label={c.rocketNumber} locale={locale} /></div>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-black/10 bg-black/[0.02] p-4">
                <p className="flex items-center gap-2 text-xs font-bold text-ink">
                  <Wallet className="size-4" /> {c.instructions}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-black/55">{settings.paymentInstructions}</p>
                <p className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-ink">
                  <Copy className="size-3" /> {c.amountSend(formatBdt(order.amountBdt))}
                </p>
              </div>

              <div className="my-5 rounded-2xl border border-amber-300/80 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
                <p className="font-bold">⚠️ সতর্কবার্তা:</p>
                <p className="mt-1">
                  আপনার কেনা PDF-এ লগইন করার জন্য ব্যবহৃত ফোন নম্বর ও পাসওয়ার্ড অন্য কারো সঙ্গে, এমনকি বন্ধুর সঙ্গেও শেয়ার করবেন না। শেয়ার করলে আপনার অ্যাক্সেস স্বয়ংক্রিয়ভাবে বন্ধ হয়ে যাবে। তাই নিজের লগইন তথ্য গোপন রাখুন।
                </p>
              </div>

              <PaymentForm
                orderCode={order.orderCode}
                productId={order.productId}
                priceLabel={formatBdt(order.amountBdt)}
                defaultName={auth?.profile?.fullName ?? ""}
                whatsappUsername={settings.whatsappUsername || "@diplomahunters.byshad"}
                locale={locale}
              />
            </div>
          )}

          <p className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-black/35">
            <LockKeyhole className="size-3" /> {c.protected}
          </p>
        </div>
      </div>
    </div>
  );
}
