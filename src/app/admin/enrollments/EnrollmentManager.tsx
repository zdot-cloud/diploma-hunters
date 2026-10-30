'use client';

import { useState } from 'react';
import { 
  GraduationCap, 
  Plus, 
  Trash2, 
  CheckCircle, 
  Award, 
  Calendar, 
  Search, 
  BookOpen, 
  X,
  ExternalLink
} from 'lucide-react';
import { toast } from 'sonner';
import { formatDateTime } from '@/lib/utils';
import Link from 'next/link';

interface Enrollment {
  id: string;
  source: string;
  status: string;
  progressPercent: number;
  completedAt: string | null;
  createdAt: string;
  user: { id: string; name: string; email: string };
  course: { id: string; title: string; slug: string; certificateEnabled: boolean };
}

interface StudentOption {
  id: string;
  name: string;
  email: string;
}

interface CourseOption {
  id: string;
  title: string;
}

export function EnrollmentManager({
  initialEnrollments,
  students,
  courses,
}: {
  initialEnrollments: Enrollment[];
  students: StudentOption[];
  courses: CourseOption[];
}) {
  const [enrollments, setEnrollments] = useState<Enrollment[]>(initialEnrollments);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(students[0]?.id || '');
  const [selectedCourse, setSelectedCourse] = useState(courses[0]?.id || '');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  const filtered = enrollments.filter((e) => {
    const q = search.toLowerCase();
    return (
      e.user.name.toLowerCase().includes(q) ||
      e.user.email.toLowerCase().includes(q) ||
      e.course.title.toLowerCase().includes(q)
    );
  });

  const handleManualEnroll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent || !selectedCourse) return;
    setLoading(true);

    try {
      const res = await fetch('/api/admin/enrollments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: selectedStudent,
          courseId: selectedCourse,
          note,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to enroll');

      setEnrollments([data.enrollment, ...enrollments]);
      toast.success('শিক্ষার্থী সফলভাবে কোর্সে যুক্ত হয়েছে!');
      setIsModalOpen(false);
      setNote('');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkComplete = async (id: string) => {
    try {
      const res = await fetch('/api/admin/enrollments', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, markCompleted: true }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to complete');

      setEnrollments(
        enrollments.map((e) =>
          e.id === id ? { ...e, progressPercent: 100, completedAt: new Date().toISOString() } : e
        )
      );
      toast.success('কোর্স ১০০% সম্পন্ন হিসেবে চিহ্নিত করা হয়েছে (সার্টিফিকেট জেনারেট সম্পন্ন)');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleRemove = async (id: string) => {
    if (!confirm('আপনি কি এই শিক্ষার্থীর এনরোলমেন্ট মুছে ফেলতে চান?')) return;

    try {
      const res = await fetch(`/api/admin/enrollments?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to remove');

      setEnrollments(enrollments.filter((e) => e.id !== id));
      toast.success('এনরোলমেন্ট মুছে ফেলা হয়েছে');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-brand-600 dark:text-brand-amber" />
            কোর্স এনরোলমেন্ট ম্যানেজমেন্ট
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            শিক্ষার্থীদের কোর্সে অ্যাক্সেস প্রদান, প্রগ্রেস ট্র্যাক ও সার্টিফিকেট অনুমোদন করুন।
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 font-bold rounded-xl text-sm hover:opacity-90 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          ম্যানুয়াল এনরোলমেন্ট করুন
        </button>
      </div>

      {/* Search Input */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="শিক্ষার্থী বা কোর্সের নাম দিয়ে খুঁজুন..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600 dark:text-gray-400">
            <thead className="bg-gray-50 dark:bg-gray-800/60 border-b border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">শিক্ষার্থী</th>
                <th className="px-6 py-4 font-semibold">কোর্স</th>
                <th className="px-6 py-4 font-semibold">উৎস</th>
                <th className="px-6 py-4 font-semibold">প্রগ্রেস</th>
                <th className="px-6 py-4 font-semibold">এনরোল তারিখ</th>
                <th className="px-6 py-4 font-semibold text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                    কোনো এনরোলমেন্ট রেকর্ড পাওয়া যায়নি।
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-900 dark:text-white">{item.user.name}</div>
                      <div className="text-xs text-gray-400">{item.user.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900 dark:text-white line-clamp-1">{item.course.title}</div>
                      <div className="text-xs text-brand-600 dark:text-brand-amber font-mono">{item.course.slug}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400 uppercase">
                        {item.source}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-gray-100 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
                          <div 
                            className="bg-emerald-500 h-full rounded-full" 
                            style={{ width: `${item.progressPercent}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-gray-800 dark:text-gray-200">
                          {item.progressPercent}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs text-gray-500">
                      {formatDateTime(item.createdAt)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {item.progressPercent < 100 && (
                          <button
                            onClick={() => handleMarkComplete(item.id)}
                            className="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 border border-emerald-200 dark:border-emerald-800"
                            title="১০০% সম্পন্ন মার্ক করুন"
                          >
                            Mark 100%
                          </button>
                        )}
                        <button
                          onClick={() => handleRemove(item.id)}
                          className="p-1.5 text-rose-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/60"
                          title="এনরোলমেন্ট মুছে ফেলুন"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manual Enrollment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-200 dark:border-gray-800">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800 mb-4">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                ম্যানুয়াল শিক্ষার্থী এনরোলমেন্ট
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleManualEnroll} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  শিক্ষার্থী নির্বাচন করুন *
                </label>
                <select
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                  value={selectedStudent}
                  onChange={(e) => setSelectedStudent(e.target.value)}
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.email})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  কোর্স নির্বাচন করুন *
                </label>
                <select
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  অ্যাডমিন নোট (ঐচ্ছিক)
                </label>
                <input
                  type="text"
                  placeholder="যেমন: স্কলারশিপ বা স্পেশাল রেফারাল"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100 dark:border-gray-800 mt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-100"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2.5 bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 font-bold rounded-xl text-sm hover:opacity-90 disabled:opacity-50"
                >
                  {loading ? 'প্রক্রিয়াধীন...' : 'এনরোল নিশ্চিত করুন'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
