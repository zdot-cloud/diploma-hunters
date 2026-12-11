'use client';

import { MessageSquare, Star, CheckCircle2, XCircle, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useDemoStore } from '@/lib/demo-store';

export default function AdminReviewsPage() {
  const { db, updateReviewStatus, deleteReview } = useDemoStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-amber-400" />
          শিক্ষার্থী রিভিউ মডারেশন ({db.reviews.length})
        </h1>
        <p className="text-xs sm:text-sm text-white/55 mt-1">
          কোর্স পেজের রিভিউ অনুমোদন, লুকানো বা মুছে ফেলুন।
        </p>
      </div>

      <div className="space-y-3">
        {db.reviews.length === 0 ? (
          <div className="bg-[#0E0E14] rounded-2xl border border-white/[0.08] p-10 text-center text-white/50 text-sm">
            কোনো রিভিউ নেই।
          </div>
        ) : (
          db.reviews.map((rev) => {
            const course = db.courses.find((c) => c.id === rev.courseId);
            return (
              <div
                key={rev.id}
                className="p-5 bg-[#0E0E14] border border-white/[0.08] rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-white text-sm">{rev.userName}</span>
                    <span className="text-xs text-amber-400 font-semibold">• {course?.title || 'কোর্স'}</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        rev.status === 'APPROVED'
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                          : 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                      }`}
                    >
                      {rev.status === 'APPROVED' ? 'প্রকাশিত' : 'লুকানো'}
                    </span>
                  </div>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed">{rev.comment}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {rev.status !== 'APPROVED' ? (
                    <button
                      type="button"
                      onClick={() => {
                        updateReviewStatus(rev.id, 'APPROVED');
                        toast.success('রিভিউ প্রকাশিত হয়েছে');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> প্রকাশ করুন
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        updateReviewStatus(rev.id, 'REJECTED');
                        toast.info('রিভিউ লুকানো হয়েছে');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" /> লুকান
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      deleteReview(rev.id);
                      toast.success('রিভিউ মুছে ফেলা হয়েছে');
                    }}
                    className="p-2 text-rose-400 hover:bg-rose-500/15 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
