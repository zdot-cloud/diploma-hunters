import Link from 'next/link';
import { prisma } from '@/lib/db';
import { requireUserPage } from '@/lib/auth';
import { BookOpen, ArrowLeft, PlayCircle, CheckCircle2, Award, ExternalLink } from 'lucide-react';

export const metadata = {
  title: 'আমার এনরোল করা কোর্সসমূহ | Diploma Hunters',
};

export const dynamic = 'force-dynamic';

export default async function EnrolledCoursesPage() {
  const user = await requireUserPage();

  const [enrollments, certificates] = await Promise.all([
    prisma.enrollment.findMany({
      where: { userId: user.id },
      include: {
        course: {
          include: {
            modules: {
              include: {
                lessons: { select: { id: true } },
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.certificate.findMany({
      where: { userId: user.id },
      select: {
        id: true,
        certificateNo: true,
        courseId: true,
      },
    }),
  ]);

  const certMap = new Map(certificates.map(c => [c.courseId, c]));

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            href="/dashboard"
            className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 mb-2 transition-colors touch-manipulation"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> ড্যাশবোর্ডে ফিরুন
          </Link>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white">
            আমার এনরোল করা কোর্সসমূহ ({enrollments.length})
          </h1>
          <p className="text-xs sm:text-sm text-white/60 mt-0.5">
            যেসব কোর্সে আপনি ভর্তি আছেন এবং আপনার বর্তমান লার্নিং অগ্রগতি।
          </p>
        </div>

        <Link
          href="/courses"
          className="min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#D97706] text-gray-950 rounded-xl text-xs sm:text-sm font-extrabold shadow-md shadow-amber-500/20 transition-all self-start sm:self-auto touch-manipulation active:scale-[0.98]"
        >
          নতুন কোর্স ব্রাউজ করুন
        </Link>
      </div>

      {enrollments.length === 0 ? (
        <div className="bg-[#0E0E14] border border-dashed border-white/10 rounded-2xl md:rounded-3xl p-8 sm:p-12 text-center flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 mb-4">
            <BookOpen className="w-8 h-8" />
          </div>
          <h3 className="font-bold text-lg text-white mb-2">
            আপনি এখনো কোনো কোর্সে এনরোল করেননি
          </h3>
          <p className="text-xs sm:text-sm text-white/60 max-w-md mb-6">
            ডিপ্লোমা ইন ইঞ্জিনিয়ারিংয়ের প্রয়োজনীয় যেকোনো বিষয়ের কোর্সে এখনই ভর্তি হয়ে পড়াশোনা শুরু করুন।
          </p>
          <Link
            href="/courses"
            className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#D97706] text-gray-950 font-extrabold rounded-xl text-xs sm:text-sm shadow-md shadow-amber-500/20 transition-all touch-manipulation active:scale-[0.98]"
          >
            কোর্সগুলো দেখুন
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {enrollments.map((enr) => {
            const totalLessons = enr.course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
            const isCompleted = enr.completedAt !== null || enr.progressPercent === 100;
            const cert = certMap.get(enr.courseId);

            return (
              <div
                key={enr.id}
                className="bg-[#0E0E14] border border-white/[0.08] hover:border-amber-500/40 rounded-2xl md:rounded-3xl overflow-hidden shadow-sm flex flex-col group transition-all"
              >
                <div className="aspect-video bg-[#14141E] relative overflow-hidden border-b border-white/[0.08]">
                  {enr.course.thumbnailUrl ? (
                    <img
                      src={enr.course.thumbnailUrl}
                      alt={enr.course.title}
                      className="w-full h-full object-cover md:group-hover:scale-105 transition-transform duration-300 opacity-90"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/40 font-bold text-sm">
                      {enr.course.title}
                    </div>
                  )}
                  {isCompleted && (
                    <div className="absolute top-3 right-3 bg-emerald-600/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-xs border border-emerald-400/30">
                      <CheckCircle2 className="w-3.5 h-3.5" /> ১০০% সম্পন্ন
                    </div>
                  )}
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider mb-1">
                    {enr.course.instructorName}
                  </span>
                  <h3 className="font-bold text-base text-white line-clamp-2 mb-4 leading-snug group-hover:text-amber-400 transition-colors">
                    {enr.course.title}
                  </h3>

                  <div className="mt-auto space-y-3">
                    <div>
                      <div className="flex items-center justify-between text-xs text-white/60 mb-1.5 font-english">
                        <span>অগ্রগতি ({enr.progressPercent}%)</span>
                        <span>{totalLessons} টি লেসন</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full transition-all duration-500"
                          style={{ width: `${enr.progressPercent}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-2 pt-1">
                      <Link
                        href={`/learn/${enr.course.slug}`}
                        className="min-h-[44px] w-full bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#D97706] text-gray-950 rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-md shadow-amber-500/20 touch-manipulation"
                      >
                        <PlayCircle className="w-4 h-4" />
                        {isCompleted ? 'পুনরায় ক্লাস দেখুন' : 'ক্লাস চালিয়ে যান'}
                      </Link>

                      {cert && (
                        <Link
                          href={`/verify-certificate/${cert.certificateNo}`}
                          className="min-h-[40px] w-full bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/20 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors touch-manipulation active:scale-[0.98]"
                        >
                          <Award className="w-3.5 h-3.5 text-emerald-400" />
                          <span>সার্টিফিকেট দেখুন ও প্রিন্ট ({cert.certificateNo})</span>
                          <ExternalLink className="w-3 h-3 text-emerald-400" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
