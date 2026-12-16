"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function isEditableTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

export function ContentProtection() {
  const pathname = usePathname();

  useEffect(() => {
    const isPanelRoute = Boolean(document.querySelector('[data-panel="1"]'));
    if (isPanelRoute) {
      document.documentElement.classList.remove("user-protected");
      document.body.classList.remove("user-protected");
      return;
    }

    document.documentElement.classList.add("user-protected");
    document.body.classList.add("user-protected");

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
    };

    const onCopyOrCut = (e: ClipboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
    };

    const onDragStart = (e: DragEvent) => {
      e.preventDefault();
    };

    const onSelectStart = (e: Event) => {
      if (!isEditableTarget(e.target)) {
        e.preventDefault();
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      if (e.button === 2) {
        e.preventDefault();
        return;
      }
      if (e.detail > 1 && !isEditableTarget(e.target)) {
        e.preventDefault();
      }
    };

    const onSelectionChange = () => {
      const active = document.activeElement;
      if (isEditableTarget(active)) return;
      const sel = window.getSelection();
      if (sel && sel.toString().length > 0) {
        sel.removeAllRanges();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;

      if (e.key === "F12" || e.key === "PrintScreen") {
        e.preventDefault();
        return;
      }
      if (mod && e.shiftKey && ["i", "j", "c", "s", "k"].includes(key)) {
        e.preventDefault();
        return;
      }
      if (mod && ["s", "p", "u"].includes(key)) {
        e.preventDefault();
        return;
      }
      if (mod && ["c", "x", "a"].includes(key) && !isEditableTarget(e.target)) {
        e.preventDefault();
      }
    };

    window.addEventListener("contextmenu", onContextMenu, { capture: true });
    window.addEventListener("copy", onCopyOrCut, { capture: true });
    window.addEventListener("cut", onCopyOrCut, { capture: true });
    window.addEventListener("dragstart", onDragStart, { capture: true });
    document.addEventListener("selectstart", onSelectStart, { capture: true });
    document.addEventListener("mousedown", onMouseDown, { capture: true });
    document.addEventListener("selectionchange", onSelectionChange);
    window.addEventListener("keydown", onKeyDown, { capture: true });

    return () => {
      window.removeEventListener("contextmenu", onContextMenu, { capture: true });
      window.removeEventListener("copy", onCopyOrCut, { capture: true });
      window.removeEventListener("cut", onCopyOrCut, { capture: true });
      window.removeEventListener("dragstart", onDragStart, { capture: true });
      document.removeEventListener("selectstart", onSelectStart, { capture: true });
      document.removeEventListener("mousedown", onMouseDown, { capture: true });
      document.removeEventListener("selectionchange", onSelectionChange);
      window.removeEventListener("keydown", onKeyDown, { capture: true });
    };
  }, [pathname]);

  return null;
}
