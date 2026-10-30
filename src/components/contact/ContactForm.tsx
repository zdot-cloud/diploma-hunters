'use client';

import { useState } from 'react';
import { Send, CheckCircle2, User, Phone, BookOpen, MessageSquare } from 'lucide-react';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    department: 'কম্পিউটার টেকনোলজি',
    semester: '১ম পর্ব',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate sending message
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        department: 'কম্পিউটার টেকনোলজি',
        semester: '১ম পর্ব',
        message: ''
      });
    }, 800);
  };

  return (
    <div className="bg-[#0A121E] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-xl">
      <div className="mb-6">
        <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
          আমাদের একটি সরাসরি মেসেজ পাঠান
        </h3>
        <p className="text-xs sm:text-sm text-white/50">
          আপনার যেকোনো প্রশ্ন, মতামত বা কোর্সে ভর্তি সংক্রান্ত তথ্য জানতে নিচের ফর্মটি পূরণ করুন।
        </p>
      </div>

      {submitted ? (
        <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h4 className="text-base font-bold text-emerald-300">
            আপনার মেসেজটি সফলভাবে পাঠানো হয়েছে!
          </h4>
          <p className="text-xs text-white/70 max-w-sm">
            আমাদের সাপোর্ট টিম শীঘ্রই আপনার দেওয়া ফোন নম্বরে যোগাযোগ করবে। ধন্যবাদ।
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-2 text-xs font-bold text-amber-400 hover:underline"
          >
            আরেকটি মেসেজ পাঠান
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold text-white/70 mb-1.5">
                আপনার নাম *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="যেমন: সাকিব আল হাসান"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full h-11 pl-10 pr-3 bg-[#070D18] border border-white/15 focus:border-amber-400 rounded-xl text-white text-xs sm:text-sm outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-phone" className="block text-xs font-semibold text-white/70 mb-1.5">
                ফোন নম্বর *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  id="contact-phone"
                  name="phone"
                  autoComplete="tel"
                  required
                  placeholder="017xxxxxxxx"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full h-11 pl-10 pr-3 bg-[#070D18] border border-white/15 focus:border-amber-400 rounded-xl text-white text-xs sm:text-sm outline-none transition-colors font-mono"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-department" className="block text-xs font-semibold text-white/70 mb-1.5">
                ডিপার্টমেন্ট / টেকনোলজি
              </label>
              <select
                id="contact-department"
                name="department"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full h-11 px-3 bg-[#070D18] border border-white/15 focus:border-amber-400 rounded-xl text-white text-xs sm:text-sm outline-none transition-colors"
              >
                <option value="কম্পিউটার টেকনোলজি">কম্পিউটার টেকনোলজি</option>
                <option value="ইলেকট্রিক্যাল টেকনোলজি">ইলেকট্রিক্যাল টেকনোলজি</option>
                <option value="সিভিল টেকনোলজি">সিভিল টেকনোলজি</option>
                <option value="মেকানিক্যাল টেকনোলজি">মেকানিক্যাল টেকনোলজি</option>
                <option value="ইলেকট্রনিক্স টেকনোলজি">ইলেকট্রনিক্স টেকনোলজি</option>
                <option value="ডুয়েট এডমিশন">ডুয়েট এডমিশন</option>
                <option value="অন্যান্য">অন্যান্য</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-semester" className="block text-xs font-semibold text-white/70 mb-1.5">
                সেমিস্টার / পর্ব
              </label>
              <select
                id="contact-semester"
                name="semester"
                value={formData.semester}
                onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                className="w-full h-11 px-3 bg-[#070D18] border border-white/15 focus:border-amber-400 rounded-xl text-white text-xs sm:text-sm outline-none transition-colors"
              >
                <option value="১ম পর্ব">১ম পর্ব</option>
                <option value="২য় পর্ব">২য় পর্ব</option>
                <option value="৩য় পর্ব">৩য় পর্ব</option>
                <option value="৪র্থ পর্ব">৪র্থ পর্ব</option>
                <option value="৫ম পর্ব">৫ম পর্ব</option>
                <option value="৬ষ্ঠ পর্ব">৬ষ্ঠ পর্ব</option>
                <option value="৭ম পর্ব">৭ম পর্ব</option>
                <option value="৮ম পর্ব (ইন্টার্নশিপ)">৮ম পর্ব (ইন্টার্নশিপ)</option>
                <option value="পাস আউট / ডুয়েট">পাস আউট / ডুয়েট</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-semibold text-white/70 mb-1.5">
              আপনার বার্তা বা প্রশ্ন *
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              placeholder="আপনি যে বিষয়ে জানতে চান বিস্তারিত লিখুন..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full p-3 bg-[#070D18] border border-white/15 focus:border-amber-400 rounded-xl text-white text-xs sm:text-sm outline-none transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto self-start min-h-[44px] inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-amber-500 to-[#FAAC01] text-gray-950 font-bold text-sm hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{loading ? 'পাঠানো হচ্ছে...' : 'মেসেজ পাঠান'}</span>
          </button>
        </form>
      )}
    </div>
  );
}
