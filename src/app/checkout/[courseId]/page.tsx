import { notFound, redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { requireUserPage } from '@/lib/auth';
import { formatBDT, effectivePrice } from '@/lib/utils';
import { CheckoutForm } from '@/components/checkout/CheckoutForm';
import { BookOpen, ShieldCheck, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'কোর্স এনরোলমেন্ট ও পেমেন্ট | Diploma Hunters',
};

export const dynamic = 'force-dynamic';

export default async function CheckoutPage({ params }: { params: { courseId: string } }) {
  const user = await requireUserPage(`/checkout/${params.courseId}`);

  if (user.type === 'ADMIN') {
    redirect('/admin');
  }

  const course = await prisma.course.findUnique({
    where: { id: params.courseId },
  });

  if (!course || !course.isPublished) {
    notFound();
  }

  // Check if already enrolled
  const existingEnrollment = await prisma.enrollment.findFirst({
    where: { userId: user.id, courseId: course.id }
  });

  if (existingEnrollment) {
    redirect(`/learn/${course.slug}`);
  }

  const currentPrice = effectivePrice(course.price, course.discountPrice);

  // Fetch settings for payment instructions
  const settingsList = await prisma.siteSetting.findMany();
  const settingsMap = Object.fromEntries(settingsList.map((s) => [s.key, s.value]));
  const bkashNumber = settingsMap['bkash_number'] || '01700000000';
  const nagadNumber = settingsMap['nagad_number'] || '01800000000';
  const paymentInstructions = settingsMap['payment_instructions'] || 'নিচের বিকাশ অথবা নগদ নাম্বারে Send Money করুন এবং ট্রানজেকশন আইডি (TrxID) দিয়ে সাবমিট করুন। এডমিন ভেরিফাই করে কোর্স এনরোল করে দিবে।';

  return (
    <div className="relative min-h-screen bg-[#070707] text-white py-8 md:py-16 overflow-x-hidden">
      {/* Desktop celestial ambient lights */}
      <div 
        aria-hidden="true" 
        className="hidden md:block pointer-events-none absolute inset-0 -z-10" 
        style={{
          background: `radial-gradient(ellipse 60% 45% at 50% 0%, rgba(250,172,1,0.12), transparent 70%),
                       radial-gradient(ellipse 50% 35% at 90% 90%, rgba(255,255,255,0.03), transparent 60%)`
        }} 
      />

      <div className="container mx-auto px-4 max-w-5xl">
        <div className="mb-6 md:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>নিরাপদ চেকআউট</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            কোর্স এনরোলমেন্ট ও নিরাপদ পেমেন্ট
          </h1>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-6 md:gap-8 items-start">
          
          {/* Left: Form */}
          <div className="w-full flex-1">
            <CheckoutForm 
              courseId={course.id}
              coursePrice={currentPrice}
              paymentInstructions={paymentInstructions}
              bkashNumber={bkashNumber}
              nagadNumber={nagadNumber}
            />
          </div>

          {/* Right: Order Summary */}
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
                    <div className="w-full h-full flex items-center justify-center text-white/40"><BookOpen className="w-5 h-5"/></div>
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
                <span className="font-black text-2xl text-amber-400 font-english">{currentPrice === 0 ? 'ফ্রি' : formatBDT(currentPrice)}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
