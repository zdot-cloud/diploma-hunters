"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  ExternalLink,
  LayoutDashboard,
  Receipt,
  Settings,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";

const labels = {
  bn: {
    overview: "ওভারভিউ",
    products: "পিডিএফ",
    orders: "অর্ডার",
    students: "শিক্ষার্থী",
    settings: "সেটিংস",
    viewStore: "স্টোরফ্রন্ট দেখুন",
  },
  en: {
    overview: "Overview",
    products: "PDFs",
    orders: "Orders",
    students: "Students",
    settings: "Settings",
    viewStore: "View storefront",
  },
};

export function AdminNav({
  pendingCount,
  variant = "sidebar",
  locale = "bn",
}: {
  pendingCount: number;
  variant?: "sidebar" | "mobile";
  locale?: Locale;
}) {
  const pathname = usePathname();
  const t = labels[locale];
  const items = [
    { href: "/dh-admin", label: t.overview, icon: LayoutDashboard, exact: true, badge: false },
    { href: "/dh-admin/products", label: t.products, icon: BookOpen, exact: false, badge: false },
    { href: "/dh-admin/orders", label: t.orders, icon: Receipt, exact: false, badge: true },
    { href: "/dh-admin/students", label: t.students, icon: Users, exact: false, badge: false },
    { href: "/dh-admin/settings", label: t.settings, icon: Settings, exact: false, badge: false },
  ];

  const links = items.map((item) => {
    const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        className={cn(
          variant === "sidebar"
            ? "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition"
            : "flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition",
          active
            ? variant === "sidebar"
              ? "bg-brand text-ink"
              : "bg-brand text-ink"
            : variant === "sidebar"
              ? "text-white/60 hover:bg-white/[0.06] hover:text-white"
              : "text-black/55 hover:bg-black/5"
        )}
      >
        <item.icon className={cn(variant === "sidebar" ? "size-[18px]" : "size-3.5")} />
        {item.label}
        {item.badge && pendingCount > 0 && (
          <span
            className={cn(
              "ml-auto grid min-w-5 place-items-center rounded-full px-1 text-[9px] font-bold",
              active ? "bg-ink text-brand" : "bg-amber-400 text-ink"
            )}
          >
            {pendingCount}
          </span>
        )}
      </Link>
    );
  });

  if (variant === "mobile") {
    return <nav className="no-scrollbar flex gap-1 overflow-x-auto">{links}</nav>;
  }

  return (
    <nav className="space-y-1">
      {links}
      <Link
        href="/"
        target="_blank"
        className="mt-3 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-white/45 transition hover:bg-white/[0.06] hover:text-white"
      >
        <ExternalLink className="size-[18px]" />
        {t.viewStore}
      </Link>
    </nav>
  );
}