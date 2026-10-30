import { redirect } from 'next/navigation';
import { requireAdminPage } from '@/lib/auth';
import { AdminSidebar } from '@/components/admin/AdminSidebar';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdminPage();

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-72px)] bg-gray-50 dark:bg-gray-950 overflow-hidden">
      <AdminSidebar user={{ name: user.name, email: user.email, adminRole: user.adminRole || undefined }} />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
