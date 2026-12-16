import { cn } from "@/lib/utils";

export function PoweredByZdots({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-full py-3 text-center text-xs",
        tone === "dark"
          ? "border-t border-white/10 text-white/55"
          : "border-t border-black/8 text-black/50",
        className
      )}
    >
      Powered by{" "}
      <a
        href="https://zdots.net"
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "font-bold underline-offset-4 transition hover:underline",
          tone === "dark" ? "text-brand" : "text-ink"
        )}
      >
        ZDOTS
      </a>
    </div>
  );
}
