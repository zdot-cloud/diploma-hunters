'use client';

import { useState } from 'react';
import { Plus, GripVertical, Video, Check, Edit2, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export function CurriculumBuilder({ courseId, initialModules }: { courseId: string, initialModules: any[] }) {
  const [modules, setModules] = useState(initialModules);
  const [newModuleName, setNewModuleName] = useState('');
  const [addingLessonTo, setAddingLessonTo] = useState<string | null>(null);

  // Lesson Form State
  const [lessonTitle, setLessonTitle] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [isFree, setIsFree] = useState(false);

  const handleAddModule = async () => {
    if (!newModuleName.trim()) return;
    const newModule = { id: `m_${Date.now()}`, title: newModuleName, lessons: [] };
    setModules([...modules, newModule]);
    setNewModuleName('');
    toast.success('Module added');
  };

  const handleAddLesson = async (moduleId: string) => {
    if (!lessonTitle.trim() || !youtubeUrl.trim()) return;
    
    const newLesson = {
      id: `l_${Date.now()}`,
      title: lessonTitle,
      isFreePreview: isFree,
      videoId: 'extracted_id',
      isPublished: true,
    };

    const newModules = modules.map(m => {
      if (m.id === moduleId) {
        return { ...m, lessons: [...m.lessons, newLesson] };
      }
      return m;
    });

    setModules(newModules);
    setAddingLessonTo(null);
    setLessonTitle('');
    setYoutubeUrl('');
    setIsFree(false);
    toast.success('Lesson added');
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Existing Modules List */}
      <div className="flex flex-col gap-4">
        {modules.map((module, i) => (
          <div key={module.id} className="border border-gray-200 dark:border-gray-800 rounded-xl bg-gray-50 dark:bg-gray-950 overflow-hidden shadow-sm">
            <div className="flex items-center justify-between p-4 bg-gray-100/70 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <GripVertical className="w-5 h-5 text-gray-400 cursor-grab" />
                <span className="font-bold text-gray-900 dark:text-white">Module {i + 1}: {module.title}</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-1.5 text-gray-500 hover:text-brand-700 dark:hover:text-brand-amber rounded"><Edit2 className="w-4 h-4"/></button>
                <button className="p-1.5 text-gray-500 hover:text-rose-600 rounded"><Trash2 className="w-4 h-4"/></button>
              </div>
            </div>

            <div className="p-4 flex flex-col gap-2.5">
              {module.lessons.map((lesson: any) => (
                <div key={lesson.id} className="flex items-center justify-between p-3.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-xs">
                  <div className="flex items-center gap-3">
                    <GripVertical className="w-4 h-4 text-gray-400 cursor-grab" />
                    <Video className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                    <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">{lesson.title}</span>
                    {lesson.isFreePreview && <span className="text-[10px] bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded-full font-bold">Free</span>}
                    {!lesson.isPublished && <span className="text-[10px] bg-gray-100 dark:bg-gray-800 text-gray-500 px-2 py-0.5 rounded-full font-bold">Draft</span>}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button className="p-1.5 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"><Edit2 className="w-3.5 h-3.5"/></button>
                    <button className="p-1.5 text-gray-400 hover:text-rose-600"><Trash2 className="w-3.5 h-3.5"/></button>
                  </div>
                </div>
              ))}

              {addingLessonTo === module.id ? (
                <div className="bg-white dark:bg-gray-900 border border-brand-500/40 rounded-xl p-4 shadow-sm mt-2">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3">Add New Lesson</h4>
                  <div className="flex flex-col gap-3">
                    <input 
                      type="text" 
                      placeholder="Lesson Title" 
                      className="w-full px-3.5 py-2 border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white rounded-xl text-sm"
                      value={lessonTitle}
                      onChange={e => setLessonTitle(e.target.value)}
                    />
                    <input 
                      type="url" 
                      placeholder="YouTube URL (e.g. https://youtube.com/watch?v=...)" 
                      className="w-full px-3.5 py-2 border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white rounded-xl text-sm font-mono"
                      value={youtubeUrl}
                      onChange={e => setYoutubeUrl(e.target.value)}
                    />
                    <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                      <input type="checkbox" checked={isFree} onChange={e => setIsFree(e.target.checked)} className="rounded" />
                      Free Preview (Anyone can watch)
                    </label>
                    <div className="flex justify-end gap-2 mt-2">
                      <button onClick={() => setAddingLessonTo(null)} className="px-3 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">Cancel</button>
                      <button onClick={() => handleAddLesson(module.id)} className="px-4 py-1.5 text-sm bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 font-semibold rounded-lg shadow-sm">Save Lesson</button>
                    </div>
                  </div>
                </div>
              ) : (
                <button 
                  onClick={() => setAddingLessonTo(module.id)}
                  className="mt-2 flex items-center justify-center gap-2 w-full py-2.5 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-xl text-sm font-semibold text-gray-500 dark:text-gray-400 hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                >
                  <Plus className="w-4 h-4" /> Add Lesson
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Module Input */}
      <div className="flex gap-2.5 items-center bg-gray-50 dark:bg-gray-950 p-4 rounded-xl border border-gray-200 dark:border-gray-800 mt-2">
        <input 
          type="text" 
          placeholder="New Module Title..." 
          className="flex-1 px-4 py-2.5 border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          value={newModuleName}
          onChange={e => setNewModuleName(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAddModule()}
        />
        <button 
          onClick={handleAddModule}
          className="px-5 py-2.5 bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 font-semibold text-sm rounded-xl hover:opacity-90 transition-opacity shrink-0 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Module
        </button>
      </div>

    </div>
  );
}
