import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { code, coursePrice, courseId } = body;

    if (!code) {
      return NextResponse.json({ error: 'কুপন কোড প্রদান করুন।' }, { status: 400 });
    }

    const cleanCode = code.trim().toUpperCase();

    const coupon = await prisma.coupon.findUnique({
      where: { code: cleanCode },
      include: { courses: true },
    });

    if (!coupon || !coupon.isActive) {
      return NextResponse.json({ error: 'অবৈধ বা নিষ্ক্রিয় কুপন কোড।' }, { status: 404 });
    }

    if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
      return NextResponse.json({ error: 'এই কুপনের মেয়াদ শেষ হয়ে গেছে।' }, { status: 400 });
    }

    const price = Number(coursePrice) || 0;

    if (coupon.minOrderAmount && price < coupon.minOrderAmount) {
      return NextResponse.json({
        error: `এই কুপন ব্যবহারের জন্য সর্বনিম্ন অর্ডার মূল্য ৳${coupon.minOrderAmount} হতে হবে।`,
      }, { status: 400 });
    }

    // Check course restriction if any
    if (coupon.courses.length > 0 && courseId) {
      const allowed = coupon.courses.some((c) => c.courseId === courseId);
      if (!allowed) {
        return NextResponse.json({ error: 'এই কুপনটি নির্বাচিত কোর্সের জন্য প্রযোজ্য নয়।' }, { status: 400 });
      }
    }

    let discount = 0;
    if (coupon.discountType === 'PERCENT') {
      discount = Math.round(price * (coupon.discountValue / 100));
      if (coupon.maxDiscount && discount > coupon.maxDiscount) {
        discount = coupon.maxDiscount;
      }
    } else {
      discount = Math.min(coupon.discountValue, price);
    }

    const finalAmount = Math.max(0, price - discount);

    return NextResponse.json({
      success: true,
      couponId: coupon.id,
      code: coupon.code,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      discount,
      finalAmount,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error applying coupon' }, { status: 500 });
  }
}
