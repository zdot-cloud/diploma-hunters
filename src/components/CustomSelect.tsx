"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: readonly (string | SelectOption)[];
  placeholder?: string;
  theme?: "light" | "dark";
  compact?: boolean;
  ariaLabel?: string;
}

export function CustomSelect({
  value,
  onChange,
  options,
  placeholder = "বাছাই করুন",
  theme = "light",
  compact = false,
  ariaLabel,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const normalized: SelectOption[] = options.map((opt) =>
    typeof opt === "string" ? { value: opt, label: opt } : opt
  );
  const selected = normalized.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  const isDark = theme === "dark";

  return (
    <div ref={rootRef} className="relative w-full">
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full items-center justify-between gap-2 text-left outline-none ${
          compact
            ? "min-h-[36px] rounded-lg px-2.5 text-xs font-bold"
            : "min-h-[44px] rounded-xl px-3.5 text-sm font-medium"
        } ${
          isDark
            ? "border border-white/15 bg-[#0B1628] text-white"
            : open
            ? "border border-[#0B1628] bg-white text-[#0B1628]"
            : "border border-slate-300 bg-white text-[#0B1628]"
        }`}
      >
        <span className="truncate">{selected?.label ?? placeholder}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 ${
            isDark ? "text-[#F5A623]" : "text-slate-500"
          } ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className={`absolute left-0 z-50 mt-1.5 max-h-64 w-full overflow-y-auto rounded-xl p-1.5 shadow-xl ${
            isDark
              ? "bottom-full mb-1.5 mt-0 border border-amber-400/30 bg-[#0B1628] text-white"
              : "border border-slate-200 bg-white text-[#0B1628]"
          }`}
        >
          {normalized.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg text-left ${
                    compact
                      ? "min-h-[36px] px-2.5 text-xs"
                      : "min-h-[42px] px-3 text-sm"
                  } ${
                    isDark
                      ? isSelected
                        ? "bg-[#14233C] font-bold text-[#F5A623]"
                        : "text-slate-200"
                      : isSelected
                      ? "bg-amber-50 font-bold text-[#0B1628]"
                      : "text-slate-700"
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && (
                    <Check
                      className={`h-4 w-4 shrink-0 ${
                        isDark ? "text-[#F5A623]" : "text-[#C97F0A]"
                      }`}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
