import { PoweredByZdots } from "@/components/site/powered-by-zdots";
import { PanelLoginScreen } from "@/components/auth/panel-login-form";
import { AdminHeader } from "@/components/admin/admin-header";
import { adminLoginAction } from "@/app/actions/panel-auth";
import { isAdminSessionValid } from "@/lib/panel-auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const authenticated = await isAdminSessionValid();

  if (!authenticated) {
    return <PanelLoginScreen kind="admin" action={adminLoginAction} />;
  }

  return (
    <div data-panel="1" className="flex min-h-screen flex-col bg-[#faf9f5] text-ink">
      <AdminHeader />
      <main className="container-page max-w-5xl flex-1 py-6 sm:py-8 md:py-10">{children}</main>
      <PoweredByZdots />
    </div>
  );
}
