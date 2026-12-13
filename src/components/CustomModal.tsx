"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, X } from "lucide-react";

interface CustomModalProps {
  open: boolean;
  title: string;
  description?: string;
  variant?: "default" | "danger" | "success";
  confirmLabel?: string;
  cancelLabel?: string;
  showCancel?: boolean;
  inputPlaceholder?: string;
  initialInputValue?: string;
  onConfirm: (inputValue?: string) => void;
  onClose: () => void;
}

export function CustomModal({
  open,
  title,
  description,
  variant = "default",
  confirmLabel = "নিশ্চিত করুন",
  cancelLabel = "বাতিল",
  showCancel = true,
  inputPlaceholder,
  initialInputValue = "",
  onConfirm,
  onClose,
}: CustomModalProps) {
  const [inputValue, setInputValue] = useState(initialInputValue);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1628]/70 px-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {variant === "danger" && (
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600">
                <AlertTriangle className="h-5 w-5" />
              </span>
            )}
            {variant === "success" && (
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="h-5 w-5" />
              </span>
            )}
            <h3 className="font-heading text-lg font-bold text-[#0B1628]">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400"
            aria-label="বন্ধ করুন"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {description && (
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            {description}
          </p>
        )}

        {inputPlaceholder !== undefined && (
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={inputPlaceholder}
            className="mt-3.5 min-h-[44px] w-full rounded-xl border border-slate-300 px-3.5 text-sm text-[#0B1628] outline-none focus:border-[#0B1628]"
          />
        )}

        <div className="mt-5 flex justify-end gap-2.5">
          {showCancel && (
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] rounded-xl border border-slate-300 bg-white px-4 text-xs font-bold text-slate-700"
            >
              {cancelLabel}
            </button>
          )}
          <button
            type="button"
            onClick={() => onConfirm(inputPlaceholder !== undefined ? inputValue : undefined)}
            className={`min-h-[42px] rounded-xl px-4 text-xs font-bold ${
              variant === "danger"
                ? "bg-red-600 text-white"
                : variant === "success"
                ? "bg-emerald-600 text-white"
                : "bg-[#0B1628] text-[#F5A623]"
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
