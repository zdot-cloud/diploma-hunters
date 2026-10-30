import Link from 'next/link';
import { Star, Clock, BookOpen, ArrowRight } from 'lucide-react';
import { effectivePrice, discountPercent } from '@/lib/utils';

interface CourseCardProps {
  course: {
    id: string;
    title: string;
    slug: string;
    shortDescription: string;
    thumbnail: string | null;
    price: number;
    discountPrice: number | null;
    duration: number;
    lessonsCount: number;
    instructor?: {
      name: string;
    };
    rating?: number;
    studentsEnrolled?: number;
  };
}

export function CourseCard({ course }: CourseCardProps) {
  const currentPrice = effectivePrice(course.price, course.discountPrice);
  const discount = discountPercent(course.price, course.discountPrice);
  const rating = course.rating ?? 4.9;

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#0A121E] md:hover:bg-[#0E1828] md:hover:border-amber-500/40 transition-colors md:transition-all duration-300 shadow-sm md:shadow-[0_16px_36px_rgba(0,0,0,0.45)] md:hover:shadow-[0_20px_45px_rgba(250,172,1,0.18)] md:hover:-translate-y-1">
      
      {/* Top Media Area */}
      <div>
        <Link 
          href={`/courses/${course.slug}`} 
          className="relative block aspect-video overflow-hidden bg-black/60" 
          prefetch={false}
        >
          {course.thumbnail ? (
            <img 
              src={course.thumbnail} 
              alt={course.title} 
              className="h-full w-full object-cover transition-transform duration-500 md:group-hover:scale-105" 
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="h-full w-full flex flex-col items-center justify-center bg-[#151520] text-white/50 p-4 text-center">
              <BookOpen className="h-10 w-10 mb-2 opacity-60 text-amber-400" />
              <span className="text-xs font-bold line-clamp-1">{course.title}</span>
            </div>
          )}

          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A121E] via-black/20 to-transparent opacity-70 md:group-hover:opacity-40 transition-opacity" />

          {/* Floating Pill Badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0B0B0B] md:bg-[#0B0B0B]/90 px-2.5 py-1 text-[11px] font-medium text-white shadow-md md:backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
              BTEB স্পেশাল
            </span>

            {discount > 0 && (
              <span className="inline-flex items-center rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-black text-gray-950 shadow-sm">
                {discount}% ছাড়
              </span>
            )}
          </div>

          {/* Rating Badge */}
          <div className="absolute bottom-2.5 right-2.5 z-10 flex items-center gap-1 rounded-full border border-white/10 bg-[#0B0B0B] md:bg-[#0B0B0B]/90 px-2.5 py-0.5 text-[11px] font-bold text-white md:backdrop-blur-md">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span>{rating.toFixed(1)}</span>
          </div>
        </Link>

        {/* Card Body */}
        <div className="p-4 sm:p-5">
          {/* Metadata info */}
          <div className="mb-2.5 flex items-center gap-2 text-xs text-white/50">
            <span className="flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded-md">
              <BookOpen className="h-3 w-3 text-amber-400" />
              {course.lessonsCount} টি ক্লাস
            </span>
            <span className="flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded-md">
              <Clock className="h-3 w-3 text-amber-400" />
              {course.duration} ঘণ্টা
            </span>
          </div>

          {/* Course Title */}
          <Link href={`/courses/${course.slug}`} prefetch={false}>
            <h3 className="font-bengali text-[16px] sm:text-[17px] font-bold leading-snug text-white transition-colors group-hover:text-amber-400 line-clamp-2">
              {course.title}
            </h3>
          </Link>

          {/* Instructor & Description */}
          <p className="mt-1.5 text-xs text-white/55 line-clamp-1">
            প্রশিক্ষক: {course.instructor?.name || 'ডিপ্লোমা হান্টার্স টিম'}
          </p>
        </div>
      </div>

      {/* Card Footer: Price & Enroll Button */}
      <div className="flex items-center justify-between border-t border-white/[0.08] p-4 bg-[#080E18]">
        <div className="flex flex-col">
          <span className="font-english text-[18px] sm:text-[20px] font-bold text-white">
            {currentPrice === 0 ? 'ফ্রি' : `৳${currentPrice.toLocaleString('bn-BD')}`}
          </span>
          {course.discountPrice && course.price > currentPrice && (
            <span className="font-english text-xs text-white/40 line-through">
              ৳{course.price.toLocaleString('bn-BD')}
            </span>
          )}
        </div>

        <Link
          href={`/courses/${course.slug}`}
          prefetch={false}
          className="group/btn inline-flex h-10 sm:h-9 min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 px-4 font-bengali text-xs sm:text-xs font-bold text-gray-950 shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_8px_18px_-6px_rgba(250,172,1,.55)] transition-transform hover:-translate-y-0.5 active:scale-95 touch-manipulation cursor-pointer"
        >
          <span>বিস্তারিত</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
        </Link>
      </div>

    </div>
  );
}
