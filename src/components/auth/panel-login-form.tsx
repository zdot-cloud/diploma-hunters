"use client";

import { useActionState, useState } from "react";
import { AlertCircle, Eye, EyeOff, Loader2, Lock, Mail, ShieldCheck, Terminal } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { PoweredByZdots } from "@/components/site/powered-by-zdots";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { PanelAuthState } from "@/app/actions/panel-auth";

export function PanelLoginScreen({
  kind,
  action,
}: {
  kind: "admin" | "dev";
  action: (prev: PanelAuthState | undefined, formData: FormData) => Promise<PanelAuthState>;
}) {
  const [state, formAction, pending] = useActionState<PanelAuthState | undefined, FormData>(
    action,
    undefined
  );
  const [showPassword, setShowPassword] = useState(false);

  const isDev = kind === "dev";

  return (
    <div data-panel="1" className="flex min-h-screen flex-col bg-[#faf9f5] text-ink">
      <div className="grid flex-1 place-items-center px-5 py-12">
        <div className="w-full max-w-md rounded-3xl border border-black/10 bg-white p-7 shadow-soft sm:p-8">
          <div className="flex flex-col items-center text-center">
            <Logo />
            <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1 text-xs font-bold text-brand">
              {isDev ? <Terminal className="size-3.5" /> : <ShieldCheck className="size-3.5" />}
              {isDev ? "ZDOTS ডেভ প্যানেল" : "অ্যাডমিন প্যানেল"}
            </span>
            <h1 className="mt-4 font-display text-2xl font-bold text-ink">
              {isDev ? "ডেভেলপার লগ ইন" : "অ্যাডমিন লগ ইন"}
            </h1>
            <p className="mt-1 text-xs text-black/55">
              ইমেইল এবং পাসওয়ার্ড দিয়ে লগ ইন করুন।
            </p>
          </div>

          {state?.error && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800">
              <AlertCircle className="mt-0.5 size-4 shrink-0" />
              <span>{state.error}</span>
            </div>
          )}

          <form action={formAction} className="mt-6 space-y-4">
            <div>
              <Label htmlFor="email" className="text-[13px] font-semibold text-black/75">
                ইমেইল
              </Label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-black/35" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={isDev ? "dev@zdots.net" : "admin@diplomahunters.com"}
                  className="h-11 rounded-xl border-black/15 bg-white pl-10"
                />
              </div>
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
                  required
                  autoComplete="current-password"
                  placeholder="পাসওয়ার্ড দিন"
                  className="h-11 rounded-xl border-black/15 bg-white pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-black/35 hover:text-ink"
                  aria-label={showPassword ? "লুকান" : "দেখান"}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={pending}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-ink text-sm font-semibold text-white transition hover:bg-black disabled:opacity-60"
            >
              {pending && <Loader2 className="size-4 animate-spin" />}
              {pending ? "যাচাই হচ্ছে…" : "লগ ইন করুন"}
            </button>
          </form>
        </div>
      </div>
      <PoweredByZdots />
    </div>
  );
}
