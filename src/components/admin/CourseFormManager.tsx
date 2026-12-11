'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash2, Video, Save, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import Link from 'next/link';
import { ImageUploader } from '@/components/ui/ImageUploader';
import { useDemoStore } from '@/lib/demo-store';
import type { DemoCourse } from '@/lib/demo-seed';

interface LessonInput {
  id?: string;
  title: string;
  videoUrl: string;
  durationText: string;
  isFreePreview: boolean;
  isPublished: boolean;
}

interface ModuleInput {
  id?: string;
  title: string;
  lessons: LessonInput[];
}

export function CourseFormManager({ initialCourse, isNew = false }: { initialCourse?: DemoCourse; isNew?: boolean }) {
  const router = useRouter();
  const { db, saveCourse } = useDemoStore();
  const categories = db.categories;

  const [formData, setFormData] = useState({
    title: initialCourse?.title || '',
    slug: initialCourse?.slug || '',
    shortDescription: initialCourse?.shortDescription || '',
    description: initialCourse?.description || '',
    thumbnailUrl: initialCourse?.thumbnailUrl || 'https://img.youtube.com/vi/mTxaCjNOAI0/hqdefault.jpg',
    categoryId: initialCourse?.categoryId || categories[0]?.id || '',
    instructorName: initialCourse?.instructorName || 'Shad Sir',
    instructorTitle: initialCourse?.instructorTitle || 'Senior Faculty, Diploma Hunters',
    instructorAvatarUrl: initialCourse?.instructorAvatarUrl || '',
    price: initialCourse?.price ?? 1500,
    discountPrice: initialCourse?.discountPrice ?? 750,
    durationText: initialCourse?.durationText || '১৬ ঘণ্টা',
    level: (initialCourse?.level || 'BEGINNER') as DemoCourse['level'],
    learningOutcomesText: (initialCourse?.learningOutcomes || [
      'অধ্যায়ভিত্তিক মূল কনসেপ্ট ও সূত্রের সহজ ব্যাখ্যা',
      'বিটিইবি বোর্ড পরীক্ষার প্রশ্ন সমাধান',
    ]).join('\n'),
    requirementsText: (initialCourse?.requirements || ['ডিপ্লোমা ইন ইঞ্জিনিয়ারিং শিক্ষার্থী']).join('\n'),
    isPublished: initialCourse ? initialCourse.isPublished : true,
    isFeatured: initialCourse ? initialCourse.isFeatured : true,
    isPopular: initialCourse ? initialCourse.isPopular : true,
    certificateEnabled: initialCourse ? initialCourse.certificateEnabled : true,
  });

  const [modules, setModules] = useState<ModuleInput[]>(
    initialCourse?.modules?.map((m) => ({
      id: m.id,
      title: m.title,
      lessons: m.lessons.map((l) => ({
        id: l.id,
        title: l.title,
        videoUrl: l.videoUrl || (l.videoId ? `https://www.youtube.com/watch?v=${l.videoId}` : ''),
        durationText: l.durationText || '৩০ মিনিট',
        isFreePreview: l.isFreePreview,
        isPublished: l.isPublished !== false,
      })),
    })) || [
      {
        title: 'পরিচিতি ও প্রাথমিক অধ্যায়',
        lessons: [
          {
            title: 'লেসন ০১: ওরিয়েন্টেশন ও সিলেবাস পরিচিতি',
            videoUrl: 'https://www.youtube.com/watch?v=mTxaCjNOAI0',
            durationText: '২০ মিনিট',
            isFreePreview: true,
            isPublished: true,
          },
        ],
      },
    ]
  );

  const [newModuleName, setNewModuleName] = useState('');
  const [addingLessonModuleIdx, setAddingLessonModuleIdx] = useState<number | null>(null);
  const [draftLesson, setDraftLesson] = useState({ title: '', videoUrl: '', durationText: '৩০ মিনিট', isFreePreview: false });

  const handleAddModule = () => {
    if (!newModuleName.trim()) return;
    setModules([...modules, { title: newModuleName.trim(), lessons: [] }]);
    setNewModuleName('');
    toast.success('নতুন মডিউল যোগ করা হয়েছে');
  };

  const handleRemoveModule = (mIdx: number) => {
    setModules(modules.filter((_, idx) => idx !== mIdx));
  };

  const handleConfirmAddLesson = (mIdx: number) => {
    if (!draftLesson.title.trim()) {
      toast.error('লেসনের শিরোনাম লিখুন');
      return;
    }
    const updated = [...modules];
    updated[mIdx] = {
      ...updated[mIdx],
      lessons: [
        ...updated[mIdx].lessons,
        {
          title: draftLesson.title.trim(),
          videoUrl: draftLesson.videoUrl.trim() || 'https://www.youtube.com/watch?v=mTxaCjNOAI0',
          durationText: draftLesson.durationText.trim() || '৩০ মিনিট',
          isFreePreview: draftLesson.isFreePreview,
          isPublished: true,
        },
      ],
    };
    setModules(updated);
    setAddingLessonModuleIdx(null);
    setDraftLesson({ title: '', videoUrl: '', durationText: '৩০ মিনিট', isFreePreview: false });
    toast.success('লেসন যোগ করা হয়েছে');
  };

  const handleRemoveLesson = (mIdx: number, lIdx: number) => {
    const updated = [...modules];
    updated[mIdx] = {
      ...updated[mIdx],
      lessons: updated[mIdx].lessons.filter((_, idx) => idx !== lIdx),
    };
    setModules(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      toast.error('কোর্সের শিরোনাম দিন');
      return;
    }

    saveCourse({
      id: isNew ? undefined : initialCourse?.id,
      title: formData.title.trim(),
      slug: formData.slug.trim(),
      shortDescription: formData.shortDescription.trim(),
      description: formData.description.trim() || `<p>${formData.shortDescription.trim()}</p>`,
      thumbnailUrl: formData.thumbnailUrl,
      categoryId: formData.categoryId,
      instructorName: formData.instructorName.trim() || 'Shad Sir',
      instructorTitle: formData.instructorTitle.trim(),
      instructorAvatarUrl: formData.instructorAvatarUrl,
      price: Number(formData.price) || 0,
      discountPrice: formData.discountPrice === null ? null : Number(formData.discountPrice),
      durationText: formData.durationText.trim() || '১৬ ঘণ্টা',
      level: formData.level,
      learningOutcomes: formData.learningOutcomesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      requirements: formData.requirementsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      isPublished: formData.isPublished,
      isFeatured: formData.isFeatured,
      isPopular: formData.isPopular,
      certificateEnabled: formData.certificateEnabled,
      modules: modules.map((m, mIdx) => ({
        id: m.id || `mod-${Date.now()}-${mIdx}`,
        title: m.title,
        order: mIdx + 1,
        lessons: m.lessons.map((l, lIdx) => ({
          id: l.id || `les-${Date.now()}-${mIdx}-${lIdx}`,
          title: l.title,
          videoUrl: l.videoUrl,
          videoId: '',
          durationText: l.durationText,
          isFreePreview: l.isFreePreview,
          isPublished: l.isPublished,
          order: lIdx + 1,
        })),
      })),
    });

    toast.success(isNew ? 'নতুন কোর্স তৈরি ও ওয়েবসাইটে সিঙ্ক হয়েছে!' : 'কোর্স আপডেট ও সিঙ্ক হয়েছে!');
    router.push('/admin/courses');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-5xl mx-auto pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/courses"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:underline mb-2"
          >
            <ArrowLeft className="w-4 h-4" /> সকল কোর্সে ফিরে যান
          </Link>
          <h1 className="text-2xl font-extrabold text-white">
            {isNew ? 'নতুন কোর্স তৈরি করুন' : `কোর্স সম্পাদনা`}
          </h1>
          <p className="text-xs text-white/55 mt-1">
            কোর্সের তথ্য ও ভিডিও কারিকুলাম সেভ করলেই তাৎক্ষণিক লাইভ সাইটে আপডেট হবে।
          </p>
        </div>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] text-gray-950 font-extrabold rounded-xl text-sm shadow-md shrink-0 cursor-pointer"
        >
          <Save className="w-4 h-4" /> কোর্স সেভ করুন
        </button>
      </div>

      {/* Section 1: Basic Details */}
      <div className="bg-[#0E0E14] rounded-2xl border border-white/[0.08] p-5 sm:p-6 flex flex-col gap-5">
        <h2 className="text-base font-bold text-white border-b border-white/10 pb-3">১. কোর্সের মৌলিক তথ্য</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-white/75 mb-1.5">কোর্সের শিরোনাম *</label>
            <input
              type="text"
              required
              placeholder="যেমন: ম্যাথমেটিক্স-২ সম্পূর্ণ কোর্স"
              className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm focus:outline-none focus:border-amber-400"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-white/75 mb-1.5">ইউআরএল স্লাগ (ঐচ্ছিক)</label>
            <input
              type="text"
              placeholder="mathematics-2-full-course"
              className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm font-mono focus:outline-none focus:border-amber-400"
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-white/75 mb-1.5">সংক্ষিপ্ত বিবরণ *</label>
          <textarea
            rows={2}
            required
            placeholder="কোর্সের মূল উদ্দেশ্য ও সিলেবাস সংক্ষেপে লিখুন..."
            className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm focus:outline-none focus:border-amber-400"
            value={formData.shortDescription}
            onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
          />
        </div>

        <ImageUploader
          label="কোর্স থাম্বনেইল (16:9)"
          description="লোকাল ইমেজ আপলোড করুন অথবা ইউটিউব/ইমেজ লিংক পেস্ট করুন।"
          value={formData.thumbnailUrl}
          onChange={(url) => setFormData({ ...formData, thumbnailUrl: url })}
          aspectRatio="video"
        />

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-white/75 mb-1.5">ক্যাটাগরি</label>
            <select
              className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm"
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
            <label className="block text-xs font-semibold text-white/75 mb-1.5">নিয়মিত মূল্য (৳)</label>
            <input
              type="number"
              min="0"
              className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/75 mb-1.5">অফার মূল্য (৳)</label>
            <input
              type="number"
              min="0"
              className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm"
              value={formData.discountPrice ?? 0}
              onChange={(e) => setFormData({ ...formData, discountPrice: Number(e.target.value) })}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/75 mb-1.5">সময়কাল</label>
            <input
              type="text"
              placeholder="১৬ ঘণ্টা"
              className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm"
              value={formData.durationText}
              onChange={(e) => setFormData({ ...formData, durationText: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-white/75 mb-1.5">ইন্সট্রাক্টরের নাম *</label>
            <input
              type="text"
              required
              className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm"
              value={formData.instructorName}
              onChange={(e) => setFormData({ ...formData, instructorName: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/75 mb-1.5">ইন্সট্রাক্টরের পদবী</label>
            <input
              type="text"
              className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm"
              value={formData.instructorTitle}
              onChange={(e) => setFormData({ ...formData, instructorTitle: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-white/75 mb-1.5">যা যা শিখবেন (প্রতি লাইনে একটি পয়েন্ট)</label>
          <textarea
            rows={3}
            className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm"
            value={formData.learningOutcomesText}
            onChange={(e) => setFormData({ ...formData, learningOutcomesText: e.target.value })}
          />
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-3 border-t border-white/10">
          <label className="flex items-center gap-2 cursor-pointer text-xs sm:text-sm font-semibold text-white/85">
            <input
              type="checkbox"
              checked={formData.isPublished}
              onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
              className="w-4 h-4 accent-amber-500"
            />
            পাবলিশড (ওয়েবসাইটে দেখা যাবে)
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-xs sm:text-sm font-semibold text-white/85">
            <input
              type="checkbox"
              checked={formData.isFeatured}
              onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
              className="w-4 h-4 accent-amber-500"
            />
            হোমপেজে ফিচার্ড করুন
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-xs sm:text-sm font-semibold text-white/85">
            <input
              type="checkbox"
              checked={formData.certificateEnabled}
              onChange={(e) => setFormData({ ...formData, certificateEnabled: e.target.checked })}
              className="w-4 h-4 accent-amber-500"
            />
            কোর্স সার্টিফিকেট সক্রিয়
          </label>
        </div>
      </div>

      {/* Section 2: Curriculum */}
      <div className="bg-[#0E0E14] rounded-2xl border border-white/[0.08] p-5 sm:p-6 flex flex-col gap-5">
        <div className="border-b border-white/10 pb-3">
          <h2 className="text-base font-bold text-white">২. কারিকুলাম ও ভিডিও লেকচার</h2>
          <p className="text-xs text-white/50 mt-0.5">
            যেকোনো YouTube লিংক পেস্ট করলেই ক্লাস প্লেয়ারে সুরক্ষিতভাবে প্লে হবে।
          </p>
        </div>

        <div className="space-y-4">
          {modules.map((mod, mIdx) => (
            <div key={mIdx} className="border border-white/10 rounded-2xl bg-[#14141E] overflow-hidden">
              <div className="p-3.5 bg-[#0A121E] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <span className="w-6 h-6 rounded-lg bg-amber-500 text-gray-950 font-black text-xs flex items-center justify-center shrink-0">
                    {mIdx + 1}
                  </span>
                  <input
                    type="text"
                    className="font-bold text-sm bg-transparent text-white flex-1 focus:outline-none border-b border-transparent focus:border-amber-400"
                    value={mod.title}
                    onChange={(e) => {
                      const updated = [...modules];
                      updated[mIdx] = { ...updated[mIdx], title: e.target.value };
                      setModules(updated);
                    }}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setAddingLessonModuleIdx(addingLessonModuleIdx === mIdx ? null : mIdx);
                      setDraftLesson({ title: '', videoUrl: '', durationText: '৩০ মিনিট', isFreePreview: false });
                    }}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> লেসন যোগ করুন
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveModule(mIdx)}
                    className="p-1.5 text-rose-400 hover:bg-rose-500/15 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-4 space-y-2.5">
                {mod.lessons.map((lesson, lIdx) => (
                  <div
                    key={lIdx}
                    className="p-3 rounded-xl bg-[#0E0E14] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <Video className="w-4 h-4 text-amber-400 shrink-0" />
                      <div className="flex-1 min-w-0 space-y-1">
                        <input
                          type="text"
                          className="w-full text-xs sm:text-sm font-semibold text-white bg-transparent focus:outline-none"
                          value={lesson.title}
                          onChange={(e) => {
                            const updated = [...modules];
                            updated[mIdx].lessons[lIdx].title = e.target.value;
                            setModules(updated);
                          }}
                        />
                        <input
                          type="text"
                          className="w-full text-[11px] text-white/45 bg-transparent font-mono focus:outline-none"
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
                      <label className="flex items-center gap-1.5 text-xs text-white/70 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={lesson.isFreePreview}
                          onChange={(e) => {
                            const updated = [...modules];
                            updated[mIdx].lessons[lIdx].isFreePreview = e.target.checked;
                            setModules(updated);
                          }}
                          className="w-3.5 h-3.5 accent-amber-500"
                        />
                        ফ্রি প্রিভিউ
                      </label>
                      <button
                        type="button"
                        onClick={() => handleRemoveLesson(mIdx, lIdx)}
                        className="p-1 text-white/40 hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}

                {addingLessonModuleIdx === mIdx && (
                  <div className="p-4 rounded-xl bg-[#0A121E] border border-amber-500/30 space-y-3 mt-2">
                    <p className="text-xs font-bold text-amber-300">নতুন লেসন যুক্ত করুন</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="লেসনের শিরোনাম *"
                        value={draftLesson.title}
                        onChange={(e) => setDraftLesson({ ...draftLesson, title: e.target.value })}
                        className="px-3 py-2 rounded-lg bg-[#14141E] border border-white/10 text-white text-xs"
                      />
                      <input
                        type="text"
                        placeholder="YouTube URL (যেমন: https://youtube.com/watch?v=...)"
                        value={draftLesson.videoUrl}
                        onChange={(e) => setDraftLesson({ ...draftLesson, videoUrl: e.target.value })}
                        className="px-3 py-2 rounded-lg bg-[#14141E] border border-white/10 text-white text-xs font-mono"
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="flex items-center gap-1.5 text-xs text-white/75 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={draftLesson.isFreePreview}
                          onChange={(e) => setDraftLesson({ ...draftLesson, isFreePreview: e.target.checked })}
                          className="accent-amber-500"
                        />
                        ফ্রি প্রিভিউ ক্লাস হিসেবে উন্মুক্ত করুন
                      </label>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setAddingLessonModuleIdx(null)}
                          className="px-3 py-1.5 rounded-lg text-xs text-white/60 hover:bg-white/10 cursor-pointer"
                        >
                          বাতিল
                        </button>
                        <button
                          type="button"
                          onClick={() => handleConfirmAddLesson(mIdx)}
                          className="px-4 py-1.5 rounded-lg bg-amber-500 text-gray-950 font-bold text-xs cursor-pointer"
                        >
                          যুক্ত করুন
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2.5 pt-2">
          <input
            type="text"
            placeholder="নতুন মডিউলের নাম লিখুন..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-sm focus:outline-none focus:border-amber-400"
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
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs sm:text-sm shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-amber-400" /> মডিউল যোগ করুন
          </button>
        </div>
      </div>
    </form>
  );
}
