'use client';

import Link from 'next/link';
import { BookOpen, Award, Clock, Sparkles, ArrowRight, ExternalLink, CreditCard } from 'lucide-react';
import { useDemoStore } from '@/lib/demo-store';
import { formatBDT, formatDateTime } from '@/lib/utils';

export default function DashboardPage() {
  const { db, currentUser } = useDemoStore();
  if (!currentUser) return null;

  const enrollments = db.enrollments
    .filter((e) => e.userId === currentUser.id && e.status === 'ACTIVE')
    .map((e) => ({
      ...e,
      course: db.courses.find((c) => c.id === e.courseId),
    }))
    .filter((e) => Boolean(e.course));

  const certificates = db.certificates.filter((c) => c.userId === currentUser.id && c.status === 'VALID');
  const myOrders = db.orders
    .filter((o) => o.userId === currentUser.id)
    .map((o) => ({
      ...o,
      course: db.courses.find((c) => c.id === o.courseId),
    }));

  const certMap = new Map(certificates.map((c) => [c.courseId, c]));
  const completedCount = enrollments.filter((e) => e.completedAt !== null || e.progressPercent === 100).length;

  return (
    <div className="flex flex-col gap-6 md:gap-8 py-2">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>শিক্ষার্থী পোর্টাল • লোকাল সিঙ্ক সক্রিয়</span>
          </div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white">
            স্বাগতম, {currentUser.name}!
          </h1>
          <p className="text-white/60 text-xs sm:text-sm mt-1">
            আপনার এনরোল করা কোর্স, অর্ডার স্ট্যাটাস এবং সার্টিফিকেট এক নজরে।
          </p>
        </div>
        <Link
          href="/courses"
          className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#D97706] text-gray-950 rounded-xl text-xs sm:text-sm font-extrabold shadow-md shadow-amber-500/20 transition-all self-start sm:self-auto"
        >
          নতুন কোর্স খুঁজুন
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="bg-[#0E0E14] p-5 rounded-2xl border border-white/[0.08] flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center text-blue-400 shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white/50">এনরোল করা কোর্স</p>
            <p className="text-xl sm:text-2xl font-black text-white mt-0.5 font-english">{enrollments.length}</p>
          </div>
        </div>
        <div className="bg-[#0E0E14] p-5 rounded-2xl border border-white/[0.08] flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400 shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white/50">সম্পন্ন কোর্স</p>
            <p className="text-xl sm:text-2xl font-black text-white mt-0.5 font-english">{completedCount}</p>
          </div>
        </div>
        <div className="bg-[#0E0E14] p-5 rounded-2xl border border-white/[0.08] flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center text-amber-400 shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white/50">অর্জিত সার্টিফিকেট</p>
            <p className="text-xl sm:text-2xl font-black text-white mt-0.5 font-english">{certificates.length}</p>
          </div>
        </div>
      </div>

      {/* Earned Certificates */}
      {certificates.length > 0 && (
        <div className="bg-gradient-to-r from-emerald-950/30 to-[#0E0E14] rounded-2xl md:rounded-3xl border border-emerald-500/20 p-5 sm:p-7">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-emerald-400" />
            <h2 className="text-base sm:text-lg font-bold text-white">আমার সার্টিফিকেটসমূহ ({certificates.length})</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {certificates.map((cert) => (
              <div key={cert.id} className="p-4 rounded-xl bg-[#14141E] border border-white/[0.08] flex flex-col justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold text-emerald-400 font-english uppercase tracking-wider">
                    {cert.certificateNo}
                  </span>
                  <h3 className="text-sm font-bold text-white line-clamp-1 mt-0.5">{cert.courseTitle}</h3>
                </div>
                <Link
                  href={`/verify-certificate/${cert.certificateNo}`}
                  className="min-h-[38px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/20 text-xs font-bold transition-colors"
                >
                  <span>সার্টিফিকেট দেখুন ও প্রিন্ট</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Enrolled Courses */}
      <div className="bg-[#0E0E14] rounded-2xl md:rounded-3xl border border-white/[0.08] p-5 sm:p-7 md:p-8">
        <h2 className="text-lg sm:text-xl font-bold text-white mb-6">আমার কোর্সসমূহ</h2>

        {enrollments.length === 0 ? (
          <div className="text-center py-12 flex flex-col items-center">
            <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-4 text-white/40">
              <BookOpen className="w-8 h-8" />
            </div>
            <p className="text-white/60 mb-5 text-xs sm:text-sm">আপনি এখনো কোনো কোর্সে ভর্তি হননি।</p>
            <Link
              href="/courses"
              className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] text-gray-950 font-extrabold rounded-xl shadow-md text-xs sm:text-sm"
            >
              কোর্সসমূহ ব্রাউজ করুন
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {enrollments.map((enrollment) => {
              const course = enrollment.course!;
              const cert = certMap.get(enrollment.courseId);
              const isDone = enrollment.completedAt !== null || enrollment.progressPercent === 100;

              return (
                <div
                  key={enrollment.id}
                  className="flex flex-col sm:flex-row gap-4 p-4 rounded-xl border border-white/[0.08] hover:border-amber-500/40 transition-colors bg-[#14141E]"
                >
                  <div className="w-full sm:w-32 aspect-video sm:aspect-square bg-[#0E0E14] rounded-lg overflow-hidden shrink-0 border border-white/10">
                    {course.thumbnailUrl ? (
                      <img src={course.thumbnailUrl} alt={course.title} className="w-full h-full object-cover" loading="lazy" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white/40 text-xs font-semibold p-2 text-center">
                        {course.title}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col flex-1">
                    <h3 className="font-bold text-white line-clamp-2 mb-2 text-sm sm:text-base leading-snug">
                      {course.title}
                    </h3>
                    <div className="mt-auto">
                      <div className="flex items-center justify-between text-xs text-white/60 mb-1.5 font-english">
                        <span>{enrollment.progressPercent}% সম্পন্ন</span>
                        {isDone && <span className="text-emerald-400 font-bold text-[11px]">১০০% সম্পন্ন</span>}
                      </div>
                      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full"
                          style={{ width: `${enrollment.progressPercent}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between gap-2 mt-3 pt-1">
                        <Link
                          href={`/learn/${course.slug}`}
                          className="min-h-[38px] inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-400 hover:text-amber-300"
                        >
                          <span>{isDone ? 'পুনরায় দেখুন' : 'ক্লাস শুরু করুন'}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>

                        {cert && (
                          <Link
                            href={`/verify-certificate/${cert.certificateNo}`}
                            className="min-h-[34px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 text-[11px] font-bold"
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

      {/* Live Order & Payment History */}
      {myOrders.length > 0 && (
        <div className="bg-[#0E0E14] rounded-2xl md:rounded-3xl border border-white/[0.08] p-5 sm:p-7">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard className="w-5 h-5 text-amber-400" />
            <h2 className="text-base sm:text-lg font-bold text-white">আমার পেমেন্ট ও অর্ডার হিস্ট্রি</h2>
          </div>
          <div className="space-y-3">
            {myOrders.map((ord) => (
              <div
                key={ord.id}
                className="p-4 rounded-xl bg-[#14141E] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="font-bold text-sm text-white">{ord.course?.title || 'কোর্স'}</p>
                  <p className="text-xs text-white/50 mt-0.5 font-mono">
                    {ord.orderNumber} • TrxID: {ord.transactionId} • {formatDateTime(ord.createdAt)}
                  </p>
                  {ord.status === 'PENDING' && (
                    <p className="text-[11px] text-amber-300/90 mt-1">
                      অ্যাডমিন প্যানেল → পেমেন্ট থেকে অ্যাপ্রুভ করলেই এই কোর্সটি সাথে সাথে উপরে যুক্ত হবে!
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                  <span className="font-bold text-sm text-white font-english">{formatBDT(ord.finalAmount)}</span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      ord.status === 'APPROVED'
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                        : ord.status === 'PENDING'
                        ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                        : 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                    }`}
                  >
                    {ord.status === 'APPROVED' ? 'অনুমোদিত' : ord.status === 'PENDING' ? 'অপেক্ষমাণ' : 'বাতিল'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
