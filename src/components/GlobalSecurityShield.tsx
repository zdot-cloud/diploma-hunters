"use client";

import { useEffect, useState } from "react";

export function GlobalSecurityShield() {
  const [screenShieldActive, setScreenShieldActive] = useState(false);

  useEffect(() => {
    const isEditable = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
    };

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const handleCopyOrCut = (e: ClipboardEvent) => {
      if (
        e.target instanceof HTMLElement &&
        e.target.dataset.allowCopy === "true"
      ) {
        return;
      }
      e.preventDefault();
    };

    const handleSelectStart = (e: Event) => {
      if (isEditable(e.target)) return;
      e.preventDefault();
    };

    const handleDragStart = (e: DragEvent) => {
      e.preventDefault();
    };

    const triggerSilentBlackout = () => {
      setScreenShieldActive(true);
      try {
        navigator.clipboard?.writeText("");
      } catch {
        // Ignore clipboard permission errors
      }
      setTimeout(() => setScreenShieldActive(false), 900);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();

      if (e.key === "PrintScreen") {
        e.preventDefault();
        triggerSilentBlackout();
        return;
      }

      // Block Win+Shift+S / Cmd+Shift+3/4/5 screenshot combos silently
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && ["s", "3", "4", "5"].includes(key)) {
        e.preventDefault();
        triggerSilentBlackout();
        return;
      }

      // Block Save, Print, View Source, Select All, Copy (outside form inputs)
      if ((e.ctrlKey || e.metaKey) && ["s", "p", "u"].includes(key)) {
        e.preventDefault();
        return;
      }

      if (
        (e.ctrlKey || e.metaKey) &&
        ["c", "x", "a"].includes(key) &&
        !isEditable(e.target)
      ) {
        e.preventDefault();
        return;
      }

      // Block DevTools shortcuts silently
      if (
        e.key === "F12" ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && ["i", "j", "c", "k"].includes(key))
      ) {
        e.preventDefault();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === "PrintScreen") {
        triggerSilentBlackout();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("copy", handleCopyOrCut);
    document.addEventListener("cut", handleCopyOrCut);
    document.addEventListener("selectstart", handleSelectStart);
    document.addEventListener("dragstart", handleDragStart);
    window.addEventListener("keydown", handleKeyDown, { capture: true });
    window.addEventListener("keyup", handleKeyUp, { capture: true });

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("copy", handleCopyOrCut);
      document.removeEventListener("cut", handleCopyOrCut);
      document.removeEventListener("selectstart", handleSelectStart);
      document.removeEventListener("dragstart", handleDragStart);
      window.removeEventListener("keydown", handleKeyDown, { capture: true });
      window.removeEventListener("keyup", handleKeyUp, { capture: true });
    };
  }, []);

  if (!screenShieldActive) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[9999] bg-[#0B1628]"
    />
  );
}
