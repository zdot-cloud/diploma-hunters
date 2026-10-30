'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  Star, 
  Quote, 
  GraduationCap, 
  Building2, 
  Award, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  polytechnic: string;
  department: string;
  deptKey: 'computer' | 'electrical' | 'civil' | 'duet';
  cgpa: string;
  achievement: string;
  quote: string;
  courseTaken: string;
  avatarText: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'তানভীর আহমেদ',
    polytechnic: 'ঢাকা পলিটেকনিক ইনস্টিটিউট',
    department: 'কম্পিউটার টেকনোলজি',
    deptKey: 'computer',
    cgpa: '৩.৯৬',
    achievement: 'সেমিস্টার টপার ও ডিপার্টমেন্ট ১ম স্থান',
    quote: 'সি প্রোগ্রামিং এবং ডাটা স্ট্রাকচার নিয়ে আগে অনেক ভীতি ছিল। ডিপ্লোমা হান্টার্সের রেকর্ডেড ক্লাস ও হ্যান্ডনোট দেখে বোর্ড পরীক্ষায় প্রতিটি প্রশ্ন হুবহু কমন পেয়েছি। ৩.৯৬ সিজিপিএ অর্জনে প্ল্যাটফর্মটি অসাধারণ ভূমিকা রেখেছে।',
    courseTaken: 'কম্পিউটার ৪র্থ পর্ব পূর্ণাঙ্গ ব্যাচ',
    avatarText: 'তা'
  },
  {
    id: 2,
    name: 'মেহেদী হাসান',
    polytechnic: 'চট্টগ্রাম পলিটেকনিক ইনস্টিটিউট',
    department: 'ইলেকট্রিক্যাল টেকনোলজি',
    deptKey: 'duet',
    cgpa: '৩.৯১',
    achievement: 'ডুয়েট (DUET) এডমিশন ৪২তম মেরিট',
    quote: 'ডিপ্লোমা চলাকালীন বেসিক ইলেকট্রিসিটি ও এসি সার্কিটের যে গাণিতিক বুনিয়াদ ডিপ্লোমা হান্টার্স তৈরি করে দিয়েছিল, সেটাই পরবর্তীতে ডুয়েট ভর্তি পরীক্ষায় আমাকে টপ মেরিট পেতে সাহায্য করেছে। শিক্ষকদের আন্তরিকতা অতুলনীয়।',
    courseTaken: 'ডুয়েট এডমিশন বেসিক ফাউন্ডেশন কোর্স',
    avatarText: 'মে'
  },
  {
    id: 3,
    name: 'সুমাইয়া আক্তার',
    polytechnic: 'রাজশাহী পলিটেকনিক ইনস্টিটিউট',
    department: 'সিভিল টেকনোলজি',
    deptKey: 'civil',
    cgpa: '৩.৮৮',
    achievement: '৭ম পর্ব ফাইনাল স্টার মার্কস',
    quote: 'হাইড্রোলিক্স ও সার্ভেয়িংয়ের ম্যাথগুলো ক্লাসে অনেকেই ক্লিয়ার করতে পারত না। কিন্তু এখানে প্রতিটি সূত্র বাস্তব সাইট কাজের সাথে মিলিয়ে বোঝানো হয়েছে। ডিপ্লোমা হান্টার্স ছাড়া এত ভালো ফলাফল সম্ভব ছিল না।',
    courseTaken: 'সিভিল ৭ম পর্ব স্পেশাল প্যাকেজ',
    avatarText: 'সু'
  },
  {
    id: 4,
    name: 'আরিফুর রহমান',
    polytechnic: 'রংপুর পলিটেকনিক ইনস্টিটিউট',
    department: 'কম্পিউটার টেকনোলজি',
    deptKey: 'computer',
    cgpa: '৩.৯৪',
    achievement: 'বোর্ড মেরিট তালিকায় অন্তর্ভুক্ত',
    quote: 'অন্যান্য জায়গায় শুধু প্রশ্ন দাগিয়ে দেওয়া হতো, কিন্তু ডিপ্লোমা হান্টার্সে কোডিং হাতে-কলমে রান করিয়ে দেখানো হয়। তাদের প্রজেক্ট বেসড লার্নিং আমাকে এখন ফ্রিল্যান্সিংয়েও সাহায্য করছে।',
    courseTaken: 'পাইথন ও ডাটাবেস হ্যান্ডস-অন কোর্স',
    avatarText: 'আ'
  },
  {
    id: 5,
    name: 'শাকিল হোসেন',
    polytechnic: 'বগুড়া পলিটেকনিক ইনস্টিটিউট',
    department: 'ইলেকট্রিক্যাল টেকনোলজি',
    deptKey: 'electrical',
    cgpa: '৩.৮৫',
    achievement: 'টানা তিন সেমিস্টার ৩.৮০+ সিজিপিএ',
    quote: 'পরীক্ষার আগের রাতের স্পেশাল রিভিশন শিট এবং সাজেশনগুলো জাস্ট ম্যাজিকের মতো কাজ করে। প্রতিটি অধ্যায়ের সারসংক্ষেপ এত সুন্দরভাবে সাজানো যে খুব অল্প সময়ে রিভিশন দেওয়া যায়।',
    courseTaken: 'ইলেকট্রিক্যাল সার্কিটস ও মেশিনারি কোর্স',
    avatarText: 'শা'
  },
  {
    id: 6,
    name: 'নুসরাত জাহান',
    polytechnic: 'ময়মনসিংহ পলিটেকনিক ইনস্টিটিউট',
    department: 'সিভিল টেকনোলজি',
    deptKey: 'civil',
    cgpa: '৩.৯০',
    achievement: 'এস্টিমেটিং অ্যান্ড কস্টিং এ সর্বোচ্চ নম্বর',
    quote: 'অনলাইনে এত গোছানো ও আন্তরিক প্রকৌশল শিক্ষা প্ল্যাটফর্ম আগে দেখিনি। তাদের মেন্টররা যেকোনো প্রশ্নের উত্তর গ্রুপে খুব দ্রুত বুঝিয়ে দেন। সকল পলিটেকনিক জুনিয়রদের জন্য আমি এটি নির্দ্বিধায় সাজেস্ট করি।',
    courseTaken: 'সিভিল স্ট্রাকচারাল ডিজাইন ব্যাচ',
    avatarText: 'নু'
  }
];

export default function TestimonialsPage() {
  const [filter, setFilter] = useState<'all' | 'computer' | 'electrical' | 'civil' | 'duet'>('all');

  const filtered = TESTIMONIALS.filter(t => filter === 'all' || t.deptKey === filter);

  return (
    <div className="relative min-h-[85vh] bg-[#070707] text-white py-12 md:py-20 overflow-x-hidden">
      {/* Desktop celestial ambient lights */}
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
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>শিক্ষার্থীদের রিভিউ ও সাফল্য</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-white tracking-tight mb-4 leading-tight">
            ডিপ্লোমা হান্টার্স শিক্ষার্থীদের সাফল্যের গল্প
          </h1>

          <p className="text-white/60 max-w-2xl mx-auto text-xs sm:text-sm md:text-base leading-relaxed px-2">
            বাংলাদেশের বিভিন্ন পলিটেকনিক ইনস্টিটিউটের কৃতী শিক্ষার্থীদের বাস্তব অভিজ্ঞতা ও বোর্ডের সেরা ফলাফলের গল্প শুনুন।
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {[
            { id: 'all', label: 'সকল সাফল্য' },
            { id: 'computer', label: 'কম্পিউটার' },
            { id: 'electrical', label: 'ইলেকট্রিক্যাল' },
            { id: 'civil', label: 'সিভিল' },
            { id: 'duet', label: 'ডুয়েট এডমিশন' },
          ].map(f => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id as any)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all min-h-[40px] ${
                filter === f.id
                  ? 'bg-amber-500 text-gray-950 shadow-md'
                  : 'bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-16">
          {filtered.map(t => (
            <div
              key={t.id}
              className="bg-[#0A121E] border border-white/10 hover:border-amber-500/40 rounded-3xl p-6 flex flex-col justify-between shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              <div>
                {/* Top Quote & Rating */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 stroke-none" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-white/15 group-hover:text-amber-500/30 transition-colors" />
                </div>

                {/* Achievement Badge */}
                <div className="inline-block px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold mb-4">
                  {t.achievement}
                </div>

                {/* Quote Text */}
                <p className="text-white/75 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 to-[#FAAC01] text-gray-950 font-bold text-sm flex items-center justify-center shrink-0">
                    {t.avatarText}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors">
                      {t.name}
                    </h4>
                    <span className="text-[11px] text-white/50 block">
                      {t.polytechnic}
                    </span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-[10px] text-white/40 block">সিজিপিএ</span>
                  <span className="text-base font-black text-amber-400 font-english">
                    {t.cgpa}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call To Action Banner */}
        <div className="rounded-3xl border border-white/10 bg-[#0E1828] p-8 md:p-12 text-center flex flex-col items-center">
          <Award className="w-12 h-12 text-amber-400 mb-4" />
          <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-3">
            পরবর্তী সাফল্যের গল্পটি হোক আপনার!
          </h2>
          <p className="text-white/60 text-xs sm:text-sm max-w-lg mb-6">
            দেরি না করে আজই পছন্দের কোর্সে যুক্ত হয়ে আপনার সেমিস্টার পরীক্ষার প্রস্তুতিতে নতুন মাত্রা দিন।
          </p>
          <Link
            href="/courses"
            prefetch={false}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-[#FAAC01] text-gray-950 font-bold text-sm hover:scale-105 transition-transform"
          >
            <span>কোর্সসমূহ এক্সপ্লোর করুন</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
