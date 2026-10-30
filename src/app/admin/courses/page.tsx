import { prisma } from '@/lib/db';
import { requireAdminPage } from '@/lib/auth';
import Link from 'next/link';
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import { formatBDT } from '@/lib/utils';

export const metadata = {
  title: 'Manage Courses | Admin',
};

export const dynamic = 'force-dynamic';

export default async function AdminCoursesPage() {
  await requireAdminPage('courses.manage');

  const courses = await prisma.course.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      category: { select: { name: true } },
      _count: { select: { modules: true, enrollments: true } },
    },
  });

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/40">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Manage Courses</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Create, edit, and organize diploma courses.</p>
        </div>
        <Link 
          href="/admin/courses/new" 
          className="flex items-center gap-2 px-4 py-2.5 bg-brand-navy dark:bg-brand-amber text-white dark:text-gray-950 text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Create Course
        </Link>
      </div>

      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left text-sm text-gray-600 dark:text-gray-400">
          <thead className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4 font-semibold">Title</th>
              <th className="px-6 py-4 font-semibold">Category</th>
              <th className="px-6 py-4 font-semibold">Price</th>
              <th className="px-6 py-4 font-semibold">Students</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {courses.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                  No courses found. Click "Create Course" to get started.
                </td>
              </tr>
            ) : courses.map((course) => (
              <tr key={course.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-semibold text-gray-900 dark:text-white">{course.title}</div>
                  <div className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 font-mono">{course.slug}</div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex px-2 py-0.5 rounded text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                    {course.category?.name || 'General'}
                  </span>
                </td>
                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                  {formatBDT(course.price)}
                  {course.discountPrice && (
                    <span className="text-xs text-emerald-600 dark:text-emerald-400 ml-1">
                      (-{formatBDT(course.price - course.discountPrice)})
                    </span>
                  )}
                </td>
                <td className="px-6 py-4">{course._count.enrollments}</td>
                <td className="px-6 py-4">
                  {course.isPublished ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 ring-1 ring-inset ring-emerald-200 dark:ring-emerald-800">
                      <Eye className="w-3 h-3" /> Published
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                      <EyeOff className="w-3 h-3" /> Draft
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <Link 
                      href={`/admin/courses/${course.id}`} 
                      className="p-1.5 text-gray-500 hover:text-brand-700 dark:hover:text-brand-amber hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors" 
                      title="Edit Course"
                    >
                      <Edit className="w-4 h-4" />
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
