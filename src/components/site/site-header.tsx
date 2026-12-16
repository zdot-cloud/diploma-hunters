"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  KeyRound,
  LayoutDashboard,
  LogOut,
  MoreVertical,
  Receipt,
  Settings,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { signOutAction } from "@/app/actions/auth";
import { clearEncryptedPdfCache } from "@/lib/encrypted-pdf-cache";
import { initials } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Locale, Dict } from "@/lib/i18n";

export type HeaderAuth = {
  name: string;
  email: string;
  isAdmin: boolean;
} | null;

export function SiteHeader({
  announcement,
  auth,
  locale,
  t,
}: {
  announcement: string;
  auth: HeaderAuth;
  locale: Locale;
  t: Dict;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/store", label: t.nav.store },
    { href: "/#how-it-works", label: t.nav.howToBuy },
  ];

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-ink text-white">
        <div className="container-page flex h-9 items-center justify-center gap-2 overflow-hidden text-[11px] font-medium tracking-wide sm:text-xs">
          <span className="size-2 shrink-0 rounded-full bg-brand" />
          <span className="truncate text-white/80">{announcement}</span>
          <Link href="/store" className="hidden shrink-0 items-center gap-1 font-semibold text-brand hover:underline sm:inline-flex">
            {t.header.shopNow} <ArrowRight className="size-3" />
          </Link>
        </div>
      </div>

      <div className="border-b border-black/8 bg-background/95 sm:bg-background/85 sm:backdrop-blur-xl">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link href="/" className="shrink-0" aria-label="Diploma Hunters home">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((link) => {
              const isHashLink = link.href.includes("#");
              const basePath = link.href.split("#")[0] || "/";
              const active =
                !isHashLink &&
                (basePath === "/" ? pathname === "/" : pathname.startsWith(basePath));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-[13.5px] font-semibold transition-colors",
                    active ? "bg-black/5 text-ink" : "text-black/60 hover:bg-black/5 hover:text-ink"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {auth ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className="flex items-center gap-2 rounded-full border border-black/10 bg-white py-1 pl-1 pr-2.5 transition hover:border-black/20 hover:shadow-sm"
                    aria-label={t.header.account}
                  >
                    <span className="grid size-7 place-items-center rounded-full bg-ink text-[11px] font-bold text-brand">
                      {initials(auth.name || auth.email)}
                    </span>
                    <span className="hidden max-w-[90px] truncate text-xs font-semibold text-ink md:block">
                      {auth.name.split(" ")[0] || "Account"}
                    </span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-60 rounded-2xl p-1.5">
                  <DropdownMenuLabel className="px-2.5 py-2">
                    <span className="block truncate text-sm font-semibold text-ink">{auth.name}</span>
                    <span className="block truncate text-xs font-normal text-black/50">{auth.email}</span>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild className="rounded-xl">
                    <Link href="/dashboard">
                      <LayoutDashboard className="size-4" /> {t.header.dashboard}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="rounded-xl">
                    <Link href="/dashboard/purchases">
                      <ShoppingBag className="size-4" /> {t.header.purchases}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="rounded-xl">
                    <Link href="/dashboard/settings">
                      <Settings className="size-4" /> {t.header.settings}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild className="rounded-xl">
                    <form action={signOutAction} className="w-full" onSubmit={() => { void clearEncryptedPdfCache(); }}>
                      <button type="submit" className="flex w-full items-center gap-2 text-left">
                        <LogOut className="size-4" /> {t.header.logout}
                      </button>
                    </form>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden items-center gap-1.5 md:flex">
                <Link
                  href="/login"
                  className={cn(buttonVariants({ variant: "ghost" }), "rounded-full text-[13px] font-semibold")}
                >
                  {t.header.login}
                </Link>
                <Link
                  href="/signup"
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "rounded-full bg-ink text-[13px] font-semibold text-white hover:bg-ink/90"
                  )}
                >
                  {t.header.signup}
                </Link>
              </div>
            )}

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="size-9 rounded-full border-black/15 bg-white text-ink lg:hidden" aria-label={t.header.openMenu}>
                  <MoreVertical className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" showCloseButton={false} className="w-[88%] max-w-sm border-l-0 bg-background p-0">
                <SheetTitle className="sr-only">{t.header.account}</SheetTitle>
                <div className="flex h-full flex-col">
                  <div className="flex items-center justify-between border-b border-black/8 px-5 py-4">
                    <Logo />
                    <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setOpen(false)} aria-label={t.header.closeMenu}>
                      <X className="size-5" />
                    </Button>
                  </div>

                  <div className="flex-1 overflow-y-auto px-5 py-5">
                    <nav className="space-y-1">
                      {navItems.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold text-ink transition hover:bg-black/5"
                        >
                          {link.label}
                          <ArrowRight className="size-4 text-black/30" />
                        </Link>
                      ))}
                    </nav>

                    <div className="mt-5">
                      {auth ? (
                        <div className="space-y-2">
                          <div className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white p-3">
                            <span className="grid size-10 place-items-center rounded-full bg-ink text-sm font-bold text-brand">
                              {initials(auth.name || auth.email)}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-ink">{auth.name}</p>
                              <p className="truncate text-xs text-black/50">{auth.email}</p>
                            </div>
                          </div>
                          <Link href="/dashboard" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-black/5">
                            <LayoutDashboard className="size-4" /> {t.header.dashboard}
                          </Link>
                          <Link href="/dashboard/purchases" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-black/5">
                            <ShoppingBag className="size-4" /> {t.header.purchases}
                          </Link>
                          <Link href="/dashboard/orders" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-black/5">
                            <Receipt className="size-4" /> আমার অর্ডার
                          </Link>
                          <Link href="/dashboard/settings" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-black/5">
                            <KeyRound className="size-4" /> পাসওয়ার্ড পরিবর্তন
                          </Link>
                          <form action={signOutAction} onSubmit={() => { void clearEncryptedPdfCache(); }}>
                            <button type="submit" className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50">
                              <LogOut className="size-4" /> {t.header.logout}
                            </button>
                          </form>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <Link
                            href="/login"
                            onClick={() => setOpen(false)}
                            className="flex items-center justify-center gap-2 rounded-full border border-black/15 px-4 py-3 text-sm font-semibold text-ink"
                          >
                            <User className="size-4" /> {t.header.login}
                          </Link>
                          <Link
                            href="/signup"
                            onClick={() => setOpen(false)}
                            className="flex items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 text-sm font-semibold text-white"
                          >
                            {t.header.createAccount} <ArrowRight className="size-4" />
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-black/8 px-5 py-4 text-xs text-black/45">
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="size-3.5 text-green-600" /> {t.header.secure}
                    </span>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
