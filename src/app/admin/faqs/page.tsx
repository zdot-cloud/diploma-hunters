'use client';

import { useState } from 'react';
import { HelpCircle, Plus, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import { useDemoStore } from '@/lib/demo-store';

export default function AdminFaqsPage() {
  const { db, saveFaq, deleteFaq } = useDemoStore();
  const [isAdding, setIsAdding] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !answer.trim()) return;
    saveFaq({ question, answer, order: db.faqs.length + 1, isActive: true });
    toast.success('নতুন প্রশ্নোত্তর যুক্ত ও হোমপেজে সিঙ্ক হয়েছে!');
    setQuestion('');
    setAnswer('');
    setIsAdding(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-amber-400" />
            সাধারণ জিজ্ঞাসা (FAQ)
          </h1>
          <p className="text-xs sm:text-sm text-white/55 mt-1">
            এখানকার প্রশ্নোত্তর হোমপেজ এবং /faq পেজে সরাসরি সিঙ্ক হয়।
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAdding(!isAdding)}
          className="px-4 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] text-gray-950 font-extrabold rounded-xl text-xs sm:text-sm flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          {isAdding ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {isAdding ? 'বাতিল' : 'নতুন প্রশ্ন যোগ করুন'}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleAdd} className="p-5 bg-[#0E0E14] border border-amber-500/30 rounded-2xl space-y-4">
          <div>
            <label className="block text-xs font-semibold text-white/75 mb-1">প্রশ্ন *</label>
            <input
              type="text"
              required
              placeholder="যেমন: পেমেন্ট করার কতক্ষণ পর কোর্স চালু হবে?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/75 mb-1">উত্তর *</label>
            <textarea
              rows={3}
              required
              placeholder="প্রশ্নের স্পষ্ট উত্তর লিখুন..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm"
            />
          </div>
          <div className="flex justify-end">
            <button type="submit" className="px-5 py-2 bg-amber-500 text-gray-950 font-extrabold text-xs rounded-xl cursor-pointer">
              সেভ করুন
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {db.faqs.map((faq, idx) => (
          <div key={faq.id} className="p-5 bg-[#0E0E14] border border-white/[0.08] rounded-2xl flex items-start justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-bold text-white text-sm sm:text-base">
                <span className="text-amber-400 mr-2 font-mono">0{idx + 1}.</span>
                {faq.question}
              </h3>
              <p className="text-xs sm:text-sm text-white/65 leading-relaxed">{faq.answer}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                deleteFaq(faq.id);
                toast.success('প্রশ্নটি মুছে ফেলা হয়েছে');
              }}
              className="p-2 text-rose-400 hover:bg-rose-500/15 rounded-lg shrink-0 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
