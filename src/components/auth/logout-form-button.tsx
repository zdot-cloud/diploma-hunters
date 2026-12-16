"use client";

import { clearEncryptedPdfCache } from "@/lib/encrypted-pdf-cache";

export function LogoutFormButton({
  action,
  label = "লগ আউট করুন",
  className = "mt-4 inline-flex h-10 items-center justify-center rounded-xl border border-red-200 bg-red-50 px-4 text-xs font-semibold text-red-700 hover:bg-red-100",
}: {
  action: () => Promise<void>;
  label?: string;
  className?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={() => {
        void clearEncryptedPdfCache();
      }}
    >
      <button type="submit" className={className}>
        {label}
      </button>
    </form>
  );
}
