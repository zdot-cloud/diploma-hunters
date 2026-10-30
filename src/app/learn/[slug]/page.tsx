import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { getCurriculumForViewer } from '@/lib/services/access';
import { CoursePlayer } from '@/components/learn/CoursePlayer';
import { BookOpen, ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Learning Player | Diploma Hunters',
};

export const dynamic = 'force-dynamic';

export default async function LearnPage({ params, searchParams }: { params: { slug: string }, searchParams: { lesson?: string } }) {
  const user = await getCurrentUser();
  if (!user) {
    redirect(`/login?next=/learn/${params.slug}`);
  }

  const course = await prisma.course.findUnique({
    where: { slug: params.slug },
  });

  if (!course) {
    notFound();
  }

  // Check enrollment
  const enrollment = await prisma.enrollment.findFirst({
    where: { userId: user.id, courseId: course.id }
  });

  const canAccessAll = user.type === 'ADMIN' || !!enrollment;

  const modules = await getCurriculumForViewer(course.id, { canAccessAll });
  
  // Find all lessons in a flat list
  const allLessons = modules.flatMap(m => m.lessons);
  if (allLessons.length === 0) {
    return (
      <div className="min-h-screen bg-[#070707] text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-4">
          <BookOpen className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2">এই কোর্সে এখনো কোনো লেকচার আপলোড করা হয়নি।</h2>
        <p className="text-white/60 text-sm max-w-md mb-6">লেকচার তৈরির কাজ চলছে। খুব শীঘ্রই ক্লাসগুলো যুক্ত করা হবে।</p>
        <Link 
          href="/courses" 
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-[#FAAC01] text-gray-950 font-bold text-sm hover:scale-105 transition-transform"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>সকল কোর্স দেখুন</span>
        </Link>
      </div>
    );
  }

  // Determine active lesson
  let activeLesson = allLessons[0];
  if (searchParams.lesson) {
    const requested = allLessons.find(l => l.id === searchParams.lesson);
    if (requested) activeLesson = requested;
  }

  // Get completed lessons & certificate for this student
  let completedLessonIds: string[] = [];
  let certificateNo: string | null = null;
  if (enrollment) {
    const [progressRecords, cert] = await Promise.all([
      prisma.lessonProgress.findMany({
        where: { userId: user.id, courseId: course.id, completed: true },
        select: { lessonId: true },
      }),
      prisma.certificate.findUnique({
        where: { userId_courseId: { userId: user.id, courseId: course.id } },
        select: { certificateNo: true },
      }),
    ]);
    completedLessonIds = progressRecords.map(r => r.lessonId);
    certificateNo = cert?.certificateNo || null;
  }

  return (
    <div className="h-[100dvh] flex flex-col overflow-hidden bg-[#070707] text-white">
      <CoursePlayer 
        course={course}
        modules={modules}
        initialActiveLesson={activeLesson}
        completedLessonIds={completedLessonIds}
        enrollmentId={enrollment?.id}
        canAccessAll={canAccessAll}
        currentUser={{ name: user.name, email: user.email }}
        certificateNo={certificateNo}
      />
    </div>
  );
}
