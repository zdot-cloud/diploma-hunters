'use client';

import { useState, useEffect } from 'react';
import { User, Phone, Mail, Lock, Calendar, Save, Loader2, ArrowLeft, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';
import { ImageUploader } from '@/components/ui/ImageUploader';

export default function ProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');

  // Password change states
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [changingPass, setChangingPass] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch('/api/user/profile');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setProfile(data.user);
      setName(data.user.name || '');
      setPhone(data.user.phone || '');
      setAvatarUrl(data.user.avatarUrl || '');
    } catch (err: any) {
      toast.error(err.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      toast.success(data.message || 'প্রোফাইল আপডেট হয়েছে!');
      setProfile(data.user);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarChange = async (newUrl: string) => {
    setAvatarUrl(newUrl);
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ avatarUrl: newUrl }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      toast.success('প্রোফাইল ছবি সফলভাবে আপডেট হয়েছে!');
      setProfile((prev: any) => ({ ...prev, avatarUrl: newUrl }));
    } catch (err: any) {
      toast.error(err.message || 'ছবি সংরক্ষণে ত্রুটি');
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error('নতুন পাসওয়ার্ড দুটি মিলছে না!');
      return;
    }
    if (newPassword.length < 6) {
      toast.error('নতুন পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।');
      return;
    }

    setChangingPass(true);
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      toast.success('পাসওয়ার্ড সফলভাবে পরিবর্তন করা হয়েছে!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setChangingPass(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-white/50">
        <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/dashboard"
            className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 mb-2 transition-colors touch-manipulation"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> ড্যাশবোর্ডে ফিরুন
          </Link>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white">
            আমার প্রোফাইল ও অ্যাকাউন্ট সেটিংস
          </h1>
          <p className="text-xs sm:text-sm text-white/60 mt-0.5">
            আপনার ব্যক্তিগত তথ্য এবং সিকিউরিটি পাসওয়ার্ড আপডেট করুন।
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left: User Card */}
        <div className="bg-[#0E0E14] border border-white/[0.08] rounded-2xl md:rounded-3xl p-6 shadow-sm flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gradient-to-tr from-amber-500 to-[#FAAC01] text-gray-950 flex items-center justify-center font-black text-3xl shadow-lg mb-4 border-2 border-white/10">
            {profile?.avatarUrl ? (
              <img src={profile.avatarUrl} alt={profile?.name} className="w-full h-full object-cover" />
            ) : profile?.name ? (
              profile.name.charAt(0)
            ) : (
              'U'
            )}
          </div>
          <h3 className="font-bold text-base text-white">{profile?.name}</h3>
          <p className="text-xs text-white/50 mt-0.5 truncate max-w-full">{profile?.email}</p>

          {/* Avatar Uploader */}
          <div className="w-full mt-4 pt-4 border-t border-white/[0.08]">
            <ImageUploader
              label="ছবি পরিবর্তন"
              description="ক্লাউড স্টোরেজে সেভ হবে"
              value={avatarUrl}
              onChange={handleAvatarChange}
              aspectRatio="square"
            />
          </div>

          <div className="w-full mt-6 pt-6 border-t border-white/[0.08] space-y-3 text-left">
            <div className="flex items-center gap-2.5 text-xs text-white/70">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>স্ট্যাটাস: <strong className="text-emerald-400">সক্রিয় (Active)</strong></span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-white/70">
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>
                যুক্ত হয়েছেন:{' '}
                {new Date(profile?.createdAt).toLocaleDateString('bn-BD', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Update Forms */}
        <div className="md:col-span-2 space-y-6">
          {/* Form 1: General Info */}
          <form
            onSubmit={handleUpdateInfo}
            className="bg-[#0E0E14] border border-white/[0.08] rounded-2xl md:rounded-3xl p-5 sm:p-6 shadow-sm space-y-4"
          >
            <h2 className="font-bold text-base text-white border-b border-white/[0.08] pb-3">
              ব্যক্তিগত তথ্য
            </h2>

            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1.5">
                পূর্ণ নাম
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-white/40 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-base sm:text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1.5">
                  ইমেইল অ্যাড্রেস
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-white/40 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    disabled
                    value={profile?.email || ''}
                    className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl border border-white/5 bg-white/5 text-white/40 text-base sm:text-sm cursor-not-allowed"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1.5">
                  ফোন নম্বর
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-white/40 absolute left-3.5 top-3.5" />
                  <input
                    type="tel"
                    placeholder="01XXXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-base sm:text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 font-mono transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={saving}
                className="min-h-[44px] px-5 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#D97706] text-gray-950 rounded-xl text-xs sm:text-sm font-extrabold active:scale-[0.98] transition-all flex items-center gap-2 shadow-md shadow-amber-500/20 touch-manipulation cursor-pointer disabled:opacity-50"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                পরিবর্তন সেভ করুন
              </button>
            </div>
          </form>

          {/* Form 2: Password Change */}
          <form
            onSubmit={handleChangePassword}
            className="bg-[#0E0E14] border border-white/[0.08] rounded-2xl md:rounded-3xl p-5 sm:p-6 shadow-sm space-y-4"
          >
            <h2 className="font-bold text-base text-white border-b border-white/[0.08] pb-3">
              পাসওয়ার্ড পরিবর্তন করুন
            </h2>

            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1.5">
                বর্তমান পাসওয়ার্ড
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-white/40 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  placeholder="আপনার বর্তমান পাসওয়ার্ড দিন"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-base sm:text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1.5">
                  নতুন পাসওয়ার্ড
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-white/40 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    required
                    placeholder="কমপক্ষে ৬ অক্ষর"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-base sm:text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1.5">
                  নতুন পাসওয়ার্ড নিশ্চিত করুন
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-white/40 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    required
                    placeholder="একই পাসওয়ার্ড পুনরায় দিন"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-base sm:text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={changingPass}
                className="min-h-[44px] px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs sm:text-sm font-bold active:scale-[0.98] transition-all flex items-center gap-2 touch-manipulation cursor-pointer disabled:opacity-50"
              >
                {changingPass ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Lock className="w-4 h-4" />
                )}
                পাসওয়ার্ড আপডেট করুন
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
