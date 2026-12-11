'use client';

import { useState } from 'react';
import { formatDateTime } from '@/lib/utils';
import { BookOpen, Mail, Phone, Calendar, Search } from 'lucide-react';
import { useDemoStore } from '@/lib/demo-store';
import { toast } from 'sonner';

export default function AdminStudentsPage() {
  const { db, toggleStudentStatus } = useDemoStore();
  const [search, setSearch] = useState('');

  const students = db.users
    .filter((u) => u.type === 'STUDENT')
    .filter((u) => {
      const q = search.toLowerCase();
      return (
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.phone || '').includes(q)
      );
    });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">নিবন্ধিত শিক্ষার্থীবৃন্দ ({students.length})</h1>
          <p className="text-xs sm:text-sm text-white/55 mt-1">
            নতুন রেজিস্ট্রেশন করা সকল শিক্ষার্থী এখানে স্বয়ংক্রিয়ভাবে যুক্ত হয়।
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            placeholder="নাম, ইমেইল বা ফোন দিয়ে খুঁজুন..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/10 bg-[#0E0E14] text-white text-sm focus:outline-none focus:border-amber-400"
          />
        </div>
      </div>

      <div className="bg-[#0E0E14] rounded-2xl border border-white/[0.08] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-white/70">
            <thead className="bg-[#0A121E] border-b border-white/10 text-white/60 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3.5">শিক্ষার্থী</th>
                <th className="px-5 py-3.5">ইমেইল ও ফোন</th>
                <th className="px-5 py-3.5 text-center">কোর্স</th>
                <th className="px-5 py-3.5 text-center">অর্ডার</th>
                <th className="px-5 py-3.5">স্ট্যাটাস</th>
                <th className="px-5 py-3.5">যোগদানের তারিখ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {students.map((student) => {
                const enrCount = db.enrollments.filter((e) => e.userId === student.id && e.status === 'ACTIVE').length;
                const ordCount = db.orders.filter((o) => o.userId === student.id).length;

                return (
                  <tr key={student.id} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 flex items-center justify-center font-bold text-sm shrink-0">
                          {student.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-bold text-white">{student.name}</div>
                          <div className="text-[11px] text-white/40 font-mono">{student.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5 text-xs text-white/85">
                        <Mail className="w-3.5 h-3.5 text-amber-400" /> {student.email}
                      </div>
                      {student.phone && (
                        <div className="flex items-center gap-1.5 text-xs text-white/50 mt-1 font-mono">
                          <Phone className="w-3.5 h-3.5 text-white/40" /> {student.phone}
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-4 text-center">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-500/15 text-blue-300 border border-blue-500/25">
                        <BookOpen className="w-3 h-3" /> {enrCount}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-center font-bold text-white">{ordCount}</td>
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => {
                          toggleStudentStatus(student.id);
                          toast.info('শিক্ষার্থীর স্ট্যাটাস আপডেট করা হয়েছে');
                        }}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                          student.status === 'ACTIVE'
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                        }`}
                      >
                        {student.status === 'ACTIVE' ? 'সক্রিয়' : 'স্থগিত'}
                      </button>
                    </td>
                    <td className="px-5 py-4 text-xs text-white/50">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-white/40" />
                        {formatDateTime(student.createdAt)}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
