'use client';

import { useState, useEffect } from 'react';
import { Save, Phone, CreditCard, Share2, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { useDemoStore } from '@/lib/demo-store';
import type { DemoSettings } from '@/lib/demo-seed';

export default function AdminSettingsPage() {
  const { db, updateSettings } = useDemoStore();
  const [form, setForm] = useState<DemoSettings>(db.settings);
  const [activeTab, setActiveTab] = useState<'PAYMENT' | 'CONTACT' | 'SOCIAL'>('PAYMENT');

  useEffect(() => {
    setForm(db.settings);
  }, [db.settings]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
    toast.success('সকল সেটিংস সংরক্ষিত ও ওয়েবসাইটে লাইভ সিঙ্ক হয়েছে!');
  };

  return (
    <form onSubmit={handleSave} className="flex flex-col gap-6 max-w-4xl pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">পেমেন্ট ও সাপোর্ট সেটিংস</h1>
          <p className="text-white/55 text-xs sm:text-sm mt-1">
            বিকাশ/নগদ নম্বর, হেল্পলাইন ও সোশ্যাল লিংক পরিবর্তন করলেই চেকআউট ও ফুটারে তাৎক্ষণিক আপডেট হবে।
          </p>
        </div>
        <button
          type="submit"
          className="px-6 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] text-gray-950 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 self-start sm:self-auto shadow-md cursor-pointer"
        >
          <Save className="w-4 h-4" /> সেভ করুন
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center gap-3 text-xs text-emerald-200">
        <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
        <p>
          <strong>লোকাল সিঙ্ক সক্রিয়:</strong> এখানে বিকাশ নম্বর বা হেল্পলাইন পরিবর্তন করে সেভ করলেই অন্য ট্যাবে খোলা চেকআউট ও হোমপেজে সাথে সাথে দেখা যাবে।
        </p>
      </div>

      <div className="flex items-center gap-2 border-b border-white/10 pb-2 overflow-x-auto">
        {[
          { id: 'PAYMENT' as const, label: 'পেমেন্ট নম্বর', icon: CreditCard },
          { id: 'CONTACT' as const, label: 'হেল্পলাইন ও ঠিকানা', icon: Phone },
          { id: 'SOCIAL' as const, label: 'সোশ্যাল ও ভিডিও', icon: Share2 },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
              activeTab === tab.id
                ? 'bg-amber-500 text-gray-950'
                : 'text-white/65 hover:bg-white/5 hover:text-white'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'PAYMENT' && (
        <div className="bg-[#0E0E14] border border-white/[0.08] rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-white/75 mb-1.5">বিকাশ নম্বর (bKash)</label>
              <input
                type="text"
                value={form.bkash_number}
                onChange={(e) => setForm({ ...form, bkash_number: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/75 mb-1.5">নগদ নম্বর (Nagad)</label>
              <input
                type="text"
                value={form.nagad_number}
                onChange={(e) => setForm({ ...form, nagad_number: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/75 mb-1.5">রকেট নম্বর (Rocket)</label>
              <input
                type="text"
                value={form.rocket_number}
                onChange={(e) => setForm({ ...form, rocket_number: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-white/75 mb-1.5">পেমেন্ট নির্দেশনা</label>
            <textarea
              rows={3}
              value={form.payment_instructions}
              onChange={(e) => setForm({ ...form, payment_instructions: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm"
            />
          </div>
        </div>
      )}

      {activeTab === 'CONTACT' && (
        <div className="bg-[#0E0E14] border border-white/[0.08] rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-white/75 mb-1.5">হেল্পলাইন ডিসপ্লে নম্বর</label>
              <input
                type="text"
                value={form.support_phone}
                onChange={(e) => setForm({ ...form, support_phone: e.target.value, helpline_phone: e.target.value.replace(/[^0-9+]/g, '') })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/75 mb-1.5">হোয়াটসঅ্যাপ নম্বর</label>
              <input
                type="text"
                value={form.whatsapp_number}
                onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/75 mb-1.5">সাপোর্ট ইমেইল</label>
              <input
                type="email"
                value={form.support_email}
                onChange={(e) => setForm({ ...form, support_email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/75 mb-1.5">অফিস ঠিকানা</label>
              <input
                type="text"
                value={form.office_address}
                onChange={(e) => setForm({ ...form, office_address: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm"
              />
            </div>
          </div>
        </div>
      )}

      {activeTab === 'SOCIAL' && (
        <div className="bg-[#0E0E14] border border-white/[0.08] rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-white/75 mb-1.5">YouTube চ্যানেল URL</label>
              <input
                type="url"
                value={form.youtube_url}
                onChange={(e) => setForm({ ...form, youtube_url: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/75 mb-1.5">Facebook পেজ URL</label>
              <input
                type="url"
                value={form.facebook_url}
                onChange={(e) => setForm({ ...form, facebook_url: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm font-mono"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-white/75 mb-1.5">হোমপেজ "ভর্তি হওয়ার নিয়ম" YouTube Video ID</label>
              <input
                type="text"
                value={form.guide_video_id}
                onChange={(e) => setForm({ ...form, guide_video_id: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm font-mono"
              />
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
