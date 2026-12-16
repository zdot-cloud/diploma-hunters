"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Loader2, Languages } from "lucide-react";
import { LOCALE_COOKIE, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageToggle({
  locale,
  className,
  compact = false,
}: {
  locale: Locale;
  className?: string;
  compact?: boolean;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const next: Locale = locale === "bn" ? "en" : "bn";

  function toggle() {
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => router.refresh());
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={pending}
      aria-label={next === "bn" ? "বাংলায় দেখুন" : "Switch to English"}
      title={next === "bn" ? "বাংলায় দেখুন" : "Switch to English"}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-2 text-xs font-semibold text-black/60 transition hover:border-ink hover:text-ink disabled:opacity-60",
        compact && "border-0 bg-transparent px-2 py-1.5",
        className
      )}
    >
      {pending ? <Loader2 className="size-3.5 animate-spin" /> : <Languages className="size-3.5" />}
      {!compact && <span>{next === "bn" ? "বাংলা" : "English"}</span>}
    </button>
  );
}
