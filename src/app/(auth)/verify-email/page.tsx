import Link from "next/link";
import { MailCheck } from "lucide-react";
import { getLocale } from "@/lib/locale";
import type { Locale } from "@/lib/i18n";

export const metadata = { title: "Verify your email" };

const copy = {
  bn: {
    title: "তোমার ইমেইল যাচাই করো",
    body: "আমরা তোমার ইনবক্সে একটি যাচাই লিংক পাঠিয়েছি। অ্যাকাউন্ট সক্রিয় করতে সেটি খোলো, তারপর পিডিএফ স্টোর ও ড্যাশবোর্ডে প্রবেশ করতে লগ ইন করো।",
    back: "লগ ইনে ফিরে যাও",
    browse: "পিডিএফ দেখুন",
    help: "ইমেইল পাওনি? স্প্যাম দেখো, অথবা কয়েক মিনিটে না এলে সাপোর্টে যোগাযোগ করো।",
  },
  en: {
    title: "Verify your email",
    body: "We sent a verification link to your inbox. Open it to activate your account, then log in to access the PDF store and your dashboard.",
    back: "Back to login",
    browse: "Browse PDFs",
    help: "Didn’t get the email? Check spam, or contact support if it doesn’t arrive within a few minutes.",
  },
} satisfies Record<Locale, unknown>;

export default async function VerifyEmailPage() {
  const locale = await getLocale();
  const c = copy[locale];
  return (
    <div className="text-center">
      <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-brand-soft text-ink">
        <MailCheck className="size-7" />
      </span>
      <h1 className="mt-5 font-display text-3xl font-bold tracking-[-0.035em] text-ink">{c.title}</h1>
      <p className="mt-3 text-sm leading-relaxed text-black/55">{c.body}</p>
      <div className="mt-6 space-y-3">
        <Link href="/login" className="flex h-11 items-center justify-center rounded-xl bg-ink text-sm font-semibold text-white hover:bg-black">
          {c.back}
        </Link>
        <Link href="/store" className="block text-sm font-semibold text-black/50 hover:text-ink">
          {c.browse}
        </Link>
      </div>
      <p className="mt-6 text-[11px] leading-relaxed text-black/35">{c.help}</p>
    </div>
  );
}
