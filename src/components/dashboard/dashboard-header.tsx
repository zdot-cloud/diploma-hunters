"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  Home,
  KeyRound,
  LayoutDashboard,
  LogOut,
  MoreVertical,
  Receipt,
  ShoppingBag,
  X,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { signOutAction } from "@/app/actions/auth";
import { clearEncryptedPdfCache } from "@/lib/encrypted-pdf-cache";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/dashboard", label: "ড্যাশবোর্ড", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/purchases", label: "আমার বই", icon: BookOpen },
  { href: "/dashboard/orders", label: "অর্ডার", icon: Receipt },
  { href: "/store", label: "পিডিএফ স্টোর", icon: ShoppingBag },
  { href: "/dashboard/settings", label: "পাসওয়ার্ড পরিবর্তন", icon: KeyRound },
];

export function DashboardHeader({
  studentName,
  studentPhone,
}: {
  studentName?: string;
  studentPhone?: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/95 backdrop-blur">
      <div className="container-page flex h-14 items-center justify-between gap-2 sm:h-16">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link href="/" className="shrink-0">
            <Logo />
          </Link>
          <span className="hidden whitespace-nowrap rounded-full bg-brand/35 px-2.5 py-0.5 text-[11px] font-bold text-ink sm:inline-flex">
            স্টুডেন্ট ড্যাশবোর্ড
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition",
                  active
                    ? "bg-ink text-white"
                    : "text-black/65 hover:bg-black/5 hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <form
            action={signOutAction}
            onSubmit={() => {
              void clearEncryptedPdfCache();
            }}
            className="ml-1"
          >
            <button
              type="submit"
              className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 transition hover:bg-red-100"
            >
              <LogOut className="size-3.5" /> লগ আউট
            </button>
          </form>
        </nav>

        {/* Mobile 3-dot Sidebar Trigger */}
        <div className="flex items-center gap-1.5 md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="size-9 rounded-full border-black/15 bg-white text-ink"
                aria-label="ড্যাশবোর্ড মেনু খুলুন"
              >
                <MoreVertical className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              showCloseButton={false}
              className="w-[84%] max-w-xs border-l-0 bg-[#faf9f5] p-0"
            >
              <SheetTitle className="sr-only">স্টুডেন্ট ড্যাশবোর্ড মেনু</SheetTitle>
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between border-b border-black/10 bg-white px-4 py-3.5">
                  <Logo />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-8 rounded-full"
                    onClick={() => setOpen(false)}
                    aria-label="মেনু বন্ধ করুন"
                  >
                    <X className="size-4" />
                  </Button>
                </div>

                {(studentName || studentPhone) && (
                  <div className="border-b border-black/8 bg-white px-4 py-3">
                    <p className="truncate text-sm font-bold text-ink">
                      {studentName || "শিক্ষার্থী"}
                    </p>
                    {studentPhone && (
                      <p className="mt-0.5 text-xs text-black/55">{studentPhone}</p>
                    )}
                  </div>
                )}

                <nav className="flex-1 space-y-1 overflow-y-auto p-3">
                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-black/70 transition hover:bg-black/5 hover:text-ink"
                  >
                    <Home className="size-4" /> হোমপেজ
                  </Link>
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = item.exact
                      ? pathname === item.href
                      : pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition",
                          active
                            ? "bg-ink text-white shadow-sm"
                            : "text-ink/80 hover:bg-black/5"
                        )}
                      >
                        <Icon className={cn("size-4", active ? "text-brand" : "text-black/45")} />
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>

                <div className="border-t border-black/10 bg-white p-3">
                  <form
                    action={signOutAction}
                    onSubmit={() => {
                      void clearEncryptedPdfCache();
                    }}
                  >
                    <button
                      type="submit"
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 text-sm font-bold text-red-700 hover:bg-red-100"
                    >
                      <LogOut className="size-4" /> লগ আউট করুন
                    </button>
                  </form>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
