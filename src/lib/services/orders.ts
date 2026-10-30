import 'server-only';
import { randomInt } from 'crypto';
import { prisma } from '@/lib/db';
import { ApiError } from '@/lib/api';
import { getPaymentProvider } from '@/lib/payments';
import { getPaymentSettings } from './settings';
import { quoteCourse } from './pricing';
import { getActiveEnrollment, grantEnrollment, revokeEnrollment } from './access';
import { notifyAdmins, notifyUser } from './notifications';
import { formatBDT } from '@/lib/utils';

function generateOrderNumber() {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  return `DH-${ymd}-${randomInt(1000, 9999)}${randomInt(10, 99)}`;
}

export interface ManualCheckoutInput {
  userId: string;
  courseId: string;
  couponCode?: string | null;
  provider: string;
  transactionId: string;
  senderPhone: string;
  paidAmount: number;
  screenshotPath?: string | null;
  note?: string | null;
}

/** Create a PENDING order + SUBMITTED payment. All prices are computed server-side. */
export async function createManualOrder(input: ManualCheckoutInput) {
  const provider = getPaymentProvider(input.provider);
  if (!provider || provider.kind !== 'manual') throw new ApiError(400, 'Unsupported payment method.');
  const settings = await getPaymentSettings();
  if (!provider.describe(settings).enabled) throw new ApiError(400, `${provider.label} payments are currently unavailable.`);

  const trx = input.transactionId.trim().toUpperCase();
  if (provider.validateTransactionId && !provider.validateTransactionId(trx)) {
    throw new ApiError(422, 'Transaction ID looks invalid. It should be 6–20 letters/numbers.');
  }

  const course = await prisma.course.findFirst({ where: { id: input.courseId, isPublished: true }, select: { id: true, title: true, slug: true } });
  if (!course) throw new ApiError(404, 'Course not found.');

  if (await getActiveEnrollment(input.userId, course.id)) throw new ApiError(409, 'You are already enrolled in this course.');

  const pending = await prisma.order.findFirst({ where: { userId: input.userId, courseId: course.id, status: 'PENDING' } });
  if (pending) throw new ApiError(409, 'You already have a payment under review for this course.', { orderId: pending.id });

  const quote = await quoteCourse(course.id, { couponCode: input.couponCode, userId: input.userId });
  if (!quote) throw new ApiError(404, 'Course not found.');
  if (input.couponCode && quote.couponError) throw new ApiError(422, quote.couponError);
  if (quote.finalAmount <= 0) throw new ApiError(400, 'This course is free — enrol directly instead.');

  const dup = await prisma.payment.findUnique({ where: { provider_transactionId: { provider: provider.key, transactionId: trx } } });
  if (dup) throw new ApiError(409, 'This transaction ID has already been submitted.');

  const order = await prisma.$transaction(async (tx) => {
    const o = await tx.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        userId: input.userId,
        courseId: course.id,
        originalPrice: quote.originalPrice,
        courseDiscount: quote.courseDiscount,
        couponDiscount: quote.couponDiscount,
        finalAmount: quote.finalAmount,
        couponId: quote.coupon?.id ?? null,
        couponCode: quote.coupon?.code ?? null,
        status: 'PENDING',
        payments: {
          create: {
            provider: provider.key,
            transactionId: trx,
            senderPhone: input.senderPhone.trim(),
            amount: Math.round(input.paidAmount),
            screenshotPath: input.screenshotPath ?? null,
            note: input.note?.trim() || null,
          },
        },
      },
    });
    await notifyUser(
      input.userId,
      {
        type: 'PAYMENT_SUBMITTED',
        title: 'Payment submitted',
        message: `We received your ${provider.label} payment for “${course.title}”. Your payment is being reviewed.`,
        link: `/dashboard`,
      },
      tx,
    );
    await notifyAdmins(
      {
        type: 'NEW_PAYMENT',
        title: 'New payment to verify',
        message: `${provider.label} ${formatBDT(input.paidAmount)} · TrxID ${trx} · ${course.title}`,
        link: `/admin/orders/${o.id}`,
      },
      tx,
    );
    return o;
  });
  return order;
}

/** Free course or 100% discounted course: enrol immediately (no order needed). */
export async function enrollFree(userId: string, courseId: string, couponCode?: string | null) {
  const quote = await quoteCourse(courseId, { couponCode, userId });
  if (!quote) throw new ApiError(404, 'Course not found.');
  if (quote.finalAmount > 0) throw new ApiError(402, 'This course requires payment.');
  const course = await prisma.course.findUniqueOrThrow({ where: { id: courseId }, select: { title: true, slug: true } });
  return prisma.$transaction(async (tx) => {
    const e = await grantEnrollment(tx, { userId, courseId, source: 'FREE' });
    if (quote.coupon) {
      await tx.coupon.update({ where: { id: quote.coupon.id }, data: { usedCount: { increment: 1 } } });
    }
    await notifyUser(userId, { type: 'COURSE_UNLOCKED', title: 'Course unlocked', message: `“${course.title}” is now in your dashboard.`, link: `/learn/${course.slug}` }, tx);
    return { enrollment: e, slug: course.slug };
  });
}

export async function approveOrder(orderId: string, adminId: string, adminNote?: string) {
  return prisma.$transaction(async (tx) => {
    const order = await tx.order.findUnique({ where: { id: orderId }, include: { course: { select: { title: true, slug: true } } } });
    if (!order) throw new ApiError(404, 'Order not found.');
    if (order.status !== 'PENDING') throw new ApiError(409, `Order is already ${order.status.toLowerCase()}.`);

    const updated = await tx.order.update({ where: { id: orderId }, data: { status: 'APPROVED', adminNote: adminNote ?? order.adminNote } });
    await tx.payment.updateMany({ where: { orderId }, data: { status: 'VERIFIED', verifiedAt: new Date(), verifiedById: adminId } });

    await grantEnrollment(tx, { userId: order.userId, courseId: order.courseId, source: 'ORDER', orderId: order.id, grantedById: adminId });

    if (order.couponId) {
      await tx.couponUsage.upsert({
        where: { orderId: order.id },
        create: { couponId: order.couponId, userId: order.userId, orderId: order.id, amount: order.couponDiscount },
        update: {},
      });
      await tx.coupon.update({ where: { id: order.couponId }, data: { usedCount: { increment: 1 } } });
    }

    await notifyUser(order.userId, { type: 'PAYMENT_APPROVED', title: 'Payment approved', message: `Your payment for “${order.course.title}” has been verified.`, link: `/dashboard` }, tx);
    await notifyUser(order.userId, { type: 'COURSE_UNLOCKED', title: 'Course unlocked', message: `“${order.course.title}” is now available. Start learning!`, link: `/learn/${order.course.slug}` }, tx);
    return updated;
  });
}

export async function rejectOrder(orderId: string, adminId: string, reason: string) {
  return prisma.$transaction(async (tx) => {
    const order = await tx.order.findUnique({ where: { id: orderId }, include: { course: { select: { title: true } } } });
    if (!order) throw new ApiError(404, 'Order not found.');
    if (order.status !== 'PENDING') throw new ApiError(409, `Order is already ${order.status.toLowerCase()}.`);
    const updated = await tx.order.update({ where: { id: orderId }, data: { status: 'REJECTED', rejectionReason: reason } });
    await tx.payment.updateMany({ where: { orderId }, data: { status: 'REJECTED', verifiedAt: new Date(), verifiedById: adminId } });
    await notifyUser(order.userId, { type: 'PAYMENT_REJECTED', title: 'Payment could not be verified', message: `Your payment for “${order.course.title}” was rejected. Reason: ${reason}`, link: `/dashboard` }, tx);
    return updated;
  });
}

/** Cancel a pending order. Students may cancel their own; admins any pending. */
export async function cancelOrder(orderId: string, actor: { id: string; isAdmin: boolean }, reason?: string) {
  return prisma.$transaction(async (tx) => {
    const order = await tx.order.findUnique({ where: { id: orderId }, include: { course: { select: { title: true } } } });
    if (!order) throw new ApiError(404, 'Order not found.');
    if (!actor.isAdmin && order.userId !== actor.id) throw new ApiError(404, 'Order not found.');
    if (order.status !== 'PENDING') throw new ApiError(409, 'Only pending orders can be cancelled.');
    const updated = await tx.order.update({ where: { id: orderId }, data: { status: 'CANCELLED', adminNote: reason ?? order.adminNote } });
    if (actor.isAdmin) {
      await notifyUser(order.userId, { type: 'ORDER_CANCELLED', title: 'Order cancelled', message: `Your order for “${order.course.title}” was cancelled.${reason ? ` ${reason}` : ''}`, link: `/dashboard` }, tx);
    }
    return updated;
  });
}

/** Refund an approved order → revoke access. (Money is returned manually outside the system.) */
export async function refundOrder(orderId: string, adminId: string, reason?: string) {
  return prisma.$transaction(async (tx) => {
    const order = await tx.order.findUnique({ where: { id: orderId }, include: { course: { select: { title: true } } } });
    if (!order) throw new ApiError(404, 'Order not found.');
    if (order.status !== 'APPROVED') throw new ApiError(409, 'Only approved orders can be refunded.');
    const updated = await tx.order.update({ where: { id: orderId }, data: { status: 'REFUNDED', adminNote: reason ?? order.adminNote } });
    await revokeEnrollment(tx, order.userId, order.courseId);
    await notifyUser(order.userId, { type: 'ORDER_REFUNDED', title: 'Order refunded', message: `Your order for “${order.course.title}” was refunded and course access removed.`, link: `/dashboard` }, tx);
    void adminId;
    return updated;
  });
}
