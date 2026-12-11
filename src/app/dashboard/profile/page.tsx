'use client';

import { useState, useEffect } from 'react';
import { User, Phone, Mail, Lock, Calendar, Save, ArrowLeft, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';
import { ImageUploader } from '@/components/ui/ImageUploader';
import { useDemoStore } from '@/lib/demo-store';

export default function ProfilePage() {
  const { currentUser, updateProfile, changePassword } = useDemoStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || '');
      setPhone(currentUser.phone || '');
      setAvatarUrl(currentUser.avatarUrl || '');
    }
  }, [currentUser]);

  if (!currentUser) return null;

  const handleUpdateInfo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = updateProfile({ name, phone });
    if (!res.ok) {
      toast.error(res.error || 'আপডেট করা যায়নি');
      return;
    }
    toast.success('প্রোফাইল তথ্য সফলভাবে আপডেট ও সিঙ্ক হয়েছে!');
  };

  const handleAvatarChange = (newUrl: string) => {
    setAvatarUrl(newUrl);
    updateProfile({ avatarUrl: newUrl });
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error('নতুন পাসওয়ার্ড দুটি মিলছে না!');
      return;
    }
    if (newPassword.length < 6) {
      toast.error('নতুন পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।');
      return;
    }
    const res = changePassword(currentPassword, newPassword);
    if (!res.ok) {
      toast.error(res.error || 'পাসওয়ার্ড পরিবর্তন করা যায়নি');
      return;
    }
    toast.success('পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে!');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <Link href="/dashboard" className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 mb-2">
          <ArrowLeft className="w-3.5 h-3.5" /> ড্যাশবোর্ডে ফিরুন
        </Link>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white">
          আমার প্রোফাইল ও অ্যাকাউন্ট সেটিংস
        </h1>
        <p className="text-xs sm:text-sm text-white/60 mt-0.5">
          আপনার ব্যক্তিগত তথ্য এবং পাসওয়ার্ড আপডেট করুন।
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#0E0E14] border border-white/[0.08] rounded-2xl md:rounded-3xl p-6 flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gradient-to-tr from-amber-500 to-[#FAAC01] text-gray-950 flex items-center justify-center font-black text-3xl shadow-lg mb-4 border-2 border-white/10">
            {currentUser.avatarUrl ? (
              <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-full h-full object-cover" />
            ) : (
              currentUser.name.charAt(0)
            )}
          </div>
          <h3 className="font-bold text-base text-white">{currentUser.name}</h3>
          <p className="text-xs text-white/50 mt-0.5 truncate max-w-full">{currentUser.email}</p>

          <div className="w-full mt-4 pt-4 border-t border-white/[0.08]">
            <ImageUploader label="প্রোফাইল ছবি" value={avatarUrl} onChange={handleAvatarChange} aspectRatio="square" />
          </div>

          <div className="w-full mt-6 pt-6 border-t border-white/[0.08] space-y-3 text-left">
            <div className="flex items-center gap-2.5 text-xs text-white/70">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>
                স্ট্যাটাস: <strong className="text-emerald-400">সক্রিয় (Active)</strong>
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-white/70">
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>
                যুক্ত হয়েছেন:{' '}
                {new Date(currentUser.createdAt).toLocaleDateString('bn-BD', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <form
            onSubmit={handleUpdateInfo}
            className="bg-[#0E0E14] border border-white/[0.08] rounded-2xl md:rounded-3xl p-5 sm:p-6 space-y-4"
          >
            <h2 className="font-bold text-base text-white border-b border-white/[0.08] pb-3">ব্যক্তিগত তথ্য</h2>

            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1.5">পূর্ণ নাম</label>
              <div className="relative">
                <User className="w-4 h-4 text-white/40 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1.5">ইমেইল অ্যাড্রেস</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-white/40 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    disabled
                    value={currentUser.email}
                    className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl border border-white/5 bg-white/5 text-white/40 text-sm cursor-not-allowed"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1.5">ফোন নম্বর</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-white/40 absolute left-3.5 top-3.5" />
                  <input
                    type="tel"
                    placeholder="01XXXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="min-h-[44px] px-5 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] text-gray-950 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-2 shadow-md cursor-pointer"
              >
                <Save className="w-4 h-4" /> পরিবর্তন সেভ করুন
              </button>
            </div>
          </form>

          <form
            onSubmit={handleChangePassword}
            className="bg-[#0E0E14] border border-white/[0.08] rounded-2xl md:rounded-3xl p-5 sm:p-6 space-y-4"
          >
            <h2 className="font-bold text-base text-white border-b border-white/[0.08] pb-3">পাসওয়ার্ড পরিবর্তন করুন</h2>

            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1.5">বর্তমান পাসওয়ার্ড</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-white/40 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  placeholder="আপনার বর্তমান পাসওয়ার্ড"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1.5">নতুন পাসওয়ার্ড</label>
                <input
                  type="password"
                  required
                  placeholder="কমপক্ষে ৬ অক্ষর"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1.5">পুনরায় নতুন পাসওয়ার্ড</label>
                <input
                  type="password"
                  required
                  placeholder="একই পাসওয়ার্ড দিন"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="min-h-[44px] px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer"
              >
                <Lock className="w-4 h-4" /> পাসওয়ার্ড আপডেট করুন
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
