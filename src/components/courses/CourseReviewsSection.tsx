'use client';

import { useState, useMemo } from 'react';
import { Star, MessageSquarePlus, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';

interface ReviewItem {
  id: string;
  rating: number;
  comment: string;
  createdAt: string | Date;
  user: {
    name: string;
    avatarUrl?: string | null;
  };
}

interface CourseReviewsSectionProps {
  courseId: string;
  courseTitle: string;
  initialReviews: ReviewItem[];
  user: any | null;
  isEnrolled: boolean;
}

export function CourseReviewsSection({
  courseId,
  courseTitle,
  initialReviews,
  user,
  isEnrolled,
}: CourseReviewsSectionProps) {
  const [reviews, setReviews] = useState<ReviewItem[]>(initialReviews);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim() || comment.trim().length < 5) {
      toast.error('অনুগ্রহ করে অন্তত ৫ অক্ষরের রিভিউ লিখুন।');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId,
          rating,
          comment: comment.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit review');

      toast.success(data.message || 'আপনার রিভিউটি সফলভাবে জমা দেওয়া হয়েছে!');
      setShowForm(false);
      setComment('');

      // If user is admin or review is approved immediately
      if (data.review?.status === 'APPROVED') {
        setReviews([
          {
            id: data.review.id,
            rating: data.review.rating,
            comment: data.review.comment,
            createdAt: new Date(),
            user: { name: user.name, avatarUrl: user.avatarUrl },
          },
          ...reviews,
        ]);
      }
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const avgRating = useMemo(() => {
    return reviews.length > 0
      ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
      : '5.0';
  }, [reviews]);

  return (
    <div className="mb-12 pt-8 border-t border-gray-100 dark:border-gray-800">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            শিক্ষার্থীদের মতামত ও রিভিউ ({reviews.length})
          </h2>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex items-center text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.round(Number(avgRating)) ? 'fill-current' : 'text-gray-300 dark:text-gray-700'
                  }`}
                />
              ))}
            </div>
            <span className="font-bold text-sm text-gray-900 dark:text-white">{avgRating} / 5</span>
            <span className="text-xs text-gray-500">({reviews.length} টি রিভিউ)</span>
          </div>
        </div>

        {user ? (
          <button
            type="button"
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 rounded-xl bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 font-bold text-sm hover:opacity-90 transition-opacity flex items-center gap-2 self-start sm:self-auto shadow-xs"
          >
            <MessageSquarePlus className="w-4 h-4" />
            {showForm ? 'বাতিল করুন' : 'রিভিউ দিন'}
          </button>
        ) : (
          <Link
            href="/login"
            className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors self-start sm:self-auto"
          >
            লগইন করে রিভিউ দিন
          </Link>
        )}
      </div>

      {/* Review Submission Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 p-5 sm:p-6 rounded-2xl border border-brand-200 dark:border-brand-900 bg-brand-50/50 dark:bg-brand-950/20 shadow-xs space-y-4"
        >
          <h3 className="font-bold text-base text-gray-900 dark:text-white">
            আপনার অভিজ্ঞতা শেয়ার করুন
          </h3>

          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
              রেটিং নির্বাচন করুন:
            </label>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  className="p-1 text-gray-300 dark:text-gray-700 hover:scale-110 transition-transform"
                >
                  <Star
                    className={`w-6 h-6 ${
                      (hoverRating || rating) >= star
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-gray-300 dark:text-gray-600'
                    }`}
                  />
                </button>
              ))}
              <span className="text-xs font-bold ml-2 text-gray-700 dark:text-gray-300">
                {rating} তারকা রেটিং
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
              আপনার মতামত লিখুন:
            </label>
            <textarea
              rows={3}
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="কোর্সের ভিডিও কোয়ালিটি, হ্যান্ডনোট এবং লেকচার কেমন লেগেছে বিস্তারিত লিখুন..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              বাতিল
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2 rounded-xl bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 font-bold text-xs hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center gap-2 shadow-xs"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  জমা হচ্ছে...
                </>
              ) : (
                'রিভিউ পোস্ট করুন'
              )}
            </button>
          </div>
        </form>
      )}

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <div className="p-8 text-center rounded-2xl border border-dashed border-gray-200 dark:border-gray-800 text-gray-500 text-sm">
          এই কোর্সে এখনো কোনো রিভিউ দেওয়া হয়নি। প্রথম রিভিউটি আপনিই দিন!
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-950/40 space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-900/60 text-brand-700 dark:text-brand-300 font-bold text-xs flex items-center justify-center">
                    {rev.user.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-900 dark:text-white leading-tight">
                      {rev.user.name}
                    </h4>
                    <span className="text-[11px] text-gray-500 dark:text-gray-400">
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

              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed pt-1">
                {rev.comment}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
