'use client';

import { useState, useMemo } from 'react';
import { 
  Calculator, 
  RotateCcw, 
  Award, 
  Sparkles, 
  CheckCircle2, 
  Info, 
  TrendingUp, 
  BookOpen, 
  Download,
  Share2
} from 'lucide-react';

interface SemesterWeight {
  semester: number;
  label: string;
  weight2016: number; // percentage
  weight2022: number;
}

const SEMESTERS: SemesterWeight[] = [
  { semester: 1, label: '১ম পর্ব (1st Sem)', weight2016: 5, weight2022: 5 },
  { semester: 2, label: '২য় পর্ব (2nd Sem)', weight2016: 5, weight2022: 5 },
  { semester: 3, label: '৩য় পর্ব (3rd Sem)', weight2016: 5, weight2022: 10 },
  { semester: 4, label: '৪র্থ পর্ব (4th Sem)', weight2016: 10, weight2022: 10 },
  { semester: 5, label: '৫ম পর্ব (5th Sem)', weight2016: 15, weight2022: 15 },
  { semester: 6, label: '৬ষ্ঠ পর্ব (6th Sem)', weight2016: 20, weight2022: 20 },
  { semester: 7, label: '৭ম পর্ব (7th Sem)', weight2016: 25, weight2022: 20 },
  { semester: 8, label: '৮ম পর্ব - ইন্টার্নশিপ', weight2016: 15, weight2022: 15 },
];

export function CgpaCalculatorClient() {
  const [regulation, setRegulation] = useState<'2016' | '2022'>('2016');
  const [gpas, setGpas] = useState<Record<number, string>>({
    1: '', 2: '', 3: '', 4: '', 5: '', 6: '', 7: '', 8: ''
  });
  const [copied, setCopied] = useState(false);

  const handleGpaChange = (sem: number, val: string) => {
    // allow empty or numeric up to 4.00
    if (val === '') {
      setGpas(prev => ({ ...prev, [sem]: '' }));
      return;
    }
    const num = parseFloat(val);
    if (!isNaN(num) && num <= 4.00 && num >= 0) {
      setGpas(prev => ({ ...prev, [sem]: val }));
    } else if (val === '4' || val === '4.' || val === '3.' || val === '2.' || val === '1.' || val === '0.') {
      setGpas(prev => ({ ...prev, [sem]: val }));
    }
  };

  const resetAll = () => {
    setGpas({ 1: '', 2: '', 3: '', 4: '', 5: '', 6: '', 7: '', 8: '' });
  };

  // Calculation logic
  const calculation = useMemo(() => {
    let totalWeightedScore = 0;
    let totalWeightSoFar = 0;
    let filledCount = 0;

    SEMESTERS.forEach(s => {
      const gpaStr = gpas[s.semester];
      const weight = regulation === '2016' ? s.weight2016 : s.weight2022;
      if (gpaStr && !isNaN(parseFloat(gpaStr))) {
        const gpa = parseFloat(gpaStr);
        totalWeightedScore += gpa * (weight / 100);
        totalWeightSoFar += weight;
        filledCount++;
      }
    });

    const isAllFilled = filledCount === 8;
    // Current normalized CGPA if partially filled
    const normalizedCgpa = totalWeightSoFar > 0 ? (totalWeightedScore / (totalWeightSoFar / 100)) : 0;
    const finalCgpa = isAllFilled ? totalWeightedScore : normalizedCgpa;

    // Grade Letter
    let grade = 'F';
    let remarks = 'ফলাফল হিসাবের অপেক্ষায়';
    let colorClass = 'text-white/60';

    if (finalCgpa >= 4.00) {
      grade = 'A+ (4.00)';
      remarks = 'অসাধারণ! ১ম বিভাগ (First Class with Distinction)';
      colorClass = 'text-amber-400';
    } else if (finalCgpa >= 3.75) {
      grade = 'A (3.75 - 3.99)';
      remarks = 'চমৎকার! ১ম বিভাগ (First Class)';
      colorClass = 'text-amber-300';
    } else if (finalCgpa >= 3.50) {
      grade = 'A- (3.50 - 3.74)';
      remarks = 'উত্তম ফলাফল (Very Good)';
      colorClass = 'text-emerald-400';
    } else if (finalCgpa >= 3.25) {
      grade = 'B+ (3.25 - 3.49)';
      remarks = 'সন্তোষজনক ফলাফল (Good)';
      colorClass = 'text-cyan-400';
    } else if (finalCgpa >= 3.00) {
      grade = 'B (3.00 - 3.24)';
      remarks = 'চলনসই ফলাফল (Above Average)';
      colorClass = 'text-blue-400';
    } else if (finalCgpa >= 2.50) {
      grade = 'C (2.50 - 2.99)';
      remarks = 'উন্নতি প্রয়োজন (Average)';
      colorClass = 'text-yellow-400';
    } else if (finalCgpa >= 2.00) {
      grade = 'D (2.00 - 2.49)';
      remarks = 'পাস গ্রেড (Pass)';
      colorClass = 'text-orange-400';
    } else if (filledCount > 0) {
      grade = 'F';
      remarks = 'অকৃতকার্য (Fail)';
      colorClass = 'text-red-400';
    }

    return {
      filledCount,
      totalWeightSoFar,
      finalCgpa: finalCgpa.toFixed(2),
      isAllFilled,
      grade,
      remarks,
      colorClass
    };
  }, [gpas, regulation]);

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      const text = `ডিপ্লোমা ইন ইঞ্জিনিয়ারিং সিজিপিএ ক্যালকুলেটর — আমার সিজিপিএ: ${calculation.finalCgpa} (${calculation.grade})। Diploma Hunters এ হিসাব করুন: ${window.location.href}`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-8">
      {/* Top Regulation Selector & Quick Controls */}
      <div className="bg-[#0A121E] border border-white/10 rounded-2xl md:rounded-3xl p-5 md:p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-white font-bold text-base md:text-lg">বিটিইবি প্রবিধান সিলেক্ট করুন</h2>
            <p className="text-white/50 text-xs">বাংলাদেশ কারিগরি শিক্ষা বোর্ডের অফিশিয়াল ওয়েটেজ অনুযায়ী</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-[#070D18] p-1.5 rounded-xl border border-white/10 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setRegulation('2016')}
            className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs md:text-sm font-bold transition-all min-h-[40px] ${
              regulation === '2016'
                ? 'bg-amber-500 text-gray-950 shadow-md'
                : 'text-white/70 hover:text-white'
            }`}
          >
            ২০১৬ প্রবিধান
          </button>
          <button
            type="button"
            onClick={() => setRegulation('2022')}
            className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs md:text-sm font-bold transition-all min-h-[40px] ${
              regulation === '2022'
                ? 'bg-amber-500 text-gray-950 shadow-md'
                : 'text-white/70 hover:text-white'
            }`}
          >
            ২০২২ প্রবিধান
          </button>
        </div>
      </div>

      {/* Result Display Card (Live Scoreboard) */}
      <div className="bg-gradient-to-b from-[#0E1828] to-[#0A121E] border-2 border-amber-500/30 rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="hidden md:block absolute top-0 right-0 transform translate-x-10 -translate-y-10 w-44 h-44 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-semibold border border-amber-500/20">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{calculation.isAllFilled ? '৮ পর্বের চূড়ান্ত সিজিপিএ' : `চলতি অর্জিত সিজিপিএ (${calculation.filledCount} পর্ব পূরণ)`}</span>
            </div>

            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-5xl md:text-6xl font-black text-amber-400 tracking-tight font-english">
                {calculation.filledCount > 0 ? calculation.finalCgpa : '0.00'}
              </span>
              <span className="text-xl md:text-2xl font-bold text-white/40">/ ৪.০০</span>
            </div>

            <p className={`text-sm md:text-base font-bold ${calculation.colorClass} flex items-center gap-1.5`}>
              <Award className="w-4 h-4 shrink-0" />
              <span>{calculation.remarks}</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-3 w-full md:w-auto">
            <div className="bg-[#070D18] px-4 py-3 rounded-xl border border-white/10 text-center">
              <span className="text-xs text-white/50 block">গ্রেড লেটার</span>
              <span className="text-base font-extrabold text-white font-english">
                {calculation.filledCount > 0 ? calculation.grade : 'N/A'}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleShare}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white transition-colors min-h-[44px]"
              >
                {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4 text-amber-400" />}
                <span>{copied ? 'কপি হয়েছে!' : 'শেয়ার রেজাল্ট'}</span>
              </button>

              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-xs font-bold text-red-300 transition-colors min-h-[44px]"
                title="রিসেট করুন"
              >
                <RotateCcw className="w-4 h-4" />
                <span>রিসেট</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Semester Input Grid */}
      <div className="bg-[#0A121E] border border-white/10 rounded-2xl md:rounded-3xl p-5 md:p-8 shadow-xl">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
          <div>
            <h3 className="text-lg md:text-xl font-bold text-white">প্রতিটি সেমিস্টারের GPA ইনপুট দিন</h3>
            <p className="text-white/50 text-xs md:text-sm mt-0.5">১ম থেকে ৮ম পর্ব পর্যন্ত আপনার প্রাপ্ত জিপিএ (যেমন: 3.75, 4.00) লিখুন</p>
          </div>
          <span className="text-xs font-mono text-amber-400/90 hidden sm:inline-block bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            সর্বোচ্চ: 4.00
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {SEMESTERS.map(s => {
            const weight = regulation === '2016' ? s.weight2016 : s.weight2022;
            const value = gpas[s.semester];
            const hasVal = value !== '' && !isNaN(parseFloat(value));

            return (
              <div 
                key={s.semester} 
                className={`p-4 rounded-xl border transition-all ${
                  hasVal 
                    ? 'bg-[#0E1828] border-amber-500/40 shadow-sm' 
                    : 'bg-[#070D18] border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-white">{s.label}</span>
                  <span className="text-[11px] font-semibold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                    {weight}%
                  </span>
                </div>

                <div className="relative">
                  <input
                    type="number"
                    id={`sem-${s.semester}-gpa`}
                    name={`sem_${s.semester}_gpa`}
                    aria-label={`${s.label} জিপিএ`}
                    step="0.01"
                    min="0"
                    max="4.00"
                    placeholder="0.00"
                    value={value}
                    onChange={(e) => handleGpaChange(s.semester, e.target.value)}
                    className="w-full h-11 px-3 bg-[#0A121E] border border-white/15 focus:border-amber-400 rounded-lg text-white font-mono text-base font-bold outline-none transition-colors placeholder:text-white/20"
                  />
                  {hasVal && (
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                      যোগ হয়েছে
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* BTEB Weightage Breakdown Table & Information */}
      <div className="bg-[#0A121E] border border-white/10 rounded-2xl md:rounded-3xl p-5 md:p-8 shadow-xl">
        <div className="flex items-center gap-2 mb-4 text-white font-bold text-base md:text-lg">
          <Info className="w-5 h-5 text-amber-400" />
          <span>BTEB ওয়েটেজ হিসাব নিয়মাবলি ({regulation} প্রবিধান)</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm text-white/70">
            <thead>
              <tr className="border-b border-white/10 text-white font-bold">
                <th className="py-2.5 px-3">পর্ব (Semester)</th>
                <th className="py-2.5 px-3">২০১৬ প্রবিধান</th>
                <th className="py-2.5 px-3">২০২২ প্রবিধান</th>
                <th className="py-2.5 px-3">বিবরণ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono">
              <tr>
                <td className="py-2 px-3 font-sans font-medium text-white">১ম থেকে ৩য় পর্ব</td>
                <td className="py-2 px-3 text-amber-400">প্রতিটিতে ৫% (মোট ১৫%)</td>
                <td className="py-2 px-3 text-amber-400">৫% + ৫% + ১০% (মোট ২০%)</td>
                <td className="py-2 px-3 font-sans text-white/50">প্রাথমিক বেসিক কোর্স</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-sans font-medium text-white">৪র্থ পর্ব</td>
                <td className="py-2 px-3 text-amber-400">১০%</td>
                <td className="py-2 px-3 text-amber-400">১০%</td>
                <td className="py-2 px-3 font-sans text-white/50">মিড লেভেল ইঞ্জিনিয়ারিং</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-sans font-medium text-white">৫ম পর্ব</td>
                <td className="py-2 px-3 text-amber-400">১৫%</td>
                <td className="py-2 px-3 text-amber-400">১৫%</td>
                <td className="py-2 px-3 font-sans text-white/50">অ্যাডভান্সড কোর কোর্স</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-sans font-medium text-white">৬ষ্ঠ পর্ব</td>
                <td className="py-2 px-3 text-amber-400">২০%</td>
                <td className="py-2 px-3 text-amber-400">২০%</td>
                <td className="py-2 px-3 font-sans text-white/50">মেজর স্পেশালাইজেশন</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-sans font-medium text-white">৭ম পর্ব</td>
                <td className="py-2 px-3 text-amber-400">২৫%</td>
                <td className="py-2 px-3 text-amber-400">২০%</td>
                <td className="py-2 px-3 font-sans text-white/50">সর্বোচ্চ ওয়েটেজ থিওরি পর্ব</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-sans font-medium text-white">৮ম পর্ব (ইন্টার্নশিপ)</td>
                <td className="py-2 px-3 text-amber-400">১৫%</td>
                <td className="py-2 px-3 text-amber-400">১৫%</td>
                <td className="py-2 px-3 font-sans text-white/50">শিল্প কারখানায় বাস্তব প্রশিক্ষণ</td>
              </tr>
              <tr className="font-bold text-white bg-white/5">
                <td className="py-2.5 px-3 font-sans">সর্বমোট</td>
                <td className="py-2.5 px-3 text-amber-400">১০০%</td>
                <td className="py-2.5 px-3 text-amber-400">১০০%</td>
                <td className="py-2.5 px-3 font-sans">৮ পর্ব সমাপ্তি ফলাফল</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
