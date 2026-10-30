import 'server-only';
import type { Coupon } from '@prisma/client';
import { prisma } from '@/lib/db';
import { effectivePrice } from '@/lib/utils';

/**
 * Server-side pricing. NEVER trust client-provided prices.
 */
export interface PriceQuote {
  courseId: string;
  originalPrice: number;
  courseDiscount: number;
  subtotal: number; // after course discount
  couponDiscount: number;
  finalAmount: number;
  coupon: { id: string; code: string; discountType: string; discountValue: number } | null;
  couponError?: string;
}

export class CouponError extends Error {}

/** Validate coupon for a user + course + subtotal; returns discount amount or throws CouponError. */
export async function evaluateCoupon(
  rawCode: string,
  opts: { courseId: string; subtotal: number; userId?: string | null },
): Promise<{ coupon: Coupon; discount: number }> {
  const code = rawCode.trim().toUpperCase();
  if (!code) throw new CouponError('Enter a coupon code.');

  const coupon = await prisma.coupon.findUnique({ where: { code }, include: { courses: true } });
  if (!coupon || !coupon.isActive) throw new CouponError('This coupon is invalid or inactive.');

  const now = new Date();
  if (coupon.startsAt && coupon.startsAt > now) throw new CouponError('This coupon is not active yet.');
  if (coupon.expiresAt && coupon.expiresAt < now) throw new CouponError('This coupon has expired.');
  if (coupon.usageLimit != null && coupon.usedCount >= coupon.usageLimit) {
    throw new CouponError('This coupon has reached its usage limit.');
  }
  if (coupon.courses.length > 0 && !coupon.courses.some((c) => c.courseId === opts.courseId)) {
    throw new CouponError('This coupon is not valid for this course.');
  }
  if (opts.subtotal < coupon.minOrderAmount) {
    throw new CouponError(`Minimum order amount for this coupon is ৳${coupon.minOrderAmount}.`);
  }
  if (opts.userId && coupon.perUserLimit != null) {
    // Count approved usages + currently pending orders using this coupon
    const used = await prisma.order.count({
      where: { userId: opts.userId, couponId: coupon.id, status: { in: ['PENDING', 'APPROVED'] } },
    });
    if (used >= coupon.perUserLimit) throw new CouponError('You have already used this coupon.');
  }

  let discount =
    coupon.discountType === 'PERCENT'
      ? Math.floor((opts.subtotal * Math.min(100, Math.max(0, coupon.discountValue))) / 100)
      : Math.max(0, coupon.discountValue);
  if (coupon.maxDiscount != null) discount = Math.min(discount, coupon.maxDiscount);
  discount = Math.min(discount, opts.subtotal);

  return { coupon, discount };
}

export async function quoteCourse(
  courseId: string,
  opts: { couponCode?: string | null; userId?: string | null } = {},
): Promise<PriceQuote | null> {
  const course = await prisma.course.findFirst({
    where: { id: courseId, isPublished: true },
    select: { id: true, price: true, discountPrice: true },
  });
  if (!course) return null;

  const subtotal = effectivePrice(course.price, course.discountPrice);
  const quote: PriceQuote = {
    courseId: course.id,
    originalPrice: course.price,
    courseDiscount: course.price - subtotal,
    subtotal,
    couponDiscount: 0,
    finalAmount: subtotal,
    coupon: null,
  };

  if (opts.couponCode && subtotal > 0) {
    try {
      const { coupon, discount } = await evaluateCoupon(opts.couponCode, { courseId, subtotal, userId: opts.userId });
      quote.couponDiscount = discount;
      quote.finalAmount = subtotal - discount;
      quote.coupon = { id: coupon.id, code: coupon.code, discountType: coupon.discountType, discountValue: coupon.discountValue };
    } catch (e) {
      if (e instanceof CouponError) quote.couponError = e.message;
      else throw e;
    }
  }
  return quote;
}
