import { Sparkles, BookOpen } from 'lucide-react';
import { EbookDownloadButton } from '@/components/ebooks/EbookDownloadButton';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/ui/ScrollReveal';

export const metadata = {
  title: 'ই-বুক ও সুপার হ্যান্ডনোটস | Diploma Hunters',
  description: 'ডিপ্লোমা ইন ইঞ্জিনিয়ারিং ও ডুয়েট এডমিশন শিক্ষার্থীদের জন্য বিশেষ ই-বুক ও অধ্যায়ভিত্তিক হ্যান্ডনোটস।',
};

export default function EbooksPage() {
  const ebooks = [
    {
      id: 1,
      title: 'ডিপ্লোমা এডমিশন ২০২৬ সুপার সাজেশন ও ৬০+ কমন প্রশ্নব্যাংক',
      subject: 'পলিটেকনিক ভর্তি প্রস্তুতি',
      pages: '৬৫ পৃষ্ঠা',
      size: '৫.২ MB',
      description: 'বিগত বছরের ভর্তি পরীক্ষার প্রশ্ন বিশ্লেষণ করে প্রণীত সুপার সাজেশন। ৬০+ নম্বর নিশ্চিত কমন উপযোগী।',
      filename: 'Diploma-Admission-2026-Super-Suggestion-DiplomaHunters',
      thumbnail: 'https://img.youtube.com/vi/sERQGt1DeYY/hqdefault.jpg',
    },
    {
      id: 2,
      title: 'হাতের আঙুল দিয়ে ত্রিকোণমিতির মান নির্ণয় ও ম্যাথ-১ শর্টকাট',
      subject: 'ম্যাথমেটিক্স-১',
      pages: '৪২ পৃষ্ঠা',
      size: '৩.৮ MB',
      description: 'ত্রিকোণমিতিক অনুপাত (০°-৯০°) মুহূর্তের মধ্যে বের করার কৌশল ও অধ্যায় ৭, ৮, ৯ এর শর্টনোটস।',
      filename: 'Trigonometry-Finger-Trick-Shortcuts-DiplomaHunters',
      thumbnail: 'https://img.youtube.com/vi/shjnoLgbxyk/hqdefault.jpg',
    },
    {
      id: 3,
      title: 'ফিজিক্স-১ সামান্তরিক সূত্রের প্রমাণ ও গতিবিদ্যা হ্যান্ডনোট',
      subject: 'ফিজিক্স-১ (১ম পর্ব)',
      pages: '৪৮ পৃষ্ঠা',
      size: '৪.১ MB',
      description: 'বলের সামান্তরিক সূত্রের প্রতিপাদন, ভেক্টর যোগ, গতি ও বলের অধ্যায়ভিত্তিক রচনামূলক প্রশ্ন সমাধান।',
      filename: 'Physics-1-Vector-Mechanics-Handnotes-DiplomaHunters',
      thumbnail: 'https://img.youtube.com/vi/DCsTZd7aCdg/hqdefault.jpg',
    },
    {
      id: 4,
      title: 'ইংলিশ আর্টিকেল ও পার্টস অফ স্পিচ সুপার শর্টকাট রুলস শিট',
      subject: 'ইংরেজি ব্যাকরণ ও এডমিশন',
      pages: '৩৬ পৃষ্ঠা',
      size: '২.৯ MB',
      description: 'সহজ নিয়ম ও উদাহরণের মাধ্যমে আর্টিকেল এবং পার্টস অফ স্পিচ আয়ত্ত করার সুপার শর্টকাট শিট।',
      filename: 'English-Grammar-Article-PartsOfSpeech-DiplomaHunters',
      thumbnail: 'https://img.youtube.com/vi/801iNjsD2cU/hqdefault.jpg',
    },
    {
      id: 5,
      title: 'ম্যাথ-১ ম্যাট্রিক্স ও নির্ণায়ক সম্পূর্ণ ফর্মুলা বুক',
      subject: 'ম্যাথমেটিক্স-১ (১ম পর্ব)',
      pages: '৫৬ পৃষ্ঠা',
      size: '৪.৫ MB',
      description: 'ম্যাট্রিক্সের যোগ, বিয়োগ, গুণ, বিপরীত ম্যাট্রিক্স ও ক্র্যামারের নিয়মের ধাপে ধাপে সমাধান।',
      filename: 'Math-1-Matrix-Determinants-FormulaBook-DiplomaHunters',
      thumbnail: 'https://img.youtube.com/vi/3SP4A1qw2yw/hqdefault.jpg',
    },
    {
      id: 6,
      title: 'ডিপ্লোমা স্পেশাল এক্সক্লুসিভ ফ্রি হ্যান্ডনোট ও স্টাডি গাইড',
      subject: '১ম পর্ব সকল টেকনোলজি',
      pages: '৭৫ পৃষ্ঠা',
      size: '৬.৩ MB',
      description: 'পলিটেকনিক শিক্ষার্থীদের জন্য সম্পূর্ণ বিনামূল্যে উন্মুক্ত করা স্পেশাল হ্যান্ডনোট ও বোর্ড প্রশ্নব্যাংক।',
      filename: 'Diploma-Special-Free-Handnotes-DiplomaHunters',
      thumbnail: 'https://img.youtube.com/vi/_gn6dkg5o1Y/hqdefault.jpg',
    },
  ];

  return (
    <div className="relative min-h-[75vh] bg-[#070707] text-white py-12 md:py-20 overflow-x-hidden">
      {/* Desktop celestial ambient lights (hidden on mobile for low-end GPU performance) */}
      <div 
        aria-hidden="true" 
        className="hidden md:block pointer-events-none absolute inset-0 -z-10" 
        style={{
          background: `radial-gradient(ellipse 60% 45% at 50% 0%, rgba(250,172,1,0.12), transparent 70%),
                       radial-gradient(ellipse 50% 35% at 90% 90%, rgba(255,255,255,0.03), transparent 60%)`
        }} 
      />

      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <FadeInUp className="text-center mb-10 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>ফ্রি ডিপ্লোমা রিসোর্স সেন্টার</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            ই-বুক, সুপার নোটস ও হ্যান্ডনোট
          </h1>

          <p className="text-white/60 max-w-2xl mx-auto text-xs sm:text-sm md:text-base leading-relaxed px-2">
            আপনার সেমিস্টারের প্রতিটি বিষয়ের অধ্যায়ভিত্তিক হ্যান্ডনোট, ফর্মুলা শিট ও বিগত বছরের বোর্ড প্রশ্নব্যাংক বিনামূল্যে সংগ্রহ করুন।
          </p>
        </FadeInUp>

        {/* Ebooks Grid with Staggered Scroll Reveal */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {ebooks.map((book) => (
            <StaggerItem key={book.id} className="h-full">
              <div 
                className="bg-[#0E0E14] rounded-2xl md:rounded-3xl border border-white/[0.08] overflow-hidden flex flex-col justify-between hover:border-amber-500/40 md:hover:-translate-y-1 transition-all duration-300 group shadow-sm h-full"
              >
                {/* 16:10 Book Thumbnail */}
                <div className="relative aspect-[16/10] w-full bg-[#161622] overflow-hidden">
                  <img 
                    src={book.thumbnail} 
                    alt={book.title}
                    className="w-full h-full object-cover md:group-hover:scale-105 transition-transform duration-500 opacity-85"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E14] via-[#0E0E14]/40 to-transparent" />
                  
                  <div className="absolute top-3 left-3">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-emerald-600/90 text-white shadow-xs">
                      ফ্রি এক্সেস
                    </span>
                  </div>

                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white/90 font-medium">
                    <span className="bg-black/70 px-2 py-0.5 rounded flex items-center gap-1 border border-white/10">
                      <BookOpen className="w-3.5 h-3.5 text-amber-400" /> {book.pages}
                    </span>
                    <span className="bg-black/70 px-2 py-0.5 rounded text-amber-300 font-semibold border border-white/10">
                      {book.subject}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 md:p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-bold text-base sm:text-lg text-white mb-2 leading-snug group-hover:text-amber-400 transition-colors">
                      {book.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-6">
                      {book.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3 mt-auto">
                    <span className="text-xs text-white/40 font-mono font-medium">
                      {book.size}
                    </span>
                    <EbookDownloadButton title={book.title} filename={book.filename} />
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </div>
  );
}
