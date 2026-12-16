"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  Home,
  LayoutDashboard,
  LogOut,
  MoreVertical,
  Receipt,
  Settings,
  Users,
  X,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { adminLogoutAction } from "@/app/actions/panel-auth";
import { cn } from "@/lib/utils";

const ADMIN_NAV = [
  { href: "/dh-admin", label: "ড্যাশবোর্ড", icon: LayoutDashboard, exact: true },
  { href: "/dh-admin/products", label: "পিডিএফ", icon: BookOpen },
  { href: "/dh-admin/orders", label: "অর্ডার", icon: Receipt },
  { href: "/dh-admin/students", label: "শিক্ষার্থী", icon: Users },
  { href: "/dh-admin/settings", label: "সেটিংস", icon: Settings },
];

export function AdminHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/95 backdrop-blur">
      <div className="container-page flex h-14 items-center justify-between gap-2 sm:h-16">
        <div className="flex min-w-0 items-center gap-2">
          <Link href="/dh-admin" className="shrink-0">
            <Logo />
          </Link>
          <span className="whitespace-nowrap rounded-full bg-brand/35 px-2.5 py-0.5 text-[10px] font-bold text-ink sm:text-[11px]">
            অ্যাডমিন
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex">
          {ADMIN_NAV.map((item) => {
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
          <Link
            href="/"
            className="whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold text-black/50 hover:bg-black/5 hover:text-ink"
          >
            হোম
          </Link>
          <form action={adminLogoutAction} className="ml-1">
            <button
              type="submit"
              className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
            >
              <LogOut className="size-3.5" /> লগ আউট
            </button>
          </form>
        </nav>

        {/* Mobile / Tablet 3-dot Sidebar Trigger */}
        <div className="flex items-center lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="size-9 rounded-full border-black/15 bg-white text-ink"
                aria-label="অ্যাডমিন মেনু খুলুন"
              >
                <MoreVertical className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              showCloseButton={false}
              className="w-[84%] max-w-xs border-l-0 bg-[#faf9f5] p-0"
            >
              <SheetTitle className="sr-only">অ্যাডমিন প্যানেল মেনু</SheetTitle>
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

                <nav className="flex-1 space-y-1 overflow-y-auto p-3">
                  {ADMIN_NAV.map((item) => {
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
                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-black/65 transition hover:bg-black/5 hover:text-ink"
                  >
                    <Home className="size-4" /> মূল ওয়েবসাইট দেখুন
                  </Link>
                </nav>

                <div className="border-t border-black/10 bg-white p-3">
                  <form action={adminLogoutAction}>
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
