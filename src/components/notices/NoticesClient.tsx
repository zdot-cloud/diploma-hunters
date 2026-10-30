'use client';

import { useState, useMemo } from 'react';
import { 
  Bell, 
  Search, 
  Calendar, 
  FileText, 
  ExternalLink, 
  Download, 
  AlertCircle, 
  CheckCircle2, 
  X,
  Filter
} from 'lucide-react';

interface NoticeItem {
  id: string;
  title: string;
  category: 'routine' | 'formfill' | 'result' | 'academic';
  categoryLabel: string;
  date: string;
  isUrgent?: boolean;
  summary: string;
  downloadUrl?: string;
  refNo: string;
}

const NOTICES_DATA: NoticeItem[] = [
  {
    id: 'bteb-2026-01',
    title: 'ডিপ্লোমা ইন ইঞ্জিনিয়ারিং সেমিস্টার ফাইনাল পরীক্ষার সংশোধিত সময়সূচি ও রুটিন',
    category: 'routine',
    categoryLabel: 'পরীক্ষার রুটিন',
    date: '২০ অক্টোবর, ২০২৬',
    isUrgent: true,
    summary: 'বাংলাদেশ কারিগরি শিক্ষা বোর্ডের আওতাধীন সকল সরকারি ও বেসরকারি পলিটেকনিক ইনস্টিটিউটের ১ম, ৩য়, ৫ম ও ৭ম পর্বের সেমিস্টার ফাইনাল পরীক্ষার সংশোধিত পূর্ণাঙ্গ রুটিন প্রকাশিত হয়েছে।',
    downloadUrl: 'https://bteb.gov.bd/site/notices',
    refNo: 'BTEB/EXAM/2026/894'
  },
  {
    id: 'bteb-2026-02',
    title: 'শিক্ষাবর্ষের নিয়মিত ও অনিয়মিত শিক্ষার্থীদের পরীক্ষার ফরম পূরণের বর্ধিত বিজ্ঞপ্তি',
    category: 'formfill',
    categoryLabel: 'ফরম পূরণ',
    date: '১৮ অক্টোবর, ২০২৬',
    isUrgent: true,
    summary: 'বিলম্বে ফি সহ সেমিস্টার ফাইনাল পরীক্ষার অনলাইন ফরম পূরণ ও ডাটা এন্ট্রির সময়সীমা আগামী ২৫ অক্টোবর পর্যন্ত বৃদ্ধি করা হলো। সংশ্লিষ্ট প্রতিষ্ঠান প্রধানদের নির্ধারিত সময়ের মধ্যে কাজ সম্পন্ন করার অনুরোধ করা হলো।',
    downloadUrl: 'https://bteb.gov.bd/site/notices',
    refNo: 'BTEB/CAD/2026/412'
  },
  {
    id: 'bteb-2026-03',
    title: 'পলিটেকনিক ২য়, ৪র্থ ও ৬ষ্ঠ পর্বের বোর্ড পরীক্ষার ফলাফল ও পুনঃনিরীক্ষণের আবেদন',
    category: 'result',
    categoryLabel: 'রেজাল্ট সংক্রান্ত',
    date: '১৫ অক্টোবর, ২০২৬',
    isUrgent: false,
    summary: 'সম্প্রতি প্রকাশিত সেমিস্টার পরীক্ষার ফলাফলে সংক্ষুব্ধ শিক্ষার্থীরা আগামী ১০ কার্যদিবসের মধ্যে অনলাইনে বোর্ড ফি পরিশোধ সাপেক্ষে উত্তরপত্র পুনঃনিরীক্ষণের আবেদন করতে পারবেন।',
    downloadUrl: 'https://result.bteb.gov.bd',
    refNo: 'BTEB/RES/2026/102'
  },
  {
    id: 'bteb-2026-04',
    title: 'ডিপ্লোমা ইন ইঞ্জিনিয়ারিং ২০২২ প্রবিধানের সিলেবাস ও ক্রেডিট নির্দেশিকা হালনাগাদ',
    category: 'academic',
    categoryLabel: 'একাডেমিক',
    date: '১০ অক্টোবর, ২০২৬',
    isUrgent: false,
    summary: 'কম্পিউটার, ইলেকট্রিক্যাল ও সিভিল টেকনোলজির আধুনিকীকৃত সিলেবাস অনুযায়ী নতুন ক্রেডিট ডিস্ট্রিবিউশন ও প্র্যাকটিক্যাল ল্যাব মূল্যায়ন নির্দেশিকা প্রকাশ করা হয়েছে।',
    downloadUrl: 'https://bteb.gov.bd/site/page/f49b1ff7-a0d0-4bf6-a36c-92264c8c7ae2',
    refNo: 'BTEB/CURR/2026/78'
  },
  {
    id: 'bteb-2026-05',
    title: '৮ম পর্বের ইন্ডাস্ট্রিয়াল অ্যাটাচমেন্ট ও ট্রেনিং রিপোর্ট জমা সংক্রান্ত জরুরি নির্দেশনা',
    category: 'academic',
    categoryLabel: 'একাডেমিক',
    date: '০৫ অক্টোবর, ২০২৬',
    isUrgent: false,
    summary: '৮ম পর্বের সকল ইন্টার্ন শিক্ষার্থীকে নির্ধারিত ফরম্যাটে কোম্পানি সুপারভাইজারের স্বাক্ষর ও সিলসহ ট্রেনিং লগবুক ও ফাইনাল প্রজেক্ট রিপোর্ট নিজ নিজ ডিপার্টমেন্টে জমা দিতে হবে।',
    downloadUrl: 'https://bteb.gov.bd/site/notices',
    refNo: 'BTEB/IND/2026/55'
  },
  {
    id: 'bteb-2026-06',
    title: 'ডুয়েট (DUET) ভর্তি পরীক্ষা প্রস্তুতি ও প্রকৌশল বিশ্ববিদ্যালয়ের আবেদন গাইডলাইন',
    category: 'academic',
    categoryLabel: 'ডুয়েট এডমিশন',
    date: '০১ অক্টোবর, ২০২৬',
    isUrgent: false,
    summary: 'ঢাকা প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয় (ডুয়েট) স্নাতক প্রথম বর্ষ ভর্তি পরীক্ষার সম্ভাব্য তারিখ ও ডিপ্লোমা শিক্ষার্থীদের যোগ্যতা সম্পর্কিত প্রজ্ঞাপন।',
    downloadUrl: 'https://bteb.gov.bd/site/notices',
    refNo: 'BTEB/ADM/2026/19'
  }
];

export function NoticesClient() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedNotice, setSelectedNotice] = useState<NoticeItem | null>(null);

  const categories = [
    { id: 'all', label: 'সকল নোটিশ' },
    { id: 'routine', label: 'পরীক্ষার রুটিন' },
    { id: 'formfill', label: 'ফরম পূরণ' },
    { id: 'result', label: 'রেজাল্ট' },
    { id: 'academic', label: 'একাডেমিক' },
  ];

  const filteredNotices = useMemo(() => {
    return NOTICES_DATA.filter(n => {
      const matchesCat = activeCategory === 'all' || n.category === activeCategory;
      const matchesSearch = searchQuery === '' || 
        n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.refNo.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Urgent Notice Alert Banner */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex items-center justify-between gap-3 text-amber-300">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
            <AlertCircle className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-xs sm:text-sm font-semibold">
            <strong className="text-white">জরুরি বিজ্ঞপ্তি:</strong> সেমিস্টার ফাইনাল পরীক্ষার ফরম পূরণের বিলম্ব ফি সহ শেষ সময় ২৫ অক্টোবর!
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            const urgentNotice = NOTICES_DATA.find(n => n.id === 'bteb-2026-02');
            if (urgentNotice) setSelectedNotice(urgentNotice);
          }}
          className="text-xs font-bold text-gray-950 bg-amber-400 hover:bg-amber-300 px-3 py-1.5 rounded-lg shrink-0 transition-colors"
        >
          বিস্তারিত
        </button>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-[#0A121E] border border-white/10 rounded-2xl p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {categories.map(c => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveCategory(c.id)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all min-h-[40px] ${
                activeCategory === c.id
                  ? 'bg-amber-500 text-gray-950 shadow-md'
                  : 'bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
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

      {/* Notices List */}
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
                  className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 text-xs font-semibold flex items-center gap-1.5 transition-colors"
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

      {/* Notice Detail Modal */}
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
              className="absolute top-4 right-4 p-2 text-white/50 hover:text-white rounded-full bg-white/5 hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/20">
                {selectedNotice.categoryLabel}
              </span>
              <span className="text-xs text-white/40">
                {selectedNotice.date}
              </span>
            </div>

            <h2 className="text-lg md:text-xl font-bold text-white leading-snug">
              {selectedNotice.title}
            </h2>

            <div className="p-3 rounded-xl bg-[#070D18] border border-white/10 font-mono text-xs text-white/60">
              স্মারক নম্বর: <span className="text-amber-400">{selectedNotice.refNo}</span>
            </div>

            <p className="text-sm text-white/70 leading-relaxed">
              {selectedNotice.summary}
            </p>

            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-2.5">
              <a
                href={selectedNotice.downloadUrl || 'https://bteb.gov.bd'}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 text-gray-950 font-bold text-xs sm:text-sm hover:bg-amber-400 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>অফিশিয়াল PDF ডাউনলোড</span>
              </a>
              <button
                type="button"
                onClick={() => setSelectedNotice(null)}
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs sm:text-sm font-semibold transition-colors"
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
