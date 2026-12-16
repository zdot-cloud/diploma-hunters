import { KeyRound, LogOut, ShieldCheck } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { signOutAction } from "@/app/actions/auth";
import { ChangePasswordForm } from "@/components/dashboard/change-password-form";
import { LogoutFormButton } from "@/components/auth/logout-form-button";

export const metadata = {
  title: "পাসওয়ার্ড পরিবর্তন — স্টুডেন্ট ড্যাশবোর্ড",
  robots: { index: false },
};
export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  if (isSupabaseConfigured) {
    await requireUser("/dashboard/settings");
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/40">
          অ্যাকাউন্ট নিরাপত্তা
        </p>
        <h1 className="mt-1.5 font-display text-3xl font-bold tracking-[-0.03em] text-ink">
          পাসওয়ার্ড পরিবর্তন করুন
        </h1>
        <p className="mt-1.5 text-sm text-black/55">
          শিক্ষার্থীরা এখান থেকে শুধুমাত্র নিজেদের পাসওয়ার্ড পরিবর্তন করতে পারবেন।
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
            <KeyRound className="size-4 text-brand" /> নতুন পাসওয়ার্ড সেট করুন
          </h2>
          <p className="mt-1 text-xs text-black/50">
            নিজের পাসওয়ার্ড গোপন রাখুন এবং কখনো কারো সাথে শেয়ার করবেন না।
          </p>
          <div className="mt-5">
            <ChangePasswordForm />
          </div>
        </section>

        <div className="space-y-5">
          <section className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink">
              <ShieldCheck className="size-4 text-green-600" /> সিঙ্গেল-ডিভাইস সিকিউরিটি
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-black/55">
              আপনার অ্যাকাউন্ট শুধুমাত্র একটি ডিভাইসে ব্যবহারের জন্য লক করা। অন্য ডিভাইস থেকে লগইন
              করলে অ্যাকাউন্ট স্বয়ংক্রিয়ভাবে ব্যান হয়ে যাবে।
            </p>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink">
              <LogOut className="size-4" /> লগ আউট
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-black/50">
              এই ডিভাইস থেকে লগ আউট করে পরবর্তীতে আপনার মোবাইল নাম্বার ও পাসওয়ার্ড দিয়ে আবার লগ
              ইন করতে পারবেন।
            </p>
            <LogoutFormButton action={signOutAction} label="লগ আউট করুন" />
          </section>
        </div>
      </div>
    </div>
  );
}
