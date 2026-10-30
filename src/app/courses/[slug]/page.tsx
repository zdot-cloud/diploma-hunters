import { notFound } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { effectivePrice, discountPercent, parseJsonArray } from '@/lib/utils';
import { PlayCircle, Clock, BookOpen, Star, Users, CheckCircle2, ChevronDown, Lock } from 'lucide-react';
import { CourseReviewsSection } from '@/components/courses/CourseReviewsSection';
import { StickyCourseEnrollBar } from '@/components/courses/StickyCourseEnrollBar';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const course = await prisma.course.findUnique({ where: { slug: params.slug } });
  if (!course) return { title: 'Course Not Found' };
  return { title: `${course.title} | Diploma Hunters` };
}

export default async function CourseDetailsPage({ params }: { params: { slug: string } }) {
  const user = await getCurrentUser();
  
  const course = await prisma.course.findUnique({
    where: { slug: params.slug },
    include: {
      category: true,
      modules: {
        orderBy: { order: 'asc' },
        include: {
          lessons: {
            orderBy: { order: 'asc' },
            where: { isPublished: true },
            select: {
              id: true,
              title: true,
              isFreePreview: true,
              // Do NOT select videoId or videoProvider here for public page
            }
          }
        }
      }
    }
  });

  if (!course || (!course.isPublished && user?.type !== 'ADMIN')) {
    notFound();
  }

  const courseReviews = await prisma.review.findMany({
    where: { courseId: course.id, status: 'APPROVED' },
    include: {
      user: { select: { name: true, avatarUrl: true } }
    },
    orderBy: { createdAt: 'desc' }
  });

  const currentPrice = effectivePrice(course.price, course.discountPrice);
  const discount = discountPercent(course.price, course.discountPrice);
  
  const learningOutcomes = parseJsonArray(course.learningOutcomes);
  const requirements = parseJsonArray(course.requirements);

  const totalLessons = course.modules.reduce((acc, mod) => acc + mod.lessons.length, 0);

  // Check enrollment
  let isEnrolled = false;
  if (user) {
    const enrollment = await prisma.enrollment.findFirst({
      where: { userId: user.id, courseId: course.id }
    });
    isEnrolled = !!enrollment;
  }

  return (
    <div className="bg-[#070707] text-white min-h-screen pb-24 md:pb-28">
      {/* Hero Section */}
      <div className="bg-[#0A0A0F] border-b border-white/10 pt-24 pb-10 md:pt-32 md:pb-16 relative overflow-hidden">
        {/* Decorative soft glow */}
        <div className="hidden md:block absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-500/10 to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-[1240px]">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
            {/* Main Content */}
            <div className="flex-1 lg:pr-8">
              {course.category && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 font-semibold tracking-wide text-xs mb-4 uppercase">
                  {course.category.name}
                </div>
              )}
              <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold mb-4 sm:mb-6 leading-tight text-white font-bengali">
                {course.title}
              </h1>
              <p className="text-white/70 text-sm sm:text-base md:text-lg mb-6 leading-relaxed max-w-3xl font-bengali">
                {course.shortDescription}
              </p>
              
              <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-xs sm:text-sm text-white/70">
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
                  <img src={course.instructorAvatarUrl} alt={course.instructorName} className="w-11 h-11 rounded-full border border-white/20 object-cover" />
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

            {/* Desktop Sticky Buy Box */}
            <div className="lg:w-[380px] shrink-0">
              <div className="bg-[#0A121E] rounded-2xl p-6 shadow-2xl text-white lg:sticky lg:top-24 border border-white/10">
                <div className="aspect-video bg-black/60 rounded-xl mb-5 overflow-hidden relative group cursor-pointer border border-white/10">
                  {course.thumbnailUrl ? (
                    <img src={course.thumbnailUrl} alt="Thumbnail" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/40 font-bengali">প্রিভিউ নেই</div>
                  )}
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/20 transition-colors">
                    <PlayCircle className="w-14 h-14 text-white opacity-90 drop-shadow-md" />
                  </div>
                </div>

                <div className="flex items-baseline gap-3 mb-5">
                  <span className="text-3xl font-extrabold text-white font-english">
                    {currentPrice === 0 ? 'ফ্রি' : `৳${currentPrice.toLocaleString('bn-BD')}`}
                  </span>
                  {discount > 0 && (
                    <span className="text-base text-white/40 line-through font-english">৳{course.price.toLocaleString('bn-BD')}</span>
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
                    className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white text-center rounded-full font-bold text-base transition-colors block mb-4 shadow-lg active:scale-95 font-bengali"
                  >
                    শেখা চালিয়ে যান
                  </Link>
                ) : (
                  <Link 
                    href={`/checkout/${course.id}`}
                    className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-gray-950 text-center rounded-full font-bold text-base transition-all block mb-4 shadow-lg active:scale-95 font-bengali"
                  >
                    কোর্সটি শুরু করুন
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
                      <span>কোর্স সমাপ্তির সার্টিফিকেট</span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 pt-10 md:pt-12 max-w-[1240px]">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="flex-1 lg:max-w-3xl">
            
            {/* What you'll learn */}
            {learningOutcomes.length > 0 && (
              <div className="bg-[#0E0E14] border border-white/10 rounded-2xl p-5 sm:p-7 md:p-8 mb-10 shadow-lg">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-5 font-bengali">যা যা শিখবেন</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {learningOutcomes.map((outcome, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                      <span className="text-white/80 text-xs sm:text-sm leading-relaxed font-bengali">{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            <div className="mb-12">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 font-bengali">কোর্স বিবরণী</h2>
              <div 
                className="prose prose-invert max-w-none text-white/70 text-sm sm:text-base leading-relaxed font-bengali"
                dangerouslySetInnerHTML={{ __html: course.description }}
              />
            </div>

            {/* Curriculum */}
            <div className="mb-12">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 font-bengali">কারিকুলাম ও লেকচার সূচি</h2>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-white/50 mb-5 font-bengali">
                <span>{course.modules.length} টি মডিউল</span>
                <span className="w-1 h-1 bg-white/30 rounded-full" />
                <span>{totalLessons} টি ক্লাস</span>
              </div>

              <div className="flex flex-col gap-3">
                {course.modules.map((module, i) => (
                  <div key={module.id} className="border border-white/10 rounded-xl overflow-hidden bg-[#0E0E14]">
                    <details className="group" open={i === 0}>
                      <summary className="flex items-center justify-between p-4 sm:p-5 bg-[#12121A] cursor-pointer font-semibold text-white select-none">
                        <div className="flex items-center gap-3">
                          <ChevronDown className="w-4 h-4 text-white/60 group-open:rotate-180 transition-transform" />
                          <span className="font-bengali text-sm sm:text-base">মডিউল {i + 1}: {module.title}</span>
                        </div>
                        <span className="text-xs font-normal text-white/50 font-bengali">{module.lessons.length} টি লেকচার</span>
                      </summary>
                      
                      <div className="border-t border-white/10 bg-[#0A0A0F]">
                        {module.lessons.map((lesson) => (
                          <div key={lesson.id} className="flex items-center justify-between p-3.5 sm:p-4 hover:bg-white/[0.03] transition-colors border-b border-white/[0.04] last:border-0">
                            <div className="flex items-center gap-3 min-w-0">
                              {lesson.isFreePreview ? (
                                <PlayCircle className="w-4 h-4 text-amber-400 shrink-0" />
                              ) : (
                                <Lock className="w-4 h-4 text-white/30 shrink-0" />
                              )}
                              <span className={`text-xs sm:text-sm font-bengali truncate ${lesson.isFreePreview ? 'text-amber-400 font-medium' : 'text-white/70'}`}>
                                {lesson.title}
                              </span>
                            </div>
                            {lesson.isFreePreview && (
                              <span className="text-[11px] font-bold text-amber-300 bg-amber-500/20 border border-amber-500/30 px-2 py-0.5 rounded-full shrink-0 font-bengali">ফ্রি প্রিভিউ</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </details>
                  </div>
                ))}
              </div>
            </div>

            {/* Requirements */}
            {requirements.length > 0 && (
              <div className="mb-12">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 font-bengali">কোর্সের জন্য যা প্রয়োজন</h2>
                <ul className="list-disc pl-5 text-white/70 flex flex-col gap-2 font-bengali text-xs sm:text-sm">
                  {requirements.map((req, i) => (
                    <li key={i}>{req}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Course Reviews */}
            <CourseReviewsSection
              courseId={course.id}
              courseTitle={course.title}
              initialReviews={courseReviews}
              user={user}
              isEnrolled={isEnrolled}
            />
            
          </div>
          <div className="hidden lg:block lg:w-[380px]" /> {/* Spacer for sticky column */}
        </div>
      </div>
      
      {/* Mobile Sticky Action Bar - Handles both Enrolled & Unenrolled states */}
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
