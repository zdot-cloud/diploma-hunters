import { getCurrentUser } from "@/lib/auth";
import { getSiteSettings } from "@/lib/data";
import { getSiteStatus } from "@/lib/site-status";
import { isAdminSessionValid, isDevSessionValid } from "@/lib/panel-auth";
import { getLocale } from "@/lib/locale";
import { getDict } from "@/lib/i18n";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { MaintenanceScreen } from "@/components/site/maintenance-screen";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const [auth, settings, siteStatus, panelAdmin, panelDev] = await Promise.all([
    getCurrentUser(),
    getSiteSettings(),
    getSiteStatus(),
    isAdminSessionValid(),
    isDevSessionValid(),
  ]);

  if (!siteStatus.siteEnabled && !auth?.isAdmin && !panelAdmin && !panelDev) {
    return <MaintenanceScreen message={siteStatus.maintenanceMessage} />;
  }

  const headerAuth = auth
    ? {
        name: auth.profile?.fullName || auth.profile?.phone || "শিক্ষার্থী",
        email: auth.profile?.phone || (auth.user.email?.endsWith(".local") ? "" : auth.user.email || ""),
        isAdmin: auth.isAdmin,
      }
    : null;

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader
        announcement={settings.announcement}
        auth={headerAuth}
        locale={locale}
        t={getDict(locale)}
      />
      <main className="flex-1">{children}</main>
      <SiteFooter settings={settings} locale={locale} t={getDict(locale)} />
    </div>
  );
}
