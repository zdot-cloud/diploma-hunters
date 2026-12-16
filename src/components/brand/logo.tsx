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
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "relative block size-10 shrink-0 overflow-hidden rounded-full ring-2 shadow-sm",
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
            "font-display text-[17px] font-bold leading-none tracking-[-0.03em]",
            tone === "light" ? "text-white" : "text-ink"
          )}
        >
          Diploma<span className="text-brand">Hunters</span>
        </span>
      )}
    </span>
  );
}
