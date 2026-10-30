'use client';

import { Printer } from 'lucide-react';

export function PrintCertificateButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 font-bold text-xs hover:opacity-90 transition-all shrink-0 cursor-pointer shadow-xs"
    >
      <Printer className="w-4 h-4" />
      সার্টিফিকেট প্রিন্ট / PDF
    </button>
  );
}
