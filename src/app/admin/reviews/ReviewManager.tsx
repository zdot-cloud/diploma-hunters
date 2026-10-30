'use client';

import { useState } from 'react';
import { MessageSquare, Star, CheckCircle, XCircle, Trash2, Home } from 'lucide-react';
import { toast } from 'sonner';
import { formatDateTime } from '@/lib/utils';

interface Review {
  id: string;
  rating: number;
  comment: string;
  status: string;
  showOnHomepage: boolean;
  createdAt: string;
  user: { name: string; email: string };
  course: { title: string; slug: string };
}

export function ReviewManager({ initialReviews }: { initialReviews: Review[] }) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch('/api/admin/reviews', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update review');

      setReviews(reviews.map((r) => (r.id === id ? { ...r, status: newStatus } : r)));
      toast.success(`রিভিউ স্ট্যাটাস: ${newStatus}`);
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleToggleHomepage = async (id: string, current: boolean) => {
    try {
      const res = await fetch('/api/admin/reviews', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, showOnHomepage: !current }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to toggle homepage');

      setReviews(reviews.map((r) => (r.id === id ? { ...r, showOnHomepage: !current } : r)));
      toast.success(`হোমপেজ ফিচার ${!current ? 'যুক্ত' : 'বন্ধ'} করা হয়েছে`);
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('আপনি কি এই রিভিউটি ডিলিট করতে চান?')) return;
    try {
      const res = await fetch(`/api/admin/reviews?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to delete');

      setReviews(reviews.filter((r) => r.id !== id));
      toast.success('রিভিউ মুছে ফেলা হয়েছে');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-brand-600 dark:text-brand-amber" />
            স্টুডেন্ট রিভিউ ও রেটিং মডারেশন
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            শিক্ষার্থীদের দেওয়া কোর্স রিভিউ যাচাই, অনুমোদন ও হোমপেজে ফিচার করুন।
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reviews.length === 0 ? (
          <div className="col-span-full p-12 text-center bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 text-gray-500">
            বর্তমানে কোনো রিভিউ জমা পড়েনি।
          </div>
        ) : (
          reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>

                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                    review.status === 'APPROVED'
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
                      : review.status === 'PENDING'
                      ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400'
                      : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400'
                  }`}>
                    {review.status}
                  </span>
                </div>

                <p className="text-xs font-semibold text-gray-900 dark:text-white mb-1">
                  কোর্স: {review.course.title}
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300 italic mb-4 leading-relaxed">
                  &ldquo;{review.comment}&rdquo;
                </p>

                <div className="text-xs text-gray-400 border-t border-gray-100 dark:border-gray-800 pt-2 mb-4">
                  শিক্ষার্থী: <span className="font-semibold text-gray-700 dark:text-gray-300">{review.user.name}</span> ({review.user.email}) • {formatDateTime(review.createdAt)}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-100 dark:border-gray-800 text-xs">
                <button
                  onClick={() => handleToggleHomepage(review.id, review.showOnHomepage)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                    review.showOnHomepage
                      ? 'bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-amber border border-brand-200 dark:border-brand-800'
                      : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <Home className="w-3.5 h-3.5" />
                  {review.showOnHomepage ? 'হোমপেজে প্রদর্শিত' : 'হোমপেজে যুক্ত করুন'}
                </button>

                <div className="flex items-center gap-1.5">
                  {review.status !== 'APPROVED' && (
                    <button
                      onClick={() => handleUpdateStatus(review.id, 'APPROVED')}
                      className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700"
                    >
                      অনুমোদন
                    </button>
                  )}
                  {review.status !== 'REJECTED' && (
                    <button
                      onClick={() => handleUpdateStatus(review.id, 'REJECTED')}
                      className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 font-bold text-xs hover:bg-rose-100"
                    >
                      প্রত্যাখ্যান
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(review.id)}
                    className="p-1.5 text-gray-400 hover:text-rose-600 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
