'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CourseCard } from '@/components/courses/CourseCard';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/ScrollReveal';
import { useDemoStore } from '@/lib/demo-store';

export function FeaturedCourses() {
  const { db } = useDemoStore();

  const publishedCourses = db.courses
    .filter((c) => c.isPublished)
    .sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured))
    .slice(0, 6);

  const formattedCourses = publishedCourses.map((c) => ({
    id: c.id,
    title: c.title,
    slug: c.slug,
    shortDescription: c.shortDescription,
    thumbnail: c.thumbnailUrl,
    price: c.price,
    discountPrice: c.discountPrice,
    durationText: c.durationText,
    lessonsCount: c.modules.reduce((acc, m) => acc + m.lessons.filter((l) => l.isPublished).length, 0),
    instructor: { name: c.instructorName || 'ডিপ্লোমা হান্টার্স টিম' },
    rating: c.ratingAvg || 4.9,
    studentsEnrolled: c.studentCount || 0,
  }));

  if (formattedCourses.length === 0) {
    return null;
  }

  return (
    <section className="w-full flex flex-col items-center mx-auto px-4 py-8 md:px-6 md:py-12 lg:py-16">
      <div className="flex flex-col w-full max-w-[1240px] gap-6 lg:gap-10">
        <div className="w-full overflow-hidden rounded-[28px] md:rounded-[32px] border border-white/[0.09] bg-[#050508] shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9),inset_0_0_80px_rgba(255,255,255,0.02)] relative">
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(ellipse 90% 70% at 12% -8%, rgba(250,172,1,0.18), transparent 52%),
                           radial-gradient(ellipse 80% 65% at 98% 108%, rgba(250,172,1,0.10), transparent 48%),
                           radial-gradient(ellipse 55% 45% at 50% 45%, rgba(250,172,1,0.06), transparent 62%),
                           radial-gradient(ellipse 100% 90% at 50% 50%, #07070c 0%, #030306 100%)`,
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[28px] md:rounded-[32px]"
            style={{ boxShadow: 'inset 0 0 0 1px rgba(250,172,1,0.16), inset 0 1px 0 rgba(255,255,255,0.1)' }}
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-0 z-[1] h-px bg-gradient-to-r from-transparent via-white/35 to-transparent md:inset-x-10" />

          <div className="relative z-10 p-4 sm:p-7 md:p-9 lg:p-11">
            <FadeInUp className="mb-7 flex flex-col gap-3 sm:mb-8 sm:gap-4 md:mb-10">
              <div className="flex w-full items-center justify-between gap-3">
                <div className="inline-flex min-w-0 items-center rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 md:backdrop-blur-md">
                  <span className="font-bengali text-xs sm:text-[13px] font-medium tracking-wide text-white/70">
                    জনপ্রিয় কোর্সসমূহ
                  </span>
                </div>

                <Link
                  href="/courses"
                  prefetch={false}
                  className="btn-rifat-dark group !h-9 sm:!h-10 !min-w-[110px] sm:!min-w-[130px]"
                >
                  <span aria-hidden="true" className="btn-rifat-dark-border" />
                  <span className="btn-rifat-dark-inner !text-xs sm:!text-[13px] !px-4 !py-1">
                    <span>সব দেখুন</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </div>

              <h2 className="font-bengali text-[22px] sm:text-[28px] md:text-[36px] lg:text-[40px] font-bold leading-[1.25] text-white">
                শিক্ষার্থীদের সবচেয়ে বেশি শেখা ও জনপ্রিয়{' '}
                <span className="text-[#FAAC01]">একাডেমিক কোর্সগুলো দেখুন।</span>
              </h2>
            </FadeInUp>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {formattedCourses.map((course) => (
                <StaggerItem key={course.id}>
                  <CourseCard course={course} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
