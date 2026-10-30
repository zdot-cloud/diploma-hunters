import 'server-only';
import type { Prisma } from '@prisma/client';
import { prisma } from '@/lib/db';
import type { CurrentUser } from '@/lib/auth';
import { can } from '@/lib/auth/permissions';

type Tx = Prisma.TransactionClient | typeof prisma;

/**
 * COURSE ACCESS CONTROL — the single authority for "can this user see this lesson?"
 * Every API/page that returns lesson video data MUST go through here.
 */

export async function getActiveEnrollment(userId: string, courseId: string, tx: Tx = prisma) {
  return tx.enrollment.findFirst({ where: { userId, courseId, status: 'ACTIVE' } });
}

export async function isEnrolled(userId: string | null | undefined, courseId: string) {
  if (!userId) return false;
  return !!(await getActiveEnrollment(userId, courseId));
}

/** Admins with course management can preview any lesson. */
export function isCourseStaff(user: CurrentUser | null | undefined) {
  return !!user && user.type === 'ADMIN' && can(user.adminRole, 'courses.manage');
}

export type LessonAccess =
  | { allowed: true; reason: 'enrolled' | 'free_preview' | 'staff' }
  | { allowed: false; reason: 'not_found' | 'login_required' | 'not_enrolled' };

export async function checkLessonAccess(user: CurrentUser | null, lessonId: string): Promise<LessonAccess> {
  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    select: { id: true, isPublished: true, isFreePreview: true, module: { select: { courseId: true, course: { select: { isPublished: true } } } } },
  });
  if (!lesson) return { allowed: false, reason: 'not_found' };
  if (isCourseStaff(user)) return { allowed: true, reason: 'staff' };
  if (!lesson.isPublished || !lesson.module.course.isPublished) return { allowed: false, reason: 'not_found' };
  if (lesson.isFreePreview) return { allowed: true, reason: 'free_preview' };
  if (!user) return { allowed: false, reason: 'login_required' };
  if (await isEnrolled(user.id, lesson.module.courseId)) return { allowed: true, reason: 'enrolled' };
  return { allowed: false, reason: 'not_enrolled' };
}

/**
 * Public curriculum: lesson titles/durations for everyone, but video ids and notes
 * ONLY for lessons the viewer can access. Never leaks protected videoIds.
 */
export async function getCurriculumForViewer(courseId: string, opts: { canAccessAll: boolean; includeUnpublished?: boolean }) {
  const modules = await prisma.module.findMany({
    where: { courseId },
    orderBy: { order: 'asc' },
    include: {
      lessons: {
        where: opts.includeUnpublished ? {} : { isPublished: true },
        orderBy: { order: 'asc' },
        include: { resources: { select: { id: true, title: true, url: true, kind: true } } },
      },
    },
  });
  return modules.map((m) => ({
    id: m.id,
    title: m.title,
    order: m.order,
    lessons: m.lessons.map((l) => {
      const unlocked = opts.canAccessAll || l.isFreePreview;
      return {
        id: l.id,
        title: l.title,
        order: l.order,
        durationText: l.durationText,
        isFreePreview: l.isFreePreview,
        isPublished: l.isPublished,
        locked: !unlocked,
        videoProvider: unlocked ? l.videoProvider : null,
        videoId: unlocked ? l.videoId : null,
        description: unlocked ? l.description : null,
        notes: unlocked ? l.notes : null,
        resources: unlocked ? l.resources : [],
      };
    }),
  }));
}
export type ViewerCurriculum = Awaited<ReturnType<typeof getCurriculumForViewer>>;

// ── Enrollment mutations ──

export async function recomputeStudentCount(courseId: string, tx: Tx = prisma) {
  const count = await tx.enrollment.count({ where: { courseId, status: 'ACTIVE' } });
  await tx.course.update({ where: { id: courseId }, data: { studentCount: count } });
}

export async function grantEnrollment(
  tx: Tx,
  input: { userId: string; courseId: string; source: 'ORDER' | 'MANUAL' | 'FREE'; orderId?: string | null; grantedById?: string | null; note?: string | null },
) {
  const existing = await tx.enrollment.findUnique({ where: { userId_courseId: { userId: input.userId, courseId: input.courseId } } });
  let enrollment;
  if (existing) {
    enrollment = await tx.enrollment.update({
      where: { id: existing.id },
      data: {
        status: 'ACTIVE',
        source: input.source,
        // orderId is unique — only set when provided
        ...(input.orderId ? { orderId: input.orderId } : {}),
        grantedById: input.grantedById ?? existing.grantedById,
        note: input.note ?? existing.note,
      },
    });
  } else {
    enrollment = await tx.enrollment.create({
      data: {
        userId: input.userId,
        courseId: input.courseId,
        source: input.source,
        orderId: input.orderId ?? null,
        grantedById: input.grantedById ?? null,
        note: input.note ?? null,
      },
    });
  }
  await recomputeStudentCount(input.courseId, tx);
  return enrollment;
}

export async function revokeEnrollment(tx: Tx, userId: string, courseId: string) {
  const e = await tx.enrollment.findUnique({ where: { userId_courseId: { userId, courseId } } });
  if (!e) return null;
  const updated = await tx.enrollment.update({ where: { id: e.id }, data: { status: 'REVOKED' } });
  await recomputeStudentCount(courseId, tx);
  return updated;
}
