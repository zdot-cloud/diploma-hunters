'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { formatBDT, effectivePrice } from '@/lib/utils';
import { CheckoutForm } from '@/components/checkout/CheckoutForm';
import { BookOpen, ShieldCheck, Sparkles, ArrowLeft, LogIn } from 'lucide-react';
import { useDemoStore } from '@/lib/demo-store';

export default function CheckoutPage() {
  const params = useParams<{ courseId: string }>();
  const router = useRouter();
  const { db, currentUser, hydrated, loginAsDemoStudent } = useDemoStore();

  const course = db.courses.find((c) => c.id === params?.courseId || c.slug === params?.courseId);

  const existingEnrollment =
    currentUser && course
      ? db.enrollments.find((e) => e.userId === currentUser.id && e.courseId === course.id && e.status === 'ACTIVE')
      : null;

  useEffect(() => {
    if (hydrated && existingEnrollment && course) {
      router.replace(`/learn/${course.slug}`);
    }
  }, [hydrated, existingEnrollment, course, router]);

  if (!course) {
    return (
      <div className="min-h-[80vh] bg-[#070707] text-white flex items-center justify-center px-4 pt-24">
        <div className="bg-[#0E0E14] border border-white/10 rounded-3xl p-8 max-w-md w-full text-center">
          <BookOpen className="w-12 h-12 text-amber-400 mx-auto mb-3" />
          <h1 className="text-xl font-bold mb-2">কোর্সটি পাওয়া যায়নি</h1>
          <Link href="/courses" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-500 text-gray-950 font-bold text-sm mt-4">
            <ArrowLeft className="w-4 h-4" /> কোর্সসমূহে ফিরে যান
          </Link>
        </div>
      </div>
    );
  }

  if (hydrated && !currentUser) {
    return (
      <div className="min-h-[80vh] bg-[#070707] text-white flex items-center justify-center px-4 pt-24">
        <div className="bg-[#0E0E14] border border-white/10 rounded-3xl p-7 max-w-md w-full text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto">
            <LogIn className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-bold">ভর্তি হতে লগইন করুন</h1>
          <p className="text-xs sm:text-sm text-white/60">
            &ldquo;{course.title}&rdquo; কোর্সটিতে এনরোল করতে আপনার অ্যাকাউন্টে লগইন করুন অথবা ১ ক্লিকে ডেমো শিক্ষার্থী হিসেবে প্রবেশ করুন।
          </p>
          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => loginAsDemoStudent()}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] text-gray-950 font-extrabold text-sm cursor-pointer"
            >
              ১ ক্লিকে ডেমো শিক্ষার্থী লগইন করুন
            </button>
            <Link
              href={`/login?next=/checkout/${course.id}`}
              className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-bold"
            >
              নিজের ইমেইল দিয়ে লগইন / রেজিস্টার
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentPrice = effectivePrice(course.price, course.discountPrice);

  return (
    <div className="relative min-h-screen bg-[#070707] text-white pt-24 pb-16 md:pt-28 md:pb-20 overflow-x-hidden">
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `radial-gradient(ellipse 60% 45% at 50% 0%, rgba(250,172,1,0.12), transparent 70%),
                       radial-gradient(ellipse 50% 35% at 90% 90%, rgba(255,255,255,0.03), transparent 60%)`,
        }}
      />

      <div className="container mx-auto px-4 max-w-5xl">
        <div className="mb-6 md:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>নিরাপদ চেকআউট (লোকাল সিঙ্ক ডেমো)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            কোর্স এনরোলমেন্ট ও পেমেন্ট
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 md:gap-8 items-start">
          <div className="w-full flex-1">
            <CheckoutForm
              courseId={course.id}
              coursePrice={currentPrice}
              paymentInstructions={db.settings.payment_instructions}
              bkashNumber={db.settings.bkash_number}
              nagadNumber={db.settings.nagad_number}
              rocketNumber={db.settings.rocket_number}
            />
          </div>

          <div className="w-full lg:w-[380px] shrink-0">
            <div className="bg-[#0E0E14] rounded-2xl md:rounded-3xl border border-white/[0.08] shadow-sm p-5 sm:p-6 lg:sticky lg:top-24">
              <h2 className="font-bold text-white text-base sm:text-lg mb-4 flex items-center justify-between">
                <span>অর্ডার বিবরণী</span>
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> ১০০% সুরক্ষিত
                </span>
              </h2>

              <div className="flex gap-3 sm:gap-4 mb-5">
                <div className="w-20 h-14 bg-[#14141E] rounded-xl overflow-hidden shrink-0 border border-white/10">
                  {course.thumbnailUrl ? (
                    <img src={course.thumbnailUrl} alt="" className="w-full h-full object-cover" decoding="async" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/40">
                      <BookOpen className="w-5 h-5" />
                    </div>
                  )}
                </div>
                <div className="flex flex-col justify-center">
                  <span className="font-semibold text-white text-sm line-clamp-2 leading-snug">{course.title}</span>
                  <span className="text-xs text-white/50 mt-1">{course.instructorName}</span>
                </div>
              </div>

              <div className="border-t border-white/[0.08] pt-4 space-y-2.5 mb-5">
                <div className="flex justify-between text-white/60 text-xs sm:text-sm">
                  <span>মূল কোর্স ফি</span>
                  <span>{formatBDT(course.price)}</span>
                </div>
                {course.discountPrice !== null && course.discountPrice < course.price && (
                  <div className="flex justify-between text-emerald-400 text-xs sm:text-sm font-medium">
                    <span>বিশেষ ছাড়</span>
                    <span>-{formatBDT(course.price - course.discountPrice)}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-white/[0.08] pt-4 flex justify-between items-end">
                <span className="font-bold text-white text-sm sm:text-base">সর্বমোট প্রদেয় ফি</span>
                <span className="font-black text-2xl text-amber-400 font-english">
                  {currentPrice === 0 ? 'ফ্রি' : formatBDT(currentPrice)}
                </span>
              </div>

              <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200/90 leading-relaxed">
                <strong>টিপস (ডেমো):</strong> <code className="font-mono font-bold text-amber-300">POLY20</code> কুপন ব্যবহার করে ২০% ছাড় দেখুন, তারপর অর্ডার সাবমিট করে <strong>অ্যাডমিন প্যানেল → পেমেন্ট</strong> থেকে অনুমোদন করলেই কোর্স আনলক হয়ে যাবে!
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
