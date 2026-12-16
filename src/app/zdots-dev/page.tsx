import Link from "next/link";
import {
  CheckCircle2,
  Download,
  FileDown,
  FileText,
  LogOut,
  Power,
  PowerOff,
  Terminal,
  Users,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { PoweredByZdots } from "@/components/site/powered-by-zdots";
import { PanelLoginScreen } from "@/components/auth/panel-login-form";
import { devLoginAction, devLogoutAction } from "@/app/actions/panel-auth";
import { isDevSessionValid } from "@/lib/panel-auth";
import { getAdminProducts, getAdminStudents } from "@/lib/admin-data";
import { getProducts } from "@/lib/data";
import { demoStudents } from "@/lib/demo-data";
import { getSiteStatus } from "@/lib/site-status";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { formatDate } from "@/lib/format";
import { toggleSiteStatusAction } from "@/app/actions/dev";

export const metadata = {
  title: "ZDOTS Dev Panel",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function ZdotsDevPanelPage() {
  const authenticated = await isDevSessionValid();
  if (!authenticated) {
    return <PanelLoginScreen kind="dev" action={devLoginAction} />;
  }

  const [siteStatus, products, users] = await Promise.all([
    getSiteStatus(),
    isSupabaseConfigured ? getAdminProducts() : getProducts(),
    isSupabaseConfigured
      ? getAdminStudents().then((list) =>
          list.map((s) => ({
            id: s.id,
            fullName: s.fullName,
            phone: s.phone ?? "—",
            department: s.department ?? "—",
            isSuspended: s.isSuspended,
            createdAt: s.createdAt,
          }))
        )
      : Promise.resolve(
          demoStudents.map((s) => ({
            id: s.id,
            fullName: s.fullName,
            phone: s.phone ?? "—",
            department: s.department ?? "—",
            isSuspended: s.isSuspended,
            createdAt: s.createdAt,
          }))
        ),
  ]);

  const allPdfRows = products.flatMap((product) => {
    if (product.bundlePdfs && product.bundlePdfs.length > 0) {
      return product.bundlePdfs.map((item) => ({
        key: `${product.id}-${item.id}`,
        productId: product.id,
        pdfId: item.id,
        packTitle: product.title,
        pdfTitle: item.title,
        pageCount: item.pageCount ?? null,
      }));
    }
    return [
      {
        key: `${product.id}-main`,
        productId: product.id,
        pdfId: "",
        packTitle: product.title,
        pdfTitle: product.title,
        pageCount: product.pageCount ?? null,
      },
    ];
  });

  return (
    <div data-panel="1" className="flex min-h-screen flex-col bg-[#faf9f5] text-ink">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-white/95 backdrop-blur">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo />
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-[11px] font-bold text-brand">
              <Terminal className="size-3" /> ZDOTS ডেভ প্যানেল
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm font-semibold">
            <Link href="/" className="text-black/65 hover:text-ink">
              হোম
            </Link>
            <form action={devLogoutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3.5 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
              >
                <LogOut className="size-3.5" /> লগ আউট
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="container-page max-w-5xl flex-1 space-y-8 py-8 md:py-10">
        {/* 1. Website On/Off Control */}
        <section className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-black/45">
                ১. ওয়েবসাইট কন্ট্রোল
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold text-ink">
                সম্পূর্ণ ওয়েবসাইট অন / অফ করুন
              </h1>
              <p className="mt-1 text-sm text-black/60">
                সাময়িকভাবে পুরো ওয়েবসাইট বন্ধ বা চালু রাখুন।
              </p>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${
                siteStatus.siteEnabled
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {siteStatus.siteEnabled ? (
                <>
                  <CheckCircle2 className="size-4" /> ওয়েবসাইট চালু আছে
                </>
              ) : (
                <>
                  <PowerOff className="size-4" /> ওয়েবসাইট বন্ধ আছে
                </>
              )}
            </span>
          </div>

          <form action={toggleSiteStatusAction} className="mt-5 space-y-4">
            <input
              type="hidden"
              name="siteEnabled"
              value={String(!siteStatus.siteEnabled)}
            />
            <div>
              <label
                htmlFor="maintenanceMessage"
                className="block text-xs font-semibold text-black/65"
              >
                বন্ধ থাকাকালীন বার্তা
              </label>
              <input
                id="maintenanceMessage"
                name="maintenanceMessage"
                defaultValue={siteStatus.maintenanceMessage}
                className="mt-1.5 h-11 w-full rounded-xl border border-black/15 bg-white px-3.5 text-sm text-ink outline-none focus:border-ink"
              />
            </div>
            <button
              type="submit"
              className={`inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold text-white transition ${
                siteStatus.siteEnabled
                  ? "bg-red-600 hover:bg-red-700"
                  : "bg-green-700 hover:bg-green-800"
              }`}
            >
              {siteStatus.siteEnabled ? (
                <>
                  <PowerOff className="size-4" /> ওয়েবসাইট সাময়িকভাবে বন্ধ করুন
                </>
              ) : (
                <>
                  <Power className="size-4" /> ওয়েবসাইট পুনরায় চালু করুন
                </>
              )}
            </button>
          </form>
        </section>

        {/* 2. PDF Download & Export */}
        <section className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-black/45">
                ২. পিডিএফ ডাউনলোড ও এক্সপোর্ট
              </p>
              <h2 className="mt-1 flex items-center gap-2 font-display text-xl font-bold text-ink">
                <FileText className="size-5 text-brand" /> সব পিডিএফ ({allPdfRows.length})
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="/api/dev/export-pdfs?format=csv"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 text-xs font-semibold text-ink hover:bg-black/5"
              >
                <FileDown className="size-3.5" /> CSV এক্সপোর্ট
              </a>
              <a
                href="/api/dev/export-pdfs?format=json"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-xs font-semibold text-white hover:bg-black"
              >
                <FileDown className="size-3.5" /> JSON এক্সপোর্ট
              </a>
            </div>
          </div>

          <div className="mt-5 overflow-hidden rounded-2xl border border-black/10">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-black/8 bg-[#faf9f5] text-xs font-bold text-black/55">
                  <tr>
                    <th className="px-4 py-3">পিডিএফ নাম</th>
                    <th className="px-4 py-3">প্যাক</th>
                    <th className="px-4 py-3">পৃষ্ঠা</th>
                    <th className="px-4 py-3 text-right">ডাউনলোড</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/8">
                  {allPdfRows.map((row) => (
                    <tr key={row.key}>
                      <td className="px-4 py-3 font-semibold text-ink">{row.pdfTitle}</td>
                      <td className="px-4 py-3 text-black/60">{row.packTitle}</td>
                      <td className="px-4 py-3 text-black/60">{row.pageCount ?? "—"}</td>
                      <td className="px-4 py-3 text-right">
                        <a
                          href={`/api/dev/download-pdf?productId=${encodeURIComponent(row.productId)}${row.pdfId ? `&pdfId=${encodeURIComponent(row.pdfId)}` : ""}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-black"
                        >
                          <Download className="size-3.5" /> ডাউনলোড
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 3. Read-Only Users List & User Data Download */}
        <section className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-black/45">
                ৩. ইউজার ডেটা (শুধুমাত্র দেখার জন্য · কোনো অ্যাকশন নেই)
              </p>
              <h2 className="mt-1 flex items-center gap-2 font-display text-xl font-bold text-ink">
                <Users className="size-5 text-brand" /> নিবন্ধিত ইউজার ({users.length})
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="/api/dev/export-users?format=csv"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 text-xs font-semibold text-ink hover:bg-black/5"
              >
                <Download className="size-3.5" /> ইউজার CSV ডাউনলোড
              </a>
              <a
                href="/api/dev/export-users?format=json"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-xs font-semibold text-white hover:bg-black"
              >
                <Download className="size-3.5" /> ইউজার JSON ডাউনলোড
              </a>
            </div>
          </div>

          <div className="mt-5 overflow-hidden rounded-2xl border border-black/10">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-black/8 bg-[#faf9f5] text-xs font-bold text-black/55">
                  <tr>
                    <th className="px-4 py-3">নাম</th>
                    <th className="px-4 py-3">ফোন</th>
                    <th className="px-4 py-3">ডিপার্টমেন্ট</th>
                    <th className="px-4 py-3">অবস্থা</th>
                    <th className="px-4 py-3">যোগদান</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/8">
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-6 text-center text-sm text-black/45">
                        এখনো কোনো ইউজার নিবন্ধন করেনি।
                      </td>
                    </tr>
                  ) : (
                    users.map((u) => (
                      <tr key={u.id}>
                        <td className="px-4 py-3 font-semibold text-ink">{u.fullName || "—"}</td>
                        <td className="px-4 py-3 text-black/65">{u.phone}</td>
                        <td className="px-4 py-3 text-black/65">{u.department}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              u.isSuspended
                                ? "bg-red-50 text-red-700"
                                : "bg-green-50 text-green-700"
                            }`}
                          >
                            {u.isSuspended ? "ব্যান / স্থগিত" : "সক্রিয়"}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-black/55">{formatDate(u.createdAt)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
      <PoweredByZdots />
    </div>
  );
}
