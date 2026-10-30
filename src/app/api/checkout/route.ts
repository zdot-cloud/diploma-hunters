import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { quoteCourse } from '@/lib/services/pricing';
import { createManualOrder, enrollFree } from '@/lib/services/orders';
import { ApiError } from '@/lib/api';

export async function POST(req: Request) {
  try {
    const user = await requireUser();
    
    // Admins shouldn't be placing orders normally
    if (user.type === 'ADMIN') {
      return NextResponse.json({ error: 'Admins cannot place orders' }, { status: 403 });
    }

    const body = await req.json();
    const { courseId, paymentProvider, transactionId, senderPhone, couponCode } = body;

    if (!courseId) {
      return NextResponse.json({ error: 'Course ID is required' }, { status: 400 });
    }

    // 1. Calculate price securely on server
    const quote = await quoteCourse(courseId, { couponCode, userId: user.id });
    if (!quote) {
      return NextResponse.json({ error: 'Course not found or unavailable' }, { status: 404 });
    }

    // 2. If course is free or discounted to 0, immediately enrol directly!
    if (quote.finalAmount <= 0) {
      const freeResult = await enrollFree(user.id, courseId, couponCode);
      return NextResponse.json({
        message: 'কোর্সটিতে সফলভাবে যুক্ত হয়েছেন!',
        isFree: true,
        redirectUrl: `/learn/${freeResult.slug}`,
      });
    }

    // 3. For paid courses, ensure all required manual payment fields exist
    if (!paymentProvider || !transactionId || !senderPhone) {
      return NextResponse.json({ error: 'Missing required payment fields' }, { status: 400 });
    }

    // 4. Submit order using the business service
    const order = await createManualOrder({
      userId: user.id,
      courseId,
      couponCode,
      provider: paymentProvider,
      transactionId,
      senderPhone,
      paidAmount: quote.finalAmount ?? 0,
    });

    return NextResponse.json({ message: 'Order submitted successfully', orderId: order.id });

  } catch (error: any) {
    console.error('Checkout error:', error);
    if (error instanceof ApiError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
