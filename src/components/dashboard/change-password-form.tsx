"use client";

import { useActionState, useState } from "react";
import { AlertCircle, CheckCircle2, Eye, EyeOff, KeyRound, Loader2 } from "lucide-react";
import { changeStudentPasswordAction, type AuthState } from "@/app/actions/auth";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ChangePasswordForm() {
  const [state, formAction, pending] = useActionState<AuthState | undefined, FormData>(
    changeStudentPasswordAction,
    undefined
  );
  const [show, setShow] = useState(false);

  return (
    <form action={formAction} className="space-y-4">
      {state?.message && (
        <div className="flex items-start gap-2.5 rounded-xl border border-green-200 bg-green-50 px-3.5 py-3 text-sm text-green-800">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
          <span>{state.message}</span>
        </div>
      )}
      {state?.error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <span>{state.error}</span>
        </div>
      )}

      <div>
        <Label htmlFor="newPassword" className="text-[13px] font-semibold text-black/75">
          নতুন পাসওয়ার্ড
        </Label>
        <div className="relative mt-1.5">
          <Input
            id="newPassword"
            name="newPassword"
            type={show ? "text" : "password"}
            required
            minLength={6}
            placeholder="কমপক্ষে ৬ অক্ষরের নতুন পাসওয়ার্ড"
            className="h-11 rounded-xl border-black/15 bg-white pr-10"
          />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-black/35 hover:text-ink"
            aria-label="পাসওয়ার্ড দেখুন"
          >
            {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
      </div>

      <div>
        <Label htmlFor="confirmPassword" className="text-[13px] font-semibold text-black/75">
          নতুন পাসওয়ার্ড নিশ্চিত করুন
        </Label>
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type={show ? "text" : "password"}
          required
          minLength={6}
          placeholder="নতুন পাসওয়ার্ড আবার লিখুন"
          className="mt-1.5 h-11 rounded-xl border-black/15 bg-white"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-ink px-5 text-sm font-semibold text-white transition hover:bg-black disabled:opacity-60"
      >
        {pending ? <Loader2 className="size-4 animate-spin" /> : <KeyRound className="size-4" />}
        {pending ? "সংরক্ষণ হচ্ছে…" : "পাসওয়ার্ড পরিবর্তন করুন"}
      </button>
    </form>
  );
}
