'use client';

import { useState } from 'react';
import { 
  Save, 
  Loader2, 
  Phone, 
  CreditCard, 
  Share2, 
  UploadCloud, 
  ExternalLink, 
  Key, 
  ShieldCheck, 
  Check,
  Lock
} from 'lucide-react';
import { toast } from 'sonner';
import { ImageUploader } from '@/components/ui/ImageUploader';

export function SettingsManager({ initialSettings }: { initialSettings: Record<string, string> }) {
  const [settings, setSettings] = useState<Record<string, string>>(initialSettings);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'PAYMENT' | 'CONTACT' | 'STORAGE' | 'SOCIAL'>('PAYMENT');

  const handleChange = (key: string, value: string) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      if (!res.ok) throw new Error('Failed to save settings');
      toast.success('প্রয়োজনীয় সেটিংস সফলভাবে সংরক্ষিত হয়েছে!');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="flex flex-col gap-6 max-w-5xl mx-auto pb-24">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            প্রয়োজনীয় অপারেশনাল সেটিংস (Operational Settings)
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            শিক্ষার্থীদের পেমেন্ট অ্যাকাউন্ট নম্বর, সাপোর্ট হেল্পলাইন ও ক্লাউড স্টোরেজ পরিচালনা করুন।
          </p>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2.5 bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 rounded-xl text-sm font-bold hover:opacity-90 transition-opacity flex items-center gap-2 self-start sm:self-auto shadow-sm disabled:opacity-50 cursor-pointer"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          সেভ করুন
        </button>
      </div>

      {/* Website Protection Notice */}
      <div className="p-4 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 flex items-center gap-3 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 shadow-2xs">
        <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
        <p className="leading-relaxed">
          <strong>সুরক্ষিত ওয়েবসাইট নীতি:</strong> ওয়েবসাইটের মূল ডিজাইন, লেআউট ও কোড স্থায়ীভাবে লকড। অ্যাডমিন থেকে ডিজাইন নষ্ট বা পরিবর্তন করা যাবে না; শুধুমাত্র দৈনন্দিন পরিচালনার জন্য যা প্রয়োজন (পেমেন্ট নম্বর, সাপোর্ট হেল্পলাইন ও ক্লাউড স্টোরেজ কী) তা এখানে পরিবর্তনযোগ্য।
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 pb-2 overflow-x-auto">
        {[
          { id: 'PAYMENT', label: 'পেমেন্ট গেটওয়ে নম্বর', icon: CreditCard },
          { id: 'CONTACT', label: 'হেল্পলাইন ও সাপোর্ট', icon: Phone },
          { id: 'STORAGE', label: 'ImgBB ক্লাউড স্টোরেজ', icon: UploadCloud },
          { id: 'SOCIAL', label: 'সোশ্যাল মিডিয়া চ্যানেল', icon: Share2 },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'bg-brand-navy text-white dark:bg-brand-amber dark:text-gray-950 shadow-xs'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: PAYMENT GATEWAYS */}
      {activeTab === 'PAYMENT' && (
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-xs space-y-4">
          <div className="border-b border-gray-100 dark:border-gray-800 pb-3">
            <h2 className="font-bold text-base text-gray-900 dark:text-white">
              ম্যানুয়াল পেমেন্ট নম্বর ও নির্দেশনা
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              কোর্স কেনার সময় চেকআউট পেজে শিক্ষার্থীরা এই নম্বরগুলোতে সেন্ড মানি করে TrxID প্রদান করবে।
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                বিকাশ নম্বর (bKash)
              </label>
              <input
                type="text"
                placeholder="যেমন: 01700000000"
                value={settings['bkash_number'] || '01700000000'}
                onChange={(e) => handleChange('bkash_number', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                নগদ নম্বর (Nagad)
              </label>
              <input
                type="text"
                placeholder="যেমন: 01800000000"
                value={settings['nagad_number'] || '01800000000'}
                onChange={(e) => handleChange('nagad_number', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                রকেট নম্বর (Rocket)
              </label>
              <input
                type="text"
                placeholder="যেমন: 01900000000"
                value={settings['rocket_number'] || '01900000000'}
                onChange={(e) => handleChange('rocket_number', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
              পেমেন্ট নির্দেশনা (Instructions for Students)
            </label>
            <textarea
              rows={3}
              value={settings['payment_instructions'] || 'নিচের বিকাশ, নগদ অথবা রকেট নাম্বারে Send Money করুন এবং ট্রানজেকশন আইডি (TrxID) দিয়ে সাবমিট করুন। অ্যাডমিন ভেরিফাই করে কোর্স এনরোল সম্পন্ন করে দিবে।'}
              onChange={(e) => handleChange('payment_instructions', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm leading-relaxed"
            />
          </div>
        </div>
      )}

      {/* TAB 2: SUPPORT & CONTACT */}
      {activeTab === 'CONTACT' && (
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-xs space-y-4">
          <div className="border-b border-gray-100 dark:border-gray-800 pb-3">
            <h2 className="font-bold text-base text-gray-900 dark:text-white">
              যোগাযোগ ও সাপোর্ট হেল্পলাইন
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              শিক্ষার্থীরা কোনো সমস্যায় পড়লে এই নম্বর বা ঠিকানায় যোগাযোগ করতে পারবে।
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                সাপোর্ট ফোন নম্বর (Helpline)
              </label>
              <input
                type="text"
                value={settings['support_phone'] || '+880 1700-000000'}
                onChange={(e) => handleChange('support_phone', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                হোয়াটসঅ্যাপ নম্বর (WhatsApp)
              </label>
              <input
                type="text"
                value={settings['whatsapp_number'] || '+8801700000000'}
                onChange={(e) => handleChange('whatsapp_number', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                সাপোর্ট ইমেইল (Email)
              </label>
              <input
                type="email"
                value={settings['support_email'] || 'support@diplomahunters.com'}
                onChange={(e) => handleChange('support_email', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                টেলিগ্রাম সাপোর্ট লিংক (ঐচ্ছিক)
              </label>
              <input
                type="text"
                value={settings['telegram_link'] || 'https://t.me/diplomahunters'}
                onChange={(e) => handleChange('telegram_link', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
              অফিস ঠিকানা (Office Address)
            </label>
            <input
              type="text"
              value={settings['office_address'] || 'মিরপুর, ঢাকা - ১২১৬, বাংলাদেশ'}
              onChange={(e) => handleChange('office_address', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
            />
          </div>
        </div>
      )}

      {/* TAB 3: IMGBB STORAGE */}
      {activeTab === 'STORAGE' && (
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 dark:border-gray-800 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0 border border-sky-100 dark:border-sky-900">
                <UploadCloud className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-bold text-lg text-gray-900 dark:text-white flex items-center gap-2">
                  ImgBB ক্লাউড স্টোরেজ API
                  {settings['imgbb_api_key'] ? (
                    <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-green-50 text-green-600 dark:bg-green-950/60 dark:text-green-400 border border-green-200 dark:border-green-800 flex items-center gap-1">
                      <Check className="w-3 h-3" /> সক্রিয় (Active)
                    </span>
                  ) : (
                    <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                      লোকাল মোড
                    </span>
                  )}
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  কোর্স থাম্বনেইল ও ব্যানার সরাসরি ImgBB ক্লাউড CDN (https://i.ibb.co) এ হোস্ট হয়।
                </p>
              </div>
            </div>

            <a
              href="https://api.imgbb.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900 rounded-xl text-xs font-bold transition-colors border border-sky-200 dark:border-sky-800 shrink-0"
            >
              <Key className="w-3.5 h-3.5" />
              ফ্রি ImgBB API Key নিন
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-800 dark:text-gray-200 mb-1.5 flex items-center gap-1.5">
              <Key className="w-4 h-4 text-brand-600 dark:text-brand-amber" />
              আপনার ImgBB API Key
            </label>
            <input
              type="text"
              placeholder="যেমন: 4b29e782a632b69429ba..."
              value={settings['imgbb_api_key'] || ''}
              onChange={(e) => handleChange('imgbb_api_key', e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm font-mono tracking-wider focus:ring-2 focus:ring-sky-500"
            />
            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1.5">
              কী পেস্ট করে উপরের <strong>&ldquo;সেভ করুন&rdquo;</strong> বাটনে চাপ দিন।
            </p>
          </div>

          {/* Test Uploader */}
          <div className="pt-4 border-t border-gray-100 dark:border-gray-800 space-y-3">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">
              টেস্ট আপলোড
            </h3>
            <div className="max-w-md">
              <ImageUploader
                label="টেস্ট ইমেজ আপলোড"
                description="সফল হলে তাৎক্ষণিক ImgBB লিংক তৈরি হবে।"
                value={settings['test_upload_url'] || ''}
                onChange={(url) => handleChange('test_upload_url', url)}
                aspectRatio="video"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: SOCIAL CHANNELS */}
      {activeTab === 'SOCIAL' && (
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-xs space-y-4">
          <div className="border-b border-gray-100 dark:border-gray-800 pb-3">
            <h2 className="font-bold text-base text-gray-900 dark:text-white">
              অফিশিয়াল সোশ্যাল মিডিয়া চ্যানেল
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              ফুটার ও হেডারে প্রদর্শিত সোশ্যাল মিডিয়া লিংক।
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                ইউটিউব চ্যানেল লিংক (YouTube)
              </label>
              <input
                type="url"
                value={settings['youtube_url'] || 'https://www.youtube.com/@Diplomahunters'}
                onChange={(e) => handleChange('youtube_url', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                ফেসবুক পেজ লিংক (Facebook)
              </label>
              <input
                type="url"
                value={settings['facebook_url'] || 'https://www.facebook.com/engineering.education.byShad'}
                onChange={(e) => handleChange('facebook_url', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm font-mono"
              />
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
