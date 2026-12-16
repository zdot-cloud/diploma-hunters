"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, LayoutDashboard, Receipt, Settings, ShoppingBag, Store } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";

const labels = {
  bn: {
    overview: "ওভারভিউ",
    purchases: "আমার বইসমূহ",
    orders: "অর্ডার",
    settings: "পাসওয়ার্ড",
    browse: "পিডিএফ দেখুন",
    read: "অনলাইনে পড়ুন",
  },
  en: {
    overview: "Overview",
    purchases: "My Books",
    orders: "Orders",
    settings: "Password",
    browse: "Browse PDFs",
    read: "Read Online",
  },
};

export function DashboardNav({
  variant = "sidebar",
  locale = "bn",
}: {
  variant?: "sidebar" | "mobile";
  locale?: Locale;
}) {
  const pathname = usePathname();
  const t = labels[locale];
  const items = [
    { href: "/dashboard", label: t.overview, icon: LayoutDashboard, exact: true },
    { href: "/dashboard/purchases", label: t.purchases, icon: ShoppingBag, exact: false },
    { href: "/dashboard/orders", label: t.orders, icon: Receipt, exact: false },
    { href: "/dashboard/settings", label: t.settings, icon: Settings, exact: false },
  ];

  if (variant === "mobile") {
    return (
      <nav className="no-scrollbar flex gap-1 overflow-x-auto">
        {items.map((item) => {
          const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition",
                active ? "bg-ink text-white" : "text-black/55 hover:bg-black/5"
              )}
            >
              <item.icon className="size-3.5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav className="space-y-1">
      {items.map((item) => {
        const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition",
              active
                ? "bg-brand-soft text-ink shadow-[inset_0_0_0_1px_rgba(0,0,0,0.04)]"
                : "text-black/55 hover:bg-black/[0.04] hover:text-ink"
            )}
          >
            <item.icon className={cn("size-[18px]", active ? "text-ink" : "text-black/40")} />
            {item.label}
          </Link>
        );
      })}
      <Link
        href="/store"
        className="mt-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-black/55 transition hover:bg-black/[0.04] hover:text-ink"
      >
        <Store className="size-[18px] text-black/40" />
        {t.browse}
      </Link>
    </nav>
  );
}

export function DownloadLink({ productId, locale = "bn" }: { productId: string; locale?: Locale }) {
  return (
    <Link
      href={`/reader/${productId}`}
      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-black"
    >
      <BookOpen className="size-3.5" /> {labels[locale].read}
    </Link>
  );
}