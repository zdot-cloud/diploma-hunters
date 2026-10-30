import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: 'রিভিউ দেওয়ার জন্য অনুগ্রহ করে লগইন করুন।' }, { status: 401 });
    }

    const body = await req.json();
    const { courseId, rating, comment } = body;

    if (!courseId) {
      return NextResponse.json({ error: 'কোর্স আইডি প্রয়োজন।' }, { status: 400 });
    }

    const numRating = Number(rating);
    if (!numRating || numRating < 1 || numRating > 5) {
      return NextResponse.json({ error: 'রেটিং অবশ্যই ১ থেকে ৫ এর মধ্যে হতে হবে।' }, { status: 400 });
    }

    if (!comment || typeof comment !== 'string' || comment.trim().length < 5) {
      return NextResponse.json({ error: 'অনুগ্রহ করে অন্তত ৫ অক্ষরের রিভিউ লিখুন।' }, { status: 400 });
    }

    // Verify course exists
    const course = await prisma.course.findUnique({ where: { id: courseId } });
    if (!course) {
      return NextResponse.json({ error: 'কোর্সটি খুঁজে পাওয়া যায়নি।' }, { status: 404 });
    }

    // Check if enrolled or admin (preferred but open to students)
    const enrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId: user.id,
          courseId,
        }
      }
    });

    const isAutoApproved = user.type === 'ADMIN';

    const review = await prisma.review.upsert({
      where: {
        userId_courseId: {
          userId: user.id,
          courseId,
        }
      },
      create: {
        userId: user.id,
        courseId,
        rating: numRating,
        comment: comment.trim(),
        status: isAutoApproved ? 'APPROVED' : 'PENDING',
        showOnHomepage: false,
      },
      update: {
        rating: numRating,
        comment: comment.trim(),
        status: isAutoApproved ? 'APPROVED' : 'PENDING',
      }
    });

    // Notify admin
    await prisma.notification.create({
      data: {
        audience: 'ADMINS',
        type: 'NEW_REVIEW',
        title: 'নতুন স্টুডেন্ট রিভিউ জমা হয়েছে',
        message: `${user.name} "${course.title}" কোর্সে ${numRating} স্টার রিভিউ দিয়েছেন।`,
        link: '/admin/reviews',
      }
    });

    // If auto approved, update rating average
    if (isAutoApproved) {
      const approved = await prisma.review.findMany({
        where: { courseId, status: 'APPROVED' },
        select: { rating: true }
      });
      const avg = approved.length > 0 ? approved.reduce((a, b) => a + b.rating, 0) / approved.length : 0;
      await prisma.course.update({
        where: { id: courseId },
        data: { ratingAvg: avg, ratingCount: approved.length }
      });
    }

    return NextResponse.json({
      success: true,
      review,
      message: isAutoApproved
        ? 'রিভিউ সফলভাবে পোস্ট করা হয়েছে!'
        : 'আপনার রিভিউটি জমা হয়েছে! অ্যাডমিন পর্যালোচনার পর এটি প্রদর্শিত হবে।'
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error submitting review' }, { status: 500 });
  }
}
