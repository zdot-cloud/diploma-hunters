import { prisma } from '@/lib/db';
import { requireAdminPage } from '@/lib/auth';
import { ShieldCheck, Calendar, Activity } from 'lucide-react';
import { formatDateTime } from '@/lib/utils';

export const metadata = {
  title: 'Activity & Audit Logs | Admin',
};

export const dynamic = 'force-dynamic';

export default async function AdminLogsPage() {
  await requireAdminPage('settings.manage');

  const logs = await prisma.auditLog.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-brand-600 dark:text-brand-amber" />
            অ্যাডমিন অ্যাক্টিভিটি ও অডিট লগ
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            প্ল্যাটফর্মের গুরুত্বপূর্ণ কার্যক্রম, কোর্স তৈরি, পেমেন্ট অনুমোদন ও পরিবর্তনসমূহ ট্র্যাকিং।
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600 dark:text-gray-400">
            <thead className="bg-gray-50 dark:bg-gray-800/60 border-b border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">অ্যাডমিন / ইউজার</th>
                <th className="px-6 py-4 font-semibold">কার্যক্রম (Action)</th>
                <th className="px-6 py-4 font-semibold">মডিউল / এন্টিটি</th>
                <th className="px-6 py-4 font-semibold">বিস্তারিত তথ্য</th>
                <th className="px-6 py-4 font-semibold text-right">তারিখ ও সময়</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                    কোনো লগ রেকর্ড পাওয়া যায়নি।
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                      {log.userName || 'System Admin'}
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-amber">
                        {log.action}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-gray-700 dark:text-gray-300">
                      {log.entity || 'General'}
                    </td>
                    <td className="px-6 py-4 text-xs text-gray-600 dark:text-gray-400">
                      {log.details || '—'}
                    </td>
                    <td className="px-6 py-4 text-xs text-gray-500 text-right whitespace-nowrap">
                      {formatDateTime(log.createdAt)}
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
