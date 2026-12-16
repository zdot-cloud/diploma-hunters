import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";
import type { OrderStatus } from "@/lib/types";

const labels: Record<Locale, Record<OrderStatus, string>> = {
  bn: { pending: "অপেক্ষমাণ", approved: "অনুমোদিত", rejected: "বাতিল" },
  en: { pending: "pending", approved: "approved", rejected: "rejected" },
};

export function OrderStatusBadge({ status, locale = "bn" }: { status: OrderStatus; locale?: Locale }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em]",
        status === "pending" && "bg-amber-100 text-amber-800",
        status === "approved" && "bg-green-100 text-green-800",
        status === "rejected" && "bg-red-100 text-red-700"
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          status === "pending" && "bg-amber-500",
          status === "approved" && "bg-green-600",
          status === "rejected" && "bg-red-500"
        )}
      />
      {labels[locale][status]}
    </span>
  );
}
