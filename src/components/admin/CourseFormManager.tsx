'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Plus, 
  Trash2, 
  Video, 
  Save, 
  ChevronDown, 
  ChevronRight, 
  ExternalLink, 
  Check, 
  ArrowLeft,
  Sparkles
} from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';
import { ImageUploader } from '@/components/ui/ImageUploader';

interface LessonInput {
  id?: string;
  title: string;
  videoUrl: string;
  isFreePreview: boolean;
  isPublished: boolean;
}

interface ModuleInput {
  id?: string;
  title: string;
  lessons: LessonInput[];
}

interface CourseFormProps {
  initialCourse?: any;
  categories: { id: string; name: string }[];
  isNew?: boolean;
}

export function CourseFormManager({ initialCourse, categories, isNew = false }: CourseFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: initialCourse?.title || '',
    slug: initialCourse?.slug || '',
    shortDescription: initialCourse?.shortDescription || '',
    description: initialCourse?.description || '',
    thumbnailUrl: initialCourse?.thumbnailUrl || 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80',
    categoryId: initialCourse?.categoryId || (categories[0]?.id || ''),
    instructorName: initialCourse?.instructorName || 'ইঞ্জিঃ রায়হান চৌধুরী',
    instructorTitle: initialCourse?.instructorTitle || 'সিনিয়র লেকচারার ও মেন্টর',
    instructorAvatarUrl: initialCourse?.instructorAvatarUrl || '',
    price: initialCourse?.price || 1500,
    discountPrice: initialCourse?.discountPrice || 999,
    durationText: initialCourse?.durationText || '২০ ঘণ্টা',
    level: initialCourse?.level || 'BEGINNER',
    isPublished: initialCourse ? Boolean(initialCourse.isPublished) : true,
    isFeatured: initialCourse ? Boolean(initialCourse.isFeatured) : false,
    certificateEnabled: initialCourse ? Boolean(initialCourse.certificateEnabled) : true,
  });

  // Modules & Lessons State
  const [modules, setModules] = useState<ModuleInput[]>(
    initialCourse?.modules?.map((m: any) => ({
      id: m.id,
      title: m.title,
      lessons: m.lessons?.map((l: any) => ({
        id: l.id,
        title: l.title,
        videoUrl: l.videoUrl || (l.videoId ? `https://youtube.com/watch?v=${l.videoId}` : ''),
        isFreePreview: Boolean(l.isFreePreview),
        isPublished: l.isPublished !== false,
      })) || [],
    })) || [
      {
        title: 'মডিউল ০১: পরিচিতি ও প্রাথমিক প্রস্তুতি',
        lessons: [
          {
            title: 'লেকচার ০১: কোর্সের রূপরেখা ও বোর্ড পরীক্ষার প্যাটার্ন',
            videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            isFreePreview: true,
            isPublished: true,
          },
        ],
      },
    ]
  );

  const [newModuleName, setNewModuleName] = useState('');

  // Add Module
  const handleAddModule = () => {
    if (!newModuleName.trim()) return;
    setModules([...modules, { title: newModuleName.trim(), lessons: [] }]);
    setNewModuleName('');
    toast.success('নতুন মডিউল যোগ করা হয়েছে');
  };

  const handleRemoveModule = (mIdx: number) => {
    setModules(modules.filter((_, idx) => idx !== mIdx));
  };

  // Add Lesson
  const handleAddLesson = (mIdx: number) => {
    const title = prompt('লেসনের নাম লিখুন:');
    if (!title || !title.trim()) return;
    const videoUrl = prompt('YouTube Video URL লিখুন (বাধ্যতামূলক নয়):') || '';

    const updated = [...modules];
    updated[mIdx].lessons.push({
      title: title.trim(),
      videoUrl: videoUrl.trim(),
      isFreePreview: updated[mIdx].lessons.length === 0, // first lesson preview by default
      isPublished: true,
    });
    setModules(updated);
    toast.success('লেসন যোগ করা হয়েছে');
  };

  const handleRemoveLesson = (mIdx: number, lIdx: number) => {
    const updated = [...modules];
    updated[mIdx].lessons = updated[mIdx].lessons.filter((_, idx) => idx !== lIdx);
    setModules(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...formData,
        modules,
      };

      const url = '/api/admin/courses';
      const method = isNew ? 'POST' : 'PUT';
      const body = isNew ? payload : { id: initialCourse.id, ...payload };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save course');

      toast.success(isNew ? 'কোর্স সফলভাবে তৈরি হয়েছে!' : 'কোর্স সফলভাবে আপডেট করা হয়েছে!');
      router.push('/admin/courses');
      router.refresh();
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8 max-w-5xl mx-auto pb-24">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/courses"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-gray-900 dark:hover:text-white mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            সকল কোর্সে ফিরে যান
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {isNew ? 'নতুন কোর্স তৈরি করুন' : `কোর্স সম্পাদনা: ${initialCourse?.title}`}
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            কোর্সের মৌলিক তথ্য, মূল্য ও ইউটিউব ভিডিও কারিকুলাম পরিচালনা করুন।
          </p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center gap-2 px-6 py-2.5 bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 font-bold rounded-xl text-sm hover:opacity-90 transition-all shadow-sm shrink-0 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {loading ? 'সংরক্ষণ হচ্ছে...' : 'কোর্স সেভ করুন'}
        </button>
      </div>

      {/* Basic Course Info Card */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 shadow-xs flex flex-col gap-5">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-3">
          ১. কোর্সের মৌলিক তথ্য (Basic Details)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
              কোর্সের শিরোনাম (Title) *
            </label>
            <input
              type="text"
              required
              placeholder="যেমন: Structured Programming Language (C)"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
              ইউআরএল স্লাগ (Slug)
            </label>
            <input
              type="text"
              placeholder="structured-programming-c"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm font-mono"
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
            সংক্ষিপ্ত বিবরণ (Short Description) *
          </label>
          <textarea
            rows={2}
            required
            placeholder="পলিটেকনিক শিক্ষার্থীদের জন্য এই কোর্সের উদ্দেশ্য ও বিষয়বস্তুর সারসংক্ষেপ..."
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
            value={formData.shortDescription}
            onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
          />
        </div>

        {/* Course Thumbnail Upload with ImgBB */}
        <div>
          <ImageUploader
            label="কোর্স থাম্বনেইল / ব্যানার (16:9 Thumbnail)"
            description="কোর্স কার্ড এবং ডিটেইলস পেজে প্রদর্শনের জন্য ছবি নির্বাচন করুন। ফাইলটি স্বয়ংক্রিয়ভাবে ImgBB ক্লাউড স্টোরেজে সেভ হবে।"
            value={formData.thumbnailUrl}
            onChange={(url) => setFormData({ ...formData, thumbnailUrl: url })}
            aspectRatio="video"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
              ক্যাটাগরি (সেমিস্টার/টেকনোলজি)
            </label>
            <select
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
              value={formData.categoryId}
              onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
              নিয়মিত মূল্য (Regular Price - ৳)
            </label>
            <input
              type="number"
              min="0"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
              অফার মূল্য (Discount Price - ৳)
            </label>
            <input
              type="number"
              min="0"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
              value={formData.discountPrice}
              onChange={(e) => setFormData({ ...formData, discountPrice: Number(e.target.value) })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
              ইন্সট্রাক্টরের নাম *
            </label>
            <input
              type="text"
              required
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
              value={formData.instructorName}
              onChange={(e) => setFormData({ ...formData, instructorName: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
              ইন্সট্রাক্টরের পদবী
            </label>
            <input
              type="text"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
              value={formData.instructorTitle}
              onChange={(e) => setFormData({ ...formData, instructorTitle: e.target.value })}
            />
          </div>

          <div className="sm:col-span-2">
            <ImageUploader
              label="ইন্সট্রাক্টরের ছবি (Avatar)"
              description="ইন্সট্রাক্টর প্রোফাইলে প্রদর্শিত হবে। ImgBB তে সেভ হবে।"
              value={formData.instructorAvatarUrl}
              onChange={(url) => setFormData({ ...formData, instructorAvatarUrl: url })}
              aspectRatio="square"
            />
          </div>
        </div>

        {/* Toggles */}
        <div className="flex flex-wrap items-center gap-6 pt-3 border-t border-gray-100 dark:border-gray-800">
          <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-gray-800 dark:text-gray-200">
            <input
              type="checkbox"
              checked={formData.isPublished}
              onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
              className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500"
            />
            পাবলিশড (ছাত্ররা ওয়েবসাইটে দেখতে পাবে)
          </label>

          <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-gray-800 dark:text-gray-200">
            <input
              type="checkbox"
              checked={formData.isFeatured}
              onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
              className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500"
            />
            ফিচার্ড কোর্স (হোমপেজে টপ সেকশনে থাকবে)
          </label>

          <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-gray-800 dark:text-gray-200">
            <input
              type="checkbox"
              checked={formData.certificateEnabled}
              onChange={(e) => setFormData({ ...formData, certificateEnabled: e.target.checked })}
              className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500"
            />
            কোর্স সমাপ্তির সার্টিফিকেট প্রদান
          </label>
        </div>
      </div>

      {/* Curriculum & YouTube Lessons Builder */}
      <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 p-6 shadow-xs flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 dark:border-gray-800 pb-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              ২. কারিকুলাম ও ভিডিও লেকচার (Modules & Lessons)
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              ইউটিউব আনলিস্টেড ভিডিও লিংক পেস্ট করলেই সিস্টেম স্বয়ংক্রিয়ভাবে ভিডিও সংযুক্ত করে নিবে।
            </p>
          </div>
        </div>

        {/* Modules List */}
        <div className="space-y-4">
          {modules.map((module, mIdx) => (
            <div
              key={mIdx}
              className="border border-gray-200 dark:border-gray-800 rounded-2xl bg-gray-50 dark:bg-gray-950 overflow-hidden"
            >
              {/* Module Header */}
              <div className="p-4 bg-gray-100/80 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 font-bold text-xs flex items-center justify-center">
                    {mIdx + 1}
                  </span>
                  <input
                    type="text"
                    className="font-bold text-sm bg-transparent border-b border-transparent hover:border-gray-300 dark:hover:border-gray-700 text-gray-900 dark:text-white px-1 py-0.5 focus:outline-none focus:border-brand-500"
                    value={module.title}
                    onChange={(e) => {
                      const updated = [...modules];
                      updated[mIdx].title = e.target.value;
                      setModules(updated);
                    }}
                  />
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleAddLesson(mIdx)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs font-semibold text-brand-700 dark:text-brand-amber hover:opacity-90 shadow-2xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    লেসন যোগ করুন
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveModule(mIdx)}
                    className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/60 rounded-lg"
                    title="Delete Module"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Lessons Inside Module */}
              <div className="p-4 space-y-3">
                {module.lessons.length === 0 ? (
                  <p className="text-xs text-gray-400 italic text-center py-2">
                    এই মডিউলে কোনো লেসন নেই। &ldquo;লেসন যোগ করুন&rdquo; বাটনে ক্লিক করে লেকচার যোগ করুন।
                  </p>
                ) : (
                  module.lessons.map((lesson, lIdx) => (
                    <div
                      key={lIdx}
                      className="p-3.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <Video className="w-4 h-4 text-brand-600 dark:text-brand-amber shrink-0" />
                        <div className="flex-1 min-w-0">
                          <input
                            type="text"
                            placeholder="লেসনের শিরোনাম"
                            className="w-full text-xs sm:text-sm font-semibold text-gray-900 dark:text-white bg-transparent border-b border-transparent hover:border-gray-200 dark:hover:border-gray-700 focus:outline-none focus:border-brand-500"
                            value={lesson.title}
                            onChange={(e) => {
                              const updated = [...modules];
                              updated[mIdx].lessons[lIdx].title = e.target.value;
                              setModules(updated);
                            }}
                          />
                          <input
                            type="text"
                            placeholder="YouTube URL (যেমন: https://youtube.com/watch?v=...)"
                            className="w-full text-[11px] text-gray-500 dark:text-gray-400 bg-transparent font-mono mt-0.5 focus:outline-none"
                            value={lesson.videoUrl}
                            onChange={(e) => {
                              const updated = [...modules];
                              updated[mIdx].lessons[lIdx].videoUrl = e.target.value;
                              setModules(updated);
                            }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <label className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={lesson.isFreePreview}
                            onChange={(e) => {
                              const updated = [...modules];
                              updated[mIdx].lessons[lIdx].isFreePreview = e.target.checked;
                              setModules(updated);
                            }}
                            className="w-3.5 h-3.5 rounded text-brand-600"
                          />
                          <span>ফ্রি প্রিভিউ</span>
                        </label>

                        <button
                          type="button"
                          onClick={() => handleRemoveLesson(mIdx, lIdx)}
                          className="p-1 text-gray-400 hover:text-rose-600 rounded"
                          title="Delete Lesson"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Add New Module Input */}
        <div className="flex items-center gap-3 pt-2">
          <input
            type="text"
            placeholder="নতুন মডিউলের নাম (যেমন: মডিউল ০২: সার্কিট থিওরেম ও ফর্মুলা)"
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
            value={newModuleName}
            onChange={(e) => setNewModuleName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddModule();
              }
            }}
          />
          <button
            type="button"
            onClick={handleAddModule}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 font-bold text-xs sm:text-sm hover:opacity-90 shrink-0"
          >
            <Plus className="w-4 h-4" />
            মডিউল যোগ করুন
          </button>
        </div>
      </div>
    </form>
  );
}
