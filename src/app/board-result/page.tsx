import { GraduationCap, ExternalLink, FileCheck, UserCircle, Search, Sparkles, ArrowRight, Calculator } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'BTEB Portal & Results | Diploma Hunters',
  description: 'বাংলাদেশ কারিগরি শিক্ষা বোর্ডের রেজাল্ট, ভর্তি ফলাফল ও রেজিস্ট্রেশন সংক্রান্ত অফিশিয়াল পোর্টাল লিংক।',
};

export default function BoardResultPage() {
  const officialLinks = [
    {
      title: 'Semester Result Search (সেমিস্টার রেজাল্ট)',
      description: 'কারিগরি শিক্ষা বোর্ডের অফিশিয়াল সার্ভার থেকে আপনার রানিং সেমিস্টারের রেজাল্ট ও মার্কশিট দেখুন।',
      icon: <Search className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" />,
      url: 'https://result.bteb.gov.bd/result-search',
    },
    {
      title: 'Polytechnic Admission Result (ভর্তি রেজাল্ট)',
      description: 'ডিপ্লোমা ইন ইঞ্জিনিয়ারিং ভর্তি পরীক্ষার ফলাফল ও মেরিট পজিশন চেক করুন।',
      icon: <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />,
      url: 'http://app1.btebadmission.gov.bd:7080/resultview/index',
    },
    {
      title: 'Registration Status (রেজিস্ট্রেশন স্ট্যাটাস)',
      description: 'বোর্ডের অধীনে আপনার ডিপ্লোমা স্টুডেন্ট রেজিস্ট্রেশন নম্বর ও ভেরিফিকেশন চেক করুন।',
      icon: <FileCheck className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400" />,
      url: 'http://app1.btebadmission.gov.bd:7080/resultview/resultRegStatusIndex',
    },
    {
      title: 'Applicant Login (শিক্ষার্থী পোর্টাল লগইন)',
      description: 'ভর্তি আবেদন, নিশ্চায়ন এবং তথ্য হালনাগাদ করার জন্য BTEB শিক্ষার্থী পোর্টালে লগইন করুন।',
      icon: <UserCircle className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" />,
      url: 'http://app2.btebadmission.gov.bd:7080/BTEB_WEB/Applicantlogin',
    }
  ];

  return (
    <div className="relative min-h-[75vh] bg-[#070707] text-white py-12 md:py-20 flex flex-col items-center overflow-x-hidden">
      {/* Desktop celestial ambient lights */}
      <div 
        aria-hidden="true" 
        className="hidden md:block pointer-events-none absolute inset-0 -z-10" 
        style={{
          background: `radial-gradient(ellipse 60% 45% at 50% 0%, rgba(250,172,1,0.12), transparent 70%),
                       radial-gradient(ellipse 50% 35% at 90% 90%, rgba(255,255,255,0.03), transparent 60%)`
        }} 
      />

      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-10 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>কারিগরি শিক্ষা বোর্ড</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            অফিশিয়াল BTEB রেজাল্ট ও পোর্টাল
          </h1>

          <p className="text-white/60 max-w-xl mx-auto text-xs sm:text-sm md:text-base leading-relaxed px-2">
            বাংলাদেশ কারিগরি শিক্ষা বোর্ডের (BTEB) রেজাল্ট, ভর্তি ফলাফল এবং রেজিস্ট্রেশন সম্পর্কিত অফিশিয়াল লিঙ্কসমূহ।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {officialLinks.map((link, idx) => (
            <a 
              key={idx} 
              href={link.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-5 sm:p-6 rounded-2xl md:rounded-3xl bg-[#0E0E14] border border-white/[0.08] hover:border-amber-500/40 md:hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full shadow-sm touch-manipulation cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 sm:w-12 sm:h-12 bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0">
                  {link.icon}
                </div>
                <div className="min-w-[36px] min-h-[36px] rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 group-hover:text-amber-400 group-hover:border-amber-500/30 transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>

              <h2 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                {link.title}
              </h2>

              <p className="text-white/60 text-xs sm:text-sm leading-relaxed flex-1">
                {link.description}
              </p>
              
              <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-amber-400 group-hover:translate-x-1 transition-transform">
                <span>অফিশিয়াল পোর্টালে যান</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </a>
          ))}
        </div>
        
        {/* BTEB CGPA Calculator Quick Action */}
        <div className="mt-8 bg-gradient-to-r from-[#0E1828] to-[#0A121E] p-6 rounded-2xl md:rounded-3xl border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-0.5">
                সেমিস্টার জিপিএ পেয়েছেন? চূড়ান্ত সিজিপিএ হিসাব করুন!
              </h3>
              <p className="text-xs sm:text-sm text-white/60">
                বিটিইবি ২০১৬ ও ২০২২ প্রবিধানের ওয়েটেজ অনুযায়ী আপনার মোট অর্জিত CGPA এখনই বের করুন।
              </p>
            </div>
          </div>
          <Link
            href="/cgpa-calculator"
            className="shrink-0 min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-[#FAAC01] text-gray-950 font-bold text-xs sm:text-sm hover:scale-105 active:scale-95 transition-all shadow-md"
          >
            <span>ক্যালকুলেটরে যান</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="mt-6 md:mt-8 bg-[#0E0E14] p-5 sm:p-6 rounded-2xl border border-white/[0.08] text-center shadow-xs">
          <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
            <strong className="text-white font-semibold">বিশেষ দ্রষ্টব্য:</strong> Diploma Hunters একটি স্বতন্ত্র লার্নিং প্ল্যাটফর্ম। উপরের লিংকগুলো আপনাকে সরাসরি বাংলাদেশ কারিগরি শিক্ষা বোর্ডের অফিশিয়াল সার্ভারে (<code className="text-amber-400 bg-white/5 px-1.5 py-0.5 rounded font-mono text-xs">btebadmission.gov.bd</code> ও <code className="text-amber-400 bg-white/5 px-1.5 py-0.5 rounded font-mono text-xs">bteb.gov.bd</code>) নিয়ে যাবে।
          </p>
        </div>
      </div>
    </div>
  );
}
