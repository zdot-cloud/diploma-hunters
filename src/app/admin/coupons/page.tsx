'use client';

import { useState } from 'react';
import { Tag, Plus, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import { useDemoStore } from '@/lib/demo-store';

export default function AdminCouponsPage() {
  const { db, saveCoupon, toggleCouponActive, deleteCoupon } = useDemoStore();
  const [isAdding, setIsAdding] = useState(false);
  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');
  const [discountType, setDiscountType] = useState<'PERCENT' | 'FIXED'>('PERCENT');
  const [discountValue, setDiscountValue] = useState('15');
  const [minOrderAmount, setMinOrderAmount] = useState('0');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const res = saveCoupon({
      code,
      description: description || 'বিশেষ ডিসকাউন্ট কুপন',
      discountType,
      discountValue: Number(discountValue) || 10,
      maxDiscount: discountType === 'PERCENT' ? 500 : null,
      minOrderAmount: Number(minOrderAmount) || 0,
      usageLimit: 500,
      isActive: true,
    });
    if (!res.ok) {
      toast.error(res.error || 'কুপন তৈরি করা যায়নি');
      return;
    }
    toast.success(`কুপন "${code.toUpperCase()}" তৈরি হয়েছে! এখনই চেকআউট পেজে ব্যবহার করা যাবে।`);
    setCode('');
    setDescription('');
    setIsAdding(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Tag className="w-6 h-6 text-amber-400" />
            ডিসকাউন্ট কুপন ও অফার
          </h1>
          <p className="text-xs sm:text-sm text-white/55 mt-1">
            এখানে তৈরি করা যেকোনো কুপন তাৎক্ষণিক চেকআউট পেজে কার্যকর হবে।
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAdding(!isAdding)}
          className="px-4 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] text-gray-950 font-extrabold rounded-xl text-xs sm:text-sm flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          {isAdding ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {isAdding ? 'বাতিল' : 'নতুন কুপন'}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleCreate} className="p-5 bg-[#0E0E14] border border-amber-500/30 rounded-2xl space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-white/75 mb-1">কুপন কোড *</label>
              <input
                type="text"
                required
                placeholder="EID25"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white font-mono text-sm uppercase"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/75 mb-1">ডিসকাউন্ট ধরন</label>
              <select
                value={discountType}
                onChange={(e) => setDiscountType(e.target.value as 'PERCENT' | 'FIXED')}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm"
              >
                <option value="PERCENT">শতাংশ (%)</option>
                <option value="FIXED">নির্দিষ্ট টাকা (৳)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/75 mb-1">ছাড়ের পরিমাণ *</label>
              <input
                type="number"
                required
                min="1"
                value={discountValue}
                onChange={(e) => setDiscountValue(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/75 mb-1">ন্যূনতম অর্ডার (৳)</label>
              <input
                type="number"
                min="0"
                value={minOrderAmount}
                onChange={(e) => setMinOrderAmount(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/75 mb-1">বিবরণ</label>
            <input
              type="text"
              placeholder="যেমন: পলিটেকনিক শিক্ষার্থীদের স্পেশাল অফার"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#14141E] border border-white/10 text-white text-sm"
            />
          </div>
          <div className="flex justify-end">
            <button type="submit" className="px-5 py-2 bg-amber-500 text-gray-950 font-extrabold text-xs rounded-xl cursor-pointer">
              কুপন সেভ করুন
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {db.coupons.map((cpn) => (
          <div key={cpn.id} className="bg-[#0E0E14] border border-white/[0.08] rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono font-black text-lg text-amber-400 tracking-wider">{cpn.code}</span>
                <button
                  type="button"
                  onClick={() => {
                    toggleCouponActive(cpn.id);
                    toast.info('কুপন স্ট্যাটাস পরিবর্তন হয়েছে');
                  }}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold cursor-pointer ${
                    cpn.isActive
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      : 'bg-white/5 text-white/40 border border-white/10'
                  }`}
                >
                  {cpn.isActive ? 'সক্রিয়' : 'নিষ্ক্রিয়'}
                </button>
              </div>
              <p className="text-xs text-white/60 mb-3">{cpn.description}</p>
              <div className="text-sm font-bold text-white">
                ছাড়: {cpn.discountType === 'PERCENT' ? `${cpn.discountValue}%` : `৳${cpn.discountValue}`}
              </div>
              <div className="text-[11px] text-white/45 mt-1">ব্যবহৃত হয়েছে: {cpn.usedCount} বার</div>
            </div>

            <div className="pt-3 border-t border-white/10 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  deleteCoupon(cpn.id);
                  toast.success('কুপন মুছে ফেলা হয়েছে');
                }}
                className="text-xs text-rose-400 hover:text-rose-300 inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> মুছে ফেলুন
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
