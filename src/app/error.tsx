"use client";

import { AlertTriangle, RotateCw } from "lucide-react";
import { PoweredByZdots } from "@/components/site/powered-by-zdots";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="grid flex-1 place-items-center px-5 py-10">
        <div className="w-full max-w-md rounded-3xl border border-black/10 bg-white p-7 text-center shadow-soft">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-red-50 text-red-600">
            <AlertTriangle className="size-7" />
          </span>
          <h1 className="mt-5 font-display text-2xl font-bold text-ink">
            কিছু একটা সমস্যা হয়েছে
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-black/55">
            অনুগ্রহ করে আবার চেষ্টা করুন। সমস্যা চলতে থাকলে WhatsApp সাপোর্ট (@diplomahunters.byshad)-এ যোগাযোগ করুন।
          </p>
          {error.digest && (
            <p className="mt-2 font-mono text-[10px] text-black/30">Ref: {error.digest}</p>
          )}
          <button
            onClick={reset}
            className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-ink px-5 text-sm font-semibold text-white hover:bg-black"
          >
            <RotateCw className="size-4" /> আবার চেষ্টা করুন
          </button>
        </div>
      </div>
      <PoweredByZdots />
    </div>
  );
}
