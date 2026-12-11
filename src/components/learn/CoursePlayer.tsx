'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Menu,
  X,
  PlayCircle,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Lock,
  MessageSquare,
  Bookmark,
  Maximize2,
  Minimize2,
  Award,
  BookOpen,
  Send,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { SecureVideoPlayer } from '@/components/video/SecureVideoPlayer';
import { useDemoStore } from '@/lib/demo-store';
import type { DemoCourse, DemoLesson } from '@/lib/demo-seed';

interface CoursePlayerProps {
  course: DemoCourse;
  initialActiveLesson: DemoLesson;
  completedLessonIds: string[];
  isEnrolled: boolean;
  canAccessAll: boolean;
  currentUser?: { name: string; email: string };
  certificateNo?: string | null;
}

interface DiscussionComment {
  id: string;
  author: string;
  avatar: string;
  time: string;
  text: string;
  role?: string;
}

export function CoursePlayer({
  course,
  initialActiveLesson,
  completedLessonIds,
  isEnrolled,
  canAccessAll,
  currentUser,
  certificateNo,
}: CoursePlayerProps) {
  const router = useRouter();
  const { toggleLessonComplete } = useDemoStore();
  const [activeLesson, setActiveLesson] = useState<DemoLesson>(initialActiveLesson);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const [expandedModules, setExpandedModules] = useState<Set<string>>(() => new Set(course.modules.map((m) => m.id)));
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'QNA' | 'NOTES'>('OVERVIEW');

  const [userNote, setUserNote] = useState('');
  const [savedNotes, setSavedNotes] = useState<{ id: string; lessonId: string; text: string; date: string }[]>([]);
  const [comments, setComments] = useState<DiscussionComment[]>([
    {
      id: '1',
      author: course.instructorName || 'Shad Sir',
      avatar: (course.instructorName || 'S').charAt(0),
      role: 'ইন্সট্রাক্টর',
      time: 'পিন করা বার্তা',
      text: 'প্রিয় শিক্ষার্থীরা, এই লেকচারে কোনো অংশ বুঝতে অসুবিধা হলে নিচে কমেন্ট করে প্রশ্ন করুন।',
    },
  ]);
  const [newComment, setNewComment] = useState('');

  const completedSet = useMemo(() => new Set(completedLessonIds), [completedLessonIds]);
  const allLessons = useMemo(
    () => course.modules.flatMap((m) => m.lessons.filter((l) => l.isPublished)),
    [course.modules]
  );
  const currentIndex = useMemo(
    () => Math.max(0, allLessons.findIndex((l) => l.id === activeLesson.id)),
    [allLessons, activeLesson.id]
  );
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < allLessons.length - 1;

  const progressPercent = useMemo(() => {
    return allLessons.length > 0 ? Math.min(100, Math.round((completedSet.size / allLessons.length) * 100)) : 0;
  }, [allLessons.length, completedSet.size]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(`dh_notes_${course.id}`);
      if (stored) {
        const parsed = JSON.parse(stored);
        setSavedNotes(parsed);
        const current = parsed.find((n: any) => n.lessonId === activeLesson.id);
        setUserNote(current ? current.text : '');
      } else {
        setUserNote('');
      }
      const storedComments = localStorage.getItem(`dh_qna_${course.id}_${activeLesson.id}`);
      if (storedComments) {
        setComments(JSON.parse(storedComments));
      }
    } catch {
      // ignore
    }
  }, [activeLesson.id, course.id]);

  const handleSaveNote = useCallback(() => {
    try {
      const updated = savedNotes.filter((n) => n.lessonId !== activeLesson.id);
      if (userNote.trim()) {
        updated.push({
          id: Date.now().toString(),
          lessonId: activeLesson.id,
          text: userNote.trim(),
          date: new Date().toLocaleDateString('bn-BD'),
        });
      }
      setSavedNotes(updated);
      localStorage.setItem(`dh_notes_${course.id}`, JSON.stringify(updated));
      toast.success('ব্যক্তিগত নোট সংরক্ষিত হয়েছে!');
    } catch {
      toast.error('নোট সেভ করতে সমস্যা হয়েছে');
    }
  }, [savedNotes, activeLesson.id, userNote, course.id]);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    const comment: DiscussionComment = {
      id: Date.now().toString(),
      author: currentUser?.name || 'শিক্ষার্থী',
      avatar: (currentUser?.name || 'S').charAt(0).toUpperCase(),
      time: 'এইমাত্র',
      text: newComment.trim(),
    };
    const next = [comment, ...comments];
    setComments(next);
    try {
      localStorage.setItem(`dh_qna_${course.id}_${activeLesson.id}`, JSON.stringify(next));
    } catch {
      // ignore
    }
    setNewComment('');
    toast.success('আপনার প্রশ্নটি পোস্ট করা হয়েছে!');
  };

  const handleLessonChange = useCallback((lesson: DemoLesson) => {
    setActiveLesson(lesson);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  }, []);

  const toggleModule = useCallback((id: string) => {
    setExpandedModules((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleMarkComplete = useCallback(() => {
    if (!isEnrolled) return;
    const result = toggleLessonComplete(course.id, activeLesson.id);
    if (result.completed) {
      if (result.progressPercent === 100 && result.certificateNo) {
        toast.success(`অভিনন্দন! ১০০% কোর্স সম্পন্ন হয়েছে এবং সার্টিফিকেট (${result.certificateNo}) তৈরি হয়েছে!`);
      } else {
        toast.success('অভিনন্দন! লেসনটি সম্পন্ন হয়েছে');
      }
      if (hasNext) handleLessonChange(allLessons[currentIndex + 1]);
    } else {
      toast.info('লেসন অসম্পূর্ণ হিসেবে চিহ্নিত করা হয়েছে');
    }
  }, [isEnrolled, toggleLessonComplete, course.id, activeLesson.id, hasNext, allLessons, currentIndex, handleLessonChange]);

  const hasAccessToVideo = canAccessAll || activeLesson.isFreePreview;

  return (
    <div className="flex w-full h-full relative overflow-hidden bg-[#070707] text-white">
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/75 z-40 lg:hidden backdrop-blur-xs"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Player Column */}
      <div className="flex-1 flex flex-col h-full bg-[#070707] overflow-y-auto">
        {/* Top Bar */}
        <div className="h-[56px] bg-[#0A121E] text-white flex items-center justify-between px-4 shrink-0 border-b border-white/10">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href={isEnrolled ? '/dashboard' : `/courses/${course.slug}`}
              className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-white/80 hover:text-white flex items-center gap-1 shrink-0"
            >
              <ChevronLeft className="w-5 h-5 text-amber-400" />
              <span className="hidden sm:inline text-xs font-semibold">{isEnrolled ? 'ড্যাশবোর্ড' : 'কোর্স পেজ'}</span>
            </Link>
            <div className="h-4 w-px bg-white/15 hidden sm:block" />
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              className="p-1.5 -ml-1 rounded-lg hover:bg-white/10 transition-colors lg:hidden cursor-pointer"
              aria-label="Open Curriculum"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-bold text-xs sm:text-sm truncate">{course.title}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isEnrolled && (
              <div className="hidden sm:flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs font-semibold">
                <span className="text-amber-400 font-bold">{progressPercent}%</span> সম্পন্ন
              </div>
            )}

            <button
              type="button"
              onClick={() => setIsTheaterMode(!isTheaterMode)}
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white/5 border border-white/10 hover:bg-white/10 text-white/80 transition-colors cursor-pointer"
            >
              {isTheaterMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span>{isTheaterMode ? 'কারিকুলাম দেখান' : 'থিয়েটার মোড'}</span>
            </button>
          </div>
        </div>

        {/* Video Container */}
        <div
          className={cn(
            'w-full bg-black relative shrink-0 transition-all duration-300',
            isTheaterMode ? 'aspect-21/9 max-h-[70vh]' : 'aspect-video max-h-[72vh]'
          )}
        >
          {hasAccessToVideo ? (
            <SecureVideoPlayer
              videoIdOrUrl={activeLesson.videoId || activeLesson.videoUrl}
              title={activeLesson.title}
              userWatermark={currentUser ? `${currentUser.name} (${currentUser.email})` : undefined}
              aspectRatio={isTheaterMode ? '21/9' : 'video'}
              autoPlay={false}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-white p-6 text-center bg-[#0A0E17]">
              <Lock className="w-12 h-12 mb-4 text-amber-400" />
              <h3 className="text-xl font-bold mb-2">এই লেকচারটি সংরক্ষিত (Locked)</h3>
              <p className="text-white/60 mb-6 max-w-sm text-sm">
                সম্পূর্ণ কোর্সের সকল লেকচার আনলক করতে এখনই কোর্সে এনরোল করুন।
              </p>
              <button
                type="button"
                onClick={() => router.push(`/checkout/${course.id}`)}
                className="px-6 py-2.5 bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] text-gray-950 font-extrabold rounded-xl text-sm shadow-md cursor-pointer"
              >
                এখনই কোর্সটি কিনুন
              </button>
            </div>
          )}
        </div>

        {/* Lesson Header & Complete Toggle */}
        <div className="p-4 sm:p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0E0E14]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/25">
                লেসন {currentIndex + 1} / {allLessons.length}
              </span>
              {activeLesson.isFreePreview && (
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                  ফ্রি প্রিভিউ
                </span>
              )}
            </div>
            <h1 className="text-lg sm:text-2xl font-bold text-white leading-tight">{activeLesson.title}</h1>
          </div>

          {isEnrolled ? (
            <button
              type="button"
              onClick={handleMarkComplete}
              className={cn(
                'flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-all active:scale-[0.98] text-xs sm:text-sm shrink-0 cursor-pointer',
                completedSet.has(activeLesson.id)
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                  : 'bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] text-gray-950 shadow-sm'
              )}
            >
              <CheckCircle2 className="w-4 h-4" />
              {completedSet.has(activeLesson.id) ? 'সম্পন্ন হয়েছে' : 'সম্পন্ন হিসেবে চিহ্নিত করুন'}
            </button>
          ) : (
            <Link
              href={`/checkout/${course.id}`}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] text-gray-950 font-extrabold text-xs sm:text-sm shrink-0 text-center"
            >
              সম্পূর্ণ কোর্স আনলক করুন
            </Link>
          )}
        </div>

        {/* Clean Functional Tabs (No fake PDF/ZIP download tab!) */}
        <div className="px-4 sm:px-6 border-b border-white/10 flex items-center gap-2 sm:gap-4 overflow-x-auto bg-[#0A0E17]">
          {[
            { id: 'OVERVIEW', label: 'ওভারভিউ', icon: BookOpen },
            { id: 'QNA', label: 'প্রশ্ন ও উত্তর (Q&A)', icon: MessageSquare },
            { id: 'NOTES', label: 'আমার নোটপ্যাড', icon: Bookmark },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                'flex items-center gap-2 py-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer',
                activeTab === tab.id
                  ? 'border-amber-400 text-amber-400'
                  : 'border-transparent text-white/55 hover:text-white'
              )}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div className="flex-1 p-4 sm:p-6 max-w-4xl w-full pb-24">
          {activeTab === 'OVERVIEW' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-white text-base mb-2">লেকচার বিবরণ</h3>
                {activeLesson.description ? (
                  <p className="text-sm text-white/70 leading-relaxed">{activeLesson.description}</p>
                ) : (
                  <p className="text-sm text-white/65 leading-relaxed">
                    এই লেকচারে বাংলাদেশ কারিগরি শিক্ষা বোর্ডের (BTEB) সিলেবাস অনুযায়ী মূল কনসেপ্ট, সূত্র এবং বোর্ড পরীক্ষার গুরুত্বপূর্ণ প্রশ্ন বিস্তারিত সমাধান করা হয়েছে।
                  </p>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-[#0E0E14] border border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center font-bold text-base shrink-0">
                  {(course.instructorName || 'D').charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{course.instructorName}</h4>
                  <p className="text-xs text-white/55">{course.instructorTitle || 'ডিপ্লোমা ইঞ্জিনিয়ারিং মেন্টর'}</p>
                </div>
              </div>

              {isEnrolled && progressPercent === 100 && (
                <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Award className="w-8 h-8 text-emerald-400 shrink-0" />
                    <div>
                      <h4 className="font-bold text-emerald-200 text-sm">
                        অভিনন্দন! আপনি পুরো কোর্সটি ১০০% সম্পন্ন করেছেন!
                      </h4>
                      <p className="text-xs text-emerald-300/80">
                        আপনার ভেরিফাইড সার্টিফিকেট প্রস্তুত আছে।
                      </p>
                    </div>
                  </div>
                  <Link
                    href={certificateNo ? `/verify-certificate/${certificateNo}` : '/dashboard'}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shrink-0 inline-flex items-center justify-center gap-1.5"
                  >
                    <Award className="w-4 h-4" />
                    <span>সার্টিফিকেট দেখুন</span>
                  </Link>
                </div>
              )}
            </div>
          )}

          {activeTab === 'QNA' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-white text-base mb-1">প্রশ্ন ও উত্তর ফোরাম</h3>
                <p className="text-xs text-white/55 mb-4">
                  এই লেকচার নিয়ে কোনো প্রশ্ন থাকলে এখানে লিখুন।
                </p>

                <form onSubmit={handleAddComment} className="flex flex-col gap-2.5 mb-6">
                  <textarea
                    rows={3}
                    placeholder="আপনার প্রশ্ন বা মতামত এখানে লিখুন..."
                    className="w-full p-3.5 rounded-2xl border border-white/10 bg-[#0E0E14] text-white text-sm focus:outline-none focus:border-amber-400"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold rounded-xl text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      প্রশ্ন পাঠান
                    </button>
                  </div>
                </form>
              </div>

              <div className="space-y-3">
                {comments.map((c) => (
                  <div key={c.id} className="p-4 rounded-2xl bg-[#0E0E14] border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold text-xs">
                          {c.avatar}
                        </div>
                        <span className="font-bold text-xs sm:text-sm text-white">{c.author}</span>
                        {c.role && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/25">
                            {c.role}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-white/40">{c.time}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-white/75 leading-relaxed pl-9">{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'NOTES' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-white text-base">আমার ব্যক্তিগত স্টাডি নোট</h3>
                  <p className="text-xs text-white/55">
                    ক্লাস দেখার সময় প্রয়োজনীয় পয়েন্ট ও সূত্র এখানে লিখে রাখুন।
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSaveNote}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold rounded-xl text-xs cursor-pointer"
                >
                  নোট সেভ করুন
                </button>
              </div>

              <textarea
                rows={7}
                placeholder="এখানে ক্লাসের গুরুত্বপূর্ণ নোট, সূত্র বা পয়েন্ট লিখে রাখুন..."
                className="w-full p-4 rounded-2xl border border-white/10 bg-[#0E0E14] text-white text-sm focus:outline-none focus:border-amber-400 leading-relaxed"
                value={userNote}
                onChange={(e) => setUserNote(e.target.value)}
              />

              {savedNotes.length > 0 && (
                <div className="pt-4 border-t border-white/10">
                  <h4 className="font-bold text-xs text-white/50 uppercase tracking-wider mb-2">
                    সংরক্ষিত নোটস ({savedNotes.length})
                  </h4>
                  <div className="space-y-2">
                    {savedNotes.map((n) => (
                      <div key={n.id} className="p-3 rounded-xl bg-[#0E0E14] border border-white/10 text-xs">
                        <p className="text-white/80 line-clamp-2">{n.text}</p>
                        <span className="text-[10px] text-white/40 mt-1 block">{n.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom Prev/Next Controls */}
        <div className="sticky bottom-0 bg-[#0A121E] border-t border-white/10 p-3 sm:p-4 shrink-0 flex items-center justify-between z-20">
          <button
            type="button"
            onClick={() => hasPrev && handleLessonChange(allLessons[currentIndex - 1])}
            disabled={!hasPrev}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-2 text-white/75 disabled:opacity-35 hover:bg-white/10 rounded-xl transition-colors font-medium text-xs sm:text-sm cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">পূর্ববর্তী লেসন</span>
          </button>

          <div className="text-xs text-white/55 font-semibold">
            {currentIndex + 1} / {allLessons.length}
          </div>

          <button
            type="button"
            onClick={() => hasNext && handleLessonChange(allLessons[currentIndex + 1])}
            disabled={!hasNext}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-2 text-amber-400 disabled:opacity-35 hover:bg-white/10 rounded-xl transition-colors font-bold text-xs sm:text-sm cursor-pointer disabled:cursor-not-allowed"
          >
            <span className="hidden sm:inline">পরবর্তী লেসন</span>
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>

      {/* Curriculum Sidebar */}
      {!isTheaterMode && (
        <aside
          className={cn(
            'fixed lg:static top-0 right-0 w-[300px] sm:w-[340px] h-full bg-[#0A121E] border-l border-white/10 flex flex-col z-50 transform transition-transform duration-300 shadow-2xl lg:shadow-none lg:translate-x-0',
            isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <div className="h-[56px] flex items-center justify-between px-4 border-b border-white/10 bg-[#0E1624] shrink-0">
            <div>
              <h2 className="font-bold text-sm text-white">কোর্স কারিকুলাম</h2>
              <p className="text-[11px] text-white/50">
                {completedSet.size} / {allLessons.length} লেকচার সমাপ্ত
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-white/60 hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-3 bg-[#0A121E] border-b border-white/10">
            <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-white/10">
            {course.modules.map((mod, i) => {
              const isExpanded = expandedModules.has(mod.id);
              const moduleCompletedCount = mod.lessons.filter((l) => completedSet.has(l.id)).length;

              return (
                <div key={mod.id}>
                  <button
                    type="button"
                    onClick={() => toggleModule(mod.id)}
                    className="w-full flex items-center justify-between p-3.5 bg-[#0E1624]/80 hover:bg-white/5 transition-colors text-left cursor-pointer"
                  >
                    <div className="pr-2">
                      <span className="font-bold text-xs sm:text-sm text-white block">
                        মডিউল {i + 1}: {mod.title}
                      </span>
                      <span className="text-[11px] text-white/45">
                        {moduleCompletedCount}/{mod.lessons.length} সম্পন্ন
                      </span>
                    </div>
                    <ChevronDown
                      className={cn('w-4 h-4 text-white/45 transition-transform shrink-0', isExpanded && 'rotate-180')}
                    />
                  </button>

                  {isExpanded && (
                    <div className="flex flex-col bg-[#080E18]">
                      {mod.lessons.map((lesson) => {
                        const isActive = activeLesson.id === lesson.id;
                        const isCompleted = completedSet.has(lesson.id);
                        const isLocked = !canAccessAll && !lesson.isFreePreview;

                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            onClick={() => handleLessonChange(lesson)}
                            className={cn(
                              'w-full flex items-start gap-3 p-3 text-left transition-colors border-l-4 cursor-pointer',
                              isActive
                                ? 'bg-amber-500/10 border-amber-400'
                                : 'border-transparent hover:bg-white/5',
                              isLocked && 'opacity-55'
                            )}
                          >
                            <div className="mt-0.5 shrink-0">
                              {isCompleted ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                              ) : isLocked ? (
                                <Lock className="w-4 h-4 text-white/40" />
                              ) : (
                                <PlayCircle className={cn('w-4 h-4', isActive ? 'text-amber-400' : 'text-white/50')} />
                              )}
                            </div>
                            <div className="flex flex-col min-w-0 flex-1">
                              <span
                                className={cn(
                                  'text-xs leading-snug line-clamp-2',
                                  isActive ? 'font-bold text-amber-300' : 'text-white/80'
                                )}
                              >
                                {lesson.title}
                              </span>
                              <div className="flex items-center gap-2 mt-1">
                                {lesson.durationText && (
                                  <span className="text-[10px] text-white/40">{lesson.durationText}</span>
                                )}
                                {lesson.isFreePreview && !canAccessAll && (
                                  <span className="text-[9px] uppercase font-bold text-amber-400 tracking-wider">
                                    ফ্রি প্রিভিউ
                                  </span>
                                )}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>
      )}
    </div>
  );
}
