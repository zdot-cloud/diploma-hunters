import Link from 'next/link';
import { prisma } from '@/lib/db';
import { requireUserPage } from '@/lib/auth';
import { BookOpen, Award, Clock, Sparkles, ArrowRight, ExternalLink } from 'lucide-react';

export const metadata = {
  title: 'Student Dashboard | Diploma Hunters',
};

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const user = await requireUserPage();

  const [enrollments, certificates] = await Promise.all([
    prisma.enrollment.findMany({
      where: { userId: user.id },
      include: {
        course: true,
      },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.certificate.findMany({
      where: { userId: user.id },
      select: {
        id: true,
        certificateNo: true,
        courseId: true,
        courseTitle: true,
        issuedAt: true,
      },
      orderBy: { issuedAt: 'desc' },
    }),
  ]);

  const certMap = new Map(certificates.map(c => [c.courseId, c]));
  const completedCount = enrollments.filter(e => e.completedAt !== null || e.progressPercent === 100).length;

  return (
    <div className="flex flex-col gap-6 md:gap-8 max-w-6xl mx-auto py-2">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>শিক্ষার্থী পোর্টাল</span>
          </div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white">
            স্বাগতম, {user.name}!
          </h1>
          <p className="text-white/60 text-xs sm:text-sm mt-1">
            আপনার লার্নিং ড্যাশবোর্ড এবং রানিং কোর্সসমূহ।
          </p>
        </div>
        <Link
          href="/courses"
          className="min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#D97706] text-gray-950 rounded-xl text-xs sm:text-sm font-extrabold shadow-md shadow-amber-500/20 transition-all self-start sm:self-auto touch-manipulation active:scale-[0.98]"
        >
          নতুন কোর্স খুঁজুন
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="bg-[#0E0E14] p-5 rounded-2xl border border-white/[0.08] shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center text-blue-400 shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white/50 uppercase tracking-wider">এনরোল করা কোর্স</p>
            <p className="text-xl sm:text-2xl font-black text-white mt-0.5 font-english">{enrollments.length}</p>
          </div>
        </div>
        <div className="bg-[#0E0E14] p-5 rounded-2xl border border-white/[0.08] shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400 shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white/50 uppercase tracking-wider">সম্পন্ন কোর্স</p>
            <p className="text-xl sm:text-2xl font-black text-white mt-0.5 font-english">{completedCount}</p>
          </div>
        </div>
        <div className="bg-[#0E0E14] p-5 rounded-2xl border border-white/[0.08] shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center text-amber-400 shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white/50 uppercase tracking-wider">অর্জিত সার্টিফিকেট</p>
            <p className="text-xl sm:text-2xl font-black text-white mt-0.5 font-english">{certificates.length}</p>
          </div>
        </div>
      </div>

      {/* Earned Certificates Section */}
      {certificates.length > 0 && (
        <div className="bg-gradient-to-r from-emerald-950/30 to-[#0E0E14] rounded-2xl md:rounded-3xl border border-emerald-500/20 p-5 sm:p-7 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-400" />
              <h2 className="text-base sm:text-lg font-bold text-white">আমার সার্টিফিকেটসমূহ ({certificates.length})</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {certificates.map(cert => (
              <div key={cert.id} className="p-4 rounded-xl bg-[#14141E] border border-white/[0.08] flex flex-col justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold text-emerald-400 font-english uppercase tracking-wider">
                    {cert.certificateNo}
                  </span>
                  <h3 className="text-sm font-bold text-white line-clamp-1 mt-0.5">
                    {cert.courseTitle}
                  </h3>
                </div>
                <Link
                  href={`/verify-certificate/${cert.certificateNo}`}
                  className="min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/20 text-xs font-bold transition-colors touch-manipulation active:scale-[0.98]"
                >
                  <span>সার্টিফিকেট দেখুন ও প্রিন্ট</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Courses List */}
      <div className="bg-[#0E0E14] rounded-2xl md:rounded-3xl border border-white/[0.08] shadow-sm p-5 sm:p-7 md:p-8">
        <h2 className="text-lg sm:text-xl font-bold text-white mb-6">আমার কোর্সসমূহ (My Learning)</h2>
        
        {enrollments.length === 0 ? (
          <div className="text-center py-12 flex flex-col items-center">
            <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-4 text-white/40">
              <BookOpen className="w-8 h-8" />
            </div>
            <p className="text-white/60 mb-5 text-xs sm:text-sm">আপনি এখনো কোনো কোর্সে ভর্তি হননি।</p>
            <Link 
              href="/courses" 
              className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#D97706] text-gray-950 font-extrabold rounded-xl shadow-md shadow-amber-500/20 text-xs sm:text-sm active:scale-[0.98] transition-all touch-manipulation"
            >
              কোর্সসমূহ ব্রাউজ করুন
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {enrollments.map((enrollment) => {
              const cert = certMap.get(enrollment.courseId);
              const isDone = enrollment.completedAt !== null || enrollment.progressPercent === 100;

              return (
                <div key={enrollment.id} className="flex flex-col sm:flex-row gap-4 p-4 rounded-xl border border-white/[0.08] hover:border-amber-500/40 transition-colors bg-[#14141E]">
                  <div className="w-full sm:w-32 aspect-video sm:aspect-square bg-[#0E0E14] rounded-lg overflow-hidden shrink-0 border border-white/10">
                    {enrollment.course.thumbnailUrl ? (
                      <img 
                        src={enrollment.course.thumbnailUrl} 
                        alt={enrollment.course.title} 
                        className="w-full h-full object-cover" 
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white/40 text-xs font-semibold p-2 text-center">
                        {enrollment.course.title}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col flex-1">
                    <h3 className="font-bold text-white line-clamp-2 mb-2 text-sm sm:text-base leading-snug">
                      {enrollment.course.title}
                    </h3>
                    <div className="mt-auto">
                      <div className="flex items-center justify-between text-xs text-white/60 mb-1.5 font-english">
                        <span>{enrollment.progressPercent}% সম্পন্ন</span>
                        {isDone && (
                          <span className="text-emerald-400 font-bold text-[11px]">১০০% সম্পন্ন</span>
                        )}
                      </div>
                      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full" 
                          style={{ width: `${enrollment.progressPercent}%` }} 
                        />
                      </div>
                      
                      <div className="flex items-center justify-between gap-2 mt-3 pt-1">
                        <Link 
                          href={`/learn/${enrollment.course.slug}`}
                          className="min-h-[40px] inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-400 hover:text-amber-300 transition-colors touch-manipulation"
                        >
                          <span>{isDone ? 'পুনরায় দেখুন' : 'ক্লাস শুরু করুন'}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>

                        {cert && (
                          <Link
                            href={`/verify-certificate/${cert.certificateNo}`}
                            className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 text-[11px] font-bold transition-colors touch-manipulation"
                          >
                            <Award className="w-3.5 h-3.5" />
                            <span>সার্টিফিকেট</span>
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
    </div>
  );
}
