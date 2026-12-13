"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CustomSelect } from "@/components/CustomSelect";
import { Footer } from "@/components/Footer";
import { GoogleSignInButton } from "@/components/GoogleSignInButton";
import { Navbar } from "@/components/Navbar";
import { useStore } from "@/context/StoreContext";
import { DIPLOMA_DEPARTMENTS } from "@/data/pdfs";

export default function SignupPage() {
  const router = useRouter();
  const { loginWithEmail } = useStore();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState<string>(DIPLOMA_DEPARTMENTS[0]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneError(null);
    const cleanPhone = phone.replace(/\D/g, "");
    if (!/^01\d{9}$/.test(cleanPhone)) {
      setPhoneError("মোবাইল নম্বর অবশ্যই 01 দিয়ে শুরু এবং ১১ ডিজিটের হতে হবে।");
      return;
    }
    if (!email.trim() || !fullName.trim()) return;
    await loginWithEmail(email, fullName, cleanPhone, department);
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-10">
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h1 className="font-heading text-center text-2xl font-bold text-[#0B1628]">
            নতুন অ্যাকাউন্ট খুলুন
          </h1>
          <p className="mt-1 text-center text-sm text-slate-600">
            ১ম সেমিস্টারের PDF বই কিনতে ও পড়তে রেজিস্ট্রেশন করুন।
          </p>

          <div className="mt-6">
            <GoogleSignInButton label="Google দিয়ে অ্যাকাউন্ট খুলুন" />
          </div>

          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-semibold text-slate-400">অথবা</span>
            <span className="h-px flex-1 bg-slate-200" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700">
                পুরো নাম *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="আপনার নাম"
                className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 text-sm outline-none focus:border-[#0B1628]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                মোবাইল নম্বর *
              </label>
              <input
                type="tel"
                required
                maxLength={11}
                pattern="^01[0-9]{9}$"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value.replace(/\D/g, "").slice(0, 11));
                  setPhoneError(null);
                }}
                placeholder="01XXXXXXXXX"
                className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 text-sm outline-none focus:border-[#0B1628]"
              />
              {phoneError && (
                <p className="mt-1 text-xs font-semibold text-red-600">
                  {phoneError}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                ডিপার্টমেন্ট *
              </label>
              <div className="mt-1">
                <CustomSelect
                  value={department}
                  onChange={setDepartment}
                  options={DIPLOMA_DEPARTMENTS}
                  ariaLabel="ডিপার্টমেন্ট নির্বাচন করুন"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700">
                ইমেইল *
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
                পাসওয়ার্ড *
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="কমপক্ষে ৬ অক্ষর"
                className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 text-sm outline-none focus:border-[#0B1628]"
              />
            </div>

            <button
              type="submit"
              className="min-h-[48px] w-full rounded-xl bg-[#0B1628] text-sm font-bold text-[#F5A623]"
            >
              অ্যাকাউন্ট তৈরি করুন
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-600">
            আগে থেকেই অ্যাকাউন্ট আছে?{" "}
            <Link
              href="/login"
              className="font-bold text-[#0B1628] underline decoration-[#F5A623] decoration-2"
            >
              সাইন ইন করুন
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
