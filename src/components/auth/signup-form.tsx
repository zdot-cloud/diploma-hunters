"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { AlertCircle, CheckCircle2, GraduationCap, Loader2, Phone, User } from "lucide-react";
import { signUpAction, type AuthState } from "@/app/actions/auth";
import { PasswordInput } from "@/components/auth/auth-forms";
import { DEPARTMENTS } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Locale } from "@/lib/i18n";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1.5 text-xs font-medium text-red-600">{message}</p>;
}

export function SignupForm({ next }: { next: string; locale?: Locale }) {
  const [state, formAction, pending] = useActionState<AuthState | undefined, FormData>(
    signUpAction,
    undefined
  );
  const [department, setDepartment] = useState("");
  const [agreedTerms, setAgreedTerms] = useState(false);

  if (state?.message) {
    return (
      <div className="text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-green-100 text-green-700">
          <CheckCircle2 className="size-7" />
        </span>
        <h1 className="mt-5 font-display text-3xl font-bold tracking-[-0.035em] text-ink">
          অ্যাকাউন্ট তৈরি হয়েছে
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-black/55">{state.message}</p>
        <div className="mt-6 space-y-3">
          <Link
            href={`/login?next=${encodeURIComponent(next)}`}
            className="flex h-11 items-center justify-center rounded-xl bg-ink text-sm font-semibold text-white hover:bg-black"
          >
            লগ ইন করুন
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-7">
        <h1 className="font-display text-3xl font-bold tracking-[-0.035em] text-ink">
          অ্যাকাউন্ট খুলুন
        </h1>
        <p className="mt-2 text-sm text-black/55">
          নিচের সব তথ্য সঠিকভাবে পূরণ করে ফ্রি অ্যাকাউন্ট খুলুন।
        </p>
      </div>

      {state?.error && (
        <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <span>{state.error}</span>
        </div>
      )}

      <form action={formAction} className="space-y-4">
        <input type="hidden" name="next" value={next} />

        <div>
          <Label htmlFor="fullName" className="text-[13px] font-semibold text-black/75">
            পূর্ণ নাম *
          </Label>
          <div className="relative mt-1.5">
            <User className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-black/35" />
            <Input
              id="fullName"
              name="fullName"
              autoComplete="name"
              required
              placeholder="যেমন: রাফিউল ইসলাম"
              className="h-11 rounded-xl border-black/15 bg-white pl-10"
            />
          </div>
          <FieldError message={state?.fieldErrors?.fullName?.[0]} />
        </div>

        <div>
          <Label htmlFor="phone" className="text-[13px] font-semibold text-black/75">
            মোবাইল নাম্বার *
          </Label>
          <div className="relative mt-1.5">
            <Phone className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-black/35" />
            <Input
              id="phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              required
              placeholder="01XXXXXXXXX"
              className="h-11 rounded-xl border-black/15 bg-white pl-10"
            />
          </div>
          <FieldError message={state?.fieldErrors?.phone?.[0]} />
        </div>

        <div>
          <Label htmlFor="department" className="text-[13px] font-semibold text-black/75">
            ডিপার্টমেন্ট *
          </Label>
          <input type="hidden" name="department" value={department} required />
          <div className="relative mt-1.5">
            <GraduationCap className="pointer-events-none absolute left-3.5 top-1/2 z-10 size-4 -translate-y-1/2 text-black/40" />
            <Select value={department} onValueChange={setDepartment} required>
              <SelectTrigger
                id="department"
                className="h-11! w-full rounded-xl border-black/15 bg-white pl-10 pr-3.5 text-sm font-medium text-ink shadow-none transition hover:border-black/30 focus-visible:border-brand focus-visible:ring-brand/30"
              >
                <SelectValue placeholder="আপনার ডিপার্টমেন্ট নির্বাচন করুন" />
              </SelectTrigger>
              <SelectContent
                position="popper"
                className="z-50 max-h-64 rounded-2xl border border-black/10 bg-white! p-1.5 opacity-100! shadow-lift"
              >
                {DEPARTMENTS.map((dept) => (
                  <SelectItem
                    key={dept}
                    value={dept}
                    className="cursor-pointer rounded-xl py-2.5 pl-3 pr-8 text-sm font-medium text-ink focus:bg-brand-soft focus:text-ink"
                  >
                    {dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <FieldError message={state?.fieldErrors?.department?.[0]} />
        </div>

        <div>
          <Label htmlFor="password" className="text-[13px] font-semibold text-black/75">
            পাসওয়ার্ড *
          </Label>
          <PasswordInput
            id="password"
            name="password"
            autoComplete="new-password"
            placeholder="কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড"
          />
          <FieldError message={state?.fieldErrors?.password?.[0]} />
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-3">
          <input
            type="checkbox"
            name="agreedTerms"
            required
            checked={agreedTerms}
            onChange={(e) => setAgreedTerms(e.target.checked)}
            className="mt-0.5 size-4 shrink-0 rounded border-black/25 accent-black"
          />
          <span className="text-[12px] leading-relaxed text-amber-950/90">
            আমি সম্মতি করছি যে পিডিএফগুলো ব্যক্তিগত পড়াশোনার জন্য — পুনরায় শেয়ার বা বিক্রি করা
            যাবে না এবং যদি অটোমেটিক ব্যান হয়ে যাই তাহলে কর্তৃপক্ষ কোনোভাবে দায়ী নয়।
          </span>
        </label>
        <FieldError message={state?.fieldErrors?.agreedTerms?.[0]} />

        <button
          type="submit"
          disabled={pending}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-ink text-sm font-semibold text-white transition hover:bg-black disabled:opacity-60"
        >
          {pending && <Loader2 className="size-4 animate-spin" />}
          {pending ? "অ্যাকাউন্ট তৈরি হচ্ছে…" : "অ্যাকাউন্ট খুলুন"}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-black/55">
        আগে থেকেই অ্যাকাউন্ট আছে?{" "}
        <Link
          href={`/login?next=${encodeURIComponent(next)}`}
          className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4"
        >
          লগ ইন
        </Link>
      </p>
    </div>
  );
}
