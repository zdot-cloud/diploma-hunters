"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { AlertCircle, Eye, EyeOff, Loader2, Lock, Phone } from "lucide-react";
import { signInAction, type AuthState } from "@/app/actions/auth";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1.5 text-xs font-medium text-red-600">{message}</p>;
}

export function LoginForm({
  next,
  initialError,
}: {
  next: string;
  initialError?: string;
  locale?: Locale;
}) {
  const [state, formAction, pending] = useActionState<AuthState | undefined, FormData>(
    signInAction,
    undefined
  );
  const [showPassword, setShowPassword] = useState(false);
  const error = state?.error || initialError;

  return (
    <div>
      <div className="mb-7">
        <h1 className="font-display text-3xl font-bold tracking-[-0.035em] text-ink">
          লগ ইন করুন
        </h1>
        <p className="mt-2 text-sm text-black/55">
          আপনার মোবাইল নাম্বার এবং পাসওয়ার্ড দিয়ে লগ ইন করুন।
        </p>
      </div>

      {error && (
        <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form action={formAction} className="space-y-4">
        <input type="hidden" name="next" value={next} />

        <div>
          <Label htmlFor="phone" className="text-[13px] font-semibold text-black/75">
            মোবাইল নাম্বার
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
          <Label htmlFor="password" className="text-[13px] font-semibold text-black/75">
            পাসওয়ার্ড
          </Label>
          <div className="relative mt-1.5">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-black/35" />
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              placeholder="আপনার পাসওয়ার্ড"
              className="h-11 rounded-xl border-black/15 bg-white pl-10 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-black/35 hover:text-ink"
              aria-label={showPassword ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখান"}
            >
              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
          <FieldError message={state?.fieldErrors?.password?.[0]} />
        </div>

        <button
          type="submit"
          disabled={pending}
          className={cn(
            "flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-ink text-sm font-semibold text-white transition hover:bg-black disabled:opacity-60"
          )}
        >
          {pending && <Loader2 className="size-4 animate-spin" />}
          {pending ? "লগ ইন হচ্ছে…" : "লগ ইন"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-black/55">
        Diploma Hunters-এ নতুন?{" "}
        <Link
          href={`/signup?next=${encodeURIComponent(next)}`}
          className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4"
        >
          অ্যাকাউন্ট খুলুন
        </Link>
      </p>
    </div>
  );
}

export function FormNotice({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm text-amber-900">
      <AlertCircle className="mt-0.5 size-4 shrink-0" />
      <span>{message}</span>
    </div>
  );
}

export function PasswordInput({
  id,
  name,
  autoComplete,
  placeholder,
}: {
  id: string;
  name: string;
  autoComplete?: string;
  placeholder?: string;
  locale?: Locale;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative mt-1.5">
      <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-black/35" />
      <Input
        id={id}
        name={name}
        type={show ? "text" : "password"}
        autoComplete={autoComplete}
        required
        placeholder={placeholder}
        className="h-11 rounded-xl border-black/15 bg-white pl-10 pr-10"
      />
      <button
        type="button"
        onClick={() => setShow((v) => !v)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-black/35 hover:text-ink"
        aria-label={show ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখান"}
      >
        {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  );
}
