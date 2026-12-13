import {
  BookOpen,
  GraduationCap,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Wallet,
} from "lucide-react";
import { CatalogSection } from "@/components/CatalogSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CatalogSection />

        {/* 3-Step Purchase Flow */}
        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
            <span className="text-xs font-bold text-[#C97F0A]">
              সহজ ৩টি ধাপ
            </span>
            <h2 className="font-heading mt-1 text-xl font-bold text-[#0B1628] sm:text-2xl">
              কীভাবে PDF বই কিনবেন?
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1628] text-[#F5A623]">
                  <ShoppingCart className="h-5 w-5" />
                </div>
                <span className="mt-3 block text-xs font-bold text-[#C97F0A]">
                  ধাপ ১
                </span>
                <p className="font-heading mt-0.5 text-base font-bold text-[#0B1628]">
                  ১ম সেমিস্টারের বই বাছাই করুন
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  একটি বই সরাসরি কিনুন অথবা একাধিক বই কার্টে যোগ করে একসাথে
                  চেকআউট করুন।
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1628] text-[#F5A623]">
                  <Wallet className="h-5 w-5" />
                </div>
                <span className="mt-3 block text-xs font-bold text-[#C97F0A]">
                  ধাপ ২
                </span>
                <p className="font-heading mt-0.5 text-base font-bold text-[#0B1628]">
                  bKash বা Nagad-এ পেমেন্ট করুন
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  চেকআউটে দেওয়া নম্বরে Send Money করে আপনার Sender নম্বর ও TrxID
                  জমা দিন।
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1628] text-[#F5A623]">
                  <BookOpen className="h-5 w-5" />
                </div>
                <span className="mt-3 block text-xs font-bold text-[#C97F0A]">
                  ধাপ ৩
                </span>
                <p className="font-heading mt-0.5 text-base font-bold text-[#0B1628]">
                  অ্যাপ্রুভ হলে ব্রাউজারে পড়ুন
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  অ্যাডমিন যাচাই করে অ্যাপ্রুভ করলেই আপনার ড্যাশবোর্ডে বই আনলক
                  হয়ে যাবে।
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Diploma Hunters (Authentic Features Only) */}
        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
            <span className="text-xs font-bold text-[#C97F0A]">
              শিক্ষার্থীদের জন্য তৈরি
            </span>
            <h2 className="font-heading mt-1 text-xl font-bold text-[#0B1628] sm:text-2xl">
              কেন Diploma Hunters-এর হ্যান্ডনোটস?
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                <GraduationCap className="h-5 w-5 text-[#C97F0A]" />
                <h3 className="font-heading mt-2.5 text-sm font-bold text-[#0B1628]">
                  ১ম সেমিস্টার ফোকাসড
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  নতুন প্রবিধান অনুযায়ী সাজানো অধ্যায়ভিত্তিক সাজেশন ও বোর্ড
                  সমাধান।
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                <Wallet className="h-5 w-5 text-[#C97F0A]" />
                <h3 className="font-heading mt-2.5 text-sm font-bold text-[#0B1628]">
                  সহজ bKash ও Nagad
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  কোনো ঝামেলা ছাড়াই ম্যানুয়াল TrxID ভেরিফিকেশন ও দ্রুত অ্যাপ্রুভাল।
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                <Smartphone className="h-5 w-5 text-[#C97F0A]" />
                <h3 className="font-heading mt-2.5 text-sm font-bold text-[#0B1628]">
                  মোবাইল-ফ্রেন্ডলি রিডার
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  সাদা, সেপিয়া ও ডার্ক মোডে জুম করে মোবাইলে চোখের আরামে পড়ার
                  সুবিধা।
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                <ShieldCheck className="h-5 w-5 text-[#C97F0A]" />
                <h3 className="font-heading mt-2.5 text-sm font-bold text-[#0B1628]">
                  নিরাপদ অ্যাক্সেস
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  কেনার পর আপনার স্টুডেন্ট ড্যাশবোর্ডে সব বই একসাথে গুছিয়ে থাকবে।
                </p>
              </div>
            </div>
          </div>
        </section>

        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
