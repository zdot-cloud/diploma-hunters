'use client';

import { Suspense, useMemo } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { BookOpen, ArrowLeft } from 'lucide-react';
import { CoursePlayer } from '@/components/learn/CoursePlayer';
import { useDemoStore } from '@/lib/demo-store';

function LearnContent() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const { db, currentUser } = useDemoStore();

  const course = useMemo(
    () => db.courses.find((c) => c.slug === params?.slug || c.id === params?.slug),
    [db.courses, params?.slug]
  );

  if (!course) {
    return (
      <div className="min-h-screen bg-[#070707] text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-4">
          <BookOpen className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2">কোর্সটি পাওয়া যায়নি</h2>
        <Link
          href="/courses"
          className="mt-4 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-[#FAAC01] text-gray-950 font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>সকল কোর্স দেখুন</span>
        </Link>
      </div>
    );
  }

  const enrollment = currentUser
    ? db.enrollments.find((e) => e.userId === currentUser.id && e.courseId === course.id && e.status === 'ACTIVE')
    : null;

  const canAccessAll = currentUser?.type === 'ADMIN' || Boolean(enrollment);
  const allLessons = course.modules.flatMap((m) => m.lessons.filter((l) => l.isPublished));

  if (allLessons.length === 0) {
    return (
      <div className="min-h-screen bg-[#070707] text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-4">
          <BookOpen className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2">এই কোর্সে এখনো কোনো লেকচার যুক্ত করা হয়নি।</h2>
        <Link
          href="/courses"
          className="mt-4 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-[#FAAC01] text-gray-950 font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>সকল কোর্স দেখুন</span>
        </Link>
      </div>
    );
  }

  const requestedId = searchParams.get('lesson');
  const activeLesson =
    (requestedId && allLessons.find((l) => l.id === requestedId)) ||
    (!canAccessAll && allLessons.find((l) => l.isFreePreview)) ||
    allLessons[0];

  const certificate = currentUser
    ? db.certificates.find((c) => c.userId === currentUser.id && c.courseId === course.id && c.status === 'VALID')
    : null;

  return (
    <div className="h-[100dvh] flex flex-col overflow-hidden bg-[#070707] text-white">
      <CoursePlayer
        course={course}
        initialActiveLesson={activeLesson}
        completedLessonIds={enrollment?.completedLessonIds || []}
        isEnrolled={Boolean(enrollment)}
        canAccessAll={canAccessAll}
        currentUser={currentUser ? { name: currentUser.name, email: currentUser.email } : undefined}
        certificateNo={certificate?.certificateNo || null}
      />
    </div>
  );
}

export default function LearnPage() {
  return (
    <Suspense fallback={<div className="h-[100dvh] bg-[#070707]" />}>
      <LearnContent />
    </Suspense>
  );
}
