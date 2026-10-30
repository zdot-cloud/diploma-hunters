'use client';

import { useState, useRef } from 'react';
import { UploadCloud, Check, Loader2, X, Link as LinkIcon, Copy, ExternalLink, RefreshCw } from 'lucide-react';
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
  placeholder = 'https://...',
  required = false,
}: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Aspect ratio classes
  const aspectClass =
    aspectRatio === 'video'
      ? 'aspect-video'
      : aspectRatio === 'square'
      ? 'aspect-square max-w-[200px]'
      : aspectRatio === 'banner'
      ? 'aspect-[21/9]'
      : 'min-h-[160px]';

  const handleFileUpload = async (file: File) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('শুধুমাত্র ইমেজ ফাইল (JPG, PNG, WebP ইত্যাদি) আপলোড করতে পারবেন।');
      return;
    }

    if (file.size > 16 * 1024 * 1024) {
      toast.error('ছবির সাইজ ১৬ মেগাবাইটের বেশি হতে পারবে না।');
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'আপলোড ব্যর্থ হয়েছে');
      }

      onChange(data.url);
      if (data.provider === 'imgbb') {
        toast.success('ছবিটি ImgBB ক্লাউড স্টোরেজে সফলভাবে সেভ হয়েছে!');
      } else {
        toast.success(data.message || 'ছবি সফলভাবে সংরক্ষিত হয়েছে!');
      }
    } catch (err: any) {
      toast.error(err.message || 'আপলোড করার সময় সমস্যা হয়েছে');
    } finally {
      setUploading(false);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleCopyLink = () => {
    if (!value) return;
    navigator.clipboard.writeText(value);
    setCopied(true);
    toast.success('ছবির লিংক কপি করা হয়েছে');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      {/* Label and Info */}
      <div className="flex items-center justify-between">
        {label && (
          <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300">
            {label} {required && <span className="text-red-500">*</span>}
          </label>
        )}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800/80 px-2 py-0.5 rounded-full flex items-center gap-1">
            <UploadCloud className="w-3 h-3" />
            ImgBB ক্লাউড সেভ
          </span>
          <button
            type="button"
            onClick={() => setShowUrlInput(!showUrlInput)}
            className="text-[11px] text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-amber transition-colors flex items-center gap-1"
          >
            <LinkIcon className="w-3 h-3" />
            {showUrlInput ? 'ফাইল আপলোডার' : 'লিংক পেস্ট করুন'}
          </button>
        </div>
      </div>

      {description && (
        <p className="text-[11px] text-gray-500 dark:text-gray-400 -mt-1 leading-normal">
          {description}
        </p>
      )}

      {/* Manual URL input toggle */}
      {showUrlInput ? (
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <input
              type="url"
              placeholder={placeholder}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white text-xs font-mono"
            />
            <LinkIcon className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-3" />
          </div>
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="p-2.5 text-gray-400 hover:text-red-500 bg-gray-100 dark:bg-gray-800 rounded-xl"
              title="মুছে ফেলুন"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      ) : null}

      {/* Upload & Preview Area */}
      {value ? (
        <div className="relative group rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-900 shadow-xs">
          <div className={`w-full ${aspectClass} overflow-hidden bg-gray-950/5 relative flex items-center justify-center`}>
            <img
              src={value}
              alt="Uploaded Preview"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-102"
              decoding="async"
              onError={(e) => {
                // fallback if image fails to render
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>

          {/* Action Overlay */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 p-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="px-3 py-1.5 bg-white text-gray-900 hover:bg-gray-100 rounded-xl text-xs font-bold shadow-md flex items-center gap-1.5 transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              পরিবর্তন করুন
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              className="px-3 py-1.5 bg-gray-800 text-white hover:bg-gray-700 rounded-xl text-xs font-bold shadow-md flex items-center gap-1.5 transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
              কপি
            </button>
            <a
              href={value}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 bg-gray-800 text-white hover:bg-gray-700 rounded-xl text-xs font-bold shadow-md transition-all"
              title="নতুন ট্যাবে দেখুন"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => onChange('')}
              className="px-3 py-1.5 bg-red-600 text-white hover:bg-red-700 rounded-xl text-xs font-bold shadow-md flex items-center gap-1.5 transition-all"
            >
              <X className="w-3.5 h-3.5" />
              মুছে ফেলুন
            </button>
          </div>

          {/* Uploading indicator */}
          {uploading && (
            <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center gap-2 text-white z-10">
              <Loader2 className="w-8 h-8 animate-spin text-brand-amber" />
              <p className="text-xs font-bold">ImgBB তে আপলোড হচ্ছে...</p>
            </div>
          )}
        </div>
      ) : (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center gap-2.5 ${
            dragActive
              ? 'border-brand-500 bg-brand-500/10 scale-[1.01]'
              : 'border-gray-200 dark:border-gray-800 hover:border-brand-500/60 bg-gray-50/70 dark:bg-gray-900/50 hover:bg-gray-100/70 dark:hover:bg-gray-900'
          } ${aspectClass}`}
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-2 py-4">
              <Loader2 className="w-8 h-8 animate-spin text-brand-navy dark:text-brand-amber" />
              <p className="text-xs font-bold text-gray-700 dark:text-gray-300">
                ImgBB তে ছবি সেভ করা হচ্ছে...
              </p>
              <span className="text-[10px] text-gray-400">অল্প কিছুক্ষণ অপেক্ষা করুন</span>
            </div>
          ) : (
            <>
              <div className="w-12 h-12 rounded-2xl bg-brand-50 dark:bg-gray-800 text-brand-600 dark:text-brand-amber flex items-center justify-center shadow-xs">
                <UploadCloud className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-0.5">
                <p className="text-xs font-bold text-gray-800 dark:text-gray-200">
                  ছবি আপলোড করতে ক্লিক করুন অথবা ড্র্যাগ করুন
                </p>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">
                  ImgBB ক্লাউড সিডিএনে স্থায়ীভাবে সংরক্ষিত হবে (JPG, PNG, WebP)
                </p>
              </div>
            </>
          )}
        </div>
      )}

      {/* Hidden Native File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            handleFileUpload(e.target.files[0]);
          }
        }}
      />
    </div>
  );
}
