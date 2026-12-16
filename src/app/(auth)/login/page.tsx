import type { Metadata } from "next";
import { FormNotice, LoginForm } from "@/components/auth/auth-forms";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { safeNextPath } from "@/lib/server-utils";
import { getLocale } from "@/lib/locale";
import type { Locale } from "@/lib/i18n";

export const metadata: Metadata = { title: "Log in", description: "Log in to your Diploma Hunters account." };

const copy = {
  bn: {
    notConfigured: "অথেন্টিকেশন এখনো কনফিগার করা হয়নি।",
    notConnectedPre: "Supabase সংযুক্ত নেই।",
    notConnectedMid: "লাইভ অথেন্টিকেশন চালু করতে তোমার প্রজেক্ট কী",
    notConnectedPost: "-এ যোগ করো।",
    helpPre: "লগইন করতে বা পাসওয়ার্ড ভুলে গেলে?",
    help: "WhatsApp সাপোর্টে যোগাযোগ করুন",
  },
  en: {
    notConfigured: "Authentication is not configured yet.",
    notConnectedPre: "Supabase isn’t connected.",
    notConnectedMid: "Add your project keys to",
    notConnectedPost: "to enable live authentication.",
    helpPre: "Having trouble logging in?",
    help: "Contact WhatsApp support",
  },
} satisfies Record<Locale, unknown>;

type SearchParams = Promise<{ next?: string; error?: string; notice?: string }>;

export default async function LoginPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const locale = await getLocale();
  const c = copy[locale];
  const next = safeNextPath(params.next, "/dashboard");
  const initialError = params.error === "not-configured" ? c.notConfigured : undefined;
  const reloginNotice =
    params.notice === "relogin"
      ? "নিরাপত্তার কারণে আপনার পূর্ববর্তী সেশন রিসেট করা হয়েছে। অনুগ্রহ করে আপনার মোবাইল নাম্বার ও পাসওয়ার্ড দিয়ে পুনরায় লগ ইন করুন।"
      : undefined;

  return (
    <div>
      {!isSupabaseConfigured && (
        <div className="mb-5 rounded-xl border border-amber-300/70 bg-amber-50 px-3.5 py-3 text-xs leading-relaxed text-amber-900">
          <strong className="font-semibold">{c.notConnectedPre}</strong> {c.notConnectedMid}{" "}
          <code className="rounded bg-amber-100 px-1">.env</code> {c.notConnectedPost}
        </div>
      )}
      <FormNotice message={reloginNotice} />
      <LoginForm next={next} initialError={initialError} locale={locale} />
      <p className="mt-6 text-center text-[11px] leading-relaxed text-black/45">
        {c.helpPre}{" "}
        <a
          href="https://wa.me/diplomahunters.byshad"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-green-700 underline-offset-2 hover:underline"
        >
          {c.help} (@diplomahunters.byshad)
        </a>
      </p>
    </div>
  );
}
