"use client";

import Link from "next/link";
import { ArrowLeft, FileText, Layers, LockKeyhole, Maximize2, Minimize2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ContentProtection } from "@/components/site/content-protection";
import { CanvasPdfViewer } from "@/components/reader/canvas-pdf-viewer";
import { clearEncryptedPdfCache } from "@/lib/encrypted-pdf-cache";
import type { BundlePdfItem } from "@/lib/types";
import { cn } from "@/lib/utils";

type ReaderPdf = {
  id: string;
  title: string;
  src: string;
  cacheKey: string;
  pageCount?: number | null;
};

export function BundleReader({
  productId,
  productTitle,
  bundlePdfs,
  initialPdfId,
  useSignedApi,
  userSeed = "guest",
  watermarkText = "Diploma Hunters",
}: {
  productId: string;
  productTitle: string;
  bundlePdfs: BundlePdfItem[];
  initialPdfId?: string;
  useSignedApi: boolean;
  userSeed?: string;
  watermarkText?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  const items: ReaderPdf[] =
    bundlePdfs.length > 0
      ? bundlePdfs.map((item) => ({
          id: item.id,
          title: item.title,
          pageCount: item.pageCount,
          cacheKey: `${productId}:${item.id}:${item.filePath ?? "sample"}`,
          src:
            useSignedApi && item.filePath
              ? `/api/download/${productId}?pdfId=${encodeURIComponent(item.id)}&inline=1`
              : "/sample.pdf",
        }))
      : [
          {
            id: "main",
            title: productTitle,
            cacheKey: `${productId}:main`,
            src: useSignedApi ? `/api/download/${productId}?inline=1` : "/sample.pdf",
          },
        ];

  const defaultId = items.find((i) => i.id === initialPdfId)?.id ?? items[0].id;
  const [activeId, setActiveId] = useState(defaultId);
  const activePdf = items.find((i) => i.id === activeId) ?? items[0];

  // Online-only live session & ban check (even when reading locally encrypted cached PDFs!)
  const verifyOnlineSession = useCallback(async () => {
    if (!useSignedApi) return;
    try {
      const res = await fetch(`/api/session-check?productId=${encodeURIComponent(productId)}`, {
        credentials: "same-origin",
        cache: "no-store",
      });
      if (!res.ok) {
        let reason = "relogin";
        try {
          const data = (await res.json()) as { reason?: string };
          if (data?.reason) reason = data.reason;
        } catch {
          // ignore
        }
        await clearEncryptedPdfCache();
        if (reason === "banned") {
          window.location.replace("/suspended?reason=device");
        } else if (reason === "unpurchased") {
          window.location.replace("/dashboard");
        } else {
          window.location.replace("/login?notice=relogin");
        }
      }
    } catch {
      // Transient offline blip shouldn't break active reading until next online check
    }
  }, [productId, useSignedApi]);

  useEffect(() => {
    if (!useSignedApi) return;
    void verifyOnlineSession();

    const interval = window.setInterval(() => {
      void verifyOnlineSession();
    }, 25_000);

    const onVisibility = () => {
      if (!document.hidden) {
        void verifyOnlineSession();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [useSignedApi, verifyOnlineSession, activeId]);

  async function toggleFullscreen() {
    if (!document.fullscreenElement) {
      await containerRef.current?.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  }

  return (
    <div
      ref={containerRef}
      className="flex h-screen w-full flex-col bg-white text-ink select-none"
      onContextMenu={(e) => e.preventDefault()}
    >
      <ContentProtection />
      <header className="z-40 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-black/10 bg-white px-3 sm:gap-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Link
            href="/dashboard"
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-black/15 bg-white px-2.5 py-1.5 text-xs font-bold text-ink transition hover:bg-black/5 sm:gap-1.5 sm:px-3"
          >
            <ArrowLeft className="size-3.5" />
            <span className="hidden sm:inline">ড্যাশবোর্ড</span>
          </Link>
          <div className="min-w-0">
            <h1 className="truncate py-0.5 font-display text-xs font-bold leading-snug text-ink sm:text-sm">
              {productTitle} — {activePdf.title}
            </h1>
            <p className="flex items-center gap-1 truncate text-[10px] text-black/50 sm:text-[11px]">
              <LockKeyhole className="size-3 shrink-0" /> সুরক্ষিত অনলাইন রিডিং (ডাউনলোড বন্ধ)
              {items.length > 1 ? ` · ${items.length}টি পিডিএফ` : ""}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? "সাধারণ ভিউ" : "ফুল স্ক্রিন"}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-black sm:px-3.5"
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="size-3.5" />
              <span className="hidden sm:inline">সাধারণ ভিউ</span>
            </>
          ) : (
            <>
              <Maximize2 className="size-3.5" />
              <span className="hidden sm:inline">ফুল স্ক্রিন</span>
            </>
          )}
        </button>
      </header>

      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        {items.length > 1 && (
          <aside className="shrink-0 border-b border-black/10 bg-[#faf9f5] p-2.5 md:w-64 md:overflow-y-auto md:border-b-0 md:border-r md:p-3">
            <p className="mb-2 hidden items-center gap-1.5 px-2 text-[11px] font-bold uppercase tracking-wider text-black/45 md:flex">
              <Layers className="size-3.5 text-brand" /> প্যাকেজের পিডিএফ ({items.length})
            </p>
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar md:flex-col">
              {items.map((item, idx) => {
                const selected = item.id === activePdf.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={cn(
                      "flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold transition md:w-full",
                      selected
                        ? "bg-ink text-white shadow-sm"
                        : "bg-white text-ink/75 hover:bg-black/5"
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-5 shrink-0 place-items-center rounded-md text-[10px] font-bold",
                        selected ? "bg-brand text-ink" : "bg-black/8 text-ink"
                      )}
                    >
                      {idx + 1}
                    </span>
                    <span className="truncate">{item.title}</span>
                    <FileText
                      className={cn(
                        "ml-auto hidden size-3.5 shrink-0 md:block",
                        selected ? "text-brand" : "text-black/30"
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </aside>
        )}

        <main className="relative min-h-0 flex-1 overflow-hidden">
          <CanvasPdfViewer
            url={activePdf.src}
            cacheKey={activePdf.cacheKey}
            userSeed={userSeed}
            watermarkText={watermarkText}
            enablePrivacyShield
          />
        </main>
      </div>
    </div>
  );
}
