import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { getCurrentUser } from "@/lib/auth";
import { getSiteStatus } from "@/lib/site-status";
import { isAdminSessionValid, isDevSessionValid } from "@/lib/panel-auth";
import { MaintenanceScreen } from "@/components/site/maintenance-screen";
import { PoweredByZdots } from "@/components/site/powered-by-zdots";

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
      <header className="sticky top-0 z-40 border-b border-black/10 bg-white/95 backdrop-blur">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Logo />
            </Link>
            <span className="rounded-full bg-brand/35 px-2.5 py-0.5 text-[11px] font-bold text-ink">
              স্টুডেন্ট ড্যাশবোর্ড
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
            <Link href="/" className="hidden text-black/65 hover:text-ink sm:inline">
              হোম
            </Link>
            <Link href="/dashboard" className="text-black/65 hover:text-ink">
              ড্যাশবোর্ড
            </Link>
            <Link href="/dashboard/orders" className="text-black/65 hover:text-ink">
              অর্ডার
            </Link>
            <Link href="/store" className="hidden text-black/65 hover:text-ink sm:inline">
              স্টোর
            </Link>
            <Link
              href="/dashboard/settings"
              className="rounded-full border border-black/15 px-3.5 py-1.5 text-xs font-bold text-ink hover:bg-black/5"
            >
              পাসওয়ার্ড পরিবর্তন
            </Link>
          </div>
        </div>
      </header>
      <main className="container-page max-w-5xl flex-1 py-8 md:py-10">{children}</main>
      <PoweredByZdots />
    </div>
  );
}
