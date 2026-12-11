'use client';

import { useState, useMemo } from 'react';
import {
  Search,
  Calendar,
  FileText,
  ExternalLink,
  AlertCircle,
  X,
} from 'lucide-react';
import { useDemoStore } from '@/lib/demo-store';
import type { DemoNotice } from '@/lib/demo-seed';

export function NoticesClient() {
  const { db } = useDemoStore();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedNotice, setSelectedNotice] = useState<DemoNotice | null>(null);

  const categories = [
    { id: 'all', label: 'সকল নোটিশ' },
    { id: 'routine', label: 'পরীক্ষার রুটিন' },
    { id: 'formfill', label: 'ফরম পূরণ' },
    { id: 'result', label: 'রেজাল্ট' },
    { id: 'academic', label: 'একাডেমিক' },
  ];

  const urgentNotice = useMemo(() => db.notices.find((n) => n.isUrgent) || db.notices[0], [db.notices]);

  const filteredNotices = useMemo(() => {
    return db.notices.filter((n) => {
      const matchesCat = activeCategory === 'all' || n.category === activeCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        q === '' ||
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.refNo.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [db.notices, activeCategory, searchQuery]);

  return (
    <div className="w-full flex flex-col gap-6">
      {urgentNotice && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex items-center justify-between gap-3 text-amber-300">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
              <AlertCircle className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-xs sm:text-sm font-semibold">
              <strong className="text-white">জরুরি বিজ্ঞপ্তি:</strong> {urgentNotice.title}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedNotice(urgentNotice)}
            className="text-xs font-bold text-gray-950 bg-amber-400 hover:bg-amber-300 px-3 py-1.5 rounded-lg shrink-0 transition-colors cursor-pointer"
          >
            বিস্তারিত
          </button>
        </div>
      )}

      <div className="bg-[#0A121E] border border-white/10 rounded-2xl p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveCategory(c.id)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all min-h-[40px] cursor-pointer ${
                activeCategory === c.id
                  ? 'bg-amber-500 text-gray-950 shadow-md'
                  : 'bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            id="notices-search-input"
            name="noticesSearch"
            aria-label="নোটিশ খুঁজুন"
            placeholder="নোটিশ খুঁজুন..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-4 bg-[#070D18] border border-white/15 focus:border-amber-400 rounded-xl text-white text-xs sm:text-sm outline-none transition-colors placeholder:text-white/40"
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {filteredNotices.length > 0 ? (
          filteredNotices.map((notice) => (
            <div
              key={notice.id}
              onClick={() => setSelectedNotice(notice)}
              className="bg-[#0A121E] border border-white/10 hover:border-amber-500/40 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all hover:-translate-y-0.5 cursor-pointer group shadow-sm"
            >
              <div className="flex items-start gap-3.5 flex-1">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-amber-500/30">
                  <FileText className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/20">
                      {notice.categoryLabel}
                    </span>
                    {notice.isUrgent && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-500/15 text-red-300 border border-red-500/20 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> জরুরি
                      </span>
                    )}
                    <span className="text-[11px] text-white/40 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {notice.date}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2">
                    {notice.title}
                  </h3>
                  <p className="text-xs text-white/50 line-clamp-1 mt-1 font-mono">
                    স্মারক নম্বর: {notice.refNo}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                <button
                  type="button"
                  className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>বিস্তারিত</span>
                  <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-[#0A121E] border border-white/10 rounded-2xl p-12 text-center text-white/50 text-sm">
            কোনো নোটিশ পাওয়া যায়নি।
          </div>
        )}
      </div>

      {selectedNotice && (
        <div
          onClick={() => setSelectedNotice(null)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0A121E] border border-amber-500/30 rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl relative flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-150"
          >
            <button
              type="button"
              onClick={() => setSelectedNotice(null)}
              className="absolute top-4 right-4 p-2 text-white/50 hover:text-white rounded-full bg-white/5 hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/20">
                {selectedNotice.categoryLabel}
              </span>
              <span className="text-xs text-white/40">{selectedNotice.date}</span>
            </div>

            <h2 className="text-lg md:text-xl font-bold text-white leading-snug">{selectedNotice.title}</h2>

            <div className="p-3 rounded-xl bg-[#070D18] border border-white/10 font-mono text-xs text-white/60">
              স্মারক নম্বর: <span className="text-amber-400">{selectedNotice.refNo}</span>
            </div>

            <p className="text-sm text-white/70 leading-relaxed">{selectedNotice.summary}</p>

            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-2.5">
              {selectedNotice.downloadUrl && (
                <a
                  href={selectedNotice.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 text-gray-950 font-bold text-xs sm:text-sm hover:bg-amber-400 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>অফিশিয়াল বোর্ড লিংক দেখুন</span>
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedNotice(null)}
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                বন্ধ করুন
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
