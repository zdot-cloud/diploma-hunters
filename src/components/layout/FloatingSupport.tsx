'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Phone, MessageCircle, X, Headphones } from 'lucide-react';

export function FloatingSupport() {
  const [isOpen, setIsOpen] = useState(false);
  const [showApps, setShowApps] = useState(false);
  const pathname = usePathname();

  // Hide on distraction-free classroom or admin portal
  if (pathname?.startsWith('/learn') || pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed right-3.5 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-40 flex flex-col items-end lg:right-7 lg:bottom-8">
      {/* Expanded Menu */}
      <div 
        className={`pointer-events-auto mb-3 flex-col items-end gap-2.5 transition-all duration-200 ${
          isOpen ? 'flex opacity-100 translate-y-0' : 'hidden opacity-0 translate-y-3'
        }`}
      >
        {/* Call Option */}
        <a 
          href="tel:+8801700000000" 
          className="group flex min-h-[44px] w-44 items-center overflow-hidden rounded-full bg-white shadow-lg transition-transform active:scale-95 lg:hover:-translate-x-1"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#1F9D55] text-white">
            <Phone className="h-4 w-4" />
          </span>
          <span className="font-bengali px-3.5 text-[14px] font-bold text-[#1A1A1A]">
            কল করুন
          </span>
        </a>

        {/* Message Option Toggle */}
        <button 
          type="button" 
          onClick={() => setShowApps(!showApps)}
          className="group flex min-h-[44px] w-44 items-center overflow-hidden rounded-full bg-white shadow-lg transition-transform active:scale-95 lg:hover:-translate-x-1"
          aria-expanded={showApps}
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-amber-500 text-gray-950 font-bold">
            <MessageCircle className="h-4 w-4" />
          </span>
          <span className="font-bengali px-3.5 text-[14px] font-bold text-[#1A1A1A]">
            মেসেজ দিন
          </span>
        </button>

        {/* Nested Messenger & Facebook Apps */}
        {showApps && (
          <div className="mr-1 w-44 flex flex-col gap-1.5 rounded-2xl border border-white/10 bg-[#0E1828] p-2 shadow-2xl lg:backdrop-blur-md">
            <a 
              href="https://m.me/engineering.education.byShad" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex min-h-[44px] items-center gap-2.5 rounded-xl bg-white/5 px-3 py-2 text-white shadow-sm transition-colors hover:bg-amber-500 hover:text-gray-950 active:scale-95"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400">
                <MessageCircle className="h-3.5 w-3.5" />
              </span>
              <span className="font-bengali text-[13px] font-semibold">মেসেঞ্জার</span>
            </a>

            <a 
              href="https://www.facebook.com/engineering.education.byShad" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex min-h-[44px] items-center gap-2.5 rounded-xl bg-white/5 px-3 py-2 text-white shadow-sm transition-colors hover:bg-amber-500 hover:text-gray-950 active:scale-95"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                  <path d="M14.5 8.5V6.8c0-.7.5-1.1 1.2-1.1h1.3V3h-2.2C12.1 3 11 4.4 11 6.6v1.9H9v2.7h2v7.8h3.5v-7.8h2.4l.4-2.7H14.5z"/>
                </svg>
              </span>
              <span className="font-bengali text-[13px] font-semibold">ফেসবুক পেজ</span>
            </a>
          </div>
        )}
      </div>

      {/* Main Floating Trigger Button */}
      {/* Mobile: Compact circle (>=44px touch friendly) */}
      <button 
        type="button" 
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen} 
        aria-label="সহযোগিতা প্রয়োজন?" 
        className="pointer-events-auto flex items-center justify-center lg:hidden h-12 w-12 rounded-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-gray-950 font-bold shadow-lg shadow-amber-500/20 active:scale-90 transition-transform"
      >
        {isOpen ? (
          <X className="h-5 w-5 text-gray-950" />
        ) : (
          <Headphones className="h-5 w-5 text-gray-950" />
        )}
      </button>

      {/* Desktop: Full interactive pill with pulse */}
      <button 
        type="button" 
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen} 
        aria-label="সহযোগিতা প্রয়োজন?" 
        className="pointer-events-auto hidden lg:flex animate-support-pulse items-center gap-3 rounded-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 py-1.5 pr-1.5 pl-5 text-gray-950 font-bold shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_14px_32px_-10px_rgba(250,172,1,.55)] transition-transform hover:scale-[1.03] active:scale-95"
      >
        <span className="font-bengali text-[15px] font-bold tracking-wide text-gray-950">
          {isOpen ? 'বন্ধ করুন' : 'সহযোগিতা প্রয়োজন?'}
        </span>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-950 text-amber-400 shadow-[0_4px_12px_rgba(0,0,0,.3)]">
          {isOpen ? (
            <X className="h-5 w-5 text-amber-400" />
          ) : (
            <Headphones className="h-5 w-5 text-amber-400" />
          )}
        </span>
      </button>
    </div>
  );
}
