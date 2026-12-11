'use client';

import { useState } from 'react';
import { GraduationCap, Plus, Trash2, Search, X, Award } from 'lucide-react';
import { toast } from 'sonner';
import { formatDateTime } from '@/lib/utils';
import { useDemoStore } from '@/lib/demo-store';

export default function AdminEnrollmentsPage() {
  const { db, manualEnroll, markEnrollmentComplete, removeEnrollment } = useDemoStore();
  const students = db.users.filter((u) => u.type === 'STUDENT');

  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(students[0]?.id || '');
  const [selectedCourse, setSelectedCourse] = useState(db.courses[0]?.id || '');
  const [note, setNote] = useState('');

  const enriched = db.enrollments
    .map((e) => ({
      ...e,
      user: db.users.find((u) => u.id === e.userId),
      course: db.courses.find((c) => c.id === e.courseId),
    }))
    .filter((e) => e.user && e.course)
    .filter((e) => {
      const q = search.toLowerCase();
      return (
        e.user!.name.toLowerCase().includes(q) ||
        e.user!.email.toLowerCase().includes(q) ||
        e.course!.title.toLowerCase().includes(q)
      );
    });

  const handleManualEnroll = (e: React.FormEvent) => {
    e.preventDefault();
    const res = manualEnroll(selectedStudent, selectedCourse, note);
    if (!res.ok) {
      toast.error(res.error || 'এনরোল করা যায়নি');
      return;
    }
    toast.success('শিক্ষার্থী সফলভাবে কোর্সে যুক্ত ও সিঙ্ক হয়েছে!');
    setIsModalOpen(false);
    setNote('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-amber-400" />
            কোর্স এনরোলমেন্ট ম্যানেজমেন্ট
          </h1>
          <p className="text-xs sm:text-sm text-white/55 mt-1">
            শিক্ষার্থীদের ম্যানুয়ালি কোর্সে যুক্ত করুন, প্রগ্রেস দেখুন ও ১০০% সম্পন্ন করে সার্টিফিকেট ইস্যু করুন।
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSelectedStudent(students[0]?.id || '');
            setSelectedCourse(db.courses[0]?.id || '');
            setIsModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] text-gray-950 font-extrabold rounded-xl text-xs sm:text-sm shadow-sm cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> ম্যানুয়াল এনরোলমেন্ট
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
        <input
          type="text"
          placeholder="শিক্ষার্থী বা কোর্সের নাম দিয়ে খুঁজুন..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/10 bg-[#0E0E14] text-white text-sm focus:outline-none focus:border-amber-400"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="bg-[#0E0E14] rounded-2xl border border-white/[0.08] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-white/70">
            <thead className="bg-[#0A121E] border-b border-white/10 text-white/60 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3.5">শিক্ষার্থী</th>
                <th className="px-5 py-3.5">কোর্স</th>
                <th className="px-5 py-3.5">উৎস</th>
                <th className="px-5 py-3.5">প্রগ্রেস</th>
                <th className="px-5 py-3.5">তারিখ</th>
                <th className="px-5 py-3.5 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {enriched.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-white/50">
                    কোনো এনরোলমেন্ট রেকর্ড পাওয়া যায়নি।
                  </td>
                </tr>
              ) : (
                enriched.map((item) => (
                  <tr key={item.id} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-4">
                      <div className="font-bold text-white">{item.user!.name}</div>
                      <div className="text-xs text-white/45">{item.user!.email}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-medium text-white line-clamp-1">{item.course!.title}</div>
                      <div className="text-[11px] text-amber-400/80 font-mono">{item.course!.slug}</div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/25">
                        {item.source}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-white/10 h-2 rounded-full overflow-hidden">
                          <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${item.progressPercent}%` }} />
                        </div>
                        <span className="text-xs font-bold text-white">{item.progressPercent}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs text-white/50">{formatDateTime(item.createdAt)}</td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {item.progressPercent < 100 && (
                          <button
                            type="button"
                            onClick={() => {
                              markEnrollmentComplete(item.id);
                              toast.success('১০০% সম্পন্ন মার্ক করা হয়েছে ও সার্টিফিকেট ইস্যু হয়েছে!');
                            }}
                            className="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Award className="w-3.5 h-3.5" /> ১০০% ও সার্টিফিকেট
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            if (!confirm('এনরোলমেন্ট মুছে ফেলতে চান?')) return;
                            removeEnrollment(item.id);
                            toast.info('এনরোলমেন্ট মুছে ফেলা হয়েছে');
                          }}
                          className="p-1.5 text-rose-400 hover:bg-rose-500/15 rounded-lg cursor-pointer"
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

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="bg-[#0E0E14] rounded-3xl max-w-md w-full p-6 shadow-2xl border border-white/15">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
              <h3 className="font-bold text-lg text-white">ম্যানুয়াল শিক্ষার্থী এনরোলমেন্ট</h3>
              <button type="button" onClick={() => setIsModalOpen(false)} className="p-1 text-white/50 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleManualEnroll} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-white/75 mb-1">শিক্ষার্থী নির্বাচন করুন *</label>
                <select
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm"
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
                <label className="block text-xs font-semibold text-white/75 mb-1">কোর্স নির্বাচন করুন *</label>
                <select
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm"
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                >
                  {db.courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/75 mb-1">অ্যাডমিন নোট (ঐচ্ছিক)</label>
                <input
                  type="text"
                  placeholder="যেমন: স্কলারশিপ ব্যাচ"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-xl text-xs text-white/60 hover:bg-white/10 cursor-pointer">
                  বাতিল
                </button>
                <button type="submit" className="px-5 py-2.5 bg-amber-500 text-gray-950 font-extrabold rounded-xl text-xs cursor-pointer">
                  এনরোল নিশ্চিত করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
