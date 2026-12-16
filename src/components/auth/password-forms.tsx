"use client";

import Link from "next/link";
import { useActionState } from "react";
import { AlertCircle, ArrowLeft, Loader2 } from "lucide-react";
import {
  resetPasswordAction,
  type AuthState,
} from "@/app/actions/auth";
import { PasswordInput } from "@/components/auth/auth-forms";
import { Label } from "@/components/ui/label";
import type { Locale } from "@/lib/i18n";

const copy = {
  bn: {
    back: "লগ ইনে ফিরে যাও",
    forgotTitle: "পাসওয়ার্ড রিসেট করো",
    forgotBody: "তোমার অ্যাকাউন্টের ইমেইল দাও। এক ঘণ্টায় মেয়াদ শেষ হয় এমন একটি সুরক্ষিত রিসেট লিংক পাঠাবো।",
    email: "ইমেইল ঠিকানা",
    sending: "পাঠানো হচ্ছে…",
    send: "রিসেট লিংক পাঠাও",
    resetTitle: "নতুন পাসওয়ার্ড বেছে নাও",
    resetBody: "কমপক্ষে ৮ অক্ষরের একটি পাসওয়ার্ড দাও যাতে একটি অক্ষর ও একটি সংখ্যা থাকে।",
    newPassword: "নতুন পাসওয়ার্ড",
    confirm: "নতুন পাসওয়ার্ড নিশ্চিত করো",
    placeholderNew: "নতুন পাসওয়ার্ড",
    placeholderRepeat: "নতুন পাসওয়ার্ড আবার দাও",
    updating: "আপডেট হচ্ছে…",
    update: "পাসওয়ার্ড আপডেট করো",
  },
  en: {
    back: "Back to login",
    forgotTitle: "Reset your password",
    forgotBody: "Enter the email on your account. We’ll send a secure reset link that expires in one hour.",
    email: "Email address",
    sending: "Sending…",
    send: "Send reset link",
    resetTitle: "Choose a new password",
    resetBody: "Pick something at least 8 characters long with a letter and a number.",
    newPassword: "New password",
    confirm: "Confirm new password",
    placeholderNew: "New password",
    placeholderRepeat: "Repeat new password",
    updating: "Updating…",
    update: "Update password",
  },
} satisfies Record<Locale, unknown>;

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1.5 text-xs font-medium text-red-600">{message}</p>;
}

export function ForgotPasswordForm({ locale = "bn" }: { locale?: Locale }) {
  const c = copy[locale];
  const resetText = encodeURIComponent(
    "আসসালামু আলাইকুম, আমি আমার Diploma Hunters অ্যাকাউন্টের পাসওয়ার্ড ভুলে গেছি। আমার মোবাইল নাম্বার: "
  );

  return (
    <div>
      <Link href="/login" className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-black/45 hover:text-ink">
        <ArrowLeft className="size-3.5" /> {c.back}
      </Link>
      <h1 className="font-display text-3xl font-bold tracking-[-0.035em] text-ink">
        পাসওয়ার্ড ভুলে গেছেন?
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-black/60">
        নিরাপত্তার কারণে Diploma Hunters-এ মোবাইল নাম্বার ভিত্তিক অ্যাকাউন্টের পাসওয়ার্ড সরাসরি অ্যাডমিন যাচাই করে রিসেট করে দেন।
      </p>
      <div className="mt-6 rounded-2xl border border-green-200 bg-green-50/80 p-5 text-sm text-green-950">
        <p className="font-bold">পাসওয়ার্ড রিসেট করার নিয়ম:</p>
        <p className="mt-1.5 text-xs leading-relaxed text-green-900/80">
          নিচের বাটনে ক্লিক করে আপনার নিবন্ধিত মোবাইল নাম্বার ও নাম হোয়াটসঅ্যাপে (@diplomahunters.byshad) পাঠান। অ্যাডমিন যাচাই করে নতুন পাসওয়ার্ড সেট করে দেবেন।
        </p>
        <a
          href={`https://wa.me/diplomahunters.byshad?text=${resetText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-green-600 text-sm font-semibold text-white transition hover:bg-green-700"
        >
          WhatsApp-এ যোগাযোগ করুন (@diplomahunters.byshad)
        </a>
      </div>
    </div>
  );
}

export function ResetPasswordForm({ locale = "bn" }: { locale?: Locale }) {
  const [state, formAction, pending] = useActionState<AuthState | undefined, FormData>(
    resetPasswordAction,
    undefined
  );
  const c = copy[locale];

  return (
    <div>
      <h1 className="font-display text-3xl font-bold tracking-[-0.035em] text-ink">{c.resetTitle}</h1>
      <p className="mt-2 text-sm leading-relaxed text-black/50">{c.resetBody}</p>

      {state?.error && (
        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <span>{state.error}</span>
        </div>
      )}

      <form action={formAction} className="mt-6 space-y-4">
        <div>
          <Label htmlFor="password" className="text-[13px] font-semibold text-black/70">{c.newPassword}</Label>
          <PasswordInput id="password" name="password" autoComplete="new-password" placeholder={c.placeholderNew} locale={locale} />
          <FieldError message={state?.fieldErrors?.password?.[0]} />
        </div>
        <div>
          <Label htmlFor="confirmPassword" className="text-[13px] font-semibold text-black/70">{c.confirm}</Label>
          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            autoComplete="new-password"
            placeholder={c.placeholderRepeat}
            locale={locale}
          />
          <FieldError message={state?.fieldErrors?.confirmPassword?.[0]} />
        </div>
        <button
          type="submit"
          disabled={pending}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-ink text-sm font-semibold text-white transition hover:bg-black disabled:opacity-60"
        >
          {pending && <Loader2 className="size-4 animate-spin" />}
          {pending ? c.updating : c.update}
        </button>
      </form>
    </div>
  );
}
