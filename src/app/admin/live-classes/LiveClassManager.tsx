'use client';

import { useState } from 'react';
import { 
  Radio, 
  Plus, 
  Video, 
  Calendar, 
  Clock, 
  Trash2, 
  Edit, 
  ExternalLink, 
  CheckCircle, 
  Play, 
  Key, 
  Copy, 
  X,
  AlertCircle,
  BookOpen,
  ShieldCheck
} from 'lucide-react';
import { toast } from 'sonner';
import { ImageUploader } from '@/components/ui/ImageUploader';
import { extractYouTubeId } from '@/lib/youtube';

interface CourseOption {
  id: string;
  title: string;
  slug: string;
}

interface LiveClass {
  id: string;
  courseId: string | null;
  course?: { id: string; title: string; slug: string } | null;
  title: string;
  description: string | null;
  thumbnailUrl: string | null;
  instructorName: string;
  subject: string | null;
  department: string | null;
  platform: string;
  joinUrl: string;
  meetingId: string | null;
  password: string | null;
  scheduledAt: string | Date;
  durationMinutes: number;
  status: string;
  recordingUrl: string | null;
}

export function LiveClassManager({ 
  initialClasses, 
  courses = [] 
}: { 
  initialClasses: LiveClass[]; 
  courses?: CourseOption[];
}) {
  const [classes, setClasses] = useState<LiveClass[]>(initialClasses);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClass, setEditingClass] = useState<LiveClass | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'ALL' | 'LIVE_NOW' | 'UPCOMING' | 'COMPLETED'>('ALL');

  // Form State
  const [formData, setFormData] = useState({
    courseId: '',
    title: '',
    description: '',
    instructorName: '',
    subject: '',
    department: 'Computer Technology',
    platform: 'YOUTUBE_LIVE',
    joinUrl: '',
    meetingId: '',
    password: '',
    scheduledAt: new Date(Date.now() + 3600000).toISOString().slice(0, 16),
    durationMinutes: 60,
    status: 'UPCOMING',
    recordingUrl: '',
    thumbnailUrl: '',
  });

  const openCreateModal = () => {
    setEditingClass(null);
    setFormData({
      courseId: '',
      title: '',
      description: '',
      instructorName: '',
      subject: '',
      department: 'Computer Technology',
      platform: 'YOUTUBE_LIVE',
      joinUrl: '',
      meetingId: '',
      password: '',
      scheduledAt: new Date(Date.now() + 3600000).toISOString().slice(0, 16),
      durationMinutes: 60,
      status: 'UPCOMING',
      recordingUrl: '',
      thumbnailUrl: '',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (lc: LiveClass) => {
    setEditingClass(lc);
    setFormData({
      courseId: lc.courseId || '',
      title: lc.title,
      description: lc.description || '',
      instructorName: lc.instructorName,
      subject: lc.subject || '',
      department: lc.department || 'All Departments',
      platform: lc.platform,
      joinUrl: lc.joinUrl,
      meetingId: lc.meetingId || '',
      password: lc.password || '',
      scheduledAt: new Date(lc.scheduledAt).toISOString().slice(0, 16),
      durationMinutes: lc.durationMinutes,
      status: lc.status,
      recordingUrl: lc.recordingUrl || '',
      thumbnailUrl: lc.thumbnailUrl || '',
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.courseId) {
      toast.error('অনুগ্রহ করে একটি কোর্স নির্বাচন করুন। প্রতিটি লাইভ ক্লাস নির্দিষ্ট কোর্সের অন্তর্ভুক্ত হতে হবে।');
      return;
    }
    setLoading(true);

    try {
      // Auto-extract clean YouTube ID if platform is YOUTUBE_LIVE or link is YouTube
      const cleanedJoinUrl = formData.platform === 'YOUTUBE_LIVE'
        ? (extractYouTubeId(formData.joinUrl) || formData.joinUrl.trim())
        : formData.joinUrl.trim();

      const cleanedRecordingUrl = formData.recordingUrl
        ? (extractYouTubeId(formData.recordingUrl) || formData.recordingUrl.trim())
        : '';

      const payload = {
        ...formData,
        joinUrl: cleanedJoinUrl,
        recordingUrl: cleanedRecordingUrl,
      };

      if (editingClass) {
        const res = await fetch('/api/admin/live-classes', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: editingClass.id, ...payload }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to update live class');

        setClasses(classes.map(c => c.id === editingClass.id ? data.liveClass : c));
        toast.success('লাইভ ক্লাস আপডেট করা হয়েছে!');
      } else {
        const res = await fetch('/api/admin/live-classes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to schedule live class');

        setClasses([data.liveClass, ...classes]);
        toast.success('নতুন লাইভ ক্লাস শিডিউল করা হয়েছে!');
      }
      setIsModalOpen(false);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch('/api/admin/live-classes', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to change status');

      setClasses(classes.map(c => c.id === id ? { ...c, status: newStatus } : c));
      toast.success(`স্ট্যাটাস পরিবর্তন: ${newStatus === 'LIVE_NOW' ? 'Live Now' : newStatus}`);
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('আপনি কি এই লাইভ ক্লাসটি ডিলিট করতে চান?')) return;

    try {
      const res = await fetch(`/api/admin/live-classes?id=${id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to delete');

      setClasses(classes.filter(c => c.id !== id));
      toast.success('লাইভ ক্লাস ডিলিট করা হয়েছে');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const filtered = classes.filter(c => {
    if (activeTab === 'ALL') return true;
    return c.status === activeTab;
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Radio className="w-6 h-6 text-rose-500 animate-pulse" />
            লাইভ ক্লাস ম্যানেজমেন্ট
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Zoom, Google Meet এবং YouTube Live ক্লাস শিডিউল ও নিয়ন্ত্রণ করুন।
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 font-bold rounded-xl text-sm hover:opacity-90 transition-all shadow-sm"
        >
          <Plus className="w-4 h-4" />
          নতুন লাইভ ক্লাস যোগ করুন
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-800 pb-2 overflow-x-auto">
        {(['ALL', 'LIVE_NOW', 'UPCOMING', 'COMPLETED'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
              activeTab === tab
                ? 'bg-brand-navy text-white dark:bg-brand-amber dark:text-gray-950 shadow-xs'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            {tab === 'ALL' && `সকল ক্লাস (${classes.length})`}
            {tab === 'LIVE_NOW' && `Live Now (${classes.filter(c => c.status === 'LIVE_NOW').length})`}
            {tab === 'UPCOMING' && `আসন্ন ক্লাস (${classes.filter(c => c.status === 'UPCOMING').length})`}
            {tab === 'COMPLETED' && `সমাপ্ত ও রেকর্ড (${classes.filter(c => c.status === 'COMPLETED').length})`}
          </button>
        ))}
      </div>

      {/* Live Class Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.length === 0 ? (
          <div className="col-span-full p-12 text-center bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400">
            কোনো লাইভ ক্লাস পাওয়া যায়নি। &ldquo;নতুন লাইভ ক্লাস যোগ করুন&rdquo; বাটনে ক্লিক করে ক্লাস শিডিউল করুন।
          </div>
        ) : (
          filtered.map((item) => (
            <div 
              key={item.id} 
              className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 shadow-sm hover:border-brand-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Thumbnail Preview */}
                {item.thumbnailUrl && (
                  <div className="w-full aspect-video rounded-xl overflow-hidden mb-3 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-800">
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Top badges */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1.5 ${
                    item.status === 'LIVE_NOW'
                      ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-200 dark:border-rose-900'
                      : item.status === 'UPCOMING'
                      ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400 border border-blue-200 dark:border-blue-900'
                      : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                  }`}>
                    {item.status === 'LIVE_NOW' && <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />}
                    {item.status === 'LIVE_NOW' ? 'Live Now' : item.status}
                  </span>

                  <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                    {item.platform}
                  </span>
                </div>

                <h3 className="font-bold text-gray-900 dark:text-white text-base leading-snug line-clamp-2 mb-2">
                  {item.title}
                </h3>

                {/* Attached Course Badge */}
                {(item.course?.title || courses.find(c => c.id === item.courseId)?.title) && (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-50/80 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-900/60 text-xs font-semibold text-brand-700 dark:text-brand-300 mb-2.5">
                    <BookOpen className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 shrink-0" />
                    <span className="truncate">কোর্স: {item.course?.title || courses.find(c => c.id === item.courseId)?.title}</span>
                  </div>
                )}

                {item.subject && (
                  <p className="text-xs font-semibold text-brand-700 dark:text-brand-amber mb-1">
                    {item.subject}
                  </p>
                )}

                <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
                  ইন্সট্রাক্টর: <span className="text-gray-900 dark:text-gray-200 font-medium">{item.instructorName}</span> ({item.department})
                </p>

                {/* Details */}
                <div className="bg-gray-50 dark:bg-gray-950 p-3 rounded-xl border border-gray-100 dark:border-gray-800 space-y-2 text-xs text-gray-600 dark:text-gray-400 mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-gray-400" />
                    <span>{new Date(item.scheduledAt).toLocaleString('bn-BD', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    <span>সময়কাল: {item.durationMinutes} মিনিট</span>
                  </div>
                  {item.meetingId && (
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span>ID: {item.meetingId}</span>
                      {item.password && <span>Pass: {item.password}</span>}
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-3 border-t border-gray-100 dark:border-gray-800 flex flex-col gap-2">
                {/* Status Switcher Quick Buttons */}
                <div className="grid grid-cols-3 gap-1.5 text-[10px] font-bold">
                  <button
                    onClick={() => handleStatusChange(item.id, 'LIVE_NOW')}
                    className={`py-1 rounded-md transition-colors ${
                      item.status === 'LIVE_NOW' ? 'bg-rose-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-rose-50'
                    }`}
                  >
                    Live Now
                  </button>
                  <button
                    onClick={() => handleStatusChange(item.id, 'UPCOMING')}
                    className={`py-1 rounded-md transition-colors ${
                      item.status === 'UPCOMING' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-blue-50'
                    }`}
                  >
                    Upcoming
                  </button>
                  <button
                    onClick={() => handleStatusChange(item.id, 'COMPLETED')}
                    className={`py-1 rounded-md transition-colors ${
                      item.status === 'COMPLETED' ? 'bg-emerald-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-emerald-50'
                    }`}
                  >
                    Completed
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 mt-1">
                  <a
                    href={item.joinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-bold bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-amber border border-brand-200 dark:border-brand-900 hover:opacity-90"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    ক্লাস লিংক
                  </a>

                  <button
                    onClick={() => openEditModal(item)}
                    className="p-2 text-gray-500 hover:text-gray-900 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                    title="Edit"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2 text-rose-500 hover:text-rose-700 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/60"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-gray-200 dark:border-gray-800 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800 mb-4">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                {editingClass ? 'লাইভ ক্লাস সম্পাদনা করুন' : 'নতুন লাইভ ক্লাস শিডিউল করুন'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 rounded-lg text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">ক্লাসের শিরোনাম *</label>
                <input
                  type="text"
                  required
                  placeholder="যেমন: C Programming বোর্ড প্রশ্ন সমাধান লাইভ ক্লাস"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  কোর্সের সাথে যুক্ত করুন (Attached Course) *
                </label>
                <select
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm font-medium"
                  value={formData.courseId}
                  onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
                >
                  <option value="">-- কোর্স নির্বাচন করুন (বাধ্যতামূলক) --</option>
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.title}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-amber-600 dark:text-amber-400 font-medium mt-1">
                  * লাইভ ক্লাস সরাসরি এই কোর্সের অন্তর্ভুক্ত থাকবে এবং শুধুমাত্র কোর্স ক্রয়কারী শিক্ষার্থীরা ক্লাসরুমে দেখতে পারবে।
                </p>
              </div>

              <div>
                <ImageUploader
                  label="লাইভ ক্লাসের ব্যানার / থাম্বনেইল (16:9 Thumbnail)"
                  description="লাইভ ক্লাস স্টুডেন্ট পেজ ও কাউন্টডাউনে প্রদর্শিত হবে। ফাইলটি সরাসরি ImgBB তে সেভ হবে।"
                  value={formData.thumbnailUrl}
                  onChange={(url) => setFormData({ ...formData, thumbnailUrl: url })}
                  aspectRatio="video"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">ইন্সট্রাক্টর নাম *</label>
                  <input
                    type="text"
                    required
                    placeholder="ইঞ্জিঃ রায়হান চৌধুরী"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                    value={formData.instructorName}
                    onChange={(e) => setFormData({ ...formData, instructorName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">বিষয় / সাবজেক্ট</label>
                  <input
                    type="text"
                    placeholder="Structured Programming (C)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">ডিপার্টমেন্ট / টেকনোলজি</label>
                  <select
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  >
                    <option value="All Departments">All Departments</option>
                    <option value="Computer Technology">Computer Technology</option>
                    <option value="Electrical Technology">Electrical Technology</option>
                    <option value="Electronics Technology">Electronics Technology</option>
                    <option value="Civil Technology">Civil Technology</option>
                    <option value="Mechanical Technology">Mechanical Technology</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">প্ল্যাটফর্ম</label>
                  <select
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm font-medium"
                    value={formData.platform}
                    onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                  >
                    <option value="YOUTUBE_LIVE">YouTube Live Stream (অ্যান্টি-লিক প্রোটেক্টেড)</option>
                    <option value="ZOOM">Zoom Cloud Meetings</option>
                    <option value="MEET">Google Meet</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  {formData.platform === 'YOUTUBE_LIVE' ? 'ইউটিউব লাইভ / ভিডিও লিংক বা ID (YouTube URL or 11-char ID) *' : 'জয়েন লিংক (Join URL) *'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={formData.platform === 'YOUTUBE_LIVE' ? 'যেমন: kJQP7kiw5Fk অথবা https://youtube.com/watch?v=...' : 'https://zoom.us/j/...'}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm font-mono"
                  value={formData.joinUrl}
                  onChange={(e) => setFormData({ ...formData, joinUrl: e.target.value })}
                />
                {formData.platform === 'YOUTUBE_LIVE' && (
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1.5 flex items-center gap-1 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    স্টুডেন্টদের থেকে ইউটিউব লিংক ও আইডি সম্পূর্ণ গোপন থাকবে এবং অ্যাপে সুরক্ষিত অ্যান্টি-লিক প্লেয়ারে চলবে।
                  </p>
                )}
              </div>

              {formData.platform !== 'YOUTUBE_LIVE' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Meeting ID (ঐচ্ছিক)</label>
                    <input
                      type="text"
                      placeholder="987 6543 2100"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                      value={formData.meetingId}
                      onChange={(e) => setFormData({ ...formData, meetingId: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Password / Passcode (ঐচ্ছিক)</label>
                    <input
                      type="text"
                      placeholder="DIP-HUNTERS"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">তারিখ ও সময় *</label>
                  <input
                    type="datetime-local"
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                    value={formData.scheduledAt}
                    onChange={(e) => setFormData({ ...formData, scheduledAt: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">সময়কাল (মিনিট)</label>
                  <input
                    type="number"
                    min="15"
                    step="5"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                    value={formData.durationMinutes}
                    onChange={(e) => setFormData({ ...formData, durationMinutes: Number(e.target.value) })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">স্ট্যাটাস</label>
                  <select
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  >
                    <option value="UPCOMING">UPCOMING (আসন্ন)</option>
                    <option value="LIVE_NOW">LIVE NOW (সরাসরি চলছে)</option>
                    <option value="COMPLETED">COMPLETED (সমাপ্ত)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">রেকর্ডিং ইউটিউব লিংক বা ID (যদি থাকে)</label>
                  <input
                    type="text"
                    placeholder="যেমন: kJQP7kiw5Fk অথবা https://youtube.com/watch?v=..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm font-mono"
                    value={formData.recordingUrl}
                    onChange={(e) => setFormData({ ...formData, recordingUrl: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">ক্লাসের বিবরণ বা নির্দেশনা</label>
                <textarea
                  rows={2}
                  placeholder="ক্লাসে যে বিষয়গুলো আলোচনা করা হবে..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-sm"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100 dark:border-gray-800 mt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2.5 bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 font-bold rounded-xl text-sm hover:opacity-90 disabled:opacity-50"
                >
                  {loading ? 'সংরক্ষণ হচ্ছে...' : editingClass ? 'আপডেট করুন' : 'শিডিউল করুন'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
