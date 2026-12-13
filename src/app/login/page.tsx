"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Footer } from "@/components/Footer";
import { GoogleSignInButton } from "@/components/GoogleSignInButton";
import { Navbar } from "@/components/Navbar";
import { useStore } from "@/context/StoreContext";

export default function LoginPage() {
  const router = useRouter();
  const { loginWithEmail } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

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
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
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
              <label className="block text-xs font-bold text-slate-700">
                পাসওয়ার্ড
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 text-sm outline-none focus:border-[#0B1628]"
              />
            </div>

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
      </main>

      <Footer />
    </div>
  );
}
