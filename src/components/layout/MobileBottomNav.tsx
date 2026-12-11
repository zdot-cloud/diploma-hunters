'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, Award, Calculator, LogIn, LayoutDashboard, ShieldCheck } from 'lucide-react';
import { useDemoStore } from '@/lib/demo-store';

export function MobileBottomNav() {
  const { currentUser } = useDemoStore();
  const pathname = usePathname();
  const normalizedPathname = (pathname || '/').replace(/\/+$/, '') || '/';

  if (normalizedPathname.startsWith('/learn') || normalizedPathname.startsWith('/admin')) {
    return null;
  }

  const accountHref = currentUser ? (currentUser.type === 'ADMIN' ? '/admin' : '/dashboard') : '/login';
  const accountLabel = currentUser ? (currentUser.type === 'ADMIN' ? 'অ্যাডমিন' : 'ড্যাশবোর্ড') : 'লগইন';
  const AccountIcon = currentUser ? (currentUser.type === 'ADMIN' ? ShieldCheck : LayoutDashboard) : LogIn;

  const navItems = [
    {
      label: 'হোম',
      href: '/',
      icon: Home,
      isActive: normalizedPathname === '/',
    },
    {
      label: 'কোর্সসমূহ',
      href: '/courses',
      icon: BookOpen,
      isActive: normalizedPathname.startsWith('/courses'),
    },
    {
      label: 'মডেল টেস্ট',
      href: '/exams',
      icon: Award,
      isActive: normalizedPathname.startsWith('/exams'),
    },
    {
      label: 'সিজিপিএ',
      href: '/cgpa-calculator',
      icon: Calculator,
      isActive: normalizedPathname.startsWith('/cgpa-calculator'),
    },
    {
      label: accountLabel,
      href: accountHref,
      icon: AccountIcon,
      isActive: currentUser
        ? normalizedPathname.startsWith('/dashboard') || normalizedPathname.startsWith('/admin')
        : normalizedPathname.startsWith('/login') || normalizedPathname.startsWith('/register'),
    },
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#0A121E] border-t border-white/10 shadow-[0_-4px_20px_rgba(0,0,0,0.5)] transform-gpu will-change-transform"
      style={{
        paddingBottom: 'max(0.25rem, env(safe-area-inset-bottom))',
      }}
    >
      <div className="flex items-center justify-around h-[56px] px-1 max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = item.isActive;

          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              className={`relative flex flex-col items-center justify-center flex-1 h-full min-h-[44px] min-w-[44px] px-1 py-1 transition-transform active:scale-90 font-bengali ${
                active ? 'text-amber-400' : 'text-white/60 hover:text-white/80'
              }`}
            >
              {active && (
                <span className="absolute top-0 inset-x-3 h-0.5 rounded-full bg-gradient-to-r from-amber-500 to-[#FAAC01]" />
              )}

              <div className="relative flex items-center justify-center">
                <Icon className={`w-5 h-5 transition-colors ${active ? 'text-amber-400 stroke-[2.2]' : 'text-white/60 stroke-[1.8]'}`} />
              </div>

              <span className={`text-[10px] font-medium leading-tight mt-1 tracking-tight ${active ? 'font-bold text-amber-300' : 'text-white/60'}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
