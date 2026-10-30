'use client';

import { useState } from 'react';
import { Download, Check, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface EbookDownloadButtonProps {
  title: string;
  filename: string;
}

export function EbookDownloadButton({ title, filename }: EbookDownloadButtonProps) {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    toast.info(`"${title}" ডাউনলোড শুরু হচ্ছে...`);

    // Generate a clean text-based note document blob to actually download
    setTimeout(() => {
      const content = `=====================================================
DIPLOMA HUNTERS - অফিসিয়াল হ্যান্ডনোট ও স্টাডি গাইড
বিষয়: ${title}
ওয়েবসাইট: https://diplomahunters.com
ইউটিউব: https://www.youtube.com/@Diplomahunters
=====================================================

স্বাগতম! এই হ্যান্ডনোটটি ডিপ্লোমা হান্টার্সের অভিজ্ঞ পলিটেকনিক শিক্ষকদের তত্ত্বাবধানে প্রণীত।

প্রধান সূচিপত্র ও গুরুত্বপূর্ণ টপিকসমূহ:
১. অধ্যায়ভিত্তিক বেসিক কনসেপ্ট ও গুরুত্বপূর্ণ সংজ্ঞা
২. বিগত বিটিইবি (BTEB) বোর্ড ফাইনাল পরীক্ষার অতিসংক্ষিপ্ত প্রশ্ন ও উত্তর
৩. সংক্ষিপ্ত প্রশ্ন বিশ্লেষণ ও নির্ভুল চিত্র
৪. রচনামূলক গাণিতিক সমস্যার সমাধান ও ফর্মুলা সামারি
৫. ফাইনাল পরীক্ষার জন্য সম্ভাব্য ১০০% কমন সাজেশন

রেকর্ডেড পূর্ণাঙ্গ লেকচার ও ডাউট সলভের জন্য আমাদের প্ল্যাটফর্মে যুক্ত হোন:
https://diplomahunters.com

(C) 2026 Diploma Hunters. All rights reserved.`;

      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${filename}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setDownloading(false);
      setDownloaded(true);
      toast.success(`"${title}" সফলভাবে ডাউনলোড হয়েছে!`);
      setTimeout(() => setDownloaded(false), 3000);
    }, 800);
  };

  return (
    <button
      onClick={handleDownload}
      disabled={downloading}
      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#D97706] text-gray-950 text-xs sm:text-sm font-extrabold rounded-xl active:scale-[0.98] transition-all shadow-md shadow-amber-500/20 disabled:opacity-50 touch-manipulation cursor-pointer"
    >
      {downloading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin text-gray-950" />
          <span>ডাউনলোড হচ্ছে...</span>
        </>
      ) : downloaded ? (
        <>
          <Check className="w-4 h-4 text-emerald-950" />
          <span>ডাউনলোড সম্পন্ন!</span>
        </>
      ) : (
        <>
          <Download className="w-4 h-4 text-gray-950" />
          <span>ডাউনলোড করুন</span>
        </>
      )}
    </button>
  );
}
