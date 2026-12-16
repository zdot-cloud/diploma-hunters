"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  HardDrive,
  Loader2,
  Maximize,
  ShieldAlert,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { readEncryptedPdf, saveEncryptedPdf } from "@/lib/encrypted-pdf-cache";

type PdfPageProxy = {
  getViewport: (opts: { scale: number }) => { width: number; height: number };
  render: (opts: {
    canvasContext: CanvasRenderingContext2D;
    viewport: { width: number; height: number };
    canvas?: HTMLCanvasElement;
  }) => { promise: Promise<void>; cancel: () => void };
};

type PdfDocProxy = {
  numPages: number;
  getPage: (pageNumber: number) => Promise<PdfPageProxy>;
  destroy?: () => Promise<void>;
  cleanup?: () => Promise<void>;
};

type PdfLoadingTask = {
  promise: Promise<unknown>;
  destroy?: () => Promise<void>;
};

async function safelyClosePdf(
  doc: PdfDocProxy | null,
  task: PdfLoadingTask | null
) {
  try {
    if (doc && typeof doc.destroy === "function") {
      await doc.destroy();
    } else if (task && typeof task.destroy === "function") {
      await task.destroy();
    } else if (doc && typeof doc.cleanup === "function") {
      await doc.cleanup();
    }
  } catch {
    // ignore cleanup errors
  }
}

function drawCanvasWatermark(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  text: string
) {
  ctx.save();
  const fontSize = Math.max(16, Math.round(width * 0.032));
  ctx.font = `700 ${fontSize}px sans-serif`;
  ctx.fillStyle = "rgba(15, 29, 46, 0.085)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const stepY = Math.max(180, Math.round(height / 4));
  for (let y = stepY * 0.5; y < height; y += stepY) {
    ctx.save();
    ctx.translate(width / 2, y);
    ctx.rotate(-0.38);
    ctx.fillText(`${text}   ·   ${text}`, 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

export function CanvasPdfViewer({
  url,
  cacheKey,
  userSeed = "guest",
  watermarkText = "Diploma Hunters",
  maxPages,
  compact = false,
  enablePrivacyShield = true,
}: {
  url: string;
  cacheKey?: string;
  userSeed?: string;
  watermarkText?: string;
  maxPages?: number;
  compact?: boolean;
  enablePrivacyShield?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const pdfDocRef = useRef<PdfDocProxy | null>(null);
  const loadingTaskRef = useRef<PdfLoadingTask | null>(null);
  const activeRenderRef = useRef<{ promise: Promise<void>; cancel: () => void } | null>(null);

  const [docId, setDocId] = useState(0);
  const [pageNum, setPageNum] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [containerWidth, setContainerWidth] = useState(0);
  const [loading, setLoading] = useState(true);
  const [rendering, setRendering] = useState(false);
  const [fromLocalVault, setFromLocalVault] = useState(false);
  const [privacyBlurred, setPrivacyBlurred] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Measure viewport width cleanly so resizing browser NEVER stretches or squishes the PDF
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    let rafId = 0;
    const measure = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const w = el.clientWidth;
        if (w > 0) {
          setContainerWidth((prev) => (Math.abs(prev - w) >= 6 ? w : prev));
        }
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  // Anti-screenshot & capture privacy curtain on window blur, tab switch, or PrintScreen
  useEffect(() => {
    if (!enablePrivacyShield) return;

    const hideScreen = () => setPrivacyBlurred(true);
    const onVisibility = () => {
      if (document.hidden) hideScreen();
    };
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (
        e.key === "PrintScreen" ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && ["s", "3", "4", "5"].includes(key))
      ) {
        hideScreen();
        try {
          void navigator.clipboard?.writeText("");
        } catch {
          // ignore
        }
      }
    };

    window.addEventListener("blur", hideScreen);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("keydown", onKey, { capture: true });
    window.addEventListener("keyup", onKey, { capture: true });

    return () => {
      window.removeEventListener("blur", hideScreen);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("keydown", onKey, { capture: true });
      window.removeEventListener("keyup", onKey, { capture: true });
    };
  }, [enablePrivacyShield]);

  // Load PDF: try AES-256-GCM encrypted IndexedDB first (0 Supabase bandwidth!), else fetch once & encrypt locally
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setPageNum(1);
    setTotalPages(0);
    setFromLocalVault(false);

    async function loadPdf() {
      try {
        if (activeRenderRef.current) {
          try {
            activeRenderRef.current.cancel();
            await activeRenderRef.current.promise.catch(() => {});
          } catch {
            // ignore
          }
          activeRenderRef.current = null;
        }

        if (pdfDocRef.current || loadingTaskRef.current) {
          const oldDoc = pdfDocRef.current;
          const oldTask = loadingTaskRef.current;
          pdfDocRef.current = null;
          loadingTaskRef.current = null;
          await safelyClosePdf(oldDoc, oldTask);
        }

        let pdfBytes: Uint8Array | null = null;
        const effectiveCacheKey = cacheKey ? `${cacheKey}::${userSeed}` : "";

        if (effectiveCacheKey) {
          pdfBytes = await readEncryptedPdf(effectiveCacheKey, userSeed);
          if (pdfBytes && !cancelled) {
            setFromLocalVault(true);
          }
        }

        if (!pdfBytes) {
          const res = await fetch(url, {
            credentials: "same-origin",
            cache: "no-store",
            headers: {
              "X-DH-Reader": "1",
            },
          });

          if (!res.ok) {
            let detail = "পিডিএফ লোড করা যায়নি। পেজ রিফ্রেশ করে আবার চেষ্টা করুন।";
            if (res.status === 401 || res.status === 403) {
              detail = "এই পিডিএফ দেখার অনুমতি নেই বা আপনার সেশন শেষ হয়ে গেছে।";
            } else if (res.status === 409) {
              detail = "এই পিডিএফ ফাইলটি এখনো আপলোড করা হয়নি।";
            }
            throw new Error(detail);
          }

          const buffer = await res.arrayBuffer();
          if (cancelled) return;

          pdfBytes = new Uint8Array(buffer);

          if (effectiveCacheKey) {
            // Encrypt and save copy in IndexedDB in background so next visits use 0 Supabase egress
            const copyForVault = buffer.slice(0);
            void saveEncryptedPdf(effectiveCacheKey, userSeed, copyForVault);
          }
        }

        if (cancelled) return;

        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const loadingTask = pdfjs.getDocument({
          data: pdfBytes,
          useSystemFonts: true,
        }) as unknown as PdfLoadingTask;
        loadingTaskRef.current = loadingTask;
        const doc = (await loadingTask.promise) as PdfDocProxy;

        if (cancelled) {
          await safelyClosePdf(doc, loadingTask);
          return;
        }

        pdfDocRef.current = doc;
        const limit = maxPages ? Math.min(doc.numPages, maxPages) : doc.numPages;
        setTotalPages(limit);
        setDocId((v) => v + 1);
        setLoading(false);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "পিডিএফ লোড করা যায়নি।");
          setLoading(false);
        }
      }
    }

    loadPdf();

    return () => {
      cancelled = true;
    };
  }, [url, cacheKey, userSeed, maxPages]);

  useEffect(() => {
    return () => {
      if (activeRenderRef.current) {
        try {
          activeRenderRef.current.cancel();
        } catch {
          // ignore
        }
      }
      const oldDoc = pdfDocRef.current;
      const oldTask = loadingTaskRef.current;
      pdfDocRef.current = null;
      loadingTaskRef.current = null;
      void safelyClosePdf(oldDoc, oldTask);
    };
  }, []);

  // Proportionally render current page to fit container width * zoom (never distorts on resize!)
  useEffect(() => {
    const doc = pdfDocRef.current;
    const canvas = canvasRef.current;
    if (!doc || !canvas || totalPages === 0 || loading) return;

    let cancelled = false;

    async function renderPage() {
      if (!doc || !canvas) return;
      setRendering(true);
      try {
        if (activeRenderRef.current) {
          try {
            activeRenderRef.current.cancel();
            await activeRenderRef.current.promise.catch(() => {});
          } catch {
            // ignore
          }
          activeRenderRef.current = null;
        }

        if (cancelled) return;
        const safePage = Math.min(Math.max(1, pageNum), totalPages);
        const page = await doc.getPage(safePage);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const availableWidth =
          containerWidth > 0
            ? Math.max(260, Math.min(containerWidth - (compact ? 28 : 48), compact ? 760 : 920))
            : compact
              ? 640
              : 820;
        const fitScale = availableWidth / baseViewport.width;
        const cssScale = fitScale * zoom;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        const cssWidth = Math.floor(baseViewport.width * cssScale);
        const cssHeight = Math.floor(baseViewport.height * cssScale);
        const renderViewport = page.getViewport({ scale: cssScale * dpr });

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = Math.floor(renderViewport.width);
        canvas.height = Math.floor(renderViewport.height);
        canvas.style.width = `${cssWidth}px`;
        canvas.style.height = `${cssHeight}px`;

        const renderTask = page.render({
          canvasContext: ctx,
          viewport: renderViewport,
          canvas,
        });
        activeRenderRef.current = renderTask;
        await renderTask.promise;

        if (!cancelled) {
          // Bake watermark directly into canvas pixels (cannot be removed via DOM inspection)
          drawCanvasWatermark(ctx, canvas.width, canvas.height, watermarkText);
        }

        if (activeRenderRef.current === renderTask) {
          activeRenderRef.current = null;
        }
      } catch {
        // ignore cancelled render
      } finally {
        if (!cancelled) setRendering(false);
      }
    }

    renderPage();

    return () => {
      cancelled = true;
    };
  }, [docId, pageNum, zoom, containerWidth, totalPages, loading, compact, watermarkText]);

  // Scroll to top when changing page
  useEffect(() => {
    viewportRef.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [pageNum, docId]);

  // Arrow key navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (loading || totalPages <= 1) return;
      if (e.key === "ArrowRight") {
        setPageNum((p) => Math.min(totalPages, p + 1));
      } else if (e.key === "ArrowLeft") {
        setPageNum((p) => Math.max(1, p - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [loading, totalPages]);

  return (
    <div
      className="relative flex h-full w-full flex-col bg-[#eef0f4] select-none"
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* Controls Bar (Zero download or print controls) */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-black/10 bg-white px-2.5 py-2 text-xs sm:gap-2 sm:px-3">
        <div className="flex items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            disabled={pageNum <= 1 || loading}
            onClick={() => setPageNum((p) => Math.max(1, p - 1))}
            className="inline-flex h-8 items-center gap-0.5 rounded-lg border border-black/15 bg-white px-2 font-semibold text-ink transition hover:bg-black/5 disabled:opacity-40 sm:gap-1 sm:px-2.5"
          >
            <ChevronLeft className="size-4" />
            <span className="hidden sm:inline">আগের পেজ</span>
            <span className="sm:hidden">আগের</span>
          </button>
          <span className="min-w-[54px] text-center font-bold text-ink sm:min-w-[74px]">
            {totalPages > 0 ? `${pageNum} / ${totalPages}` : "—"}
          </span>
          <button
            type="button"
            disabled={pageNum >= totalPages || loading}
            onClick={() => setPageNum((p) => Math.min(totalPages, p + 1))}
            className="inline-flex h-8 items-center gap-0.5 rounded-lg border border-black/15 bg-white px-2 font-semibold text-ink transition hover:bg-black/5 disabled:opacity-40 sm:gap-1 sm:px-2.5"
          >
            <span className="hidden sm:inline">পরের পেজ</span>
            <span className="sm:hidden">পরের</span>
            <ChevronRight className="size-4" />
          </button>
        </div>

        <div className="flex items-center gap-1 sm:gap-1.5">
          {fromLocalVault && !loading && (
            <span
              title="এনক্রিপ্টেড লোকাল ক্যাশ থেকে লোড হয়েছে"
              className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-[10px] font-bold text-green-700 sm:px-2.5"
            >
              <HardDrive className="size-3" /> <span className="hidden xs:inline sm:inline">লোকাল ক্যাশ</span>
            </span>
          )}
          <button
            type="button"
            disabled={zoom <= 0.65 || loading}
            onClick={() => setZoom((z) => Math.max(0.65, Number((z - 0.15).toFixed(2))))}
            aria-label="Zoom out"
            className="grid size-8 place-items-center rounded-lg border border-black/15 bg-white text-ink transition hover:bg-black/5 disabled:opacity-40"
          >
            <ZoomOut className="size-4" />
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => setZoom(1)}
            title="স্ক্রিন ফিট করুন"
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-black/15 bg-white px-2 text-[11px] font-bold text-ink transition hover:bg-black/5 disabled:opacity-40"
          >
            <Maximize className="size-3" /> {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            disabled={zoom >= 2.0 || loading}
            onClick={() => setZoom((z) => Math.min(2.0, Number((z + 0.15).toFixed(2))))}
            aria-label="Zoom in"
            className="grid size-8 place-items-center rounded-lg border border-black/15 bg-white text-ink transition hover:bg-black/5 disabled:opacity-40"
          >
            <ZoomIn className="size-4" />
          </button>
        </div>
      </div>

      {/* Protected Canvas Viewport */}
      <div ref={viewportRef} className="relative flex-1 overflow-auto p-3 sm:p-5">
        {loading && (
          <div className="flex h-64 flex-col items-center justify-center gap-2 text-sm text-black/55">
            <Loader2 className="size-6 animate-spin text-ink" />
            <span>সুরক্ষিত পিডিএফ লোড হচ্ছে…</span>
          </div>
        )}

        {error && !loading && (
          <div className="mx-auto my-10 flex max-w-md items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <AlertCircle className="mt-0.5 size-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Keep canvas mounted cleanly with exact proportional dimensions (no max-w-full aspect distortion) */}
        <div
          className={
            loading || error
              ? "hidden"
              : "relative mx-auto w-fit overflow-hidden rounded-xl bg-white shadow-lift"
          }
        >
          <canvas
            ref={canvasRef}
            className="pointer-events-none block select-none"
            draggable={false}
          />
          {/* Transparent anti-long-press shield: blocks mobile Save Image / Download Image menu on Android & iOS */}
          <div
            aria-hidden="true"
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            className="absolute inset-0 z-10 select-none bg-transparent"
            style={{ WebkitTouchCallout: "none" }}
          />
          {rendering && (
            <div className="absolute right-3 top-3 rounded-full bg-white/90 p-1.5 shadow">
              <Loader2 className="size-4 animate-spin text-ink" />
            </div>
          )}
        </div>
      </div>

      {/* Anti-Screenshot / Capture Privacy Curtain */}
      {privacyBlurred && enablePrivacyShield && (
        <div
          onClick={() => setPrivacyBlurred(false)}
          className="absolute inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-[#0f1d2e]/95 px-6 text-center text-white backdrop-blur-xl"
        >
          <span className="grid size-14 place-items-center rounded-2xl bg-brand/20 text-brand">
            <ShieldAlert className="size-7" />
          </span>
          <h3 className="mt-4 font-display text-xl font-bold">
            নিরাপত্তার কারণে স্ক্রিন সুরক্ষিত রাখা হয়েছে
          </h3>
          <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/70">
            স্ক্রিনশট, স্ক্রিন রেকর্ডিং ও শেয়ারিং বন্ধ রাখতে উইন্ডো পরিবর্তনের সাথে সাথে পিডিএফ
            লুকিয়ে দেওয়া হয়।
          </p>
          <button
            type="button"
            onClick={() => setPrivacyBlurred(false)}
            className="mt-5 rounded-full bg-brand px-6 py-2.5 text-xs font-bold text-ink shadow-sm transition hover:bg-brand/90"
          >
            পড়া চালিয়ে যেতে ক্লিক করুন
          </button>
        </div>
      )}
    </div>
  );
}
