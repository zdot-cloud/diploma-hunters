import 'server-only';
import type { Prisma } from '@prisma/client';
import { prisma } from '@/lib/db';
import type { NotificationType } from '@/lib/constants';

/**
 * Notification service.
 * In-app notifications are persisted now. Additional channels (email/SMS/push)
 * can be registered via `registerChannel` without changing call sites.
 */
type Tx = Prisma.TransactionClient | typeof prisma;

export interface NotificationInput {
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
}

export interface NotificationChannel {
  name: string;
  /** Deliver to a single user (e.g. send email). Must never throw. */
  deliverToUser?(userId: string, n: NotificationInput): Promise<void>;
  deliverToAdmins?(n: NotificationInput): Promise<void>;
}

const channels: NotificationChannel[] = [];
export function registerChannel(c: NotificationChannel) {
  channels.push(c);
}

function fanOut(fn: (c: NotificationChannel) => Promise<void> | undefined) {
  for (const c of channels) {
    Promise.resolve(fn(c)).catch((e) => console.error(`[notify:${c.name}]`, e));
  }
}

export async function notifyUser(userId: string, n: NotificationInput, tx: Tx = prisma) {
  await tx.notification.create({ data: { userId, audience: 'USER', ...n } });
  fanOut((c) => c.deliverToUser?.(userId, n));
}

/** Admin-wide notification (visible to every admin in the bell). */
export async function notifyAdmins(n: NotificationInput, tx: Tx = prisma) {
  await tx.notification.create({ data: { audience: 'ADMINS', ...n } });
  fanOut((c) => c.deliverToAdmins?.(n));
}

/** Broadcast a student announcement (e.g. new course) to all active students. */
export async function broadcastToStudents(n: NotificationInput) {
  const students = await prisma.user.findMany({ where: { type: 'STUDENT', status: 'ACTIVE' }, select: { id: true } });
  if (!students.length) return 0;
  await prisma.notification.createMany({
    data: students.map((s) => ({ userId: s.id, audience: 'USER', ...n })),
  });
  return students.length;
}

export async function unreadCountForUser(userId: string) {
  return prisma.notification.count({ where: { userId, isRead: false } });
}
