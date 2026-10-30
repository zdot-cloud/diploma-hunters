'use client';

import { useState } from 'react';
import { CheckCircle2, X, Award } from 'lucide-react';
import { toast } from 'sonner';

interface Question {
  q: string;
  options: string[];
  correct: number;
}

interface ExamQuizModalProps {
  examTitle: string;
  subject: string;
  duration: string;
}

const SAMPLE_QUESTIONS: Question[] = [
  {
    q: 'ইলেকট্রিক্যাল সার্কিটে ওহমের সূত্র (Ohm’s Law) অনুযায়ী কোনটি সঠিক?',
    options: ['V = I × R', 'I = V × R', 'R = V × I', 'P = V × I'],
    correct: 0,
  },
  {
    q: 'সি প্রোগ্রামিংয়ে লুপের মধ্যে বর্তমান ইটারেশন বাদ দিয়ে পরবর্তী ইটারেশনে যাওয়ার কিওয়ার্ড কোনটি?',
    options: ['break', 'continue', 'return', 'exit'],
    correct: 1,
  },
  {
    q: 'পলিটেকনিক বিটিইবি সিলেবাসে এসি সার্কিটের ফ্রিকোয়েন্সির একক কোনটি?',
    options: ['ভোল্ট (Volt)', 'ওয়াট (Watt)', 'হার্টজ (Hz)', 'ওহম (Ohm)'],
    correct: 2,
  },
];

export function ExamQuizModal({ examTitle, subject, duration }: ExamQuizModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleSelect = (qIdx: number, optIdx: number) => {
    if (submitted) return;
    setSelectedAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleSubmit = () => {
    if (Object.keys(selectedAnswers).length === 0) {
      toast.error('অনুগ্রহ করে অন্তত একটি প্রশ্নের উত্তর দিন!');
      return;
    }

    let calculatedScore = 0;
    SAMPLE_QUESTIONS.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correct) {
        calculatedScore += 1;
      }
    });

    setScore(calculatedScore);
    setSubmitted(true);
    toast.success(`মডেল টেস্ট সম্পন্ন! আপনার স্কোর: ${calculatedScore}/${SAMPLE_QUESTIONS.length}`);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSubmitted(false);
    setScore(0);
    setIsOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center px-4 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#D97706] text-gray-950 text-xs sm:text-sm font-extrabold rounded-xl active:scale-[0.98] transition-all shadow-md shadow-amber-500/20 whitespace-nowrap cursor-pointer touch-manipulation"
      >
        অংশগ্রহণ করুন
      </button>

      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 md:backdrop-blur-sm animate-in fade-in duration-200"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0E0E14] text-white rounded-2xl sm:rounded-3xl border border-white/10 shadow-2xl max-w-xl w-full p-5 sm:p-7 max-h-[92vh] overflow-y-auto"
          >
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-5">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">{subject}</span>
                <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">{examTitle}</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="min-w-[40px] min-h-[40px] rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Questions list */}
            <div className="space-y-5">
              {SAMPLE_QUESTIONS.map((q, idx) => (
                <div key={idx} className="p-4 rounded-xl sm:rounded-2xl bg-[#14141E] border border-white/[0.08]">
                  <h4 className="font-semibold text-sm sm:text-base text-white mb-3">
                    {idx + 1}. {q.q}
                  </h4>
                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = selectedAnswers[idx] === optIdx;
                      const isCorrect = q.correct === optIdx;
                      let optionStyle = "border-white/[0.08] bg-[#0E0E14] text-white/80 hover:border-white/20";
                      
                      if (submitted) {
                        if (isCorrect) {
                          optionStyle = "border-emerald-500/80 bg-emerald-950/40 text-emerald-300 font-bold";
                        } else if (isSelected && !isCorrect) {
                          optionStyle = "border-rose-500/80 bg-rose-950/40 text-rose-300";
                        }
                      } else if (isSelected) {
                        optionStyle = "border-amber-400 bg-amber-500/15 text-amber-300 font-semibold";
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleSelect(idx, optIdx)}
                          className={`min-h-[44px] w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between touch-manipulation cursor-pointer ${optionStyle}`}
                        >
                          <span>{opt}</span>
                          {submitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Result banner if submitted */}
            {submitted && (
              <div className="mt-5 p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-center">
                <Award className="w-7 h-7 text-emerald-400 mx-auto mb-1" />
                <h4 className="font-bold text-emerald-300 text-base">
                  পরীক্ষার ফলাফল: {score} / {SAMPLE_QUESTIONS.length}
                </h4>
                <p className="text-xs text-emerald-400/90 mt-0.5">
                  দারুণ প্রচেষ্টা! নিয়মিত প্র্যাকটিসে ডিপ্লোমা বোর্ড পরীক্ষায় নিশ্চিত এ+ অর্জন সম্ভব।
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t border-white/[0.08]">
              {submitted ? (
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm active:scale-95 transition-all cursor-pointer touch-manipulation"
                >
                  বন্ধ করুন
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="min-h-[44px] px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#D97706] text-gray-950 font-extrabold text-xs sm:text-sm active:scale-95 transition-all shadow-md shadow-amber-500/20 cursor-pointer touch-manipulation"
                >
                  উত্তরপত্র সাবমিট করুন
                </button>
              )}
            </div>

          </div>
        </div>
      )}
    </>
  );
}
