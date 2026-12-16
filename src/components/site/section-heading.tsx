import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { RESULT_URL } from "@/lib/constants";

export function CheckResultLink({
  className,
  label = "Check Result",
  variant = "solid",
}: {
  className?: string;
  label?: string;
  variant?: "solid" | "outline" | "ghost";
}) {
  return (
    <a
      href={RESULT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
        variant === "solid" &&
          "bg-brand text-ink shadow-[0_1px_0_rgba(0,0,0,0.08)] hover:bg-[#ffe14d] hover:shadow-md",
        variant === "outline" &&
          "border border-white/25 bg-white/5 text-white hover:border-brand hover:text-brand",
        variant === "ghost" && "border border-black/15 text-ink hover:border-ink hover:bg-ink hover:text-white",
        className
      )}
    >
      {label}
      <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = "left",
  tone = "dark",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  action?: { href: string; label: string };
  align?: "left" | "center";
  tone?: "dark" | "light";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5 md:flex-row md:items-end md:justify-between",
        align === "center" && "md:flex-col md:items-center md:text-center"
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && (
          <span
            className={cn(
              "mb-3 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em]",
              tone === "light" ? "text-brand" : "text-black/45"
            )}
          >
            <span className="h-px w-6 bg-current" />
            {eyebrow}
          </span>
        )}
        <h2
          className={cn(
            "text-balance font-display text-3xl font-bold leading-[1.05] sm:text-4xl md:text-[2.75rem]",
            tone === "light" ? "text-white" : "text-ink"
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "mt-3 max-w-xl text-pretty text-[15px] leading-relaxed",
              align === "center" && "mx-auto",
              tone === "light" ? "text-white/65" : "text-black/55"
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && (
        <Link
          href={action.href}
          className={cn(
            "group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold",
            tone === "light" ? "text-white hover:text-brand" : "text-ink hover:text-black/60"
          )}
        >
          {action.label}
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
