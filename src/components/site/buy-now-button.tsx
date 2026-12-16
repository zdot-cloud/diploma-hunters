"use client";

import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import { beginCheckoutAction } from "@/app/actions/orders";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function SubmitBtn({
  label,
  size,
  variant,
  className,
}: {
  label: string;
  size: "sm" | "default" | "lg";
  variant: "default" | "brand" | "outline";
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      size={size}
      disabled={pending}
      className={cn(
        "rounded-full font-semibold",
        variant === "brand" && "bg-brand text-ink hover:bg-[#ffe14d]",
        variant === "outline" && "border border-black/15 bg-transparent text-ink hover:bg-ink hover:text-white",
        variant === "default" && "bg-ink text-white hover:bg-ink/90",
        className
      )}
    >
      {pending && <Loader2 className="mr-1.5 size-4 animate-spin" />}
      {pending ? "অপেক্ষা করুন…" : label}
    </Button>
  );
}

export function BuyNowButton({
  slug,
  className,
  label = "কিনুন",
  size = "default",
  variant = "default",
}: {
  slug: string;
  className?: string;
  label?: string;
  size?: "sm" | "default" | "lg";
  variant?: "default" | "brand" | "outline";
}) {
  return (
    <form
      action={beginCheckoutAction}
      className={className?.includes("w-full") ? "w-full" : "inline-block"}
    >
      <input type="hidden" name="slug" value={slug} />
      <SubmitBtn label={label} size={size} variant={variant} className={className} />
    </form>
  );
}
