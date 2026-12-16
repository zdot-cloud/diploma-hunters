import Link from "next/link";
import { Ban, ShieldAlert } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { PoweredByZdots } from "@/components/site/powered-by-zdots";
import { ClearPdfCacheOnMount } from "@/components/reader/clear-pdf-cache";
import { signOutAction } from "@/app/actions/auth";
import { getCurrentUser } from "@/lib/auth";
import { AUTO_BAN_REASON } from "@/lib/device-lock";
import { getLocale } from "@/lib/locale";
import type { Locale } from "@/lib/i18n";

export const metadata = { title: "অ্যাকাউন্ট ব্যান / স্থগিত" };

const copy = {
  bn: {
    title: "আপনার অ্যাকাউন্ট ব্যান / স্থগিত করা হয়েছে",
    deviceTitle: "অন্য ডিভাইস থেকে লগইন করায় অ্যাকাউন্ট অটো-ব্যান হয়েছে",
    body: "নিরাপত্তার কারণে আপনার অ্যাকাউন্টের অ্যাক্সেস বন্ধ রয়েছে। পরবর্তীতে শুধুমাত্র অ্যাডমিন যাচাই করে আপনার অ্যাকাউন্ট আনব্যান করতে পারবেন।",
    support: "আনব্যানের জন্য অ্যাডমিনের সাথে যোগাযোগ করুন",
    logout: "লগ আউট",
  },
  en: {
    title: "Your account is banned / suspended",
    deviceTitle: "Account auto-banned due to login from another device",
    body: "Your account access has been automatically locked for security. Only an Admin can review and unban your account.",
    support: "Contact Admin to Unban",
    logout: "Log out",
  },
} satisfies Record<Locale, Record<string, string>>;

export default async function SuspendedPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string }>;
}) {
  const [locale, query, auth] = await Promise.all([getLocale(), searchParams, getCurrentUser()]);
  const c = copy[locale];
  const isDeviceBan = query.reason === "device" || Boolean(auth?.profile?.banReason);
  const reasonText = auth?.profile?.banReason || (isDeviceBan ? AUTO_BAN_REASON : c.body);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <ClearPdfCacheOnMount />
      <div className="grid flex-1 place-items-center px-5 py-10">
        <div className="w-full max-w-md rounded-3xl border border-red-200 bg-white p-7 text-center shadow-soft">
          <Link href="/" className="inline-flex">
            <Logo />
          </Link>
          <span className="mx-auto mt-7 grid size-14 place-items-center rounded-2xl bg-red-50 text-red-600">
            {isDeviceBan ? <Ban className="size-7" /> : <ShieldAlert className="size-7" />}
          </span>
          <h1 className="mt-5 font-display text-2xl font-bold text-ink">
            {isDeviceBan ? c.deviceTitle : c.title}
          </h1>
          <p className="mt-3 rounded-2xl border border-red-100 bg-red-50/70 p-4 text-sm leading-relaxed text-red-900">
            {reasonText}
          </p>
          <div className="mt-6 space-y-2.5">
            <a
              href="https://wa.me/diplomahunters.byshad?text=%E0%A6%86%E0%A6%B8%E0%A6%B8%E0%A6%BE%E0%A6%B2%E0%A6%BE%E0%A6%AE%E0%A7%81%20%E0%A6%86%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%95%E0%A7%81%E0%A6%AE%2C%20%E0%A6%86%E0%A6%AE%E0%A6%BE%E0%A6%B0%20Diploma%20Hunters%20%E0%A6%85%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%95%E0%A6%BE%E0%A6%89%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A6%9F%E0%A6%BF%20%E0%A6%86%E0%A6%A8%E0%A6%AC%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%A8%20%E0%A6%95%E0%A6%B0%E0%A6%BE%E0%A6%B0%20%E0%A6%9C%E0%A6%A8%E0%A7%8D%E0%A6%AF%20%E0%A6%B8%E0%A6%B9%E0%A6%BE%E0%A7%9F%E0%A6%A4%E0%A6%BE%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A7%9F%E0%A7%8B%E0%A6%9C%E0%A6%A8%E0%A5%A4"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-center transition hover:bg-green-100/70"
            >
              <p className="text-[11px] font-semibold text-green-800/75">
                {c.support} (WhatsApp)
              </p>
              <p className="mt-0.5 font-display text-sm font-bold text-green-900">
                @diplomahunters.byshad
              </p>
            </a>
            {auth ? (
              <form action={signOutAction}>
                <button
                  type="submit"
                  className="flex h-11 w-full items-center justify-center rounded-xl border border-black/15 text-sm font-semibold text-ink hover:bg-black/5"
                >
                  {c.logout}
                </button>
              </form>
            ) : (
              <Link
                href="/"
                className="flex h-11 w-full items-center justify-center rounded-xl border border-black/15 text-sm font-semibold text-ink hover:bg-black/5"
              >
                হোমে ফিরে যান
              </Link>
            )}
          </div>
        </div>
      </div>
      <PoweredByZdots />
    </div>
  );
}
