'use client';

import { useState, useEffect, useRef } from 'react';
import { extractYouTubeId, getSecureEmbedUrl } from '@/lib/youtube';
import { ShieldCheck, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SecureVideoPlayerProps {
  videoIdOrUrl: string | null | undefined;
  title?: string;
  userWatermark?: string; // Student name or email
  className?: string;
  aspectRatio?: 'video' | '21/9';
  autoPlay?: boolean;
  onEnded?: () => void;
}

export function SecureVideoPlayer({
  videoIdOrUrl,
  title,
  userWatermark,
  className,
  aspectRatio = 'video',
  autoPlay = false,
}: SecureVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cleanId = extractYouTubeId(videoIdOrUrl);
  const embedUrl = getSecureEmbedUrl(cleanId, autoPlay);

  // Random moving position for watermark to deter screen recordings
  const [watermarkPos, setWatermarkPos] = useState({ top: 20, left: 20 });

  useEffect(() => {
    if (!userWatermark) return;
    const interval = setInterval(() => {
      // Float within 10% - 80% range
      const newTop = Math.floor(Math.random() * 70) + 10;
      const newLeft = Math.floor(Math.random() * 70) + 10;
      setWatermarkPos({ top: newTop, left: newLeft });
    }, 15000); // Shift every 15s

    return () => clearInterval(interval);
  }, [userWatermark]);

  if (!cleanId || !embedUrl) {
    return (
      <div className={cn(
        "w-full bg-slate-950 flex flex-col items-center justify-center text-gray-400 p-8 text-center select-none",
        aspectRatio === 'video' ? 'aspect-video' : 'aspect-[21/9] max-h-[70vh]',
        className
      )}>
        <Lock className="w-12 h-12 mb-3 text-brand-amber opacity-80" />
        <h4 className="font-bold text-base text-gray-200 mb-1">ভিডিও প্রস্তুত করা হচ্ছে</h4>
        <p className="text-xs text-gray-400 max-w-sm">
          এই ক্লাসের ভিডিও রেকর্ডিং খুব শীঘ্রই যুক্ত করা হবে।
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onContextMenu={(e) => {
        e.preventDefault();
        return false;
      }}
      className={cn(
        "relative w-full bg-black overflow-hidden select-none group/player",
        aspectRatio === 'video' ? 'aspect-video' : 'aspect-[21/9] max-h-[70vh]',
        className
      )}
      style={{
        WebkitUserSelect: 'none',
        userSelect: 'none',
      }}
    >
      {/* 1. Underlying YouTube Iframe */}
      <iframe
        src={embedUrl}
        title={title || 'Secured Class Player'}
        className="w-full h-full absolute inset-0 border-0 pointer-events-auto"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        tabIndex={-1}
      />

      {/* 2. TOP SHIELD OVERLAY:
          Covers top 60px of the iframe where YouTube displays:
          - Video Title link to youtube.com
          - Channel avatar link
          - Watch Later & Share / Copy URL buttons
          This transparent barrier absorbs all clicks so nobody can copy or click through!
      */}
      <div 
        className="absolute top-0 left-0 right-0 h-[62px] z-30 pointer-events-auto bg-transparent cursor-default"
        title=""
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        onContextMenu={(e) => e.preventDefault()}
      />

      {/* 3. TOP-RIGHT BRAND COVER BADGE:
          Visually masks the YouTube "Share" button icon with Diploma Hunters Secured Badge
      */}
      <div 
        className="absolute top-3 right-3 z-40 pointer-events-auto flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-950/90 text-white border border-white/10 shadow-lg backdrop-blur-md text-[11px] font-bold select-none"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
        <span className="tracking-wide">Diploma Hunters HD</span>
      </div>

      {/* 4. BOTTOM CONTROLS:
          Kept interactive so students can adjust video resolution, playback speed, and fullscreen
      */}

      {/* 5. FLOATING DYNAMIC WATERMARK:
          Displays student name or email in faint semi-transparent text to deter screen capture and leak
      */}
      {userWatermark && (
        <div
          className="absolute z-35 pointer-events-none transition-all duration-1000 ease-out select-none"
          style={{
            top: `${watermarkPos.top}%`,
            left: `${watermarkPos.left}%`,
          }}
        >
          <div className="px-2.5 py-1 rounded-md bg-black/35 text-white/40 text-[10px] sm:text-xs font-mono tracking-wider font-semibold border border-white/5 backdrop-blur-[1px]">
            {userWatermark}
          </div>
        </div>
      )}

      {/* 6. CORNER SECURITY SEAL */}
      <div className="absolute bottom-2.5 left-3 z-30 pointer-events-none hidden sm:flex items-center gap-1 text-[10px] text-white/40 font-mono">
        <Lock className="w-3 h-3" />
        <span>সুরক্ষিত প্লেয়ার • লিঙ্ক গোপনীয়</span>
      </div>
    </div>
  );
}
