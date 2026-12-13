"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  EyeOff,
  Loader2,
  Lock,
  Maximize2,
  Minimize2,
  MonitorOff,
  ShieldCheck,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { assetUrl } from "@/lib/assetPath";
import { BookProduct } from "@/types/store";
import { CustomSelect } from "./CustomSelect";

type PaperTheme = "light" | "sepia" | "dark";

const PAPER_PALETTE: Record<
  PaperTheme,
  {
    bg: string;
    heading: string;
    sub: string;
    body: string;
    muted: string;
    divider: string;
    boxBg: string;
    boxBorder: string;
    watermark: string;
  }
> = {
  light: {
    bg: "#FFFFFF",
    heading: "#0B1628",
    sub: "#B45309",
    body: "#1E293B",
    muted: "#64748B",
    divider: "#E2E8F0",
    boxBg: "#FFFBEB",
    boxBorder: "#F5A623",
    watermark: "rgba(11, 22, 40, 0.065)",
  },
  sepia: {
    bg: "#FBF5E6",
    heading: "#2C1E0F",
    sub: "#9A5B08",
    body: "#3B2F21",
    muted: "#7A6852",
    divider: "#E6DAC0",
    boxBg: "#F4E9CE",
    boxBorder: "#D99216",
    watermark: "rgba(44, 30, 15, 0.065)",
  },
  dark: {
    bg: "#0D1A2D",
    heading: "#F8FAFC",
    sub: "#F5A623",
    body: "#E2E8F0",
    muted: "#94A3B8",
    divider: "#1E304C",
    boxBg: "#142642",
    boxBorder: "#F5A623",
    watermark: "rgba(245, 166, 35, 0.09)",
  },
};

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let currentLine = "";

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

function drawBakedWatermark(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  label: string,
  color: string
) {
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.rotate(-Math.PI / 5);
  ctx.textAlign = "center";
  ctx.font = '700 15px "Hind Siliguri", sans-serif';
  ctx.fillStyle = color;

  for (let row = -height; row <= height; row += 195) {
    ctx.fillText(label, 0, row);
    ctx.fillText("Diploma Hunters • No Share / No Download", 40, row + 36);
  }
  ctx.restore();
}

export function ProtectedPdfReader({ book }: { book: BookProduct }) {
  const {
    user,
    sessionLockedByOtherDevice,
    simulateOtherDeviceLogin,
    reclaimCurrentDeviceSession,
  } = useStore();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pdfDocRef = useRef<any>(null);

  const [hasRealPdf, setHasRealPdf] = useState(false);
  const [pdfPageCount, setPdfPageCount] = useState(book.pages.length);
  const [loadingPdf, setLoadingPdf] = useState(Boolean(book.hasUploadedPdf));

  const [pageIndex, setPageIndex] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [paperTheme, setPaperTheme] = useState<PaperTheme>("sepia");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isBlurred, setIsBlurred] = useState(false);

  const totalRenderablePages = hasRealPdf ? pdfPageCount : book.pages.length;
  const safeIndex = Math.min(pageIndex, Math.max(0, totalRenderablePages - 1));

  // Load real uploaded PDF from local backend API (/api/files/pdf/[bookId]) — works on PC & Mobile, NEVER redirects to Google Drive!
  useEffect(() => {
    let cancelled = false;

    async function initRealPdf() {
      if (!book.hasUploadedPdf) {
        pdfDocRef.current = null;
        setHasRealPdf(false);
        setPdfPageCount(book.pages.length);
        setLoadingPdf(false);
        return;
      }

      try {
        setLoadingPdf(true);
        const res = await fetch(`/api/files/pdf/${book.id}`, {
          cache: "no-store",
        });
        if (!res.ok || cancelled) {
          pdfDocRef.current = null;
          setHasRealPdf(false);
          setPdfPageCount(book.pages.length);
          if (!cancelled) setLoadingPdf(false);
          return;
        }
        const buffer = await res.arrayBuffer();
        if (cancelled) return;

        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = assetUrl("/pdf.worker.min.mjs");
        const loadingTask = pdfjs.getDocument({
          data: new Uint8Array(buffer),
        });
        const doc = await loadingTask.promise;
        if (cancelled) return;
        pdfDocRef.current = doc;
        setHasRealPdf(true);
        setPdfPageCount(doc.numPages);
        setPageIndex(0);
      } catch {
        pdfDocRef.current = null;
        setHasRealPdf(false);
        setPdfPageCount(book.pages.length);
      } finally {
        if (!cancelled) setLoadingPdf(false);
      }
    }

    void initRealPdf();
    return () => {
      cancelled = true;
    };
  }, [book.id, book.hasUploadedPdf, book.pages.length]);

  // Silent blur on focus loss / tab switch
  useEffect(() => {
    const handleBlur = () => setIsBlurred(true);
    const handleFocus = () => setIsBlurred(false);
    const handleVisibility = () => setIsBlurred(document.hidden);

    window.addEventListener("blur", handleBlur);
    window.addEventListener("focus", handleFocus);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen refusal
    }
  };

  // Render either real PDF page (via pdfjs-dist) OR built-in Bengali notes onto HTML5 Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || loadingPdf) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const watermarkLabel = `${user?.fullName || "Diploma Student"} • ${user?.phone || "017XX-XXXXXX"} • ${user?.department || "BTEB"}`;
    const palette = PAPER_PALETTE[paperTheme];

    if (hasRealPdf && pdfDocRef.current) {
      let renderCancelled = false;

      async function renderRealPdfPage() {
        try {
          const page = await pdfDocRef.current.getPage(safeIndex + 1);
          if (renderCancelled || !canvas || !ctx) return;

          const baseViewport = page.getViewport({ scale: 1 });
          const targetWidth = 760;
          const scale = targetWidth / baseViewport.width;
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const viewport = page.getViewport({ scale: scale * dpr });

          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);

          await page.render({
            canvasContext: ctx,
            viewport,
          }).promise;

          if (renderCancelled) return;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          drawBakedWatermark(
            ctx,
            viewport.width / dpr,
            viewport.height / dpr,
            watermarkLabel,
            "rgba(11, 22, 40, 0.08)"
          );
        } catch {
          // Ignore interrupted canvas render
        }
      }

      void renderRealPdfPage();
      return () => {
        renderCancelled = true;
      };
    }

    // Fallback: Built-in high-DPI Bengali Canvas page
    const currentPage = book.pages[safeIndex];
    if (!currentPage) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 760;
    const height = 980;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.fillStyle = palette.bg;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#F5A623";
    ctx.fillRect(0, 0, width, 8);

    ctx.fillStyle = palette.muted;
    ctx.font = '600 13px "Hind Siliguri", sans-serif';
    ctx.fillText(
      `Diploma Hunters (@Diplomahunters)  •  ${book.shortTitle}`,
      52,
      44
    );
    ctx.textAlign = "right";
    ctx.fillText(
      `পৃষ্ঠা ${currentPage.pageNumber} / ${book.totalPages}`,
      width - 52,
      44
    );
    ctx.textAlign = "left";

    ctx.strokeStyle = palette.divider;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(52, 60);
    ctx.lineTo(width - 52, 60);
    ctx.stroke();

    ctx.fillStyle = palette.sub;
    ctx.font = '700 15px "Hind Siliguri", sans-serif';
    ctx.fillText(currentPage.subheading, 52, 98);

    ctx.fillStyle = palette.heading;
    ctx.font = '700 26px "Baloo Da 2", "Hind Siliguri", sans-serif';
    const headingLines = wrapTextLines(ctx, currentPage.heading, width - 104);
    let y = 138;
    for (const hLine of headingLines) {
      ctx.fillText(hLine, 52, y);
      y += 38;
    }

    y += 18;
    ctx.font = '500 18px "Hind Siliguri", sans-serif';
    ctx.fillStyle = palette.body;
    for (const rawLine of currentPage.lines) {
      const wrapped = wrapTextLines(ctx, rawLine, width - 104);
      for (const line of wrapped) {
        ctx.fillText(line, 52, y);
        y += 32;
      }
      y += 10;
    }

    if (currentPage.highlightBox) {
      const boxTop = Math.max(y + 18, 690);
      ctx.fillStyle = palette.boxBg;
      ctx.strokeStyle = palette.boxBorder;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(52, boxTop, width - 104, 118, 14);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = palette.sub;
      ctx.font = '700 15px "Hind Siliguri", sans-serif';
      ctx.fillText(currentPage.highlightBox.title, 74, boxTop + 38);

      ctx.fillStyle = palette.heading;
      ctx.font = '700 19px "Hind Siliguri", sans-serif';
      const boxLines = wrapTextLines(
        ctx,
        currentPage.highlightBox.formula,
        width - 148
      );
      let fy = boxTop + 74;
      for (const bl of boxLines) {
        ctx.fillText(bl, 74, fy);
        fy += 28;
      }
    }

    ctx.fillStyle = palette.muted;
    ctx.font = '500 12px "Hind Siliguri", sans-serif';
    ctx.fillText(
      "Diploma Hunters (@Diplomahunters) • শুধুমাত্র অনুমোদিত শিক্ষার্থীর জন্য",
      52,
      height - 30
    );

    drawBakedWatermark(ctx, width, height, watermarkLabel, palette.watermark);
  }, [
    book.pages,
    book.shortTitle,
    book.totalPages,
    hasRealPdf,
    loadingPdf,
    paperTheme,
    safeIndex,
    user,
  ]);

  if (sessionLockedByOtherDevice) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-red-200 bg-white p-6 text-center text-[#0B1628]">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
          <MonitorOff className="h-6 w-6" />
        </div>
        <h3 className="font-heading mt-3 text-xl font-bold">
          অন্য ডিভাইসে লগইন পাওয়া গেছে
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          একই সময়ে শুধু একটি ডিভাইস থেকে পড়া যাবে।
        </p>
        <button
          type="button"
          onClick={reclaimCurrentDeviceSession}
          className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B1628] px-5 text-sm font-bold text-[#F5A623]"
        >
          <ShieldCheck className="h-4 w-4" />
          <span>এই ডিভাইসে চালু করুন</span>
        </button>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="protected-reader relative rounded-2xl border border-white/15 bg-[#0B1628] p-2.5 text-white shadow-xl sm:p-4"
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#14233C] px-3 py-2.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5A623]/15 px-2.5 py-1 text-xs font-bold text-[#F5A623]">
            <Lock className="h-3.5 w-3.5" />
            ইন-ব্রাউজার রিডার
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {!hasRealPdf && (
            <div className="flex items-center rounded-lg border border-white/15 bg-[#0B1628] p-0.5 text-[11px] font-bold">
              {(
                [
                  { id: "light", label: "সাদা" },
                  { id: "sepia", label: "সেপিয়া" },
                  { id: "dark", label: "ডার্ক" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setPaperTheme(t.id)}
                  className={`min-h-[32px] rounded-md px-2.5 ${
                    paperTheme === t.id
                      ? "bg-[#F5A623] text-[#0B1628]"
                      : "text-slate-300"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center rounded-lg border border-white/15 bg-[#0B1628] p-0.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(80, z - 10))}
              className="flex h-8 w-8 items-center justify-center text-slate-200"
              aria-label="জুম আউট"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="px-1.5 text-xs font-bold">{zoom}%</span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(140, z + 10))}
              className="flex h-8 w-8 items-center justify-center text-slate-200"
              aria-label="জুম ইন"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0B1628] text-slate-200"
            aria-label="ফুলস্ক্রিন"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4 text-[#F5A623]" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={simulateOtherDeviceLogin}
            className="hidden min-h-[36px] rounded-lg border border-red-400/30 bg-red-500/15 px-2.5 text-xs font-semibold text-red-200 sm:inline-flex sm:items-center"
          >
            ডিভাইস লক টেস্ট
          </button>
        </div>
      </div>

      {/* Swipeable Canvas Viewport — 100% Native In-Browser, ZERO Google Drive redirect */}
      <div
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const delta = endX - touchStartX.current;
          if (delta < -50 && safeIndex < totalRenderablePages - 1) {
            setPageIndex((p) => Math.min(totalRenderablePages - 1, p + 1));
          } else if (delta > 50 && safeIndex > 0) {
            setPageIndex((p) => Math.max(0, p - 1));
          }
          touchStartX.current = null;
        }}
        className="relative mt-3 flex min-h-[420px] items-center justify-center overflow-auto rounded-xl bg-[#060D18] p-2 sm:p-5"
      >
        {isBlurred && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center rounded-xl bg-[#0B1628]/95 p-6 text-center">
            <EyeOff className="h-9 w-9 text-[#F5A623]" />
            <p className="mt-2 text-sm font-bold text-white">
              স্ক্রিন আড়াল করা হয়েছে
            </p>
          </div>
        )}

        {loadingPdf ? (
          <div className="flex flex-col items-center gap-2 py-16 text-sm text-slate-300">
            <Loader2 className="h-7 w-7 animate-spin text-[#F5A623]" />
            <span>PDF লোড হচ্ছে...</span>
          </div>
        ) : (
          <div
            style={{ width: `${Math.round((760 * zoom) / 100)}px` }}
            className="max-w-full"
          >
            <canvas
              ref={canvasRef}
              className={`h-auto w-full rounded-xl shadow-lg ${
                hasRealPdf && paperTheme === "dark" ? "invert hue-rotate-180" : ""
              }`}
            />
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#14233C] px-3 py-2.5">
        <button
          type="button"
          disabled={safeIndex === 0}
          onClick={() => setPageIndex((p) => Math.max(0, p - 1))}
          className="inline-flex min-h-[42px] items-center gap-1 rounded-lg bg-white/10 px-3.5 text-xs font-bold text-white disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>আগের পেজ</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
          <div className="w-24">
            <CustomSelect
              value={String(safeIndex)}
              onChange={(val) => setPageIndex(Number(val))}
              options={Array.from({ length: totalRenderablePages }, (_, idx) => ({
                value: String(idx),
                label: `পেজ ${idx + 1}`,
              }))}
              theme="dark"
              compact
              ariaLabel="পেজ নির্বাচন করুন"
            />
          </div>
          <span className="text-slate-400">
            / {hasRealPdf ? pdfPageCount : book.totalPages}
          </span>
        </div>

        <button
          type="button"
          disabled={safeIndex >= totalRenderablePages - 1}
          onClick={() =>
            setPageIndex((p) => Math.min(totalRenderablePages - 1, p + 1))
          }
          className="inline-flex min-h-[42px] items-center gap-1 rounded-lg bg-[#F5A623] px-3.5 text-xs font-bold text-[#0B1628] disabled:opacity-40"
        >
          <span>পরের পেজ</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
