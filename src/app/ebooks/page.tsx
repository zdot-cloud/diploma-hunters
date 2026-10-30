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
      title: 'বেসিক ইলেকট্রিসিটি সম্পূর্ণ ফর্মুলা ও শর্টনোটস',
      subject: 'ইলেকট্রিক্যাল টেকনোলজি',
      pages: '৪৫ পৃষ্ঠা',
      size: '৪.২ MB',
      description: 'বোর্ড পরীক্ষার বিগত ৫ বছরের গুরুত্বপূর্ণ গাণিতিক সমস্যা, সার্কিট ডায়াগ্রাম ও সূত্রাবলি।',
      filename: 'Basic-Electricity-Formulas-DiplomaHunters',
      thumbnail: 'https://img.youtube.com/vi/MYEcZcF2kTo/hqdefault.jpg',
    },
    {
      id: 2,
      title: 'সি প্রোগ্রামিং হ্যান্ডনোট ও ৫০+ কোড সলিউশন',
      subject: 'কম্পিউটার টেকনোলজি',
      pages: '৭২ পৃষ্ঠা',
      size: '৬.১ MB',
      description: 'লুপ, অ্যারে, পয়েন্টার, ফাংশন ও স্ট্রাকচারের বাংলা ব্যাখ্যা ও বোর্ড প্রশ্ন সমাধান।',
      filename: 'C-Programming-Complete-Handnote-DiplomaHunters',
      thumbnail: 'https://img.youtube.com/vi/XGZ3hqN9jKc/hqdefault.jpg',
    },
    {
      id: 3,
      title: 'সার্ভেয়িং ও হাইড্রোলিক্স এক্সক্লুসিভ সাজেশন',
      subject: 'সিভিল টেকনোলজি',
      pages: '৩৮ পৃষ্ঠা',
      size: '৩.৮ MB',
      description: 'সেমিস্টার ফাইনাল পরীক্ষার জন্য ১০০% কমন উপযোগী অতিসংক্ষিপ্ত ও সংক্ষিপ্ত প্রশ্নাবলী।',
      filename: 'Civil-Surveying-Hydraulics-Notes-DiplomaHunters',
      thumbnail: 'https://img.youtube.com/vi/v17iP99O518/hqdefault.jpg',
    },
    {
      id: 4,
      title: 'ডুয়েট এডমিশন বেসিক ম্যাথমেটিক্স শর্টকাট ট্রিকস',
      subject: 'ডুয়েট এডমিশন',
      pages: '৮৫ পৃষ্ঠা',
      size: '৭.৪ MB',
      description: 'ডিপ্লোমা প্রকৌশলীদের জন্য ডুয়েট ভর্তি পরীক্ষার অতি প্রয়োজনীয় শর্টকাট ক্যালকুলেশন ও সূত্র।',
      filename: 'DUET-Admission-Math-Shortcuts-DiplomaHunters',
      thumbnail: 'https://img.youtube.com/vi/Yk2r5eD_FhU/hqdefault.jpg',
    },
    {
      id: 5,
      title: 'পাইথন প্রোগ্রামিং ও ডাটা স্ট্রাকচার হ্যান্ডবুক',
      subject: 'কম্পিউটার ৫র্থ পর্ব',
      pages: '৬৪ পৃষ্ঠা',
      size: '৫.৫ MB',
      description: 'বিটিইবি ৫ম পর্বের নতুন সিলেবাস অনুযায়ী অ্যালগরিদম ও ডাটা স্ট্রাকচারের বাস্তব কোড উদাহরণ।',
      filename: 'Python-DataStructures-BTEB-DiplomaHunters',
      thumbnail: 'https://img.youtube.com/vi/3b3G-Ax3iQw/hqdefault.jpg',
    },
    {
      id: 6,
      title: 'ইলেকট্রিক্যাল সার্কিট-২ গাণিতিক প্রশ্নব্যাংক',
      subject: 'ইলেকট্রিক্যাল ২য় পর্ব',
      pages: '৫২ পৃষ্ঠা',
      size: '৪.৮ MB',
      description: 'এসি প্যারালাল ও সিরিজ সার্কিট, রেজোন্যান্স ও পলিফেজ সিস্টেমের বোর্ড প্রশ্নের সমাধান।',
      filename: 'Electrical-Circuit-2-Math-Questions-DiplomaHunters',
      thumbnail: 'https://img.youtube.com/vi/srQoUJVqBRw/hqdefault.jpg',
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
