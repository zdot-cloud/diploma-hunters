"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CheckCircle2, Eye, EyeOff, LogOut } from "lucide-react";
import { CustomModal } from "@/components/CustomModal";
import { Footer } from "@/components/Footer";
import { GoogleSignInButton } from "@/components/GoogleSignInButton";
import { Navbar } from "@/components/Navbar";
import { useStore } from "@/context/StoreContext";

export default function LoginPage() {
  const router = useRouter();
  const { user, logout, loginWithEmail } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [resetSuccessEmail, setResetSuccessEmail] = useState<string | null>(
    null
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    await loginWithEmail(email);
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-10">
        {user ? (
          <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-2xs sm:p-8">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h1 className="font-heading mt-4 text-xl font-bold text-[#0B1628]">
              আপনি ইতিমধ্যে সাইন ইন করেছেন
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {user.fullName} ({user.email})
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <Link
                href="/dashboard"
                className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#0B1628] text-sm font-bold text-[#F5A623]"
              >
                ড্যাশবোর্ডে যান
              </Link>
              <button
                type="button"
                onClick={logout}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white text-sm font-bold text-[#0B1628]"
              >
                <LogOut className="h-4 w-4" />
                <span>অন্য অ্যাকাউন্টে লগইন করতে লগআউট করুন</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
            <h1 className="font-heading text-center text-2xl font-bold text-[#0B1628]">
              সাইন ইন করুন
            </h1>
            <p className="mt-1 text-center text-sm text-slate-600">
              আপনার কেনা PDF বইগুলো পড়তে লগইন করুন।
            </p>

            <div className="mt-6">
              <GoogleSignInButton />
            </div>

            <div className="my-5 flex items-center gap-3">
              <span className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-semibold text-slate-400">অথবা</span>
              <span className="h-px flex-1 bg-slate-200" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700">
                  ইমেইল
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@gmail.com"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 text-sm outline-none focus:border-[#0B1628]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-slate-700">
                    পাসওয়ার্ড
                  </label>
                  <button
                    type="button"
                    onClick={() => setForgotModalOpen(true)}
                    className="text-xs font-semibold text-[#C97F0A]"
                  >
                    পাসওয়ার্ড ভুলে গেছেন?
                  </button>
                </div>
                <div className="relative mt-1">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="min-h-[44px] w-full rounded-xl border border-slate-300 pr-11 pl-3.5 text-sm outline-none focus:border-[#0B1628]"
                  />
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={
                      showPassword ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন"
                    }
                    className="absolute top-1/2 right-1.5 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-slate-500"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {resetSuccessEmail && (
                <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
                  {resetSuccessEmail} ঠিকানায় পাসওয়ার্ড রিসেট নির্দেশনা পাঠানো
                  হয়েছে।
                </p>
              )}

              <button
                type="submit"
                className="min-h-[48px] w-full rounded-xl bg-[#0B1628] text-sm font-bold text-[#F5A623]"
              >
                ইমেইল দিয়ে সাইন ইন
              </button>
            </form>

            <p className="mt-5 text-center text-xs text-slate-600">
              নতুন ইউজার?{" "}
              <Link
                href="/signup"
                className="font-bold text-[#0B1628] underline decoration-[#F5A623] decoration-2"
              >
                অ্যাকাউন্ট খুলুন
              </Link>
            </p>
          </div>
        )}
      </main>

      <CustomModal
        open={forgotModalOpen}
        title="পাসওয়ার্ড রিসেট করুন"
        description="আপনার অ্যাকাউন্টের ইমেইল লিখুন। পাসওয়ার্ড রিসেট লিংক পাঠানো হবে।"
        confirmLabel="রিসেট লিংক পাঠান"
        inputPlaceholder="example@gmail.com"
        initialInputValue={email}
        onConfirm={(val) => {
          const clean = (val || "").trim();
          if (clean && clean.includes("@")) {
            setResetSuccessEmail(clean);
          }
          setForgotModalOpen(false);
        }}
        onClose={() => setForgotModalOpen(false)}
      />

      <Footer />
    </div>
  );
}
