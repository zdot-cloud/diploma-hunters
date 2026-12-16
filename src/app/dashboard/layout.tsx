import { getCurrentUser } from "@/lib/auth";
import { getSiteStatus } from "@/lib/site-status";
import { isAdminSessionValid, isDevSessionValid } from "@/lib/panel-auth";
import { MaintenanceScreen } from "@/components/site/maintenance-screen";
import { PoweredByZdots } from "@/components/site/powered-by-zdots";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [auth, siteStatus, panelAdmin, panelDev] = await Promise.all([
    getCurrentUser(),
    getSiteStatus(),
    isAdminSessionValid(),
    isDevSessionValid(),
  ]);
  if (!siteStatus.siteEnabled && !auth?.isAdmin && !panelAdmin && !panelDev) {
    return <MaintenanceScreen message={siteStatus.maintenanceMessage} />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#faf9f5] text-ink">
      <DashboardHeader
        studentName={auth?.profile?.fullName || undefined}
        studentPhone={auth?.profile?.phone || undefined}
      />
      <main className="container-page max-w-5xl flex-1 py-6 sm:py-8 md:py-10">{children}</main>
      <PoweredByZdots />
    </div>
  );
}
