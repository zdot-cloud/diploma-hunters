"use client";

import { useActionState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { updateProfileAction, type ProfileState } from "@/app/actions/profile";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Locale } from "@/lib/i18n";

const copy = {
  bn: {
    fullName: "পূর্ণ নাম",
    phone: "ফোন (ঐচ্ছিক)",
    email: "ইমেইল ঠিকানা",
    emailHint: "ইমেইল তোমার লগইনের সাথে যুক্ত এবং এখানে বদলানো যাবে না।",
    saving: "সংরক্ষণ হচ্ছে…",
    save: "পরিবর্তন সংরক্ষণ করো",
  },
  en: {
    fullName: "Full name",
    phone: "Phone (optional)",
    email: "Email address",
    emailHint: "Email is linked to your login and cannot be changed here.",
    saving: "Saving…",
    save: "Save changes",
  },
} satisfies Record<Locale, unknown>;

export function ProfileForm({
  fullName,
  phone,
  email,
  locale = "bn",
}: {
  fullName: string;
  phone: string;
  email: string;
  locale?: Locale;
}) {
  const [state, formAction, pending] = useActionState<ProfileState | undefined, FormData>(
    updateProfileAction,
    undefined
  );
  const c = copy[locale];

  return (
    <form action={formAction} className="space-y-4">
      {state?.success && (
        <div className="flex items-start gap-2.5 rounded-xl border border-green-200 bg-green-50 px-3.5 py-3 text-sm text-green-800">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
          {state.success}
        </div>
      )}
      {state?.error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          {state.error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="fullName" className="text-[13px] font-semibold text-black/70">{c.fullName}</Label>
          <Input
            id="fullName"
            name="fullName"
            defaultValue={fullName}
            required
            className="mt-1.5 h-11 rounded-xl border-black/15 bg-white"
          />
          {state?.fieldErrors?.fullName?.[0] && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{state.fieldErrors.fullName[0]}</p>
          )}
        </div>
        <div>
          <Label htmlFor="phone" className="text-[13px] font-semibold text-black/70">{c.phone}</Label>
          <Input
            id="phone"
            name="phone"
            defaultValue={phone}
            placeholder="01XXXXXXXXX"
            className="mt-1.5 h-11 rounded-xl border-black/15 bg-white"
          />
          {state?.fieldErrors?.phone?.[0] && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{state.fieldErrors.phone[0]}</p>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="email" className="text-[13px] font-semibold text-black/70">{c.email}</Label>
        <Input
          id="email"
          defaultValue={email}
          disabled
          className="mt-1.5 h-11 rounded-xl border-black/10 bg-black/[0.03] text-black/60"
        />
        <p className="mt-1.5 text-[11px] text-black/40">{c.emailHint}</p>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="flex h-11 items-center justify-center gap-2 rounded-xl bg-ink px-5 text-sm font-semibold text-white transition hover:bg-black disabled:opacity-60"
      >
        {pending && <Loader2 className="size-4 animate-spin" />}
        {pending ? c.saving : c.save}
      </button>
    </form>
  );
}