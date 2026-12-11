'use client';

import { useState } from 'react';
import { Megaphone, Plus, Trash2, AlertCircle, X } from 'lucide-react';
import { toast } from 'sonner';
import { useDemoStore } from '@/lib/demo-store';
import type { DemoNotice } from '@/lib/demo-seed';

const CATEGORY_LABELS: Record<DemoNotice['category'], string> = {
  routine: 'পরীক্ষার রুটিন',
  formfill: 'ফরম পূরণ',
  result: 'রেজাল্ট সংক্রান্ত',
  academic: 'একাডেমিক',
};

export default function AdminNoticesPage() {
  const { db, saveNotice, deleteNotice } = useDemoStore();
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<DemoNotice['category']>('routine');
  const [refNo, setRefNo] = useState('BTEB/NOTICE/2026/101');
  const [summary, setSummary] = useState('');
  const [isUrgent, setIsUrgent] = useState(false);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    saveNotice({
      title: title.trim(),
      category,
      categoryLabel: CATEGORY_LABELS[category],
      date: new Date().toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' }),
      isUrgent,
      summary: summary.trim(),
      downloadUrl: 'https://bteb.gov.bd/site/notices',
      refNo: refNo.trim() || 'BTEB/2026',
    });
    toast.success('নতুন নোটিশ প্রকাশিত হয়েছে ও /notices পেজে সিঙ্ক হয়েছে!');
    setTitle('');
    setSummary('');
    setIsUrgent(false);
    setIsAdding(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-amber-400" />
            পলিটেকনিক নোটিশ বোর্ড ম্যানেজার
          </h1>
          <p className="text-xs sm:text-sm text-white/55 mt-1">
            এখানে নতুন নোটিশ যুক্ত করলে শিক্ষার্থীদের নোটিশ বোর্ড পেজে সাথে সাথে প্রদর্শিত হবে।
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAdding(!isAdding)}
          className="px-4 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] text-gray-950 font-extrabold rounded-xl text-xs sm:text-sm flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          {isAdding ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {isAdding ? 'বাতিল' : 'নতুন নোটিশ প্রকাশ'}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleAdd} className="p-5 bg-[#0E0E14] border border-amber-500/30 rounded-2xl space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-white/75 mb-1">নোটিশের শিরোনাম *</label>
              <input
                type="text"
                required
                placeholder="যেমন: ১ম ও ৩য় পর্বের পরীক্ষার সংশোধিত রুটিন প্রকাশিত"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/75 mb-1">ক্যাটাগরি</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as DemoNotice['category'])}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm"
              >
                <option value="routine">পরীক্ষার রুটিন</option>
                <option value="formfill">ফরম পূরণ</option>
                <option value="result">রেজাল্ট সংক্রান্ত</option>
                <option value="academic">একাডেমিক</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-white/75 mb-1">স্মারক নম্বর</label>
              <input
                type="text"
                value={refNo}
                onChange={(e) => setRefNo(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm font-mono"
              />
            </div>
            <div className="md:col-span-2 flex items-end pb-2">
              <label className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isUrgent}
                  onChange={(e) => setIsUrgent(e.target.checked)}
                  className="w-4 h-4 accent-amber-500"
                />
                জরুরি বিজ্ঞপ্তি হিসেবে হাইলাইট করুন
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-white/75 mb-1">বিস্তারিত বিবরণ *</label>
            <textarea
              rows={3}
              required
              placeholder="নোটিশের বিস্তারিত তথ্য লিখুন..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm"
            />
          </div>

          <div className="flex justify-end">
            <button type="submit" className="px-5 py-2 bg-amber-500 text-gray-950 font-extrabold text-xs rounded-xl cursor-pointer">
              নোটিশ প্রকাশ করুন
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {db.notices.map((n) => (
          <div key={n.id} className="p-4 sm:p-5 bg-[#0E0E14] border border-white/[0.08] rounded-2xl flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/25">
                  {n.categoryLabel}
                </span>
                {n.isUrgent && (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/25 inline-flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> জরুরি
                  </span>
                )}
                <span className="text-xs text-white/45">{n.date} • {n.refNo}</span>
              </div>
              <h3 className="font-bold text-white text-sm sm:text-base">{n.title}</h3>
              <p className="text-xs text-white/60 line-clamp-2">{n.summary}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                deleteNotice(n.id);
                toast.success('নোটিশ মুছে ফেলা হয়েছে');
              }}
              className="p-2 text-rose-400 hover:bg-rose-500/15 rounded-lg shrink-0 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
