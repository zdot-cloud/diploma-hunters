'use client';

import Link from 'next/link';
import { ArrowRight, PlayCircle } from 'lucide-react';

interface StickyCourseEnrollBarProps {
  courseId: string;
  courseSlug: string;
  price: number;
  discountPrice: number | null;
  isEnrolled: boolean;
}

export function StickyCourseEnrollBar({
  courseId,
  courseSlug,
  price,
  discountPrice,
  isEnrolled,
}: StickyCourseEnrollBarProps) {
  const currentPrice = discountPrice !== null && discountPrice < price ? discountPrice : price;
  const hasDiscount = discountPrice !== null && discountPrice < price;

  return (
    <div 
      className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-[#0A121E] border-t border-white/15 px-4 py-2.5 flex items-center justify-between shadow-[0_-6px_24px_rgba(0,0,0,0.7)]"
      style={{
        paddingBottom: 'max(0.65rem, env(safe-area-inset-bottom))',
      }}
    >
      {/* Price info */}
      <div className="flex flex-col">
        <div className="flex items-baseline gap-2">
          <span className="font-english text-[20px] font-extrabold text-white leading-none">
            {currentPrice === 0 ? 'ফ্রি' : `৳${currentPrice.toLocaleString('bn-BD')}`}
          </span>
          {hasDiscount && (
            <span className="font-english text-xs text-white/40 line-through leading-none">
              ৳{price.toLocaleString('bn-BD')}
            </span>
          )}
        </div>
        <span className="text-[10px] text-amber-400 font-medium font-bengali mt-0.5">
          {isEnrolled ? 'আপনি এনরোল করেছেন' : 'ফুল লাইফটাইম অ্যাক্সেস'}
        </span>
      </div>

      {/* Action Button */}
      {isEnrolled ? (
        <Link
          href={`/learn/${courseSlug}`}
          prefetch={false}
          className="inline-flex min-h-[44px] px-6 items-center justify-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-bengali text-sm font-bold shadow-md active:scale-95 transition-transform"
        >
          <PlayCircle className="w-4 h-4" />
          <span>ক্লাস করুন</span>
        </Link>
      ) : (
        <Link
          href={`/checkout/${courseId}`}
          prefetch={false}
          className="inline-flex min-h-[44px] px-6 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 to-[#FAAC01] hover:from-amber-400 hover:to-amber-500 text-gray-950 font-bengali text-sm font-extrabold shadow-lg shadow-amber-500/20 active:scale-95 transition-transform"
        >
          <span>এখনই এনরোল</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}
