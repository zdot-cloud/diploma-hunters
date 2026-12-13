import { CatalogSection } from "@/components/CatalogSection";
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

        {/* Simple Minimal 3-Step Strip */}
        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
            <h2 className="font-heading text-xl font-bold text-[#0B1628] sm:text-2xl">
              কেনার নিয়ম
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <span className="text-xs font-bold text-[#C97F0A]">ধাপ ১</span>
                <p className="mt-1 text-sm font-bold text-[#0B1628]">
                  ১ম সেমিস্টারের বই বাছাই করুন
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  বিস্তারিত দেখে কিনুন বাটনে ক্লিক করুন।
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <span className="text-xs font-bold text-[#C97F0A]">ধাপ ২</span>
                <p className="mt-1 text-sm font-bold text-[#0B1628]">
                  bKash বা Nagad-এ পেমেন্ট করুন
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  টাকা পাঠিয়ে Sender নম্বর ও TrxID জমা দিন।
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <span className="text-xs font-bold text-[#C97F0A]">ধাপ ৩</span>
                <p className="mt-1 text-sm font-bold text-[#0B1628]">
                  অ্যাপ্রুভ হলে ব্রাউজারে পড়ুন
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  অ্যাপ্রুভ হলেই লাইব্রেরি থেকে PDF ওপেন করে পড়তে পারবেন।
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
