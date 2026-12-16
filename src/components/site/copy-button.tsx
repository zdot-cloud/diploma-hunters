"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { Locale } from "@/lib/i18n";

const copyLabels = {
  bn: { copy: "কপি", copied: "কপি হয়েছে", aria: "কপি করুন" },
  en: { copy: "Copy", copied: "Copied", aria: "Copy" },
};

export function CopyButton({
  value,
  label,
  locale = "bn",
}: {
  value: string;
  label?: string;
  locale?: Locale;
}) {
  const [copied, setCopied] = useState(false);
  const c = copyLabels[locale];

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-black/60 transition hover:border-black/25 hover:text-ink"
      aria-label={`${c.aria} ${label ?? ""}`.trim()}
    >
      {copied ? <Check className="size-3 text-green-600" /> : <Copy className="size-3" />}
      {copied ? c.copied : c.copy}
    </button>
  );
}
