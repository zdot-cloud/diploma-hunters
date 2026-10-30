'use client';

import { useState } from 'react';
import { HelpCircle, Plus, Edit, Trash2, X, ChevronDown, Check } from 'lucide-react';
import { toast } from 'sonner';

interface FAQ {
  id: string;
  question: string;
  answer: string;
  order: number;
  isActive: boolean;
  showOnCourses: boolean;
}

export function FaqManager({ initialFaqs }: { initialFaqs: FAQ[] }) {
  const [faqs, setFaqs] = useState<FAQ[]>(initialFaqs);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState<FAQ | null>(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    question: '',
    answer: '',
    order: 0,
    isActive: true,
    showOnCourses: true,
  });

  const openCreateModal = () => {
    setEditingFaq(null);
    setFormData({
      question: '',
      answer: '',
      order: faqs.length + 1,
      isActive: true,
      showOnCourses: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (f: FAQ) => {
    setEditingFaq(f);
    setFormData({
      question: f.question,
      answer: f.answer,
      order: f.order,
      isActive: f.isActive,
      showOnCourses: f.showOnCourses,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingFaq) {
        const res = await fetch('/api/admin/faqs', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingFaq.id, ...formData }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to update FAQ');

        setFaqs(faqs.map((f) => (f.id === editingFaq.id ? data.faq : f)));
        toast.success('প্রশ্ন ও উত্তর আপডেট করা হয়েছে!');
      } else {
        const res = await fetch('/api/admin/faqs', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to add FAQ');

        setFaqs([...faqs, data.faq]);
        toast.success('নতুন প্রশ্ন ও উত্তর যোগ করা হয়েছে!');
      }
      setIsModalOpen(false);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('আপনি কি এই FAQ ডিলিট করতে চান?')) return;
    try {
      const res = await fetch(`/api/admin/faqs?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to delete');

      setFaqs(faqs.filter((f) => f.id !== id));
      toast.success('FAQ মুছে ফেলা হয়েছে');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-brand-600 dark:text-brand-amber" />
            সাধারণ জিজ্ঞাসা (FAQ) ম্যানেজমেন্ট
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            হোমপেজ ও কোর্স পেজের প্রয়োজনীয় প্রশ্ন-উত্তর সাজান ও পরিচালনা করুন।
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 font-bold rounded-xl text-sm hover:opacity-90 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          নতুন প্রশ্ন যোগ করুন
        </button>
      </div>

      <div className="space-y-3">
        {faqs.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 text-gray-500">
            কোনো FAQ তৈরি করা হয়নি।
          </div>
        ) : (
          faqs.map((f, i) => (
            <div
              key={f.id}
              className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-6 h-6 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-bold text-xs flex items-center justify-center">
                    {i + 1}
                  </span>
                  <h3 className="font-bold text-gray-900 dark:text-white text-base">
                    {f.question}
                  </h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed pl-8">
                  {f.answer}
                </p>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                <button
                  onClick={() => openEditModal(f)}
                  className="p-2 text-gray-400 hover:text-gray-700 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(f.id)}
                  className="p-2 text-rose-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/60"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-gray-200 dark:border-gray-800">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800 mb-4">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                {editingFaq ? 'প্রশ্ন সম্পাদনা করুন' : 'নতুন প্রশ্ন ও উত্তর'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">প্রশ্ন *</label>
                <input
                  type="text"
                  required
                  placeholder="যেমন: ক্লাসগুলো কি লাইভ হবে নাকি রেকর্ডেড?"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                  value={formData.question}
                  onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">উত্তর *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="বিস্তারিত উত্তর লিখুন..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm leading-relaxed"
                  value={formData.answer}
                  onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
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
                  {loading ? 'সংরক্ষণ হচ্ছে...' : editingFaq ? 'আপডেট করুন' : 'যোগ করুন'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
