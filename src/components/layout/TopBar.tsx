'use client';

import { usePathname } from 'next/navigation';
import { Phone, MessageCircle, Sparkles, Youtube, Facebook, ShieldCheck } from 'lucide-react';

export function TopBar() {
  const pathname = usePathname();

  if (pathname?.startsWith('/learn') || pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-brand-navy via-brand-800 to-brand-navy text-white text-xs py-2 px-3 sm:px-4 border-b border-white/10">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4">
        
        {/* Left: Hotline & WhatsApp */}
        <div className="flex items-center justify-center sm:justify-start gap-4 sm:gap-5 w-full sm:w-auto">
          <a 
            href="tel:+8801700000000" 
            className="flex items-center gap-1.5 text-gray-200 hover:text-amber-400 font-medium transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>হেল্পলাইন: <span className="font-bold tracking-wider">01700-000000</span></span>
          </a>

          <a 
            href="https://wa.me/8801700000000" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-1.5 text-gray-200 hover:text-emerald-400 font-medium transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>হোয়াটসঅ্যাপ</span>
          </a>
        </div>

        {/* Center: Special Announcement */}
        <div className="hidden lg:flex items-center gap-2 text-amber-300 font-medium bg-white/10 px-3 py-0.5 rounded-full backdrop-blur-sm text-[11px] xl:text-xs">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse shrink-0" />
          <span>নতুন ব্যাচে ভর্তি চলছে! ২০% ছাড় পেতে কুপন কোড: <strong className="text-white tracking-wider underline">POLY20</strong></span>
        </div>

        {/* Right: Social Communities */}
        <div className="hidden sm:flex items-center gap-3.5">
          <a 
            href="https://www.facebook.com/engineering.education.byShad" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-1.5 text-gray-300 hover:text-blue-400 transition-colors"
          >
            <Facebook className="w-3.5 h-3.5 text-blue-400 shrink-0" />
            <span className="hidden xl:inline">ফেসবুক পেজ</span>
          </a>
          <a 
            href="https://www.youtube.com/@Diplomahunters" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-1.5 text-gray-300 hover:text-amber-400 transition-colors"
          >
            <Youtube className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="hidden xl:inline">ইউটিউব চ্যানেল</span>
          </a>
          <div className="hidden md:flex items-center gap-1 text-[11px] text-gray-400 border-l border-white/20 pl-3">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>বিটিইবি সিলেবাস</span>
          </div>
        </div>

      </div>
    </div>
  );
}
