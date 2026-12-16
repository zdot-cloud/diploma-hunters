"use client";

import { useActionState } from "react";
import { AlertCircle, CheckCircle2, KeyRound, Loader2 } from "lucide-react";
import { updateAdminCredentialsAction, type PanelAuthState } from "@/app/actions/panel-auth";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function AdminCredentialsForm({ currentEmail }: { currentEmail: string }) {
  const [state, formAction, pending] = useActionState<PanelAuthState | undefined, FormData>(
    updateAdminCredentialsAction,
    undefined
  );

  return (
    <form action={formAction} className="space-y-4">
      {state?.success && (
        <div className="flex items-start gap-2.5 rounded-xl border border-green-200 bg-green-50 px-3.5 py-3 text-sm text-green-800">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
          <span>{state.success}</span>
        </div>
      )}
      {state?.error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <span>{state.error}</span>
        </div>
      )}

      <div>
        <Label htmlFor="newEmail" className="text-[13px] font-semibold text-black/75">
          অ্যাডমিন ইমেইল
        </Label>
        <Input
          id="newEmail"
          name="newEmail"
          type="email"
          required
          defaultValue={currentEmail}
          className="mt-1.5 h-11 rounded-xl border-black/15 bg-white"
        />
      </div>

      <div>
        <Label htmlFor="currentPassword" className="text-[13px] font-semibold text-black/75">
          বর্তমান পাসওয়ার্ড
        </Label>
        <Input
          id="currentPassword"
          name="currentPassword"
          type="password"
          required
          placeholder="বর্তমান পাসওয়ার্ড দিন"
          className="mt-1.5 h-11 rounded-xl border-black/15 bg-white"
        />
      </div>

      <div>
        <Label htmlFor="newPassword" className="text-[13px] font-semibold text-black/75">
          নতুন পাসওয়ার্ড
        </Label>
        <Input
          id="newPassword"
          name="newPassword"
          type="password"
          required
          minLength={6}
          placeholder="কমপক্ষে ৬ অক্ষরের নতুন পাসওয়ার্ড"
          className="mt-1.5 h-11 rounded-xl border-black/15 bg-white"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-ink px-5 text-sm font-semibold text-white transition hover:bg-black disabled:opacity-60"
      >
        {pending ? <Loader2 className="size-4 animate-spin" /> : <KeyRound className="size-4" />}
        {pending ? "আপডেট হচ্ছে…" : "ইমেইল ও পাসওয়ার্ড পরিবর্তন করুন"}
      </button>
    </form>
  );
}
