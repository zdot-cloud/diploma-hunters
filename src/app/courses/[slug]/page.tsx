'use client';

import { useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { effectivePrice, discountPercent } from '@/lib/utils';
import {
  PlayCircle,
  Clock,
  BookOpen,
  Star,
  Users,
  CheckCircle2,
  ChevronDown,
  Lock,
  ArrowLeft,
  AlertCircle,
} from 'lucide-react';
import { CourseReviewsSection } from '@/components/courses/CourseReviewsSection';
import { StickyCourseEnrollBar } from '@/components/courses/StickyCourseEnrollBar';
import { useDemoStore } from '@/lib/demo-store';

export default function CourseDetailsPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;
  const { db, currentUser } = useDemoStore();

  const course = useMemo(() => {
    return db.courses.find((c) => c.slug === slug || c.id === slug);
  }, [db.courses, slug]);

  if (!course || (!course.isPublished && currentUser?.type !== 'ADMIN')) {
    return (
      <div className="min-h-[80vh] bg-[#070707] text-white flex flex-col items-center justify-center px-4 pt-24">
        <div className="bg-[#0E0E14] border border-white/10 rounded-3xl p-8 max-w-md w-full text-center">
          <BookOpen className="w-12 h-12 text-amber-400 mx-auto mb-3" />
          <h1 className="text-xl font-bold mb-2">কোর্সটি পাওয়া যায়নি</h1>
          <p className="text-xs text-white/60 mb-6">আপনি যে কোর্সটি খুঁজছেন তা মুছে ফেলা হয়েছে অথবা ড্রাফট অবস্থায় রয়েছে।</p>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-500 text-gray-950 font-bold text-sm"
          >
            <ArrowLeft className="w-4 h-4" /> সকল কোর্স দেখুন
          </Link>
        </div>
      </div>
    );
  }

  const category = db.categories.find((c) => c.id === course.categoryId);
  const currentPrice = effectivePrice(course.price, course.discountPrice);
  const discount = discountPercent(course.price, course.discountPrice);
  const totalLessons = course.modules.reduce((acc, mod) => acc + mod.lessons.filter((l) => l.isPublished).length, 0);

  const enrollment = currentUser
    ? db.enrollments.find((e) => e.userId === currentUser.id && e.courseId === course.id && e.status === 'ACTIVE')
    : null;
  const pendingOrder = currentUser
    ? db.orders.find((o) => o.userId === currentUser.id && o.courseId === course.id && o.status === 'PENDING')
    : null;

  const isEnrolled = Boolean(enrollment) || currentUser?.type === 'ADMIN';
  const firstPreviewLesson = course.modules.flatMap((m) => m.lessons).find((l) => l.isFreePreview);

  return (
    <div className="bg-[#070707] text-white min-h-screen pb-24 md:pb-28">
      {/* Hero Section */}
      <div className="bg-[#0A0A0F] border-b border-white/10 pt-24 pb-10 md:pt-32 md:pb-16 relative overflow-hidden">
        <div className="hidden md:block absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-500/10 to-transparent pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-[1240px]">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
            <div className="flex-1 lg:pr-8">
              {category && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 font-semibold tracking-wide text-xs mb-4">
                  {category.name}
                </div>
              )}
              <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold mb-4 sm:mb-6 leading-tight text-white font-bengali">
                {course.title}
              </h1>
              <p className="text-white/70 text-sm sm:text-base md:text-lg mb-6 leading-relaxed max-w-3xl font-bengali">
                {course.shortDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-white/70">
                <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="font-bold text-white">{course.ratingAvg.toFixed(1)}</span>
                  <span className="text-white/50">({course.ratingCount} রিভিউ)</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                  <Users className="w-4 h-4 text-amber-400" />
                  <span>{course.studentCount} জন শিক্ষার্থী</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                  <Clock className="w-4 h-4 text-white/50" />
                  <span>{course.durationText || 'সেলফ-পেসড'}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                  <BookOpen className="w-4 h-4 text-white/50" />
                  <span>{totalLessons} টি লেকচার</span>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3">
                {course.instructorAvatarUrl ? (
                  <img
                    src={course.instructorAvatarUrl}
                    alt={course.instructorName}
                    className="w-11 h-11 rounded-full border border-white/20 object-cover"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 flex items-center justify-center font-bold text-lg">
                    {course.instructorName.charAt(0)}
                  </div>
                )}
                <div>
                  <div className="font-bold text-white text-sm sm:text-base font-bengali">{course.instructorName}</div>
                  <div className="text-xs text-white/50 font-bengali">{course.instructorTitle || 'প্রশিক্ষক'}</div>
                </div>
              </div>
            </div>

            {/* Buy Box */}
            <div className="lg:w-[380px] shrink-0">
              <div className="bg-[#0A121E] rounded-2xl p-6 shadow-2xl text-white lg:sticky lg:top-24 border border-white/10">
                <Link
                  href={firstPreviewLesson ? `/learn/${course.slug}?lesson=${firstPreviewLesson.id}` : `/learn/${course.slug}`}
                  className="aspect-video bg-black/60 rounded-xl mb-5 overflow-hidden relative group cursor-pointer border border-white/10 block"
                >
                  {course.thumbnailUrl ? (
                    <img src={course.thumbnailUrl} alt={course.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/40 font-bengali">প্রিভিউ নেই</div>
                  )}
                  <div className="absolute inset-0 bg-black/35 flex flex-col items-center justify-center group-hover:bg-black/20 transition-colors gap-1.5">
                    <PlayCircle className="w-14 h-14 text-amber-400 opacity-95 drop-shadow-md group-hover:scale-110 transition-transform" />
                    <span className="text-[11px] font-bold bg-black/70 px-3 py-1 rounded-full border border-white/15">
                      {isEnrolled ? 'ক্লাস প্লেয়ার খুলুন' : 'ফ্রি ডেমো ক্লাস দেখুন'}
                    </span>
                  </div>
                </Link>

                <div className="flex items-baseline gap-3 mb-5">
                  <span className="text-3xl font-extrabold text-white font-english">
                    {currentPrice === 0 ? 'ফ্রি' : `৳${currentPrice.toLocaleString('bn-BD')}`}
                  </span>
                  {discount > 0 && (
                    <span className="text-base text-white/40 line-through font-english">
                      ৳{course.price.toLocaleString('bn-BD')}
                    </span>
                  )}
                  {discount > 0 && (
                    <span className="text-xs font-bold text-amber-300 bg-amber-500/20 border border-amber-500/30 px-2 py-0.5 rounded-full ml-auto">
                      {discount}% ছাড়
                    </span>
                  )}
                </div>

                {isEnrolled ? (
                  <Link
                    href={`/learn/${course.slug}`}
                    className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white text-center rounded-full font-bold text-base transition-colors block mb-4 shadow-lg active:scale-95 font-bengali"
                  >
                    শেখা চালিয়ে যান
                  </Link>
                ) : pendingOrder ? (
                  <div className="mb-4 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-center">
                    <p className="text-xs font-bold text-amber-300 flex items-center justify-center gap-1.5">
                      <AlertCircle className="w-4 h-4" /> আপনার পেমেন্ট অনুমোদনের অপেক্ষায় আছে
                    </p>
                    <p className="text-[11px] text-white/60 mt-1 font-mono">
                      TrxID: {pendingOrder.transactionId}
                    </p>
                    <Link href="/dashboard" className="text-[11px] font-bold text-amber-400 hover:underline mt-2 inline-block">
                      ড্যাশবোর্ডে স্ট্যাটাস দেখুন →
                    </Link>
                  </div>
                ) : (
                  <Link
                    href={`/checkout/${course.id}`}
                    className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-gray-950 text-center rounded-full font-bold text-base transition-all block mb-4 shadow-lg active:scale-95 font-bengali"
                  >
                    {currentPrice === 0 ? 'ফ্রিতে কোর্স শুরু করুন' : 'কোর্সটি শুরু করুন'}
                  </Link>
                )}

                <div className="text-center text-xs text-white/60 space-y-1.5 font-bengali border-t border-white/10 pt-4">
                  <p className="flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>ফুল লাইফটাইম অ্যাক্সেস</span>
                  </p>
                  <p className="flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>মোবাইল ও পিসিতে দেখার সুবিধা</span>
                  </p>
                  {course.certificateEnabled && (
                    <p className="flex items-center justify-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>কোর্স সমাপ্তির ভেরিফাইড সার্টিফিকেট</span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Body */}
      <div className="container mx-auto px-4 md:px-6 pt-10 md:pt-12 max-w-[1240px]">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="flex-1 lg:max-w-3xl">
            {course.learningOutcomes.length > 0 && (
              <div className="bg-[#0E0E14] border border-white/10 rounded-2xl p-5 sm:p-7 md:p-8 mb-10 shadow-lg">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-5 font-bengali">যা যা শিখবেন</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {course.learningOutcomes.map((outcome, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                      <span className="text-white/80 text-xs sm:text-sm leading-relaxed font-bengali">{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mb-12">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 font-bengali">কোর্স বিবরণী</h2>
              <div
                className="prose prose-invert max-w-none text-white/70 text-sm sm:text-base leading-relaxed font-bengali"
                dangerouslySetInnerHTML={{ __html: course.description }}
              />
            </div>

            <div className="mb-12">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 font-bengali">কারিকুলাম ও লেকচার সূচি</h2>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-white/50 mb-5 font-bengali">
                <span>{course.modules.length} টি মডিউল</span>
                <span className="w-1 h-1 bg-white/30 rounded-full" />
                <span>{totalLessons} টি ক্লাস</span>
              </div>

              <div className="flex flex-col gap-3">
                {course.modules.map((mod, i) => (
                  <div key={mod.id} className="border border-white/10 rounded-xl overflow-hidden bg-[#0E0E14]">
                    <details className="group" open={i === 0}>
                      <summary className="flex items-center justify-between p-4 sm:p-5 bg-[#12121A] cursor-pointer font-semibold text-white select-none">
                        <div className="flex items-center gap-3">
                          <ChevronDown className="w-4 h-4 text-white/60 group-open:rotate-180 transition-transform" />
                          <span className="font-bengali text-sm sm:text-base">
                            মডিউল {i + 1}: {mod.title}
                          </span>
                        </div>
                        <span className="text-xs font-normal text-white/50 font-bengali">
                          {mod.lessons.length} টি লেকচার
                        </span>
                      </summary>

                      <div className="border-t border-white/10 bg-[#0A0A0F]">
                        {mod.lessons.map((lesson) => {
                          const unlocked = isEnrolled || lesson.isFreePreview;
                          return (
                            <Link
                              key={lesson.id}
                              href={unlocked ? `/learn/${course.slug}?lesson=${lesson.id}` : `/checkout/${course.id}`}
                              className="flex items-center justify-between p-3.5 sm:p-4 hover:bg-white/[0.04] transition-colors border-b border-white/[0.04] last:border-0 gap-3"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                {unlocked ? (
                                  <PlayCircle className="w-4 h-4 text-amber-400 shrink-0" />
                                ) : (
                                  <Lock className="w-4 h-4 text-white/30 shrink-0" />
                                )}
                                <span
                                  className={`text-xs sm:text-sm font-bengali truncate ${
                                    unlocked ? 'text-amber-300 font-medium' : 'text-white/70'
                                  }`}
                                >
                                  {lesson.title}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                {lesson.durationText && (
                                  <span className="text-[11px] text-white/40 hidden sm:inline">{lesson.durationText}</span>
                                )}
                                {lesson.isFreePreview && !isEnrolled && (
                                  <span className="text-[11px] font-bold text-amber-300 bg-amber-500/20 border border-amber-500/30 px-2 py-0.5 rounded-full font-bengali">
                                    ফ্রি প্রিভিউ
                                  </span>
                                )}
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </details>
                  </div>
                ))}
              </div>
            </div>

            {course.requirements.length > 0 && (
              <div className="mb-12">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 font-bengali">কোর্সের জন্য যা প্রয়োজন</h2>
                <ul className="list-disc pl-5 text-white/70 flex flex-col gap-2 font-bengali text-xs sm:text-sm">
                  {course.requirements.map((req, i) => (
                    <li key={i}>{req}</li>
                  ))}
                </ul>
              </div>
            )}

            <CourseReviewsSection courseId={course.id} />
          </div>
          <div className="hidden lg:block lg:w-[380px]" />
        </div>
      </div>

      <StickyCourseEnrollBar
        courseId={course.id}
        courseSlug={course.slug}
        price={course.price}
        discountPrice={course.discountPrice}
        isEnrolled={isEnrolled}
      />
    </div>
  );
}
