import { prisma } from '@/lib/db';
import { CourseCard } from '@/components/courses/CourseCard';
import { Search, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/ScrollReveal';

export const metadata = {
  title: 'সকল কোর্স | Diploma Hunters',
  description: 'ডিপ্লোমা ইন ইঞ্জিনিয়ারিং শিক্ষার্থীদের জন্য সেরা অনলাইন কোর্সসমূহ।',
};

export const dynamic = 'force-dynamic';

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: { q?: string; search?: string; category?: string; level?: string };
}) {
  const q = searchParams.q || searchParams.search || '';
  const categoryId = searchParams.category;
  const level = searchParams.level;

  // Build Prisma where clause
  const where: any = { isPublished: true };
  if (q) {
    where.OR = [
      { title: { contains: q } },
      { shortDescription: { contains: q } },
    ];
  }
  if (categoryId) {
    where.categoryId = categoryId;
  }
  if (level) {
    where.level = level;
  }

  // Fetch data
  const [courses, categories] = await Promise.all([
    prisma.course.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        modules: {
          select: {
            _count: {
              select: { lessons: { where: { isPublished: true } } }
            }
          }
        }
      },
    }),
    prisma.category.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' },
    }),
  ]);

  // Map to the shape CourseCard expects
  const mappedCourses = courses.map((c: any) => ({
    id: c.id,
    title: c.title,
    slug: c.slug,
    shortDescription: c.shortDescription,
    thumbnail: c.thumbnailUrl,
    price: c.price,
    discountPrice: c.discountPrice,
    duration: c.durationHours,
    lessonsCount: c.modules.reduce((acc: number, m: any) => acc + m._count.lessons, 0),
    instructor: { name: c.instructorName || 'Diploma Hunters Faculty' },
    rating: c.ratingAvg || 4.9,
    studentsEnrolled: c.studentCount || 0,
  }));

  return (
    <div className="bg-[#070707] text-white min-h-screen pt-24 pb-16 md:pt-28 md:pb-20 transition-colors duration-200">
      <div className="container mx-auto px-4 md:px-6 max-w-[1240px]">
        
        {/* Header & Search */}
        <FadeInUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] text-white/70 text-xs font-semibold border border-white/10 mb-3">
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              <span>বিটিইবি ডিপ্লোমা ও এডমিশন কোর্স</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-2 font-bengali">
              সকল কোর্স এক্সপ্লোর করুন
            </h1>
            <p className="text-white/60 text-xs sm:text-sm md:text-base font-bengali max-w-xl">
              আপনার সেমিস্টার ও ডিপার্টমেন্ট অনুযায়ী কোর্স বেছে নিন এবং সর্বোচ্চ আত্মবিশ্বাসে প্রস্তুতি শুরু করুন।
            </p>
          </div>
          
          <div className="w-full md:w-80 lg:w-96">
            <form action="/courses" method="GET" className="relative">
              {categoryId && <input type="hidden" name="category" value={categoryId} />}
              {level && <input type="hidden" name="level" value={level} />}
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input 
                type="search" 
                id="courses-search-input"
                name="q"
                aria-label="কোর্স সার্চ করুন"
                defaultValue={q}
                placeholder="কোর্স সার্চ করুন..." 
                className="w-full pl-10 pr-4 h-11 rounded-full border border-white/10 bg-[#0E1828] text-white placeholder:text-white/40 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-colors text-sm font-bengali"
              />
            </form>
          </div>
        </FadeInUp>

        <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
          {/* Mobile Categories Pill Bar - Touch Scroll */}
          <div className="lg:hidden flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none overscroll-contain">
            <Link
              href={`/courses?q=${q}&level=${level || ''}`}
              className={`min-h-[44px] flex items-center px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-transform active:scale-95 font-bengali ${
                !categoryId 
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-gray-950 font-bold shadow-sm' 
                  : 'bg-[#0E1828] text-white/70 border border-white/10 active:bg-white/10'
              }`}
            >
              সব ক্যাটাগরি
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/courses?q=${q}&category=${cat.id}&level=${level || ''}`}
                className={`min-h-[44px] flex items-center px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-transform active:scale-95 font-bengali ${
                  categoryId === cat.id 
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-gray-950 font-bold shadow-sm' 
                    : 'bg-[#0E1828] text-white/70 border border-white/10 active:bg-white/10'
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="bg-[#0A121E] rounded-2xl border border-white/10 p-5 sticky top-24 shadow-lg">
              <div className="mb-6">
                <h3 className="font-bold text-white mb-3 text-xs uppercase tracking-wider font-bengali">
                  ক্যাটাগরি / সেমিস্টার
                </h3>
                <div className="flex flex-col gap-1 font-bengali">
                  <Link 
                    href={`/courses?q=${q}&level=${level || ''}`}
                    className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                      !categoryId 
                        ? 'bg-amber-500/15 text-amber-300 font-semibold border border-amber-500/30' 
                        : 'text-white/70 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    সব ক্যাটাগরি
                  </Link>
                  {categories.map((cat) => (
                    <Link 
                      key={cat.id}
                      href={`/courses?q=${q}&category=${cat.id}&level=${level || ''}`}
                      className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                        categoryId === cat.id 
                          ? 'bg-amber-500/15 text-amber-300 font-semibold border border-amber-500/30' 
                          : 'text-white/70 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-white mb-3 text-xs uppercase tracking-wider font-bengali">
                  কোর্স লেভেল
                </h3>
                <div className="flex flex-col gap-1 font-bengali">
                  {[
                    { label: 'সকল লেভেল', value: 'ALL_LEVELS' },
                    { label: 'বেসিক / ১ম পর্ব', value: 'BEGINNER' },
                    { label: 'ইন্টারমিডিয়েট', value: 'INTERMEDIATE' },
                    { label: 'এডভান্সড', value: 'ADVANCED' },
                  ].map((lvl) => (
                    <Link 
                      key={lvl.value}
                      href={`/courses?q=${q}&category=${categoryId || ''}&level=${lvl.value}`}
                      className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                        level === lvl.value 
                          ? 'bg-amber-500/15 text-amber-300 font-semibold border border-amber-500/30' 
                          : 'text-white/70 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {lvl.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Course Grid */}
          <div className="flex-1">
            {mappedCourses.length === 0 ? (
              <div className="bg-[#0A121E] rounded-2xl border border-white/10 p-8 sm:p-12 text-center flex flex-col items-center shadow-lg">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-4 text-amber-400 border border-white/10">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 font-bengali">কোনো কোর্স পাওয়া যায়নি</h3>
                <p className="text-white/50 text-xs sm:text-sm font-bengali">অনুসন্ধানের কি-ওয়ার্ড অথবা ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।</p>
                {(q || categoryId || level) && (
                  <Link 
                    href="/courses" 
                    className="mt-6 px-5 py-2.5 bg-white/5 border border-white/10 text-white font-bengali text-xs sm:text-sm font-semibold rounded-full hover:bg-white/10 transition-colors"
                  >
                    সব ফিল্টার ক্লিয়ার করুন
                  </Link>
                )}
              </div>
            ) : (
              <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
                {mappedCourses.map((course) => (
                  <StaggerItem key={course.id}>
                    <CourseCard course={course} />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
