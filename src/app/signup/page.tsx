"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CheckCircle2, Eye, EyeOff, LogOut } from "lucide-react";
import { CustomSelect } from "@/components/CustomSelect";
import { Footer } from "@/components/Footer";
import { GoogleSignInButton } from "@/components/GoogleSignInButton";
import { Navbar } from "@/components/Navbar";
import { useStore } from "@/context/StoreContext";
import { DIPLOMA_DEPARTMENTS } from "@/data/pdfs";

export default function SignupPage() {
  const router = useRouter();
  const { user, logout, loginWithEmail } = useStore();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState<string>(DIPLOMA_DEPARTMENTS[0]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const cleanPhone = phone.replace(/\D/g, "");
    if (!/^01\d{9}$/.test(cleanPhone)) {
      setFormError("মোবাইল নম্বর অবশ্যই 01 দিয়ে শুরু এবং ১১ ডিজিটের হতে হবে।");
      return;
    }
    if (password.length < 6) {
      setFormError("পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।");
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
        {user ? (
          <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-2xs sm:p-8">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h1 className="font-heading mt-4 text-xl font-bold text-[#0B1628]">
              আপনি ইতিমধ্যে লগইন অবস্থায় আছেন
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
                <span>লগআউট করুন</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8">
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
                    setFormError(null);
                  }}
                  placeholder="01XXXXXXXXX"
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 text-sm outline-none focus:border-[#0B1628]"
                />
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
                <div className="relative mt-1">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setFormError(null);
                    }}
                    placeholder="কমপক্ষে ৬ অক্ষর"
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

              {formError && (
                <p className="text-xs font-semibold text-red-600">{formError}</p>
              )}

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
        )}
      </main>

      <Footer />
    </div>
  );
}
