import Link from "next/link";
import { LogOut } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { PoweredByZdots } from "@/components/site/powered-by-zdots";
import { PanelLoginScreen } from "@/components/auth/panel-login-form";
import { adminLoginAction, adminLogoutAction } from "@/app/actions/panel-auth";
import { isAdminSessionValid } from "@/lib/panel-auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const authenticated = await isAdminSessionValid();

  if (!authenticated) {
    return <PanelLoginScreen kind="admin" action={adminLoginAction} />;
  }

  return (
    <div data-panel="1" className="flex min-h-screen flex-col bg-[#faf9f5] text-ink">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-white/95 backdrop-blur">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/dh-admin">
              <Logo />
            </Link>
            <span className="rounded-full bg-brand/35 px-2.5 py-0.5 text-[11px] font-bold text-ink">
              অ্যাডমিন প্যানেল
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold sm:gap-3">
            <Link href="/dh-admin" className="text-black/65 hover:text-ink">
              ড্যাশবোর্ড
            </Link>
            <Link href="/dh-admin/products" className="text-black/65 hover:text-ink">
              পিডিএফ
            </Link>
            <Link href="/dh-admin/orders" className="text-black/65 hover:text-ink">
              অর্ডার
            </Link>
            <Link href="/dh-admin/students" className="text-black/65 hover:text-ink">
              শিক্ষার্থী
            </Link>
            <Link href="/dh-admin/settings" className="text-black/65 hover:text-ink">
              সেটিংস
            </Link>
            <Link href="/" className="hidden text-black/50 hover:text-ink sm:inline">
              হোম
            </Link>
            <form action={adminLogoutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
              >
                <LogOut className="size-3.5" /> লগ আউট
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="container-page max-w-5xl flex-1 py-8 md:py-10">{children}</main>
      <PoweredByZdots />
    </div>
  );
}
