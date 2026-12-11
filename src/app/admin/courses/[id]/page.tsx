'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { CourseFormManager } from '@/components/admin/CourseFormManager';
import { useDemoStore } from '@/lib/demo-store';

export default function EditCoursePage() {
  const params = useParams<{ id: string }>();
  const { db } = useDemoStore();
  const course = db.courses.find((c) => c.id === params?.id || c.slug === params?.id);

  if (!course) {
    return (
      <div className="bg-[#0E0E14] rounded-2xl border border-white/10 p-10 text-center">
        <p className="text-white/60 mb-4">কোর্সটি পাওয়া যায়নি।</p>
        <Link href="/admin/courses" className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-400">
          <ArrowLeft className="w-4 h-4" /> সব কোর্সে ফিরুন
        </Link>
      </div>
    );
  }

  return <CourseFormManager initialCourse={course} isNew={false} />;
}
