'use client';

import { useState } from 'react';
import { 
  Tag, 
  Plus, 
  Edit, 
  Trash2, 
  Copy, 
  Check, 
  Calendar, 
  X,
  Percent,
  TrendingDown
} from 'lucide-react';
import { toast } from 'sonner';
import { formatBDT } from '@/lib/utils';

interface Coupon {
  id: string;
  code: string;
  description: string | null;
  discountType: string;
  discountValue: number;
  maxDiscount: number | null;
  minOrderAmount: number;
  usageLimit: number | null;
  usedCount: number;
  expiresAt: string | Date | null;
  isActive: boolean;
  createdAt: string | Date;
}

export function CouponManager({ initialCoupons }: { initialCoupons: Coupon[] }) {
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);
  const [loading, setLoading] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    code: '',
    description: '',
    discountType: 'PERCENT',
    discountValue: 20,
    maxDiscount: 500,
    minOrderAmount: 500,
    usageLimit: 100,
    expiresAt: '',
    isActive: true,
  });

  const openCreateModal = () => {
    setEditingCoupon(null);
    setFormData({
      code: '',
      description: '',
      discountType: 'PERCENT',
      discountValue: 20,
      maxDiscount: 500,
      minOrderAmount: 500,
      usageLimit: 100,
      expiresAt: '',
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (coupon: Coupon) => {
    setEditingCoupon(coupon);
    setFormData({
      code: coupon.code,
      description: coupon.description || '',
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      maxDiscount: coupon.maxDiscount || 0,
      minOrderAmount: coupon.minOrderAmount || 0,
      usageLimit: coupon.usageLimit || 0,
      expiresAt: coupon.expiresAt ? new Date(coupon.expiresAt).toISOString().slice(0, 10) : '',
      isActive: coupon.isActive,
    });
    setIsModalOpen(true);
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    toast.success(`কুপন "${code}" কপি করা হয়েছে!`);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingCoupon) {
        const res = await fetch('/api/admin/coupons', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingCoupon.id, ...formData }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to update coupon');

        setCoupons(coupons.map((c) => (c.id === editingCoupon.id ? data.coupon : c)));
        toast.success('কুপন আপডেট করা হয়েছে!');
      } else {
        const res = await fetch('/api/admin/coupons', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to create coupon');

        setCoupons([data.coupon, ...coupons]);
        toast.success('নতুন কুপন কোড তৈরি করা হয়েছে!');
      }
      setIsModalOpen(false);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActive = async (coupon: Coupon) => {
    try {
      const res = await fetch('/api/admin/coupons', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: coupon.id, isActive: !coupon.isActive }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to toggle status');

      setCoupons(coupons.map((c) => (c.id === coupon.id ? data.coupon : c)));
      toast.success(`কুপন ${!coupon.isActive ? 'সক্রিয়' : 'নিষ্ক্রিয়'} করা হয়েছে`);
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('আপনি কি এই কুপনটি ডিলিট করতে চান?')) return;

    try {
      const res = await fetch(`/api/admin/coupons?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to delete coupon');

      setCoupons(coupons.filter((c) => c.id !== id));
      toast.success('কুপন মুছে ফেলা হয়েছে');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Tag className="w-6 h-6 text-brand-600 dark:text-brand-amber" />
            ডিসকাউন্ট কুপন ম্যানেজমেন্ট
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            কোর্স বিক্রয় বাড়াতে প্রমোশনাল কুপন তৈরি ও পরিচালনা করুন।
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 font-bold rounded-xl text-sm hover:opacity-90 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          নতুন কুপন তৈরি করুন
        </button>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600 dark:text-gray-400">
            <thead className="bg-gray-50 dark:bg-gray-800/60 border-b border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">কুপন কোড</th>
                <th className="px-6 py-4 font-semibold">ছাড় / ডিসকাউন্ট</th>
                <th className="px-6 py-4 font-semibold">শর্তসমূহ</th>
                <th className="px-6 py-4 font-semibold text-center">ব্যবহার</th>
                <th className="px-6 py-4 font-semibold">মেয়াদ</th>
                <th className="px-6 py-4 font-semibold">স্ট্যাটাস</th>
                <th className="px-6 py-4 font-semibold text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {coupons.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                    কোনো কুপন তৈরি করা হয়নি। &ldquo;নতুন কুপন তৈরি করুন&rdquo; বাটনে ক্লিক করুন।
                  </td>
                </tr>
              ) : (
                coupons.map((coupon) => (
                  <tr key={coupon.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-sm text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-800 px-2.5 py-1 rounded-md">
                          {coupon.code}
                        </span>
                        <button
                          onClick={() => copyCode(coupon.code)}
                          className="p-1 text-gray-400 hover:text-gray-600"
                          title="Copy Code"
                        >
                          {copiedCode === coupon.code ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                      {coupon.description && (
                        <p className="text-xs text-gray-400 mt-1 line-clamp-1">{coupon.description}</p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-gray-900 dark:text-white">
                        {coupon.discountType === 'PERCENT' ? `${coupon.discountValue}% ছাড়` : formatBDT(coupon.discountValue)}
                      </span>
                      {coupon.maxDiscount && coupon.discountType === 'PERCENT' && (
                        <span className="text-[11px] text-gray-400 block">
                          সর্বোচ্চ {formatBDT(coupon.maxDiscount)}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-xs">
                      {coupon.minOrderAmount > 0 && (
                        <div>সর্বনিম্ন অর্ডার: {formatBDT(coupon.minOrderAmount)}</div>
                      )}
                      {coupon.usageLimit && (
                        <div className="text-gray-400">সর্বোচ্চ {coupon.usageLimit} বার</div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="font-semibold text-gray-800 dark:text-gray-200">
                        {coupon.usedCount}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs">
                      {coupon.expiresAt ? (
                        <div className="flex items-center gap-1.5 text-gray-500">
                          <Calendar className="w-3.5 h-3.5" />
                          {new Date(coupon.expiresAt).toLocaleDateString('bn-BD')}
                        </div>
                      ) : (
                        <span className="text-emerald-600 font-semibold">আজীবন প্রযোজ্য</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleToggleActive(coupon)}
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full transition-colors ${
                          coupon.isActive
                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-500'
                        }`}
                      >
                        {coupon.isActive ? 'সক্রিয়' : 'নিষ্ক্রিয়'}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEditModal(coupon)}
                          className="p-1.5 text-gray-400 hover:text-gray-700 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(coupon.id)}
                          className="p-1.5 text-rose-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/60"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-gray-200 dark:border-gray-800">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800 mb-4">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                {editingCoupon ? 'কুপন সম্পাদনা করুন' : 'নতুন কুপন কোড তৈরি করুন'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">কুপন কোড *</label>
                  <input
                    type="text"
                    required
                    placeholder="যেমন: POLY20"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white font-mono uppercase text-sm font-bold"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">ডিসকাউন্ট টাইপ</label>
                  <select
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                    value={formData.discountType}
                    onChange={(e) => setFormData({ ...formData, discountType: e.target.value })}
                  >
                    <option value="PERCENT">শতাংশ ছাড় (%)</option>
                    <option value="FIXED">নির্দিষ্ট পরিমাণ (৳)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    ডিসকাউন্ট মান ({formData.discountType === 'PERCENT' ? '%' : '৳'}) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                    value={formData.discountValue}
                    onChange={(e) => setFormData({ ...formData, discountValue: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">সর্বোচ্চ ছাড় (৳)</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="ঐচ্ছিক"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                    value={formData.maxDiscount}
                    onChange={(e) => setFormData({ ...formData, maxDiscount: Number(e.target.value) })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">সর্বনিম্ন অর্ডার মূল্য (৳)</label>
                  <input
                    type="number"
                    min="0"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                    value={formData.minOrderAmount}
                    onChange={(e) => setFormData({ ...formData, minOrderAmount: Number(e.target.value) })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">মেয়াদ শেষ তারিখ</label>
                  <input
                    type="date"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                    value={formData.expiresAt}
                    onChange={(e) => setFormData({ ...formData, expiresAt: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">বিবরণ (ঐচ্ছিক)</label>
                <input
                  type="text"
                  placeholder="যেমন: ৩য় সেমিস্টার শিক্ষার্থীদের জন্য বিশেষ ছাড়"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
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
                  className="px-6 py-2.5 bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 font-bold rounded-xl text-sm hover:opacity-90 disabled:opacity-50"
                >
                  {loading ? 'সংরক্ষণ হচ্ছে...' : editingCoupon ? 'আপডেট করুন' : 'তৈরি করুন'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
