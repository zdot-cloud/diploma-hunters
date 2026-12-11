'use client';

import { useState } from 'react';
import { Bell, Send, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { formatDateTime } from '@/lib/utils';
import { useDemoStore } from '@/lib/demo-store';

export default function AdminNotificationsPage() {
  const { db, sendNotification, deleteNotification } = useDemoStore();
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [link, setLink] = useState('/courses');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) return;
    sendNotification({
      title,
      message,
      link,
      audience: 'ALL',
    });
    toast.success('সকল শিক্ষার্থীর কাছে নোটিফিকেশন পাঠানো হয়েছে! (বেল আইকনে সাথে সাথে সিঙ্ক হয়েছে)');
    setTitle('');
    setMessage('');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <Bell className="w-6 h-6 text-amber-400" />
          শিক্ষার্থীদের বিজ্ঞপ্তি পাঠান (Live Broadcast)
        </h1>
        <p className="text-xs sm:text-sm text-white/55 mt-1">
          এখান থেকে বিজ্ঞপ্তি পাঠালেই ওয়েবসাইটের উপরের বেল আইকনে তাৎক্ষণিক নতুন নোটিফিকেশন দেখাবে।
        </p>
      </div>

      <form onSubmit={handleSend} className="p-5 sm:p-6 bg-[#0E0E14] border border-white/[0.08] rounded-2xl space-y-4">
        <div>
          <label className="block text-xs font-semibold text-white/75 mb-1.5">বিজ্ঞপ্তির শিরোনাম *</label>
          <input
            type="text"
            required
            placeholder="যেমন: নতুন ব্যাচে ভর্তি চলছে — ২০% বিশেষ ছাড়!"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm focus:outline-none focus:border-amber-400"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-white/75 mb-1.5">বার্তা *</label>
          <textarea
            rows={3}
            required
            placeholder="শিক্ষার্থীদের জন্য বিস্তারিত বিজ্ঞপ্তি লিখুন..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm focus:outline-none focus:border-amber-400"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-white/75 mb-1.5">লিংক (ঐচ্ছিক)</label>
          <input
            type="text"
            placeholder="/courses"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm font-mono focus:outline-none focus:border-amber-400"
          />
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-5 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] text-gray-950 font-extrabold text-xs sm:text-sm rounded-xl inline-flex items-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" /> সবার কাছে পাঠান
          </button>
        </div>
      </form>

      <div className="space-y-3">
        <h2 className="text-sm font-bold text-white/70 uppercase tracking-wider">সাম্প্রতিক বিজ্ঞপ্তিসমূহ</h2>
        {db.notifications.map((n) => (
          <div key={n.id} className="p-4 bg-[#0E0E14] border border-white/[0.08] rounded-2xl flex items-start justify-between gap-3">
            <div>
              <h4 className="font-bold text-white text-sm">{n.title}</h4>
              <p className="text-xs text-white/60 mt-0.5">{n.message}</p>
              <span className="text-[11px] text-white/40 mt-1 block">{formatDateTime(n.createdAt)} • {n.audience}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                deleteNotification(n.id);
                toast.info('বিজ্ঞপ্তি মুছে ফেলা হয়েছে');
              }}
              className="p-1.5 text-rose-400 hover:bg-rose-500/15 rounded-lg cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
