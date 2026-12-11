'use client';

import { useState, useMemo } from 'react';
import { Star, MessageSquarePlus } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';
import { useDemoStore } from '@/lib/demo-store';

export function CourseReviewsSection({ courseId }: { courseId: string }) {
  const { db, currentUser, submitReview } = useDemoStore();
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [hoverRating, setHoverRating] = useState(0);

  const reviews = useMemo(
    () => db.reviews.filter((r) => r.courseId === courseId && r.status === 'APPROVED'),
    [db.reviews, courseId]
  );

  const avgRating = useMemo(() => {
    return reviews.length > 0
      ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
      : '5.0';
  }, [reviews]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim() || comment.trim().length < 5) {
      toast.error('অনুগ্রহ করে অন্তত ৫ অক্ষরের রিভিউ লিখুন।');
      return;
    }
    const res = submitReview(courseId, rating, comment);
    if (!res.ok) {
      toast.error(res.error || 'রিভিউ জমা দেওয়া যায়নি');
      return;
    }
    toast.success('আপনার রিভিউটি সফলভাবে যুক্ত হয়েছে!');
    setComment('');
    setShowForm(false);
  };

  return (
    <div className="mb-12 pt-8 border-t border-white/10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            শিক্ষার্থীদের মতামত ও রিভিউ ({reviews.length})
          </h2>
          <div className="flex items-center gap-2 mt-1.5">
            <div className="flex items-center text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < Math.round(Number(avgRating)) ? 'fill-current' : 'text-white/20'}`}
                />
              ))}
            </div>
            <span className="font-bold text-sm text-white">{avgRating} / 5</span>
            <span className="text-xs text-white/50">({reviews.length} টি রিভিউ)</span>
          </div>
        </div>

        {currentUser ? (
          <button
            type="button"
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold text-xs sm:text-sm transition-colors flex items-center gap-2 self-start sm:self-auto cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4" />
            {showForm ? 'বাতিল করুন' : 'রিভিউ দিন'}
          </button>
        ) : (
          <Link
            href="/login"
            className="px-4 py-2 rounded-xl border border-white/15 text-xs font-semibold text-white/80 hover:bg-white/10 transition-colors self-start sm:self-auto"
          >
            লগইন করে রিভিউ দিন
          </Link>
        )}
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 p-5 sm:p-6 rounded-2xl border border-amber-500/30 bg-[#0E0E14] space-y-4"
        >
          <h3 className="font-bold text-base text-white">আপনার অভিজ্ঞতা শেয়ার করুন</h3>

          <div>
            <label className="block text-xs font-semibold text-white/70 mb-1.5">রেটিং নির্বাচন করুন:</label>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  className="p-1 hover:scale-110 transition-transform cursor-pointer"
                >
                  <Star
                    className={`w-6 h-6 ${
                      (hoverRating || rating) >= star ? 'text-amber-400 fill-amber-400' : 'text-white/20'
                    }`}
                  />
                </button>
              ))}
              <span className="text-xs font-bold ml-2 text-amber-300">{rating} তারকা</span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-white/70 mb-1.5">আপনার মতামত লিখুন:</label>
            <textarea
              rows={3}
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="কোর্সের ভিডিও কোয়ালিটি এবং লেকচার কেমন লেগেছে লিখুন..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-white/60 hover:bg-white/10 transition-colors cursor-pointer"
            >
              বাতিল
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold text-xs transition-colors cursor-pointer"
            >
              রিভিউ পোস্ট করুন
            </button>
          </div>
        </form>
      )}

      {reviews.length === 0 ? (
        <div className="p-8 text-center rounded-2xl border border-dashed border-white/10 text-white/50 text-sm">
          এই কোর্সে এখনো কোনো রিভিউ দেওয়া হয়নি। প্রথম রিভিউটি আপনিই দিন!
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((rev) => (
            <div key={rev.id} className="p-5 rounded-2xl border border-white/[0.08] bg-[#0E0E14] space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 font-bold text-xs flex items-center justify-center">
                    {rev.userName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white leading-tight">{rev.userName}</h4>
                    <span className="text-[11px] text-white/45">
                      {new Date(rev.createdAt).toLocaleDateString('bn-BD', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>

              <p className="text-sm text-white/75 leading-relaxed pt-1">{rev.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
