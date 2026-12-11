'use client';

import { useState } from 'react';
import { Plus, Edit2, Trash2, Check, X } from 'lucide-react';
import { toast } from 'sonner';
import { useDemoStore } from '@/lib/demo-store';

export default function AdminCategoriesPage() {
  const { db, saveCategory, deleteCategory } = useDemoStore();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [order, setOrder] = useState('6');

  const [editName, setEditName] = useState('');
  const [editSlug, setEditSlug] = useState('');
  const [editOrder, setEditOrder] = useState('1');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const res = saveCategory({ name, slug, order: parseInt(order) || db.categories.length + 1 });
    if (!res.ok) {
      toast.error(res.error || 'ক্যাটাগরি যোগ করা যায়নি');
      return;
    }
    toast.success('নতুন ক্যাটাগরি যুক্ত ও হোমপেজে সিঙ্ক হয়েছে!');
    setName('');
    setSlug('');
    setIsAdding(false);
  };

  const handleSaveEdit = (id: string) => {
    const res = saveCategory({ id, name: editName, slug: editSlug, order: parseInt(editOrder) || 1 });
    if (!res.ok) {
      toast.error(res.error || 'আপডেট ব্যর্থ হয়েছে');
      return;
    }
    toast.success('ক্যাটাগরি আপডেট হয়েছে!');
    setEditingId(null);
  };

  const handleDelete = (id: string, catName: string) => {
    if (!confirm(`আপনি কি "${catName}" ক্যাটাগরিটি মুছে ফেলতে চান?`)) return;
    const res = deleteCategory(id);
    if (!res.ok) {
      toast.error(res.error || 'মুছে ফেলা যায়নি');
      return;
    }
    toast.success('ক্যাটাগরি মুছে ফেলা হয়েছে');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">ক্যাটাগরি / সেমিস্টার ও টেকনোলজি</h1>
          <p className="text-white/55 text-xs sm:text-sm mt-1">
            এখানে ক্যাটাগরি পরিবর্তন করলে হোমপেজ ও কোর্স ফিল্টারে তাৎক্ষণিক আপডেট হবে।
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsAdding(!isAdding)}
          className="px-4 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] text-gray-950 rounded-xl text-xs sm:text-sm font-extrabold flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          {isAdding ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {isAdding ? 'বাতিল' : 'নতুন ক্যাটাগরি'}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleAdd} className="p-5 bg-[#0E0E14] border border-amber-500/30 rounded-2xl space-y-4">
          <h3 className="font-bold text-white text-sm">নতুন ক্যাটাগরি তৈরি করুন</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-white/75 mb-1">ক্যাটাগরির নাম *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
                }}
                placeholder="যেমন: সিভিল টেকনোলজি"
                className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/75 mb-1">স্লাগ (Slug)</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="civil-technology"
                className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-white/75 mb-1">ক্রম (Order)</label>
              <input
                type="number"
                value={order}
                onChange={(e) => setOrder(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 text-xs text-white/60 hover:bg-white/10 rounded-xl cursor-pointer">
              বাতিল
            </button>
            <button type="submit" className="px-5 py-2 bg-amber-500 text-gray-950 text-xs font-extrabold rounded-xl cursor-pointer">
              সেভ করুন
            </button>
          </div>
        </form>
      )}

      <div className="bg-[#0E0E14] border border-white/[0.08] rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-white/70">
            <thead className="bg-[#0A121E] text-white/60 border-b border-white/10 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3.5 w-16">ক্রম</th>
                <th className="px-5 py-3.5">ক্যাটাগরির নাম</th>
                <th className="px-5 py-3.5">স্লাগ</th>
                <th className="px-5 py-3.5">যুক্ত কোর্স</th>
                <th className="px-5 py-3.5 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {db.categories.map((cat) => {
                const courseCount = db.courses.filter((c) => c.categoryId === cat.id).length;
                const isEditing = editingId === cat.id;
                return (
                  <tr key={cat.id} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-4 font-mono text-xs">
                      {isEditing ? (
                        <input
                          type="number"
                          value={editOrder}
                          onChange={(e) => setEditOrder(e.target.value)}
                          className="w-16 px-2 py-1 rounded bg-[#14141E] border border-white/15 text-white"
                        />
                      ) : (
                        cat.order
                      )}
                    </td>
                    <td className="px-5 py-4 font-bold text-white">
                      {isEditing ? (
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full px-2.5 py-1 rounded bg-[#14141E] border border-white/15 text-white text-sm"
                        />
                      ) : (
                        cat.name
                      )}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-white/50">
                      {isEditing ? (
                        <input
                          type="text"
                          value={editSlug}
                          onChange={(e) => setEditSlug(e.target.value)}
                          className="w-full px-2.5 py-1 rounded bg-[#14141E] border border-white/15 text-white text-xs"
                        />
                      ) : (
                        cat.slug
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/25">
                        {courseCount} টি কোর্স
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      {isEditing ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <button type="button" onClick={() => handleSaveEdit(cat.id)} className="p-1.5 text-emerald-400 hover:bg-emerald-500/15 rounded-lg cursor-pointer">
                            <Check className="w-4 h-4" />
                          </button>
                          <button type="button" onClick={() => setEditingId(null)} className="p-1.5 text-white/50 hover:bg-white/10 rounded-lg cursor-pointer">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(cat.id);
                              setEditName(cat.name);
                              setEditSlug(cat.slug);
                              setEditOrder(String(cat.order));
                            }}
                            className="p-1.5 text-amber-400 hover:bg-amber-500/15 rounded-lg cursor-pointer"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(cat.id, cat.name)}
                            className="p-1.5 text-rose-400 hover:bg-rose-500/15 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
