import { Clock, Award, Sparkles } from 'lucide-react';
import { ExamQuizModal } from '@/components/exams/ExamQuizModal';

export const metadata = {
  title: 'মডেল টেস্ট ও অনলাইন কুইজ | Diploma Hunters',
  description: 'পলিটেকনিক শিক্ষার্থীদের বোর্ড পরীক্ষা প্রস্তুতি ও ডুয়েট এডমিশনের অনলাইন মডেল টেস্ট ও কুইজ।',
};

export default function ExamsPage() {
  const mockExams = [
    {
      id: 1,
      title: '১ম পর্ব - বেসিক ইলেকট্রিসিটি মডেল টেস্ট',
      subject: 'Basic Electricity (66711)',
      duration: '৩০ মিনিট',
      questions: '২৫ টি প্রশ্ন',
      status: 'চলমান পরীক্ষা',
      thumbnail: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80',
    },
    {
      id: 2,
      title: '৩য় পর্ব - সি প্রোগ্রামিং ফাইনাল কুইজ',
      subject: 'Data Structure & C (66631)',
      duration: '৪০ মিনিট',
      questions: '৩০ টি প্রশ্ন',
      status: 'চলমান পরীক্ষা',
      thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80',
    },
    {
      id: 3,
      title: 'ডুয়েট ভর্তি প্রস্তুতি স্পেশাল এক্সাম',
      subject: 'DUET Admission Special',
      duration: '৬০ মিনিট',
      questions: '৫০ টি প্রশ্ন',
      status: 'চলমান পরীক্ষা',
      thumbnail: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80',
    },
  ];

  return (
    <div className="relative min-h-[75vh] bg-[#070707] text-white py-12 md:py-20 overflow-x-hidden">
      {/* Desktop celestial ambient lights (hidden on mobile for performance) */}
      <div 
        aria-hidden="true" 
        className="hidden md:block pointer-events-none absolute inset-0 -z-10" 
        style={{
          background: `radial-gradient(ellipse 60% 45% at 50% 0%, rgba(250,172,1,0.12), transparent 70%),
                       radial-gradient(ellipse 50% 35% at 10% 90%, rgba(255,255,255,0.03), transparent 60%)`
        }} 
      />

      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-10 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>প্রস্তুতি যাচাই ও মেধা মূল্যায়ন</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            অনলাইন মডেল টেস্ট ও কুইজ
          </h1>

          <p className="text-white/60 max-w-xl mx-auto text-xs sm:text-sm md:text-base leading-relaxed px-2">
            সেমিস্টার ফাইনাল পরীক্ষার অনুরূপ প্রশ্নপত্রে নিজের মেধা যাচাই করুন এবং ইনস্ট্যান্ট ফলাফল ও সমাধান পান।
          </p>
        </div>

        {/* Exams List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {mockExams.map((exam) => (
            <div 
              key={exam.id} 
              className="bg-[#0E0E14] rounded-2xl md:rounded-3xl border border-white/[0.08] overflow-hidden flex flex-col justify-between hover:border-amber-500/40 md:hover:-translate-y-1 transition-all duration-300 group shadow-sm"
            >
              {/* 16:10 Thumbnail */}
              <div className="relative aspect-[16/10] w-full bg-[#161622] overflow-hidden">
                <img 
                  src={exam.thumbnail} 
                  alt={exam.title} 
                  className="w-full h-full object-cover md:group-hover:scale-105 transition-transform duration-500 opacity-85"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E14] via-[#0E0E14]/40 to-transparent" />
                
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-600/90 text-white shadow-xs">
                    {exam.status}
                  </span>
                </div>

                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white/90 font-medium">
                  <span className="bg-black/70 px-2 py-0.5 rounded flex items-center gap-1 border border-white/10">
                    <Clock className="w-3.5 h-3.5 text-amber-400" /> {exam.duration}
                  </span>
                  <span className="bg-black/70 px-2 py-0.5 rounded flex items-center gap-1 text-amber-300 border border-white/10">
                    <Award className="w-3.5 h-3.5 text-emerald-400" /> {exam.questions}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 md:p-6 flex flex-col flex-1 justify-between">
                <div>
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
                    {exam.subject}
                  </span>
                  <h3 className="font-bold text-base sm:text-lg text-white leading-snug mb-4 group-hover:text-amber-400 transition-colors">
                    {exam.title}
                  </h3>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-end">
                  <ExamQuizModal examTitle={exam.title} subject={exam.subject} duration={exam.duration} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
