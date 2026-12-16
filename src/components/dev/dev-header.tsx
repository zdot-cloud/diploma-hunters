"use client";

import Link from "next/link";
import { useState } from "react";
import { Home, LogOut, MoreVertical, Terminal, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { devLogoutAction } from "@/app/actions/panel-auth";

export function DevHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/95 backdrop-blur">
      <div className="container-page flex h-14 items-center justify-between gap-2 sm:h-16">
        <div className="flex min-w-0 items-center gap-2">
          <Logo />
          <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-ink px-2.5 py-0.5 text-[10px] font-bold text-brand sm:px-3 sm:py-1 sm:text-[11px]">
            <Terminal className="size-3" /> ZDOTS ডেভ
          </span>
        </div>

        <div className="hidden items-center gap-3 text-sm font-semibold sm:flex">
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

        <div className="sm:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="size-9 rounded-full border-black/15 bg-white text-ink"
                aria-label="ডেভ মেনু খুলুন"
              >
                <MoreVertical className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              showCloseButton={false}
              className="w-[80%] max-w-xs border-l-0 bg-[#faf9f5] p-0"
            >
              <SheetTitle className="sr-only">ZDOTS ডেভ প্যানেল মেনু</SheetTitle>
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
                <nav className="flex-1 space-y-1 p-3">
                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-ink hover:bg-black/5"
                  >
                    <Home className="size-4" /> মূল ওয়েবসাইট
                  </Link>
                </nav>
                <div className="border-t border-black/10 bg-white p-3">
                  <form action={devLogoutAction}>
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
