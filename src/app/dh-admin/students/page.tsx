import Link from "next/link";
import { AlertTriangle, ArrowUpRight, CheckCircle2, Search, ShieldOff, UserCheck, UserRound, Users } from "lucide-react";
import { getAdminStudents } from "@/lib/admin-data";
import { suspendStudentAction } from "@/app/actions/admin";
import { formatDate, initials } from "@/lib/format";
import { getLocale } from "@/lib/locale";
import type { Locale } from "@/lib/i18n";

export const metadata = { title: "Students", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

type SearchParams = Promise<{ q?: string; updated?: string; error?: string }>;

const copy = {
  bn: {
    community: "কমিউনিটি",
    title: "শিক্ষার্থী",
    count: (total: number, suspended: number) => `${total}টি অ্যাকাউন্ট · ${suspended}টি ব্যান/স্থগিত`,
    searchPlaceholder: "নাম, ফোন নাম্বার বা ডিপার্টমেন্ট খুঁজুন…",
    noStudents: "কোনো শিক্ষার্থী পাওয়া যায়নি",
    noStudentsBody: "অন্য নাম বা ফোন নাম্বার চেষ্টা করুন। শিক্ষার্থীরা সাইন আপ করলেই নতুন অ্যাকাউন্ট দেখা যাবে।",
    colStudent: "শিক্ষার্থী",
    colJoined: "যোগদান",
    colPurchases: "কেনাকাটা",
    colPending: "অপেক্ষমাণ",
    colStatus: "স্ট্যাটাস",
    colProfile: "অ্যাকশন",
    active: "সক্রিয়",
    suspended: "ব্যান / স্থগিত",
    unnamed: "নামহীন",
    view: "বিস্তারিত",
  },
  en: {
    community: "Community",
    title: "Students",
    count: (total: number, suspended: number) => `${total} accounts · ${suspended} suspended`,
    searchPlaceholder: "Search name or email…",
    noStudents: "No students found",
    noStudentsBody: "Try a different name or email. New accounts appear as soon as students sign up.",
    colStudent: "Student",
    colJoined: "Joined",
    colPurchases: "Purchases",
    colPending: "Pending",
    colStatus: "Status",
    colProfile: "Profile",
    active: "Active",
    suspended: "Suspended",
    unnamed: "Unnamed",
    view: "View",
  },
} satisfies Record<Locale, unknown>;

export default async function AdminStudentsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const locale = await getLocale();
  const c = copy[locale];
  const search = (params.q ?? "").trim();
  const students = await getAdminStudents(search);
  const suspended = students.filter((s) => s.isSuspended).length;

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/35">{c.community}</p>
          <h1 className="mt-1.5 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">{c.title}</h1>
          <p className="mt-1.5 text-sm text-black/50">{c.count(students.length, suspended)}</p>
        </div>
        <form action="/dh-admin/students" className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-black/30" />
          <input
            type="search"
            name="q"
            defaultValue={search}
            placeholder={c.searchPlaceholder}
            className="h-10 w-full rounded-full border border-black/10 bg-white pl-9 pr-4 text-xs text-ink outline-none focus:border-black/30"
          />
        </form>
      </div>

      {params.updated && (
        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-green-200 bg-green-50 px-3.5 py-3 text-sm text-green-800">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
          শিক্ষার্থীর অ্যাকাউন্ট স্ট্যাটাস সফলভাবে আপডেট হয়েছে (আনব্যান করলে ডিভাইস লকও রিসেট হয়)।
        </div>
      )}
      {params.error && (
        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" /> {params.error}
        </div>
      )}

      {students.length === 0 ? (
        <div className="mt-7 grid place-items-center rounded-2xl border border-dashed border-black/15 bg-white px-6 py-16 text-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-black/[0.03] text-black/30">
            <Users className="size-6" />
          </span>
          <h2 className="mt-5 font-display text-xl font-bold text-ink">{c.noStudents}</h2>
          <p className="mt-2 max-w-sm text-sm text-black/50">{c.noStudentsBody}</p>
        </div>
      ) : (
        <div className="mt-6 overflow-hidden rounded-2xl border border-black/8 bg-white shadow-sm">
          <div className="hidden grid-cols-[1.7fr_0.8fr_0.7fr_0.7fr_0.9fr_auto] gap-3 border-b border-black/5 bg-black/[0.015] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-black/35 md:grid">
            <span>{c.colStudent}</span>
            <span>{c.colJoined}</span>
            <span>{c.colPurchases}</span>
            <span>{c.colPending}</span>
            <span>{c.colStatus}</span>
            <span className="text-right">{c.colProfile}</span>
          </div>
          <div className="divide-y divide-black/5">
            {students.map((student) => (
              <div key={student.id} className="grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-4 transition hover:bg-black/[0.015] md:grid-cols-[1.7fr_0.8fr_0.7fr_0.7fr_0.9fr_auto] md:px-5">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-[10px] font-bold text-brand">
                    {initials(student.fullName || student.email)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-ink">{student.fullName || c.unnamed}</p>
                    <p className="truncate text-[11px] text-black/50">
                      {student.phone || student.email}
                      {student.department ? ` · ${student.department}` : ""}
                    </p>
                    {student.isSuspended && student.banReason && (
                      <p className="mt-0.5 line-clamp-1 text-[10px] font-medium text-red-600">
                        {student.banReason}
                      </p>
                    )}
                    <div className="mt-1 flex items-center gap-2 md:hidden">
                      <span className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase ${student.isSuspended ? "bg-red-50 text-red-600" : "bg-green-50 text-green-700"}`}>
                        {student.isSuspended ? c.suspended : c.active}
                      </span>
                      <span className="text-[10px] text-black/35">
                        {student.purchaseCount} · {student.pendingCount}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="hidden text-xs text-black/50 md:block">{formatDate(student.createdAt)}</p>
                <p className="hidden text-xs font-semibold text-ink md:block">{student.purchaseCount}</p>
                <p className="hidden text-xs font-semibold text-amber-600 md:block">{student.pendingCount}</p>
                <div className="hidden md:block">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${student.isSuspended ? "bg-red-50 text-red-600" : "bg-green-50 text-green-700"}`}>
                    {student.isSuspended ? <ShieldOff className="size-2.5" /> : <UserRound className="size-2.5" />}
                    {student.isSuspended ? c.suspended : c.active}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-1.5">
                  <form action={suspendStudentAction}>
                    <input type="hidden" name="id" value={student.id} />
                    <input type="hidden" name="suspend" value={String(!student.isSuspended)} />
                    <input type="hidden" name="returnTo" value="/dh-admin/students" />
                    <button
                      type="submit"
                      className={
                        student.isSuspended
                          ? "inline-flex h-8 items-center gap-1 rounded-lg bg-green-700 px-2.5 text-[11px] font-semibold text-white transition hover:bg-green-800"
                          : "inline-flex h-8 items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 text-[11px] font-semibold text-red-700 transition hover:bg-red-100"
                      }
                    >
                      {student.isSuspended ? (
                        <>
                          <UserCheck className="size-3" /> আনব্যান
                        </>
                      ) : (
                        <>
                          <ShieldOff className="size-3" /> ব্যান
                        </>
                      )}
                    </button>
                  </form>
                  <Link href={`/dh-admin/students/${student.id}`} className="inline-flex h-8 items-center gap-1 rounded-lg border border-black/10 px-2.5 text-[11px] font-semibold text-ink hover:border-ink">
                    {c.view} <ArrowUpRight className="size-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}