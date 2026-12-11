'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { Bell, Check, ExternalLink } from 'lucide-react';
import { formatDateTime } from '@/lib/utils';
import Link from 'next/link';
import { useDemoStore } from '@/lib/demo-store';

export function NotificationDropdown() {
  const { db, currentUser, markNotificationRead, markAllNotificationsRead } = useDemoStore();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const visibleNotifications = useMemo(() => {
    return db.notifications.filter((n) => {
      if (n.audience === 'ALL') return true;
      if (n.audience === 'ADMINS') return currentUser?.type === 'ADMIN';
      if (n.audience === 'USER') return currentUser && n.userId === currentUser.id;
      return false;
    });
  }, [db.notifications, currentUser]);

  const unreadCount = useMemo(() => visibleNotifications.filter((n) => !n.isRead).length, [visibleNotifications]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors relative cursor-pointer"
        aria-label="Notifications"
      >
        <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-amber-500 text-gray-950 text-[10px] font-extrabold flex items-center justify-center animate-pulse">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#0A121E] rounded-2xl border border-white/15 shadow-2xl py-3 z-50 text-left">
          <div className="flex items-center justify-between px-4 pb-2.5 border-b border-white/10">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <span>বিজ্ঞপ্তি ও নোটিশ</span>
              {unreadCount > 0 && (
                <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold px-2 py-0.5 rounded-full">
                  {unreadCount} নতুন
                </span>
              )}
            </h3>

            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="text-[11px] font-semibold text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Check className="w-3 h-3" />
                সব পঠিত করুন
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-white/5">
            {visibleNotifications.length === 0 ? (
              <div className="py-8 text-center text-xs text-white/40">
                বর্তমানে কোনো নতুন নোটিফিকেশন নেই।
              </div>
            ) : (
              visibleNotifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => !n.isRead && markNotificationRead(n.id)}
                  className={`p-3.5 hover:bg-white/5 transition-colors cursor-pointer ${
                    !n.isRead ? 'bg-amber-500/10' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-bold text-xs text-white leading-snug">{n.title}</h4>
                    {!n.isRead && <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0 mt-1" />}
                  </div>
                  <p className="text-xs text-white/60 mt-1 line-clamp-2 leading-relaxed">{n.message}</p>
                  <div className="flex items-center justify-between mt-2 pt-1">
                    <span className="text-[10px] text-white/40">{formatDateTime(n.createdAt)}</span>
                    {n.link && (
                      <Link
                        href={n.link}
                        onClick={() => setIsOpen(false)}
                        className="text-[11px] font-bold text-amber-400 hover:underline flex items-center gap-1"
                      >
                        বিস্তারিত <ExternalLink className="w-2.5 h-2.5" />
                      </Link>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
