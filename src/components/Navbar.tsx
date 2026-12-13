"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, MoreVertical, ShoppingCart, X } from "lucide-react";
import { Suspense, useState } from "react";
import { useStore } from "@/context/StoreContext";
import { assetUrl } from "@/lib/assetPath";

function NavbarInner() {
  const pathname = usePathname();
  const { user, cartBookIds } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const cartCount = cartBookIds.length;

  const navLinks = user
    ? [
        { href: "/", label: "হোম" },
        { href: "/#books", label: "সব বই" },
        { href: "/dashboard", label: `ড্যাশবোর্ড (${user.fullName.split(" ")[0]})` },
      ]
    : [
        { href: "/", label: "হোম" },
        { href: "/#books", label: "সব বই" },
        { href: "/dashboard", label: "ড্যাশবোর্ড" },
        { href: "/login", label: "সাইন ইন" },
      ];

  return (
    <>
      <header className="sticky top-0 z-40 h-16 w-full border-b border-amber-400/20 bg-[#0B1628] text-white shadow-sm">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-white ring-2 ring-[#F5A623]">
              <Image
                src={assetUrl("/images/channel-logo.jpg")}
                alt="Diploma Hunters"
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>
            <div className="leading-tight">
              <span className="font-heading block text-base font-bold text-white sm:text-lg">
                Diploma <span className="text-[#F5A623]">Hunters</span>
              </span>
              <span className="block text-[11px] text-slate-300">
                ১ম সেমিস্টার PDF স্টোর
              </span>
            </div>
          </Link>

          {/* Desktop Links + Cart */}
          <div className="hidden items-center gap-6 md:flex">
            <nav className="flex items-center gap-6">
              {navLinks.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`whitespace-nowrap text-sm font-semibold ${
                      active ? "text-[#F5A623]" : "text-slate-200"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <a
                href="https://result.bteb.gov.bd/result-search"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-amber-300"
              >
                <span>রেজাল্ট দেখুন</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </nav>

            <Link
              href="/cart"
              aria-label="কার্ট"
              className={`relative inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold ${
                pathname === "/cart"
                  ? "border-[#F5A623] bg-[#14233C] text-[#F5A623]"
                  : "border-white/15 bg-[#14233C] text-white"
              }`}
            >
              <ShoppingCart className="h-4 w-4 text-[#F5A623]" />
              <span>কার্ট</span>
              {cartCount > 0 && (
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#F5A623] px-1 text-[11px] font-bold text-[#0B1628]">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Cart + 3-dot Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <Link
              href="/cart"
              aria-label="কার্ট"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#14233C] text-white"
            >
              <ShoppingCart className="h-4 w-4 text-[#F5A623]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#F5A623] px-1 text-[10px] font-bold text-[#0B1628]">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#14233C] text-white"
              aria-label="মেনু"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5 text-[#F5A623]" />
              ) : (
                <MoreVertical className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-width Floating Mobile Overlay Menu */}
      {mobileOpen && (
        <div className="md:hidden">
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 top-16 z-40 bg-[#0B1628]/45"
            aria-hidden="true"
          />
          <nav className="fixed inset-x-0 top-16 z-50 border-b border-amber-400/25 bg-[#0B1628] px-4 py-4 shadow-2xl">
            <div className="mx-auto flex max-w-5xl flex-col gap-1.5">
              {navLinks.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[48px] w-full items-center rounded-xl px-4 text-base font-semibold ${
                      active
                        ? "bg-[#14233C] text-[#F5A623]"
                        : "text-slate-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/cart"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-between rounded-xl bg-[#14233C] px-4 text-base font-semibold text-[#F5A623]"
              >
                <span>আমার কার্ট</span>
                {cartCount > 0 && (
                  <span className="rounded-full bg-[#F5A623] px-2 py-0.5 text-xs font-bold text-[#0B1628]">
                    {cartCount}টি
                  </span>
                )}
              </Link>
              <a
                href="https://result.bteb.gov.bd/result-search"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-between rounded-xl border border-amber-400/25 px-4 text-base font-semibold text-amber-300"
              >
                <span>BTEB রেজাল্ট দেখুন</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

export function Navbar() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-40 h-16 w-full border-b border-amber-400/20 bg-[#0B1628]" />
      }
    >
      <NavbarInner />
    </Suspense>
  );
}
