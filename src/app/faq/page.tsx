'use client';

import { HomeFAQ } from '@/components/home/HomeFAQ';
import { useDemoStore } from '@/lib/demo-store';

export default function FaqPage() {
  const { db } = useDemoStore();
  const activeFaqs = db.faqs.filter((f) => f.isActive);

  return (
    <div className="min-h-[75vh] bg-[#070707] text-white pt-16">
      <HomeFAQ faqs={activeFaqs} />
    </div>
  );
}
