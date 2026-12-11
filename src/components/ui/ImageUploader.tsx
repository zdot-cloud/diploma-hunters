'use client';

import { useState, useRef } from 'react';
import { UploadCloud, X, Link as LinkIcon, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

interface ImageUploaderProps {
  value?: string;
  onChange: (url: string) => void;
  label?: string;
  description?: string;
  aspectRatio?: 'video' | 'square' | 'banner' | 'auto';
  placeholder?: string;
  required?: boolean;
}

export function ImageUploader({
  value = '',
  onChange,
  label,
  description,
  aspectRatio = 'video',
  placeholder = 'https://img.youtube.com/vi/.../hqdefault.jpg',
  required = false,
}: ImageUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const aspectClass =
    aspectRatio === 'video'
      ? 'aspect-video'
      : aspectRatio === 'square'
      ? 'aspect-square max-w-[180px]'
      : aspectRatio === 'banner'
      ? 'aspect-[21/9]'
      : 'min-h-[150px]';

  const handleFileSelect = (file: File) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('শুধুমাত্র ইমেজ ফাইল (JPG, PNG, WebP) আপলোড করুন।');
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      toast.error('লোকাল সিঙ্কের জন্য ছবির সাইজ ৩ মেগাবাইটের কম হতে হবে।');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
        toast.success('ছবিটি সফলভাবে যুক্ত ও লোকালি সিঙ্ক হয়েছে!');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === 'dragenter' || e.type === 'dragover');
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="flex items-center justify-between gap-2">
        {label && (
          <label className="block text-xs font-semibold text-white/80">
            {label} {required && <span className="text-rose-400">*</span>}
          </label>
        )}
        <button
          type="button"
          onClick={() => setShowUrlInput(!showUrlInput)}
          className="text-[11px] text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
        >
          <LinkIcon className="w-3 h-3" />
          {showUrlInput ? 'ফাইল আপলোড করুন' : 'ইমেজ URL পেস্ট করুন'}
        </button>
      </div>

      {description && <p className="text-[11px] text-white/50 -mt-1">{description}</p>}

      {showUrlInput && (
        <div className="flex items-center gap-2">
          <input
            type="url"
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#14141E] text-white text-xs font-mono focus:outline-none focus:border-amber-400"
          />
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="p-2.5 text-white/50 hover:text-rose-400 bg-white/5 rounded-xl cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {value ? (
        <div className="relative group rounded-2xl overflow-hidden border border-white/10 bg-[#14141E]">
          <div className={`w-full ${aspectClass} overflow-hidden relative flex items-center justify-center`}>
            <img src={value} alt="Preview" className="w-full h-full object-cover" decoding="async" />
          </div>
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 p-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-1.5 bg-white text-gray-900 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> পরিবর্তন
            </button>
            <button
              type="button"
              onClick={() => onChange('')}
              className="px-3 py-1.5 bg-rose-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" /> মুছুন
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 ${
            dragActive
              ? 'border-amber-400 bg-amber-500/10'
              : 'border-white/15 hover:border-amber-500/50 bg-[#14141E]/60 hover:bg-[#14141E]'
          } ${aspectClass}`}
        >
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
            <UploadCloud className="w-5 h-5" />
          </div>
          <p className="text-xs font-bold text-white/85">ছবি নির্বাচন করতে ক্লিক করুন বা ড্র্যাগ করুন</p>
          <p className="text-[11px] text-white/45">JPG, PNG, WebP (সর্বোচ্চ ৩ MB)</p>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.[0]) {
            handleFileSelect(e.target.files[0]);
          }
        }}
      />
    </div>
  );
}
