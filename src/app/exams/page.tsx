'use client';

import { Clock, Award, Sparkles, Calculator, Atom, GraduationCap, CheckCircle2 } from 'lucide-react';
import { ExamQuizModal, type ExamQuestion } from '@/components/exams/ExamQuizModal';
import { useDemoStore } from '@/lib/demo-store';

interface ExamDefinition {
  id: string;
  title: string;
  subject: string;
  code: string;
  duration: string;
  durationMinutes: number;
  accent: string;
  icon: 'math' | 'physics' | 'admission';
  questions: ExamQuestion[];
}

const EXAMS: ExamDefinition[] = [
  {
    id: 'exam-math-1',
    title: '১ম পর্ব - ম্যাথমেটিক্স-১ (ত্রিকোণমিতি ও ম্যাট্রিক্স টেস্ট)',
    subject: 'Mathematics-1',
    code: 'Subject Code: 25911',
    duration: '১০ মিনিট',
    durationMinutes: 10,
    accent: 'from-amber-500/20 via-orange-500/10 to-[#0E0E14]',
    icon: 'math',
    questions: [
      {
        q: 'একটি ২×২ একক ম্যাট্রিক্স (Identity Matrix) এর নির্ণায়কের মান কত?',
        options: ['0', '1', '2', '-1'],
        correct: 1,
      },
      {
        q: 'sin 30° + cos 60° এর মান কত?',
        options: ['0', '1/2', '1', '√3'],
        correct: 2,
      },
      {
        q: 'যদি A একটি বর্গ ম্যাট্রিক্স হয় এবং |A| = 0 হয়, তবে A-কে কী ম্যাট্রিক্স বলা হয়?',
        options: ['একক ম্যাট্রিক্স', 'ব্যতিক্রমী (Singular) ম্যাট্রিক্স', 'অব্যতিক্রমী ম্যাট্রিক্স', 'কর্ণ ম্যাট্রিক্স'],
        correct: 1,
      },
      {
        q: 'tan 45° × cot 45° এর মান নিচের কোনটি?',
        options: ['0', '1', '∞', '1/2'],
        correct: 1,
      },
      {
        q: 'sin²θ + cos²θ = কত?',
        options: ['0', '1', '2', 'tan²θ'],
        correct: 1,
      },
    ],
  },
  {
    id: 'exam-physics-1',
    title: '১ম পর্ব - ফিজিক্স-১ (ভেক্টর, গতি ও বল কুইজ)',
    subject: 'Physics-1',
    code: 'Subject Code: 25912',
    duration: '১০ মিনিট',
    durationMinutes: 10,
    accent: 'from-cyan-500/20 via-blue-500/10 to-[#0E0E14]',
    icon: 'physics',
    questions: [
      {
        q: 'নিচের কোনটি ভেক্টর রাশি (Vector Quantity)?',
        options: ['দ্রুতি', 'কাজ', 'ত্বরণ', 'শক্তি'],
        correct: 2,
      },
      {
        q: 'বলের এসআই (SI) একক কোনটি?',
        options: ['জুল (Joule)', 'নিউটন (Newton)', 'ওয়াট (Watt)', 'প্যাসকেল (Pascal)'],
        correct: 1,
      },
      {
        q: 'দুটি ভেক্টরের মধ্যবর্তী কোণ কত ডিগ্রি হলে লব্ধির মান সর্বোচ্চ হয়?',
        options: ['0°', '45°', '90°', '180°'],
        correct: 0,
      },
      {
        q: 'কাজ (Work) এর সঠিক সূত্র কোনটি?',
        options: ['W = F / s', 'W = F × s cosθ', 'W = m × g', 'W = P × t²'],
        correct: 1,
      },
      {
        q: 'অভিকর্ষজ ত্বরণ (g) এর আদর্শ মান কত?',
        options: ['8.9 m/s²', '9.8 m/s²', '10.8 m/s²', '9.0 m/s²'],
        correct: 1,
      },
    ],
  },
  {
    id: 'exam-admission',
    title: 'পলিটেকনিক ভর্তি প্রস্তুতি ও ডুয়েট ফাউন্ডেশন মডেল টেস্ট',
    subject: 'Admission Special',
    code: 'All Technologies',
    duration: '১৫ মিনিট',
    durationMinutes: 15,
    accent: 'from-emerald-500/20 via-teal-500/10 to-[#0E0E14]',
    icon: 'admission',
    questions: [
      {
        q: 'ইলেকট্রিক্যাল সার্কিটে ওহমের সূত্র (Ohm’s Law) অনুযায়ী কোনটি সঠিক?',
        options: ['V = I × R', 'I = V × R', 'R = V × I', 'P = V / I'],
        correct: 0,
      },
      {
        q: 'সি প্রোগ্রামিংয়ে লুপের বর্তমান ইটারেশন বাদ দিয়ে পরের ধাপে যাওয়ার কিওয়ার্ড কোনটি?',
        options: ['break', 'continue', 'return', 'exit'],
        correct: 1,
      },
      {
        q: 'বাংলাদেশে এসি বিদ্যুৎ সরবরাহের স্ট্যান্ডার্ড ফ্রিকোয়েন্সি কত?',
        options: ['25 Hz', '50 Hz', '60 Hz', '100 Hz'],
        correct: 1,
      },
      {
        q: 'Choose the correct article: He is ___ honest engineer.',
        options: ['a', 'an', 'the', 'no article'],
        correct: 1,
      },
      {
        q: '১ হর্সপাওয়ার (1 HP) সমান কত ওয়াট?',
        options: ['550 Watt', '746 Watt', '1000 Watt', '440 Watt'],
        correct: 1,
      },
    ],
  },
];

export default function ExamsPage() {
  const { db } = useDemoStore();

  const renderIcon = (icon: ExamDefinition['icon']) => {
    if (icon === 'math') return <Calculator className="w-7 h-7 text-amber-400" />;
    if (icon === 'physics') return <Atom className="w-7 h-7 text-cyan-400" />;
    return <GraduationCap className="w-7 h-7 text-emerald-400" />;
  };

  return (
    <div className="relative min-h-[80vh] bg-[#070707] text-white pt-24 pb-16 md:pt-28 md:pb-20 overflow-x-hidden">
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `radial-gradient(ellipse 60% 45% at 50% 0%, rgba(250,172,1,0.12), transparent 70%),
                       radial-gradient(ellipse 50% 35% at 10% 90%, rgba(255,255,255,0.03), transparent 60%)`,
        }}
      />

      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>প্রস্তুতি যাচাই ও মেধা মূল্যায়ন</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            অনলাইন মডেল টেস্ট ও কুইজ
          </h1>

          <p className="text-white/60 max-w-xl mx-auto text-xs sm:text-sm md:text-base leading-relaxed px-2">
            সেমিস্টার ফাইনাল পরীক্ষার অনুরূপ বিষয়ভিত্তিক প্রশ্নপত্রে নিজের মেধা যাচাই করুন এবং তাৎক্ষণিক ফলাফল ও সঠিক উত্তর দেখুন।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {EXAMS.map((exam) => {
            const lastAttempt = db.examResults.find((r) => r.examId === exam.id);
            return (
              <div
                key={exam.id}
                className="bg-[#0E0E14] rounded-2xl md:rounded-3xl border border-white/[0.08] overflow-hidden flex flex-col justify-between hover:border-amber-500/40 md:hover:-translate-y-1 transition-all duration-300 group shadow-sm"
              >
                {/* Clean Subject Header Banner (No fake YouTube thumbnails) */}
                <div className={`relative p-6 bg-gradient-to-br ${exam.accent} border-b border-white/[0.08]`}>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-13 h-13 p-3 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center">
                      {renderIcon(exam.icon)}
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      চলমান পরীক্ষা
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-white/80 font-medium">
                    <span className="bg-black/40 px-2.5 py-1 rounded-lg flex items-center gap-1.5 border border-white/10">
                      <Clock className="w-3.5 h-3.5 text-amber-400" /> {exam.duration}
                    </span>
                    <span className="bg-black/40 px-2.5 py-1 rounded-lg flex items-center gap-1.5 text-amber-300 border border-white/10">
                      <Award className="w-3.5 h-3.5 text-emerald-400" /> {exam.questions.length} টি প্রশ্ন
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 md:p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">{exam.subject}</span>
                      <span className="text-[11px] text-white/40 font-mono">{exam.code}</span>
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-white leading-snug mb-4 group-hover:text-amber-400 transition-colors">
                      {exam.title}
                    </h3>

                    {lastAttempt && (
                      <div className="mb-4 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2 text-xs text-emerald-300 font-semibold">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>
                          সর্বশেষ স্কোর: {lastAttempt.score} / {lastAttempt.total}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] flex items-center justify-end">
                    <ExamQuizModal
                      examId={exam.id}
                      examTitle={exam.title}
                      subject={exam.subject}
                      durationMinutes={exam.durationMinutes}
                      questions={exam.questions}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
