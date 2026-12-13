"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQ_ITEMS = [
  {
    q: "কীভাবে bKash বা Nagad দিয়ে বই কিনবো?",
    a: "আপনার পছন্দের বইগুলো 'এখনই কিনুন' অথবা 'কার্টে যোগ' করে চেকআউট পেজে যান। সেখানে দেওয়া bKash বা Nagad নম্বরে মোট টাকা Send Money করে আপনার Sender নম্বর ও Transaction ID (TrxID) দিয়ে অর্ডার কনফার্ম করুন।",
  },
  {
    q: "পেমেন্ট করার কতক্ষণ পর বই আনলক হবে?",
    a: "অর্ডার জমা দেওয়ার পর অ্যাডমিন আপনার TrxID যাচাই করবেন। যাচাই সম্পন্ন হয়ে অ্যাপ্রুভ হলেই আপনার স্টুডেন্ট ড্যাশবোর্ডে বইটি স্বয়ংক্রিয়ভাবে আনলক হয়ে যাবে।",
  },
  {
    q: "একসাথে কি ২-৩টা বই কেনা যাবে?",
    a: "হ্যাঁ! যেকোনো বইয়ের নিচে থাকা 'কার্টে যোগ' বাটনে ক্লিক করে একাধিক বই সিলেক্ট করুন। এরপর কার্ট পেজ থেকে এক পেমেন্টেই সবগুলো বই একসাথে অর্ডার করতে পারবেন।",
  },
  {
    q: "বইগুলো কি ডাউনলোড করা যাবে, নাকি ব্রাউজারে পড়তে হবে?",
    a: "কপিরাইট সুরক্ষার জন্য PDF ফাইল ডাউনলোড বন্ধ রাখা হয়েছে। তবে অ্যাপ্রুভ হওয়ার পর মোবাইল বা পিসির ব্রাউজারেই সাদা, সেপিয়া ও ডার্ক মোডে জুম ও সোয়াইপ করে আরামে পড়তে পারবেন।",
  },
  {
    q: "অ্যাকাউন্টের পাসওয়ার্ড পরিবর্তন বা ভুলে গেলে কী করবো?",
    a: "লগইন করা অবস্থায় স্টুডেন্ট ড্যাশবোর্ডের নিচে 'পাসওয়ার্ড পরিবর্তন করুন' অপশন থেকে যেকোনো সময় পাসওয়ার্ড আপডেট করতে পারবেন। আর ভুলে গেলে সাইন ইন পেজের 'পাসওয়ার্ড ভুলে গেছেন?' বাটনে ক্লিক করুন।",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-slate-200 bg-[#F8FAFC] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex items-center gap-2 text-xs font-bold text-[#C97F0A]">
          <HelpCircle className="h-4 w-4" />
          <span>প্রশ্নোত্তর</span>
        </div>
        <h2 className="font-heading mt-1 text-xl font-bold text-[#0B1628] sm:text-2xl">
          সাধারণ কিছু প্রশ্ন (FAQ)
        </h2>

        <div className="mt-5 space-y-2.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-bold text-[#0B1628]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#C97F0A] ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-4 py-3.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
