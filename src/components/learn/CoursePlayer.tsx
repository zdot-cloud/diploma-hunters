'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { 
  Menu, 
  X, 
  PlayCircle, 
  CheckCircle2, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight, 
  Lock, 
  FileText,
  Download,
  MessageSquare,
  Bookmark,
  Maximize2,
  Minimize2,
  Award,
  BookOpen,
  Send,
  Code
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { SecureVideoPlayer } from '@/components/video/SecureVideoPlayer';

interface Lesson {
  id: string;
  title: string;
  description: string | null;
  videoId: string | null;
  isFreePreview: boolean;
  order: number;
}

interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

interface CoursePlayerProps {
  course: any;
  modules: Module[];
  initialActiveLesson: Lesson;
  completedLessonIds: string[];
  enrollmentId?: string;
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
  modules, 
  initialActiveLesson, 
  completedLessonIds: initialCompleted, 
  enrollmentId, 
  canAccessAll,
  currentUser,
  certificateNo,
}: CoursePlayerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [activeLesson, setActiveLesson] = useState<Lesson>(initialActiveLesson);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set(initialCompleted));
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Mobile sidebar
  const [isTheaterMode, setIsTheaterMode] = useState(false); // Theater / expand mode
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set(modules.map(m => m.id)));
  const [markingComplete, setMarkingComplete] = useState(false);
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'RESOURCES' | 'NOTES' | 'QNA'>('OVERVIEW');

  // Student Notes (stored in localStorage)
  const [userNote, setUserNote] = useState('');
  const [savedNotes, setSavedNotes] = useState<{ id: string; lessonId: string; text: string; date: string }[]>([]);

  // Q&A Comments State
  const [comments, setComments] = useState<DiscussionComment[]>([
    {
      id: '1',
      author: 'ইঞ্জিঃ রায়হান চৌধুরী',
      avatar: 'R',
      role: 'ইন্সট্রাক্টর',
      time: '২ দিন আগে',
      text: 'প্রিয় শিক্ষার্থীরা, এই লেকচারের কোড এবং বোর্ড প্রশ্নের সমাধান রিসোর্স ট্যাবে আপলোড করা আছে। কোনো সমস্যা থাকলে নির্দ্বিধায় কমেন্ট করুন।'
    },
    {
      id: '2',
      author: 'সাকিব আল হাসান (৩য় পর্ব)',
      avatar: 'S',
      time: '১ দিন আগে',
      text: 'স্যার, লুপের ভেতরে ব্রেক এবং কন্টিনিউ স্টেটমেন্ট ব্যবহারের পার্থক্যটা অনেক সুন্দর করে বুঝিয়েছেন, ধন্যবাদ!'
    }
  ]);
  const [newComment, setNewComment] = useState('');

  // Memoize lessons list and indexes to prevent recalculating during note typing
  const allLessons = useMemo(() => modules.flatMap(m => m.lessons), [modules]);
  const currentIndex = useMemo(() => allLessons.findIndex(l => l.id === activeLesson.id), [allLessons, activeLesson.id]);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < allLessons.length - 1;

  // Calculate Progress Percentage
  const progressPercent = useMemo(() => {
    return allLessons.length > 0 
      ? Math.round((completedIds.size / allLessons.length) * 100) 
      : 0;
  }, [allLessons.length, completedIds.size]);

  // Load notes from localStorage on mount & lesson change
  useEffect(() => {
    try {
      const stored = localStorage.getItem(`dh_notes_${course.id}`);
      if (stored) {
        const parsed = JSON.parse(stored);
        setSavedNotes(parsed);
        const current = parsed.find((n: any) => n.lessonId === activeLesson.id);
        setUserNote(current ? current.text : '');
      }
    } catch {
      // ignore
    }
  }, [activeLesson.id, course.id]);

  const handleSaveNote = useCallback(() => {
    try {
      const updated = savedNotes.filter(n => n.lessonId !== activeLesson.id);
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
      toast.success('নোট সেভ করা হয়েছে!');
    } catch {
      toast.error('নোট সেভ করতে সমস্যা হয়েছে');
    }
  }, [savedNotes, activeLesson.id, userNote, course.id]);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment: DiscussionComment = {
      id: Date.now().toString(),
      author: 'আমার মন্তব্য',
      avatar: 'A',
      time: 'এইমাত্র',
      text: newComment.trim(),
    };

    setComments([comment, ...comments]);
    setNewComment('');
    toast.success('মন্তব্য প্রকাশ করা হয়েছে!');
  };

  // Sync URL when lesson changes internally
  const handleLessonChange = useCallback((lesson: Lesson) => {
    setActiveLesson(lesson);
    router.push(`${pathname}?lesson=${lesson.id}`, { scroll: false });
    if (window.innerWidth < 1024) setIsSidebarOpen(false);
  }, [router, pathname]);

  const toggleModule = useCallback((id: string) => {
    setExpandedModules(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  }, []);

  const handleMarkComplete = useCallback(async () => {
    if (!enrollmentId || markingComplete) return;
    setMarkingComplete(true);
    
    const isCurrentlyComplete = completedIds.has(activeLesson.id);
    const endpoint = isCurrentlyComplete ? '/api/learn/uncomplete' : '/api/learn/complete';

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lessonId: activeLesson.id, enrollmentId }),
      });
      if (!res.ok) throw new Error('Failed to update progress');

      const newSet = new Set(completedIds);
      if (isCurrentlyComplete) {
        newSet.delete(activeLesson.id);
        toast.info('লেসন অসম্পূর্ণ চিহ্নিত করা হয়েছে');
      } else {
        newSet.add(activeLesson.id);
        toast.success('অভিনন্দন! লেসনটি সম্পন্ন হয়েছে');
        if (hasNext) handleLessonChange(allLessons[currentIndex + 1]);
      }
      setCompletedIds(newSet);
      router.refresh();
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setMarkingComplete(false);
    }
  }, [enrollmentId, markingComplete, completedIds, activeLesson.id, hasNext, currentIndex, allLessons, handleLessonChange, router]);

  const hasAccessToVideo = canAccessAll || activeLesson.isFreePreview;

  return (
    <div className="flex w-full h-full relative overflow-hidden bg-gray-50 dark:bg-gray-950">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-xs" 
          onClick={() => setIsSidebarOpen(false)} 
        />
      )}

      {/* Main Learning & Player Area */}
      <div className="flex-1 flex flex-col h-full bg-white dark:bg-gray-900 overflow-y-auto">
        
        {/* Top Navbar specifically for learning player */}
        <div className="h-[56px] bg-brand-navy dark:bg-gray-950 text-white flex items-center justify-between px-4 shrink-0 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <Link 
              href="/dashboard" 
              className="p-1.5 rounded-lg hover:bg-white/10 active:bg-white/20 transition-colors text-white/80 hover:text-white flex items-center gap-1"
              title="ড্যাশবোর্ডে ফিরে যান"
            >
              <ChevronLeft className="w-5 h-5 text-amber-400" />
              <span className="hidden sm:inline text-xs font-semibold text-white/90">ড্যাশবোর্ড</span>
            </Link>
            <div className="h-4 w-px bg-white/20 hidden sm:block" />
            <button 
              onClick={() => setIsSidebarOpen(true)} 
              className="p-1.5 -ml-1 rounded-lg hover:bg-white/10 active:bg-white/20 transition-colors lg:hidden"
              aria-label="Open Curriculum"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-bold text-xs sm:text-sm truncate max-w-[160px] sm:max-w-md">
              {course.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Progress indicator */}
            <div className="hidden sm:flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold">
              <span className="text-brand-amber font-bold">{progressPercent}%</span> সম্পন্ন
            </div>

            {/* Theater Mode Toggle */}
            <button
              onClick={() => setIsTheaterMode(!isTheaterMode)}
              className="hidden lg:flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-white/10 hover:bg-white/20 text-gray-200 transition-colors"
              title={isTheaterMode ? 'স্বাভাবিক ভিউ' : 'থিয়েটার মোড'}
            >
              {isTheaterMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              <span>{isTheaterMode ? 'Sidebar খুলুন' : 'থিয়েটার মোড'}</span>
            </button>
          </div>
        </div>

        {/* Video Player Container (Anti-Leak Secured) */}
        <div className={cn(
          "w-full bg-black relative shrink-0 transition-all duration-300",
          isTheaterMode ? "aspect-21/9 max-h-[70vh]" : "aspect-video"
        )}>
          {hasAccessToVideo ? (
            <SecureVideoPlayer
              videoIdOrUrl={activeLesson.videoId}
              title={activeLesson.title}
              userWatermark={currentUser ? `${currentUser.name} (${currentUser.email})` : undefined}
              aspectRatio={isTheaterMode ? '21/9' : 'video'}
              autoPlay={true}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-white p-6 text-center">
              <Lock className="w-12 h-12 mb-4 text-brand-amber" />
              <h3 className="text-xl font-bold mb-2">কোর্সটি সংরক্ষিত (Locked)</h3>
              <p className="text-gray-400 mb-6 max-w-sm text-sm">
                সম্পূর্ণ কোর্স ও প্র্যাকটিস ফাইলগুলো দেখতে কোর্সে এনরোল করুন।
              </p>
              <button 
                onClick={() => router.push(`/checkout/${course.id}`)}
                className="px-6 py-2.5 bg-brand-amber text-gray-950 font-bold rounded-xl text-sm hover:opacity-90 shadow-md"
              >
                এখনই কোর্সটি কিনুন
              </button>
            </div>
          )}
        </div>

        {/* Player Secondary Sub-Bar (Lesson Title & Quick Actions) */}
        <div className="p-4 sm:p-6 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50/50 dark:bg-gray-900/60">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-amber">
                লেসন {currentIndex + 1} / {allLessons.length}
              </span>
              {activeLesson.isFreePreview && (
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
                  ফ্রি প্রিভিউ
                </span>
              )}
            </div>
            <h1 className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white leading-tight">
              {activeLesson.title}
            </h1>
          </div>

          {/* Mark Complete CTA */}
          {enrollmentId && (
            <button
              onClick={handleMarkComplete}
              disabled={markingComplete}
              className={cn(
                "flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-all active:scale-[0.98] text-xs sm:text-sm shrink-0",
                completedIds.has(activeLesson.id)
                  ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800"
                  : "bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 hover:opacity-90 shadow-sm"
              )}
            >
              <CheckCircle2 className={cn("w-4 h-4", completedIds.has(activeLesson.id) && "fill-emerald-600 text-white")} />
              {completedIds.has(activeLesson.id) ? "সম্পন্ন হয়েছে" : "সম্পন্ন হিসেবে চিহ্নিত করুন"}
            </button>
          )}
        </div>

        {/* Interactive Tabs Menu */}
        <div className="px-4 sm:px-6 border-b border-gray-200 dark:border-gray-800 flex items-center gap-2 sm:gap-4 overflow-x-auto bg-white dark:bg-gray-900">
          {[
            { id: 'OVERVIEW', label: 'ওভারভিউ', icon: BookOpen },
            { id: 'RESOURCES', label: 'রিসোর্স ও ফাইলস', icon: Download },
            { id: 'QNA', label: 'প্রশ্ন ও উত্তর (Q&A)', icon: MessageSquare },
            { id: 'NOTES', label: 'আমার নোটপ্যাড', icon: Bookmark },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-2 py-3 px-3 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors relative",
                activeTab === tab.id
                  ? "border-brand-navy text-brand-navy dark:border-brand-amber dark:text-brand-amber"
                  : "border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-white"
              )}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Contents Area */}
        <div className="flex-1 p-4 sm:p-6 max-w-4xl w-full pb-24">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'OVERVIEW' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-base mb-2">লেকচার বিবরণ</h3>
                {activeLesson.description ? (
                  <div 
                    className="prose prose-gray dark:prose-invert max-w-none text-sm text-gray-700 dark:text-gray-300 leading-relaxed" 
                    dangerouslySetInnerHTML={{ __html: activeLesson.description }} 
                  />
                ) : (
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    এই লেকচারে ডিপ্লোমা ইন ইঞ্জিনিয়ারিং বোর্ড সিলেবাসের মৌলিক ধারণাসমূহ ও বাস্তব উদাহরণ আলোচনা করা হয়েছে।
                  </p>
                )}
              </div>

              {/* Course Instructor info */}
              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-navy/10 dark:bg-brand-amber/10 text-brand-navy dark:text-brand-amber flex items-center justify-center font-bold text-base shrink-0">
                  {course.instructorName ? course.instructorName.charAt(0) : 'D'}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-sm">
                    {course.instructorName || 'Diploma Faculty'}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {course.instructorTitle || 'ডিপ্লোমা ইঞ্জিনিয়ারিং মেন্টর ও ফ্যাকাল্টি'}
                  </p>
                </div>
              </div>

              {/* Course certificate status banner if completed */}
              {progressPercent === 100 && (
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Award className="w-8 h-8 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <div>
                      <h4 className="font-bold text-emerald-900 dark:text-emerald-200 text-sm">
                        অভিনন্দন! আপনি পুরো কোর্সটি ১০০% সম্পন্ন করেছেন!
                      </h4>
                      <p className="text-xs text-emerald-700 dark:text-emerald-400">
                        আপনার সার্টিফিকেট ড্যাশবোর্ড থেকে ডাউনলোড করতে পারবেন।
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => router.push(certificateNo ? `/verify-certificate/${certificateNo}` : '/dashboard')}
                    className="min-h-[40px] px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shrink-0 inline-flex items-center gap-1.5 touch-manipulation active:scale-[0.98]"
                  >
                    <Award className="w-4 h-4" />
                    <span>সার্টিফিকেট দেখুন</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: RESOURCES */}
          {activeTab === 'RESOURCES' && (
            <div className="space-y-4">
              <h3 className="font-bold text-gray-900 dark:text-white text-base mb-3">লেকচার রিসোর্স ও প্র্যাকটিস ফাইলস</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="#"
                  onClick={(e) => { e.preventDefault(); toast.info('লেকচার হ্যান্ডনোট পিডিএফ ডাউনলোড শুরু হয়েছে'); }}
                  className="p-4 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-brand-500/50 dark:hover:border-brand-amber/50 bg-gray-50 dark:bg-gray-950 flex items-center justify-between transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-8 h-8 text-amber-500 shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-amber">
                        লেকচার হ্যান্ডনোট (PDF)
                      </p>
                      <p className="text-xs text-gray-400">PDF • ২.৪ মেগাবাইট</p>
                    </div>
                  </div>
                  <Download className="w-5 h-5 text-gray-400 group-hover:text-brand-600 dark:group-hover:text-brand-amber" />
                </a>

                <a
                  href="#"
                  onClick={(e) => { e.preventDefault(); toast.info('বোর্ড প্রশ্ন সাজেশন ডাউনলোড শুরু হয়েছে'); }}
                  className="p-4 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-brand-500/50 dark:hover:border-brand-amber/50 bg-gray-50 dark:bg-gray-950 flex items-center justify-between transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Code className="w-8 h-8 text-blue-500 shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-amber">
                        সোর্স কোড ও প্র্যাকটিস সেট
                      </p>
                      <p className="text-xs text-gray-400">ZIP • ১.১ মেগাবাইট</p>
                    </div>
                  </div>
                  <Download className="w-5 h-5 text-gray-400 group-hover:text-brand-600 dark:group-hover:text-brand-amber" />
                </a>
              </div>
            </div>
          )}

          {/* TAB 3: Q&A DISCUSSION */}
          {activeTab === 'QNA' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-base mb-1">প্রশ্ন ও উত্তর ফোরাম</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
                  এই লেকচার নিয়ে কোনো প্রশ্ন থাকলে এখানে লিখুন। শিক্ষক বা সহপাঠীরা উত্তর প্রদান করবে।
                </p>

                {/* Comment Box */}
                <form onSubmit={handleAddComment} className="flex flex-col gap-2 mb-6">
                  <textarea
                    rows={3}
                    placeholder="আপনার প্রশ্ন বা মতামত এখানে লিখুন..."
                    className="w-full p-3.5 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-5 py-2 bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 font-bold rounded-xl text-xs sm:text-sm hover:opacity-90 flex items-center gap-1.5 shadow-sm"
                    >
                      <Send className="w-3.5 h-3.5" />
                      প্রশ্ন পাঠান
                    </button>
                  </div>
                </form>
              </div>

              {/* Comments List */}
              <div className="space-y-3">
                {comments.map((c) => (
                  <div key={c.id} className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold text-xs">
                          {c.avatar}
                        </div>
                        <span className="font-bold text-xs sm:text-sm text-gray-900 dark:text-white">{c.author}</span>
                        {c.role && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-amber">
                            {c.role}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-gray-400">{c.time}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 leading-relaxed pl-9">
                      {c.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: MY NOTES */}
          {activeTab === 'NOTES' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-base">আমার ব্যক্তিগত স্টাডি নোট</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    ক্লাস দেখার সময় প্রয়োজনীয় পয়েন্ট ও পরীক্ষার সাজেশন লিখে রাখুন (অটোসেভ হয়)।
                  </p>
                </div>
                <button
                  onClick={handleSaveNote}
                  className="px-4 py-2 bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 font-bold rounded-xl text-xs hover:opacity-90 shadow-sm"
                >
                  নোট সেভ করুন
                </button>
              </div>

              <textarea
                rows={8}
                placeholder="এখানে ক্লাসের গুরুত্বপূর্ণ নোট, সূত্র বা কোড পয়েন্ট লিখে রাখুন..."
                className="w-full p-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm font-sans focus:outline-none focus:ring-2 focus:ring-brand-500/20 leading-relaxed"
                value={userNote}
                onChange={(e) => setUserNote(e.target.value)}
              />

              {savedNotes.length > 0 && (
                <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
                  <h4 className="font-bold text-xs text-gray-500 uppercase tracking-wider mb-2">সংরক্ষিত নোটস ({savedNotes.length})</h4>
                  <div className="space-y-2">
                    {savedNotes.map((n) => (
                      <div key={n.id} className="p-3 rounded-xl bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 text-xs">
                        <p className="text-gray-700 dark:text-gray-300 line-clamp-2">{n.text}</p>
                        <span className="text-[10px] text-gray-400 mt-1 block">{n.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom Control Bar */}
        <div className="sticky bottom-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 p-3 sm:p-4 shrink-0 flex items-center justify-between shadow-[0_-4px_10px_rgba(0,0,0,0.05)] z-20">
          <button
            onClick={() => hasPrev && handleLessonChange(allLessons[currentIndex - 1])}
            disabled={!hasPrev}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-2 text-gray-600 dark:text-gray-400 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors font-medium text-xs sm:text-sm"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">পূর্ববর্তী লেসন</span>
          </button>

          <div className="text-xs text-gray-500 dark:text-gray-400 font-semibold">
            {currentIndex + 1} / {allLessons.length}
          </div>

          <button
            onClick={() => hasNext && handleLessonChange(allLessons[currentIndex + 1])}
            disabled={!hasNext}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-2 text-gray-900 dark:text-white hover:text-brand-600 dark:hover:text-brand-amber disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors font-bold text-xs sm:text-sm"
          >
            <span className="hidden sm:inline">পরবর্তী লেসন</span>
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>

      {/* Curriculum Sidebar */}
      {!isTheaterMode && (
        <aside className={cn(
          "fixed lg:static top-0 right-0 w-[300px] sm:w-[340px] h-full bg-gray-50 dark:bg-gray-950 border-l border-gray-200 dark:border-gray-800 flex flex-col z-50 transform transition-transform duration-300 shadow-xl lg:shadow-none lg:translate-x-0",
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        )}>
          {/* Sidebar Header */}
          <div className="h-[56px] flex items-center justify-between px-4 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shrink-0">
            <div>
              <h2 className="font-bold text-sm text-gray-900 dark:text-white">কোর্স কারিকুলাম</h2>
              <p className="text-[11px] text-gray-500 dark:text-gray-400">{completedIds.size} / {allLessons.length} লেকচার সমাপ্ত</p>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Overall Progress Meter in Sidebar */}
          <div className="p-3 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
            <div className="w-full bg-gray-100 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Modules & Lessons List */}
          <div className="flex-1 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-800">
            {modules.map((module, i) => {
              const isExpanded = expandedModules.has(module.id);
              const moduleLessonsCount = module.lessons.length;
              const moduleCompletedCount = module.lessons.filter(l => completedIds.has(l.id)).length;

              return (
                <div key={module.id} className="bg-white dark:bg-gray-900">
                  <button
                    onClick={() => toggleModule(module.id)}
                    className="w-full flex items-center justify-between p-3.5 bg-gray-50/70 hover:bg-gray-100 dark:bg-gray-800/60 dark:hover:bg-gray-800 transition-colors text-left"
                  >
                    <div className="pr-2">
                      <span className="font-bold text-xs sm:text-sm text-gray-900 dark:text-white block">
                        মডিউল {i + 1}: {module.title}
                      </span>
                      <span className="text-[11px] text-gray-400">
                        {moduleCompletedCount}/{moduleLessonsCount} সম্পন্ন
                      </span>
                    </div>
                    <ChevronDown className={cn("w-4 h-4 text-gray-400 transition-transform shrink-0", isExpanded && "rotate-180")} />
                  </button>
                  
                  {isExpanded && (
                    <div className="flex flex-col">
                      {module.lessons.map((lesson) => {
                        const isActive = activeLesson.id === lesson.id;
                        const isCompleted = completedIds.has(lesson.id);
                        const isLocked = !canAccessAll && !lesson.isFreePreview;
                        
                        return (
                          <button
                            key={lesson.id}
                            onClick={() => handleLessonChange(lesson)}
                            className={cn(
                              "w-full flex items-start gap-3 p-3 text-left transition-colors border-l-4",
                              isActive 
                                ? "bg-brand-50/90 dark:bg-brand-950/60 border-brand-600 dark:border-brand-amber" 
                                : "border-transparent hover:bg-gray-50 dark:hover:bg-gray-800/40",
                              isLocked && "opacity-60"
                            )}
                          >
                            <div className="mt-0.5 shrink-0">
                              {isCompleted ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 fill-emerald-50 dark:fill-emerald-950" />
                              ) : isLocked ? (
                                <Lock className="w-4 h-4 text-gray-400" />
                              ) : (
                                <PlayCircle className={cn("w-4 h-4", isActive ? "text-brand-600 dark:text-brand-amber" : "text-gray-400")} />
                              )}
                            </div>
                            <div className="flex flex-col min-w-0 flex-1">
                              <span className={cn(
                                "text-xs leading-snug line-clamp-2",
                                isActive ? "font-bold text-brand-700 dark:text-brand-amber" : "text-gray-700 dark:text-gray-300"
                              )}>
                                {lesson.title}
                              </span>
                              {lesson.isFreePreview && !canAccessAll && (
                                <span className="text-[9px] uppercase font-bold text-brand-amber mt-1 tracking-wider">ফ্রি প্রিভিউ</span>
                              )}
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
