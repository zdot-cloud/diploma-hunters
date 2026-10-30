import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CourseCard } from '@/components/courses/CourseCard';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/ScrollReveal';
import { prisma } from '@/lib/db';

export async function FeaturedCourses() {
  const courses = await prisma.course.findMany({
    where: { isPublished: true },
    include: {
      modules: {
        select: {
          _count: {
            select: { lessons: { where: { isPublished: true } } }
          }
        }
      }
    },
    take: 6,
    orderBy: { createdAt: 'desc' },
  });

  const formattedCourses = courses.map((c: any) => ({
    id: c.id,
    title: c.title,
    slug: c.slug,
    shortDescription: c.shortDescription,
    thumbnail: c.thumbnailUrl,
    price: c.price,
    discountPrice: c.discountPrice,
    duration: c.durationHours,
    lessonsCount: c.modules.reduce((acc: number, m: any) => acc + m._count.lessons, 0),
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
        
        {/* Rifat Academy Signature Celestial Card Container */}
        <div className="w-full overflow-hidden rounded-[28px] md:rounded-[32px] border border-white/[0.09] bg-[#050508] shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9),inset_0_0_80px_rgba(255,255,255,0.02)] relative">
          
          {/* Radial Aura Glows (Desktop Only for GPU optimization) */}
          <div 
            aria-hidden="true" 
            className="hidden md:block pointer-events-none absolute inset-0" 
            style={{
              background: `radial-gradient(ellipse 90% 70% at 12% -8%, rgba(250,172,1,0.18), transparent 52%),
                           radial-gradient(ellipse 80% 65% at 98% 108%, rgba(250,172,1,0.10), transparent 48%),
                           radial-gradient(ellipse 55% 45% at 50% 45%, rgba(250,172,1,0.06), transparent 62%),
                           radial-gradient(ellipse 100% 90% at 50% 50%, #07070c 0%, #030306 100%)`
            }}
          />

          {/* Celestial Starlight Twinkles (Desktop Only) */}
          <span aria-hidden="true" className="hidden md:block pointer-events-none absolute rounded-full bg-white" style={{ left: '4%', top: '12%', width: '1.5px', height: '1.5px', opacity: 0.28, boxShadow: '0 0 3px rgba(255,255,255,0.35)' }} />
          <span aria-hidden="true" className="hidden md:block pointer-events-none absolute rounded-full bg-white" style={{ left: '12%', top: '48%', width: '2px', height: '2px', opacity: 0.55, boxShadow: '0 0 8px rgba(255,255,255,0.55)' }} />
          <span aria-hidden="true" className="hidden md:block pointer-events-none absolute rounded-full bg-white" style={{ left: '22%', top: '18%', width: '1.5px', height: '1.5px', opacity: 0.28, boxShadow: '0 0 3px rgba(255,255,255,0.35)' }} />
          <span aria-hidden="true" className="hidden md:block pointer-events-none absolute rounded-full bg-white" style={{ left: '33%', top: '72%', width: '2.5px', height: '2.5px', opacity: 0.55, boxShadow: '0 0 10px rgba(255,255,255,0.55)' }} />
          <span aria-hidden="true" className="hidden md:block pointer-events-none absolute rounded-full bg-white" style={{ left: '64%', top: '14%', width: '2px', height: '2px', opacity: 0.55, boxShadow: '0 0 8px rgba(255,255,255,0.55)' }} />
          <span aria-hidden="true" className="hidden md:block pointer-events-none absolute rounded-full bg-white" style={{ left: '84%', top: '32%', width: '2.5px', height: '2.5px', opacity: 0.55, boxShadow: '0 0 10px rgba(255,255,255,0.55)' }} />
          <span aria-hidden="true" className="hidden md:block pointer-events-none absolute rounded-full bg-white" style={{ left: '92%', top: '78%', width: '1.5px', height: '1.5px', opacity: 0.28, boxShadow: '0 0 3px rgba(255,255,255,0.35)' }} />

          {/* Inner Golden Hairline */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[28px] md:rounded-[32px]" style={{ boxShadow: 'inset 0 0 0 1px rgba(250,172,1,0.16), inset 0 1px 0 rgba(255,255,255,0.1)' }} />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-0 z-[1] h-px bg-gradient-to-r from-transparent via-white/35 to-transparent md:inset-x-10" />

          {/* Inner Content Padding */}
          <div className="relative z-10 p-4 sm:p-7 md:p-9 lg:p-11">
            
            {/* Top Header Row */}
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

            {/* Courses Grid with Staggered Scroll Reveal */}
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
