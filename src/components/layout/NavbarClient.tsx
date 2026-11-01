'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Menu, 
  X, 
  Search, 
  Phone, 
  LayoutDashboard, 
  LogIn,
  ChevronDown,
  Calculator,
  Bell,
  BookOpen,
  FileText,
  Award,
  GraduationCap,
  Star,
  Info,
  ExternalLink
} from 'lucide-react';
import { NotificationDropdown } from './NotificationDropdown';
import { MobileBottomNav } from './MobileBottomNav';

interface NavbarClientProps {
  user: any;
  logoUrl?: string;
}

export function NavbarClient({ user, logoUrl = '/logo.jpg' }: NavbarClientProps) {
  const pathname = usePathname();
  const normalizedPathname = (pathname || '/').replace(/\/+$/, '') || '/';
  const isLinkActive = (href: string) => {
    const normHref = (href || '/').replace(/\/+$/, '') || '/';
    return normalizedPathname === normHref;
  };
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Automatically close mobile menu & search overlay when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
    setMoreDropdownOpen(false);
  }, [pathname]);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMoreDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Lock scroll when mobile menu is open to prevent background scrolling
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  if (pathname?.startsWith('/learn') || pathname?.startsWith('/admin')) {
    return null;
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/courses?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setMobileSearchOpen(false);
      setMobileMenuOpen(false);
    }
  };

  const primaryNavLinks = [
    { label: 'কোর্সসমূহ', href: '/courses' },
    { label: 'বইসমূহ', href: '/ebooks' },
    { label: 'মডেল টেস্ট', href: '/exams' },
    { label: 'সিজিপিএ', href: '/cgpa-calculator' },
    { label: 'নোটিশ', href: '/notices' },
  ];

  const moreNavLinks = [
    { label: 'বিটিইবি সিলেবাস', href: '/syllabus', icon: GraduationCap },
    { label: 'বোর্ড রেজাল্ট পোর্টাল', href: '/board-result', icon: ExternalLink },
    { label: 'সাফল্যের গল্প', href: '/testimonials', icon: Star },
    { label: 'আমাদের সম্পর্কে', href: '/about', icon: Info },
    { label: 'যোগাযোগ ও সাপোর্ট', href: '/contact', icon: Phone },
  ];

  const drawerLinks = [
    { label: 'কোর্সসমূহ', href: '/courses', icon: BookOpen },
    { label: 'বই ও হ্যান্ডনোট', href: '/ebooks', icon: FileText },
    { label: 'মডেল টেস্ট ও কুইজ', href: '/exams', icon: Award },
    { label: 'সিজিপিএ ক্যালকুলেটর', href: '/cgpa-calculator', icon: Calculator, badge: 'জনপ্রিয়' },
    { label: 'নোটিশ বোর্ড', href: '/notices', icon: Bell, badge: 'আপডেট' },
    { label: 'বিটিইবি সিলেবাস', href: '/syllabus', icon: GraduationCap },
    { label: 'বোর্ড রেজাল্ট পোর্টাল', href: '/board-result', icon: ExternalLink },
    { label: 'সাফল্যের গল্প ও রিভিউ', href: '/testimonials', icon: Star },
    { label: 'আমাদের সম্পর্কে', href: '/about', icon: Info },
    { label: 'যোগাযোগ ও হেল্পলাইন', href: '/contact', icon: Phone },
  ];

  return (
    <>
      {/* Floating Header Wrapper */}
      <div 
        id="global-navbar" 
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 flex w-full justify-center px-2 pt-2 sm:px-3 sm:pt-3 md:px-4 md:pt-3.5"
      >
        <header className="pointer-events-auto relative flex h-[54px] w-full max-w-[1220px] items-center justify-between gap-2 overflow-visible rounded-full border border-white/10 bg-[#0A121E] shadow-lg md:bg-[#0A121E]/90 md:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06),0_4px_6px_rgba(0,0,0,0.25),0_12px_32px_rgba(0,0,0,0.45),0_0_0_1px_rgba(250,172,1,0.15)] md:backdrop-blur-xl px-2.5 sm:h-[60px] sm:gap-3 sm:px-4 md:h-[66px] md:gap-4 md:px-6">
          
          {/* Hairline Gold Bottom Border with Mask */}
          <div 
            className="pointer-events-none absolute inset-0 rounded-full" 
            style={{
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 20%, transparent 40%, black 80%)',
              maskImage: 'linear-gradient(to bottom, transparent 20%, transparent 40%, black 80%)'
            }}
          >
            <div 
              className="absolute inset-0 rounded-full" 
              style={{
                padding: '0 0 2px 0',
                background: 'linear-gradient(90deg, #B45309 0%, #FAAC01 50%, #FBBF24 100%)',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude'
              }}
            />
          </div>

          {/* Left: Mobile Menu Toggle + Logo + Search */}
          <div className="z-10 flex min-w-0 items-center gap-1.5 sm:gap-3 md:gap-4">
            {/* Hamburger Button (Mobile) - Min 44px Touch Target */}
            <button
              type="button"
              aria-label="মেনু খুলুন"
              onClick={() => setMobileMenuOpen(true)}
              className="flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white outline-none transition-colors active:scale-90 hover:bg-white/10 hover:text-amber-400 lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Logo */}
            <Link href="/" className="flex shrink-0 items-center gap-2 sm:gap-2.5 outline-none group" prefetch={false}>
              <div className="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 rounded-full overflow-hidden border border-amber-500/30 bg-[#0A121E] shrink-0 group-hover:scale-105 transition-transform">
                <img 
                  src={logoUrl || '/logo.jpg'} 
                  alt="Diploma Hunters" 
                  className="h-full w-full object-cover"
                  decoding="async"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-white text-[13px] sm:text-base md:text-lg tracking-tight group-hover:text-amber-400 transition-colors leading-none truncate max-w-[130px] sm:max-w-none">
                  Diploma Hunters
                </span>
                <span className="text-[10px] text-amber-400/80 font-medium hidden sm:inline leading-tight mt-0.5">
                  পলিটেকনিক লার্নিং
                </span>
              </div>
            </Link>

            {/* Search Box (Desktop) */}
            <div className="relative hidden xl:block ml-1">
              <form 
                onSubmit={handleSearch}
                className="flex items-center w-[180px] 2xl:w-[220px] h-[38px] md:h-[42px] rounded-full bg-white/5 border border-white/10 px-3.5 gap-2 backdrop-blur-xl shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)] focus-within:border-amber-400/50 transition-colors"
              >
                <Search className="h-4 w-4 text-white/60 shrink-0" />
                <input 
                  type="text" 
                  id="desktop-search-input"
                  name="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="কোর্স সার্চ করুন..." 
                  className="bg-transparent border-none outline-none text-white w-full font-bengali placeholder-white/40 text-[13px]"
                />
              </form>
            </div>
          </div>

          {/* Center: Navigation Links (Desktop Only) */}
          <nav className="hidden z-10 lg:flex items-center gap-4 xl:gap-5 font-bengali text-[13.5px] xl:text-[14.5px] font-medium text-white">
            {primaryNavLinks.map((link) => {
              const isActive = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={false}
                  className={`inline-flex items-center gap-1.5 transition-colors duration-200 outline-none whitespace-nowrap ${
                    isActive 
                      ? 'text-amber-400 font-semibold' 
                      : 'text-white/85 hover:text-amber-400'
                  }`}
                >
                  <span>{link.label}</span>
                </Link>
              );
            })}

            {/* Resources "আরও" Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                className={`inline-flex items-center gap-1 transition-colors duration-200 outline-none cursor-pointer ${
                  moreNavLinks.some(l => isLinkActive(l.href))
                    ? 'text-amber-400 font-semibold'
                    : 'text-white/85 hover:text-amber-400'
                }`}
              >
                <span>রিসোর্স</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${moreDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {moreDropdownOpen && (
                <div className="absolute top-full right-0 mt-3 w-56 py-2 rounded-2xl bg-[#0A121E] border border-white/10 shadow-2xl backdrop-blur-xl flex flex-col gap-0.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                  {moreNavLinks.map((subLink) => {
                    const Icon = subLink.icon;
                    const isSubActive = isLinkActive(subLink.href);
                    return (
                      <Link
                        key={subLink.href}
                        href={subLink.href}
                        onClick={() => setMoreDropdownOpen(false)}
                        className={`flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold transition-colors ${
                          isSubActive
                            ? 'bg-amber-500/15 text-amber-300'
                            : 'text-white/80 hover:bg-white/5 hover:text-amber-400'
                        }`}
                      >
                        <Icon className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>{subLink.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* Right: Search Toggle (Mobile) + Notification + Dashboard/Login Pill */}
          <div className="z-10 flex shrink-0 items-center gap-1.5 sm:gap-2.5 md:gap-3">
            {/* Quick Search Toggle for Mobile */}
            <button
              type="button"
              aria-label="কোর্স সার্চ করুন"
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              className="flex h-10 w-10 min-h-[40px] min-w-[40px] items-center justify-center rounded-full text-white/75 hover:text-white active:bg-white/10 lg:hidden cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>

            <NotificationDropdown />

            {/* Desktop Account Button */}
            {user ? (
              <Link 
                href="/dashboard"
                prefetch={false}
                className="group relative hidden sm:inline-flex h-9 sm:h-10 px-4 sm:px-5 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-gray-950 font-bengali text-xs sm:text-sm font-bold shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_8px_20px_-8px_rgba(250,172,1,.55)] transition-transform hover:-translate-y-0.5 active:scale-95"
              >
                <LayoutDashboard className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-950" />
                <span>ড্যাশবোর্ড</span>
              </Link>
            ) : (
              <Link 
                href="/login"
                prefetch={false}
                className="group relative hidden sm:inline-flex h-9 sm:h-10 px-4 sm:px-6 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-gray-950 font-bengali text-xs sm:text-sm font-bold shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_8px_20px_-8px_rgba(250,172,1,.55)] transition-transform hover:-translate-y-0.5 active:scale-95"
              >
                <LogIn className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-950" />
                <span>লগইন</span>
              </Link>
            )}
          </div>

        </header>

        {/* Mobile Search Overlay Input */}
        {mobileSearchOpen && (
          <div className="pointer-events-auto absolute top-[66px] left-3 right-3 sm:left-4 sm:right-4 z-50 lg:hidden">
            <form 
              onSubmit={handleSearch}
              className="flex items-center w-full h-12 rounded-2xl bg-[#0A121E] border border-amber-500/40 px-4 gap-2.5 shadow-2xl"
            >
              <Search className="h-4 w-4 text-amber-400 shrink-0" />
              <input 
                type="text" 
                id="mobile-search-overlay-input"
                name="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="কোর্সের নাম লিখে এন্টার চাপুন..." 
                className="bg-transparent border-none outline-none text-white w-full font-bengali placeholder-white/40 text-sm"
              />
              <button 
                type="button" 
                onClick={() => setMobileSearchOpen(false)}
                className="p-1 text-white/50 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Drawer Backdrop - Fast Opaque Transition */}
      {mobileMenuOpen && (
        <div 
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-[100] bg-black/80 transition-opacity duration-200 lg:hidden"
        />
      )}

      {/* Mobile Drawer Sidebar - Hardware Accelerated */}
      <div 
        className={`fixed top-0 left-0 bottom-0 w-[300px] max-w-[85vw] bg-[#0A121E] border-r border-white/10 z-[101] transform transition-transform duration-200 ease-out lg:hidden flex flex-col will-change-transform ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-amber-500/30 bg-[#0A121E]">
              <img src={logoUrl || '/logo.jpg'} alt="Diploma Hunters" className="w-full h-full object-cover" decoding="async" />
            </div>
            <span className="font-extrabold text-white text-base">Diploma Hunters</span>
          </div>
          <button 
            type="button" 
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
            className="flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-white/70 hover:text-white active:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Search */}
        <div className="p-3.5 border-b border-white/10">
          <form 
            onSubmit={(e) => {
              handleSearch(e);
              setMobileMenuOpen(false);
            }}
            className="flex items-center w-full h-11 rounded-full bg-white/5 border border-white/10 px-3.5 gap-2"
          >
            <Search className="h-4 w-4 text-white/50 shrink-0" />
            <input 
              type="text" 
              id="mobile-drawer-search-input"
              name="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="কোর্স সার্চ করুন..." 
              className="bg-transparent border-none outline-none text-white w-full font-bengali placeholder-white/40 text-[13px]"
            />
          </form>
        </div>

        {/* Drawer Navigation Links - Min 46px Touch Targets */}
        <div className="flex-1 overflow-y-auto py-3 px-3 flex flex-col gap-1 overscroll-contain">
          {drawerLinks.map((link) => {
            const Icon = link.icon;
            const isActive = isLinkActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex min-h-[46px] items-center justify-between py-2.5 px-3 rounded-xl font-medium text-[14px] font-bengali transition-colors active:scale-[0.98] ${
                  isActive 
                    ? 'bg-amber-500/15 text-amber-300 font-semibold border border-amber-500/30' 
                    : 'text-white/85 hover:bg-white/5 active:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-white/50'}`} />
                  <span>{link.label}</span>
                </div>
                {link.badge && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}

          <div className="my-2 border-t border-white/10" />

          {user ? (
            <Link
              href="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-[46px] items-center gap-2.5 py-2.5 px-3.5 rounded-xl font-semibold text-[15px] font-bengali text-amber-400 bg-white/5 hover:bg-white/10 active:scale-[0.98] transition-colors"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>ড্যাশবোর্ড</span>
            </Link>
          ) : (
            <div className="flex flex-col gap-2 pt-1">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex min-h-[44px] items-center justify-center gap-2 py-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-gray-950 font-bold text-sm shadow-md active:scale-95 transition-transform"
              >
                <LogIn className="w-4 h-4 text-gray-950" />
                <span>লগইন করুন</span>
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex min-h-[44px] items-center justify-center py-2.5 rounded-full border border-white/10 text-white/80 hover:text-white text-xs font-semibold active:bg-white/5 transition-colors"
              >
                নতুন একাউন্ট খুলুন
              </Link>
            </div>
          )}
        </div>

        {/* Drawer Helpline Bottom - Safe Area Compliant */}
        <div className="p-4 border-t border-white/10 bg-[#070707] flex items-center justify-between text-xs text-white/70 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <a href="tel:+8801700000000" className="flex items-center gap-2 text-white/80 hover:text-white">
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            <span>হেল্পলাইন: 01700-000000</span>
          </a>
        </div>
      </div>

      {/* Dedicated Native Mobile Bottom Navigation Bar */}
      <MobileBottomNav user={user} />
    </>
  );
}
