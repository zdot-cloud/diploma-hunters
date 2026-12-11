'use client';

import { useState, useEffect } from 'react';
import { CheckCircle2, X, Award, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { useDemoStore } from '@/lib/demo-store';

export interface ExamQuestion {
  q: string;
  options: string[];
  correct: number;
}

interface ExamQuizModalProps {
  examId: string;
  examTitle: string;
  subject: string;
  durationMinutes: number;
  questions: ExamQuestion[];
}

export function ExamQuizModal({ examId, examTitle, subject, durationMinutes, questions }: ExamQuizModalProps) {
  const { recordExamResult } = useDemoStore();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(durationMinutes * 60);

  useEffect(() => {
    if (!isOpen || submitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen, submitted]);

  const handleOpen = () => {
    setSelectedAnswers({});
    setSubmitted(false);
    setScore(0);
    setSecondsLeft(durationMinutes * 60);
    setIsOpen(true);
  };

  const handleSelect = (qIdx: number, optIdx: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleSubmit = () => {
    if (Object.keys(selectedAnswers).length === 0) {
      toast.error('অনুগ্রহ করে অন্তত একটি প্রশ্নের উত্তর দিন!');
      return;
    }

    let calculatedScore = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correct) {
        calculatedScore += 1;
      }
    });

    setScore(calculatedScore);
    setSubmitted(true);
    recordExamResult({
      examId,
      examTitle,
      score: calculatedScore,
      total: questions.length,
    });
    toast.success(`মডেল টেস্ট সম্পন্ন! আপনার স্কোর: ${calculatedScore}/${questions.length}`);
  };

  const mins = Math.floor(secondsLeft / 60).toString().padStart(2, '0');
  const secs = (secondsLeft % 60).toString().padStart(2, '0');

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        className="min-h-[44px] w-full inline-flex items-center justify-center px-4 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#D97706] text-gray-950 text-xs sm:text-sm font-extrabold rounded-xl active:scale-[0.98] transition-all shadow-md shadow-amber-500/20 whitespace-nowrap cursor-pointer touch-manipulation"
      >
        পরীক্ষা শুরু করুন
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
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-white/[0.08] mb-5">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">{subject}</span>
                <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">{examTitle}</h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {!submitted && (
                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono font-bold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {mins}:{secs}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="min-w-[38px] min-h-[38px] rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {questions.map((q, idx) => (
                <div key={idx} className="p-4 rounded-xl sm:rounded-2xl bg-[#14141E] border border-white/[0.08]">
                  <h4 className="font-semibold text-sm sm:text-base text-white mb-3">
                    {idx + 1}. {q.q}
                  </h4>
                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = selectedAnswers[idx] === optIdx;
                      const isCorrect = q.correct === optIdx;
                      let optionStyle = 'border-white/[0.08] bg-[#0E0E14] text-white/80 hover:border-white/20';

                      if (submitted) {
                        if (isCorrect) {
                          optionStyle = 'border-emerald-500/80 bg-emerald-950/40 text-emerald-300 font-bold';
                        } else if (isSelected && !isCorrect) {
                          optionStyle = 'border-rose-500/80 bg-rose-950/40 text-rose-300';
                        }
                      } else if (isSelected) {
                        optionStyle = 'border-amber-400 bg-amber-500/15 text-amber-300 font-semibold';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleSelect(idx, optIdx)}
                          className={`min-h-[42px] w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between touch-manipulation cursor-pointer ${optionStyle}`}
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

            {submitted && (
              <div className="mt-5 p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-center">
                <Award className="w-7 h-7 text-emerald-400 mx-auto mb-1" />
                <h4 className="font-bold text-emerald-300 text-base">
                  পরীক্ষার ফলাফল: {score} / {questions.length} ({Math.round((score / questions.length) * 100)}%)
                </h4>
                <p className="text-xs text-emerald-400/90 mt-0.5">
                  ফলাফল আপনার লোকাল প্রোফাইলে সংরক্ষিত হয়েছে।
                </p>
              </div>
            )}

            <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t border-white/[0.08]">
              {submitted ? (
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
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
