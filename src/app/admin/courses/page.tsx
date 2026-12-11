'use client';

import Link from 'next/link';
import { Plus, Edit, Trash2, Eye, EyeOff, Star } from 'lucide-react';
import { formatBDT } from '@/lib/utils';
import { useDemoStore } from '@/lib/demo-store';
import { toast } from 'sonner';

export default function AdminCoursesPage() {
  const { db, deleteCourse, toggleCoursePublish, toggleCourseFeatured } = useDemoStore();

  const handleDelete = (id: string, title: string) => {
    if (!confirm(`আপনি কি "${title}" কোর্সটি মুছে ফেলতে চান?`)) return;
    deleteCourse(id);
    toast.success('কোর্সটি মুছে ফেলা হয়েছে এবং ওয়েবসাইটে সিঙ্ক হয়েছে!');
  };

  return (
    <div className="bg-[#0E0E14] rounded-2xl border border-white/[0.08] overflow-hidden flex flex-col">
      <div className="p-5 sm:p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#12121A]">
        <div>
          <h2 className="text-xl font-bold text-white">কোর্স ম্যানেজমেন্ট ({db.courses.length})</h2>
          <p className="text-xs text-white/55 mt-0.5">
            কোর্স তৈরি, সম্পাদনা, পাবলিশ বা ড্রাফট করুন — পরিবর্তন তাৎক্ষণিক হোমপেজে সিঙ্ক হবে।
          </p>
        </div>
        <Link
          href="/admin/courses/new"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] text-gray-950 text-xs sm:text-sm font-extrabold rounded-xl shadow-sm self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          নতুন কোর্স তৈরি করুন
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-white/70">
          <thead className="bg-[#0A121E] border-b border-white/10 text-white/60 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-5 py-3.5 font-semibold">কোর্স</th>
              <th className="px-5 py-3.5 font-semibold">ক্যাটাগরি</th>
              <th className="px-5 py-3.5 font-semibold">মূল্য</th>
              <th className="px-5 py-3.5 font-semibold">লেকচার</th>
              <th className="px-5 py-3.5 font-semibold">স্ট্যাটাস</th>
              <th className="px-5 py-3.5 font-semibold text-right">অ্যাকশন</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {db.courses.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-white/50">
                  কোনো কোর্স নেই। নতুন কোর্স তৈরি করুন।
                </td>
              </tr>
            ) : (
              db.courses.map((course) => {
                const cat = db.categories.find((c) => c.id === course.categoryId);
                const lessonCount = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
                return (
                  <tr key={course.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={course.thumbnailUrl || '/logo.jpg'}
                          alt=""
                          className="w-14 h-9 rounded-lg object-cover border border-white/10 shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="font-bold text-white line-clamp-1">{course.title}</div>
                          <div className="text-[11px] text-white/40 font-mono">{course.slug}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex px-2.5 py-0.5 rounded-lg text-xs bg-white/5 border border-white/10 text-white/80">
                        {cat?.name || 'সাধারণ'}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-bold text-white font-english">
                      {course.discountPrice !== null && course.discountPrice < course.price ? (
                        <div>
                          <span>{course.discountPrice === 0 ? 'ফ্রি' : formatBDT(course.discountPrice)}</span>
                          <span className="text-[11px] text-white/40 line-through ml-1.5">{formatBDT(course.price)}</span>
                        </div>
                      ) : course.price === 0 ? (
                        <span className="text-emerald-400">ফ্রি</span>
                      ) : (
                        formatBDT(course.price)
                      )}
                    </td>
                    <td className="px-5 py-4 text-xs">
                      {course.modules.length} মডিউল • {lessonCount} ক্লাস
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            toggleCoursePublish(course.id);
                            toast.success(course.isPublished ? 'কোর্সটি ড্রাফট করা হয়েছে' : 'কোর্সটি পাবলিশ করা হয়েছে');
                          }}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                            course.isPublished
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                              : 'bg-white/5 text-white/50 border border-white/10'
                          }`}
                        >
                          {course.isPublished ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                          {course.isPublished ? 'পাবলিশড' : 'ড্রাফট'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            toggleCourseFeatured(course.id);
                            toast.info(course.isFeatured ? 'ফিচার্ড সরানো হয়েছে' : 'ফিচার্ড করা হয়েছে');
                          }}
                          title="ফিচার্ড টগল"
                          className={`p-1.5 rounded-lg border cursor-pointer ${
                            course.isFeatured
                              ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                              : 'bg-white/5 text-white/30 border-white/10 hover:text-white/70'
                          }`}
                        >
                          <Star className={`w-3.5 h-3.5 ${course.isFeatured ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/admin/courses/${course.id}`}
                          className="p-2 text-amber-400 hover:bg-amber-500/15 rounded-lg transition-colors"
                          title="সম্পাদনা করুন"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(course.id, course.title)}
                          className="p-2 text-rose-400 hover:bg-rose-500/15 rounded-lg transition-colors cursor-pointer"
                          title="মুছে ফেলুন"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
