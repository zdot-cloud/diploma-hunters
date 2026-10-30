'use client';

import { useState } from 'react';
import { Award, CheckCircle, XCircle, ExternalLink, Search } from 'lucide-react';
import { toast } from 'sonner';
import { formatDateTime } from '@/lib/utils';
import Link from 'next/link';

interface Certificate {
  id: string;
  certificateNo: string;
  studentName: string;
  courseTitle: string;
  status: string;
  issuedAt: string;
  user: { name: string; email: string };
  course: { title: string; slug: string };
}

export function CertificateManager({ initialCertificates }: { initialCertificates: Certificate[] }) {
  const [certificates, setCertificates] = useState<Certificate[]>(initialCertificates);
  const [search, setSearch] = useState('');

  const filtered = certificates.filter((c) => {
    const q = search.toLowerCase();
    return (
      c.certificateNo.toLowerCase().includes(q) ||
      c.studentName.toLowerCase().includes(q) ||
      c.courseTitle.toLowerCase().includes(q)
    );
  });

  const handleToggleStatus = async (c: Certificate) => {
    const newStatus = c.status === 'VALID' ? 'REVOKED' : 'VALID';
    try {
      const res = await fetch('/api/admin/certificates', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: c.id, status: newStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update certificate');

      setCertificates(certificates.map((item) => (item.id === c.id ? { ...item, status: newStatus } : item)));
      toast.success(`সার্টিফিকেট স্ট্যাটাস: ${newStatus}`);
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Award className="w-6 h-6 text-brand-600 dark:text-brand-amber" />
            সার্টিফিকেট ম্যানেজমেন্ট
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            শিক্ষার্থীদের অর্জিত সার্টিফিকেটসমূহ নিরীক্ষণ ও ভেরিফাই করুন।
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="সার্টিফিকেট নং বা শিক্ষার্থীর নাম দিয়ে খুঁজুন..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600 dark:text-gray-400">
            <thead className="bg-gray-50 dark:bg-gray-800/60 border-b border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">সার্টিফিকেট নং</th>
                <th className="px-6 py-4 font-semibold">শিক্ষার্থী</th>
                <th className="px-6 py-4 font-semibold">কোর্স</th>
                <th className="px-6 py-4 font-semibold">ইস্যু তারিখ</th>
                <th className="px-6 py-4 font-semibold">স্ট্যাটাস</th>
                <th className="px-6 py-4 font-semibold text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                    কোনো সার্টিফিকেট পাওয়া যায়নি।
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                    <td className="px-6 py-4 font-mono font-bold text-xs text-gray-900 dark:text-white">
                      {item.certificateNo}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-900 dark:text-white">{item.studentName}</div>
                      <div className="text-xs text-gray-400">{item.user.email}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">
                      {item.courseTitle}
                    </td>
                    <td className="px-6 py-4 text-xs text-gray-500">
                      {formatDateTime(item.issuedAt)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                        item.status === 'VALID'
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
                          : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/verify-certificate/${item.certificateNo}`}
                          target="_blank"
                          className="p-1.5 text-gray-400 hover:text-brand-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                          title="সার্টিফিকেট দেখুন"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleToggleStatus(item)}
                          className="px-2.5 py-1 text-xs font-bold rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                        >
                          {item.status === 'VALID' ? 'বাতিল করুন' : 'পুনর্বহাল'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
