import { cn } from "@/lib/utils";

export function Logo({
  className,
  tone = "dark",
  compact = false,
}: {
  className?: string;
  tone?: "dark" | "light";
  compact?: boolean;
}) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2 sm:gap-2.5", className)}>
      <span
        className={cn(
          "relative block size-9 shrink-0 overflow-hidden rounded-full ring-2 shadow-sm sm:size-10",
          tone === "light" ? "ring-brand/80 bg-white" : "ring-brand bg-white"
        )}
      >
        <img
          src="/diploma-hunters-logo.jpg"
          alt="Diploma Hunters"
          className="size-full scale-[1.08] object-cover"
        />
      </span>
      {!compact && (
        <span
          className={cn(
            "whitespace-nowrap font-display text-[15px] font-bold leading-none tracking-[-0.03em] sm:text-[17px]",
            tone === "light" ? "text-white" : "text-ink"
          )}
        >
          Diploma<span className="text-brand">Hunters</span>
        </span>
      )}
    </span>
  );
}
