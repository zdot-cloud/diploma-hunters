'use client';

import { useState } from 'react';
import { Bell, Plus, Send, Radio, User, BookOpen, X, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { formatDateTime } from '@/lib/utils';

interface Notification {
  id: string;
  title: string;
  message: string;
  link: string | null;
  audience: string;
  type: string;
  createdAt: string;
  user: { name: string; email: string } | null;
}

export function NotificationManager({ initialNotifications }: { initialNotifications: Notification[] }) {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    message: '',
    link: '',
    audience: 'USER',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/admin/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send notification');

      setNotifications([data.notification, ...notifications]);
      toast.success('নোটিফিকেশন সফলভাবে পাঠানো হয়েছে!');
      setIsModalOpen(false);
      setFormData({ title: '', message: '', link: '', audience: 'USER' });
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Bell className="w-6 h-6 text-brand-600 dark:text-brand-amber" />
            নোটিফিকেশন ও ঘোষণা সিস্টেম
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            শিক্ষার্থীদের তাৎক্ষণিক নোটিশ, ক্লাসের আপডেট ও নোটিফিকেশন পাঠান।
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 font-bold rounded-xl text-sm hover:opacity-90 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          নতুন বিজ্ঞপ্তি পাঠান
        </button>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {notifications.length === 0 ? (
            <div className="p-12 text-center text-gray-400 text-sm">
              কোনো নোটিফিকেশন হিস্ট্রি পাওয়া যায়নি।
            </div>
          ) : (
            notifications.map((n) => (
              <div key={n.id} className="p-4 sm:p-5 hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-amber uppercase">
                      {n.audience === 'USER' ? 'সকল শিক্ষার্থী (Broadcast)' : 'নির্দিষ্ট শিক্ষার্থী'}
                    </span>
                    <span className="text-xs text-gray-400">{formatDateTime(n.createdAt)}</span>
                  </div>
                  <h3 className="font-bold text-sm text-gray-900 dark:text-white mb-0.5">{n.title}</h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 max-w-2xl">{n.message}</p>
                </div>

                {n.link && (
                  <div className="text-xs font-mono text-gray-400 truncate max-w-[200px]">
                    লিংক: {n.link}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-200 dark:border-gray-800">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800 mb-4">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                নতুন বিজ্ঞপ্তি পাঠান
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">বিজ্ঞপ্তির শিরোনাম *</label>
                <input
                  type="text"
                  required
                  placeholder="যেমন: ৩য় পর্বের আজকের লাইভ ক্লাসের সময় পরিবর্তন"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">বার্তা / মেসেজ *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="বিজ্ঞপ্তির বিস্তারিত বিবরণ লিখুন..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm leading-relaxed"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">লিংক বা ইউআরএল (ঐচ্ছিক)</label>
                <input
                  type="text"
                  placeholder="যেমন: /notices অথবা /courses/..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                  value={formData.link}
                  onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100 dark:border-gray-800 mt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-100"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2.5 bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 font-bold rounded-xl text-sm hover:opacity-90 disabled:opacity-50 flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  {loading ? 'পাঠানো হচ্ছে...' : 'বিজ্ঞপ্তি পাঠান'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
