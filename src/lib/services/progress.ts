import 'server-only';
import { randomInt } from 'crypto';
import type { Prisma } from '@prisma/client';
import { prisma } from '@/lib/db';
import { ApiError } from '@/lib/api';
import { notifyUser } from './notifications';

type Tx = Prisma.TransactionClient | typeof prisma;
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O/1/I

function generateCertificateNo() {
  let s = '';
  for (let i = 0; i < 8; i++) s += ALPHABET[randomInt(0, ALPHABET.length)];
  return `DH-${s}`;
}

/** Idempotently issue a certificate (only if course has certificates enabled). */
export async function issueCertificate(tx: Tx, userId: string, courseId: string) {
  const existing = await tx.certificate.findUnique({ where: { userId_courseId: { userId, courseId } } });
  if (existing) return { certificate: existing, created: false };
  const [user, course] = await Promise.all([
    tx.user.findUniqueOrThrow({ where: { id: userId }, select: { name: true } }),
    tx.course.findUniqueOrThrow({ where: { id: courseId }, select: { title: true, certificateEnabled: true } }),
  ]);
  if (!course.certificateEnabled) return { certificate: null, created: false };

  let certificateNo = generateCertificateNo();
  for (let i = 0; i < 5 && (await tx.certificate.findUnique({ where: { certificateNo } })); i++) certificateNo = generateCertificateNo();

  const certificate = await tx.certificate.create({
    data: { certificateNo, userId, courseId, studentName: user.name, courseTitle: course.title },
  });
  await notifyUser(userId, {
    type: 'CERTIFICATE_AVAILABLE',
    title: 'Your certificate is ready',
    message: `Congratulations! Your certificate for “${course.title}” is available.`,
    link: `/verify-certificate/${certificate.certificateNo}`,
  }, tx);
  return { certificate, created: true };
}

/** Recompute an enrollment's progress; handles completion + certificate issuing. */
export async function recomputeProgress(userId: string, courseId: string) {
  return prisma.$transaction(async (tx) => {
    const enrollment = await tx.enrollment.findUnique({ where: { userId_courseId: { userId, courseId } } });
    if (!enrollment || enrollment.status !== 'ACTIVE') return null;
    const course = await tx.course.findUniqueOrThrow({ where: { id: courseId }, select: { title: true, slug: true, completionThreshold: true, certificateEnabled: true } });

    const lessonIds = (
      await tx.lesson.findMany({ where: { isPublished: true, module: { courseId } }, select: { id: true } })
    ).map((l) => l.id);
    const total = lessonIds.length;
    const done = total
      ? await tx.lessonProgress.count({ where: { userId, completed: true, lessonId: { in: lessonIds } } })
      : 0;
    const percent = total ? Math.round((done / total) * 100) : 0;
    const threshold = Math.min(100, Math.max(1, course.completionThreshold || 100));
    const isComplete = total > 0 && percent >= threshold;

    const justCompleted = isComplete && !enrollment.completedAt;
    const updated = await tx.enrollment.update({
      where: { id: enrollment.id },
      data: { progressPercent: percent, ...(justCompleted ? { completedAt: new Date() } : {}) },
    });

    let certificateNo: string | null = null;
    if (justCompleted) {
      await notifyUser(userId, { type: 'COURSE_COMPLETED', title: 'Course completed', message: `You completed “${course.title}”. Great work!`, link: `/dashboard/enrolled` }, tx);
    }
    if (isComplete && course.certificateEnabled) {
      const { certificate } = await issueCertificate(tx, userId, courseId);
      certificateNo = certificate?.certificateNo ?? null;
    }
    return { enrollment: updated, total, done, percent, isComplete, justCompleted, certificateNo };
  });
}

/** Mark a lesson complete / incomplete. Caller must have verified enrollment. */
export async function setLessonCompleted(userId: string, lessonId: string, completed: boolean) {
  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId }, select: { id: true, module: { select: { courseId: true } } } });
  if (!lesson) throw new ApiError(404, 'Lesson not found.');
  const courseId = lesson.module.courseId;
  const enrollment = await prisma.enrollment.findFirst({ where: { userId, courseId, status: 'ACTIVE' } });
  if (!enrollment) throw new ApiError(403, 'Enrol in this course to track progress.');

  await prisma.lessonProgress.upsert({
    where: { userId_lessonId: { userId, lessonId } },
    create: { userId, lessonId, courseId, completed, completedAt: completed ? new Date() : null },
    update: { completed, completedAt: completed ? new Date() : null, lastViewedAt: new Date() },
  });
  await prisma.enrollment.update({ where: { id: enrollment.id }, data: { lastLessonId: lessonId, lastAccessedAt: new Date() } });
  return recomputeProgress(userId, courseId);
}

/** Record that a student opened a lesson (for "Continue learning"). */
export async function touchLesson(userId: string, courseId: string, lessonId: string) {
  const enrollment = await prisma.enrollment.findFirst({ where: { userId, courseId, status: 'ACTIVE' } });
  if (!enrollment) return;
  await prisma.$transaction([
    prisma.enrollment.update({ where: { id: enrollment.id }, data: { lastLessonId: lessonId, lastAccessedAt: new Date() } }),
    prisma.lessonProgress.upsert({
      where: { userId_lessonId: { userId, lessonId } },
      create: { userId, lessonId, courseId, completed: false },
      update: { lastViewedAt: new Date() },
    }),
  ]);
}

/** Issue any certificates a student became eligible for (e.g. admin enabled certificates later). */
export async function syncCertificatesForUser(userId: string) {
  const eligible = await prisma.enrollment.findMany({
    where: { userId, status: 'ACTIVE', completedAt: { not: null }, course: { certificateEnabled: true, certificates: { none: { userId } } } },
    select: { courseId: true },
  });
  for (const e of eligible) {
    await prisma.$transaction((tx) => issueCertificate(tx, userId, e.courseId));
  }
  return eligible.length;
}

export async function recomputeCourseRating(courseId: string, tx: Tx = prisma) {
  const agg = await tx.review.aggregate({ where: { courseId, status: 'APPROVED' }, _avg: { rating: true }, _count: true });
  await tx.course.update({
    where: { id: courseId },
    data: { ratingAvg: Math.round((agg._avg.rating ?? 0) * 10) / 10, ratingCount: agg._count },
  });
}
