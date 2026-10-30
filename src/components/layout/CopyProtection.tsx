'use client';

import { useEffect } from 'react';
import { toast } from 'sonner';

export function CopyProtection() {
  useEffect(() => {
    // 1. Prevent Right Click (Context Menu)
    const handleContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Allow right-click only inside inputs or textareas for basic paste if needed
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        return;
      }
      e.preventDefault();
      toast.error('ডিপ্লোমা হান্টার্স-এর কন্টেন্ট কপি ও ডাউনলোড সুরক্ষিত।', {
        id: 'anti-copy-toast',
        duration: 2000,
      });
    };

    // 2. Prevent Copy Event
    const handleCopy = (e: ClipboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        return;
      }
      e.preventDefault();
      if (e.clipboardData) {
        e.clipboardData.setData('text/plain', '');
      }
      toast.error('কন্টেন্ট কপি করা অননুমোদিত!', {
        id: 'anti-copy-toast-2',
        duration: 2000,
      });
    };

    // 3. Prevent Cut Event
    const handleCut = (e: ClipboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        return;
      }
      e.preventDefault();
    };

    // 4. Prevent Image Dragging
    const handleDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'IMG' || target.closest('img')) {
        e.preventDefault();
      }
    };

    // 5. Prevent Keyboard Shortcuts (Ctrl+C, Ctrl+U, Ctrl+S, Ctrl+P, F12, DevTools)
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA';

      const isCtrlOrMeta = e.ctrlKey || e.metaKey;

      // F12 (Inspect)
      if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
        return;
      }

      // Ctrl+Shift+I / Ctrl+Shift+J / Ctrl+Shift+C (DevTools)
      if (isCtrlOrMeta && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')) {
        e.preventDefault();
        return;
      }

      // Ctrl+U (View Source)
      if (isCtrlOrMeta && (e.key === 'u' || e.key === 'U')) {
        e.preventDefault();
        return;
      }

      // Ctrl+S (Save Webpage)
      if (isCtrlOrMeta && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        return;
      }

      // Ctrl+P (Print Page)
      if (isCtrlOrMeta && (e.key === 'p' || e.key === 'P')) {
        // If printing certificate, allow Print dialog
        if (window.location.pathname.includes('/certificate') || window.location.pathname.includes('/verify-certificate')) {
          return;
        }
        e.preventDefault();
        return;
      }

      // Ctrl+C or Ctrl+X outside input fields
      if (!isInput && isCtrlOrMeta && (e.key === 'c' || e.key === 'C' || e.key === 'x' || e.key === 'X')) {
        e.preventDefault();
        toast.error('কন্টেন্ট কপি করা অননুমোদিত!', {
          id: 'anti-copy-toast-3',
          duration: 2000,
        });
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('copy', handleCopy);
    document.addEventListener('cut', handleCut);
    document.addEventListener('dragstart', handleDragStart);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('copy', handleCopy);
      document.removeEventListener('cut', handleCut);
      document.removeEventListener('dragstart', handleDragStart);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return null;
}
