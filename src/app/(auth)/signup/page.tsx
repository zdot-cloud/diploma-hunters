import type { Metadata } from "next";
import { SignupForm } from "@/components/auth/signup-form";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { safeNextPath } from "@/lib/server-utils";
import { getLocale } from "@/lib/locale";
import type { Locale } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Create your account",
  description: "Create a free Diploma Hunters account to buy and download First Semester PDF notes.",
};

const copy = {
  bn: {
    notConnectedPre: "Supabase সংযুক্ত নেই।",
    notConnectedMid: "লাইভ সাইন-আপ চালু করতে তোমার প্রজেক্ট কী",
    notConnectedPost: "-এ যোগ করো।",
  },
  en: {
    notConnectedPre: "Supabase isn’t connected.",
    notConnectedMid: "Add your project keys to",
    notConnectedPost: "to enable live sign-up.",
  },
} satisfies Record<Locale, unknown>;

type SearchParams = Promise<{ next?: string }>;

export default async function SignupPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const locale = await getLocale();
  const c = copy[locale];
  const next = safeNextPath(params.next, "/dashboard");

  return (
    <div>
      {!isSupabaseConfigured && (
        <div className="mb-5 rounded-xl border border-amber-300/70 bg-amber-50 px-3.5 py-3 text-xs leading-relaxed text-amber-900">
          <strong className="font-semibold">{c.notConnectedPre}</strong> {c.notConnectedMid}{" "}
          <code className="rounded bg-amber-100 px-1">.env</code> {c.notConnectedPost}
        </div>
      )}
      <SignupForm next={next} locale={locale} />
    </div>
  );
}
