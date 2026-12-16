import { CreditCard, Globe2, KeyRound } from "lucide-react";
import { getSiteSettings } from "@/lib/data";
import { getAdminCredentials } from "@/lib/panel-auth";
import { PaymentSettingsForm, SiteSettingsForm } from "@/components/admin/settings-forms";
import { AdminCredentialsForm } from "@/components/admin/admin-credentials-form";
import { getLocale } from "@/lib/locale";
import type { Locale } from "@/lib/i18n";

export const metadata = { title: "Settings", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const copy = {
  bn: {
    config: "কনফিগারেশন",
    title: "স্টোর সেটিংস",
    subtitle: "পেমেন্টের তথ্য, হোমপেজ কপি, যোগাযোগ ও সোশ্যাল লিংক।",
    payment: "পেমেন্ট সেটিংস",
    paymentBlurb: "এই নম্বর ও নির্দেশনা প্রতিটি চেকআউট পেজে দেখানো হয়।",
    content: "ওয়েবসাইট কনটেন্ট",
    contentBlurb: "কোড না ছুঁয়ে হিরো, ঘোষণা, যোগাযোগের তথ্য ও সোশ্যাল লিংক আপডেট করুন।",
    adminAccess: "অ্যাডমিন অ্যাক্সেস",
    adminBodyPre: "অ্যাডমিন অধিকার শুধু",
    adminBodyMid: "টেবিলে থাকে এবং ডেটাবেস সার্ভার-সাইডে যাচাই করে। নিজেকে প্রমোট করার কোনো UI নেই — এতে কোনো অ্যাকাউন্ট হ্যাক হলেও স্টোর নিরাপদ থাকে।",
    adminBody2Pre: "অন্য কাউকে অ্যাডমিন করতে Supabase SQL এডিটর থেকে তাদের user id",
    adminBody2Mid: "-এ যোগ করুন। ফ্রন্টএন্ডে কখনো অ্যাডমিন ক্রেডেনশিয়াল রাখবেন না।",
  },
  en: {
    config: "Configuration",
    title: "Store settings",
    subtitle: "Payment details, homepage copy, contact info and social links.",
    payment: "Payment settings",
    paymentBlurb: "These numbers and instructions are shown on every checkout page.",
    content: "Website content",
    contentBlurb: "Update the hero, announcement, contact details and social links without touching code.",
    adminAccess: "Admin access",
    adminBodyPre: "Admin rights live only in the",
    adminBodyMid: "table and are checked server-side by the database. There is no UI to promote yourself — this keeps the store safe if an account is ever compromised.",
    adminBody2Pre: "To grant another admin, insert their user id into",
    adminBody2Mid: "from the Supabase SQL editor. Never put admin credentials in the frontend.",
  },
} satisfies Record<Locale, unknown>;

export default async function AdminSettingsPage() {
  const [settings, adminCreds, locale] = await Promise.all([
    getSiteSettings(),
    getAdminCredentials(),
    getLocale(),
  ]);
  const c = copy[locale];

  return (
    <div className="pb-10">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/35">{c.config}</p>
        <h1 className="mt-1.5 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">{c.title}</h1>
        <p className="mt-1.5 text-sm text-black/50">{c.subtitle}</p>
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
            <CreditCard className="size-4" /> {c.payment}
          </h2>
          <p className="mt-1 text-xs text-black/45">{c.paymentBlurb}</p>
          <div className="mt-5">
            <PaymentSettingsForm settings={settings} locale={locale} />
          </div>
        </section>

        <div className="space-y-5">
          <section className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
              <Globe2 className="size-4" /> {c.content}
            </h2>
            <p className="mt-1 text-xs text-black/45">{c.contentBlurb}</p>
            <div className="mt-5">
              <SiteSettingsForm settings={settings} locale={locale} />
            </div>
          </section>

          <section className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
              <KeyRound className="size-4 text-brand" /> অ্যাডমিন ইমেইল ও পাসওয়ার্ড পরিবর্তন
            </h2>
            <p className="mt-1 text-xs text-black/50">
              এখান থেকে আপনি নিজের অ্যাডমিন ইমেইল এবং পাসওয়ার্ড যেকোনো সময় পরিবর্তন করতে পারবেন।
            </p>
            <div className="mt-5">
              <AdminCredentialsForm currentEmail={adminCreds.email} />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}