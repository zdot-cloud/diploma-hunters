"use client";

import { useEffect } from "react";

const BADGE_SELECTOR =
  'iframe#nl-badge-frame, iframe[title*="Netlify" i], iframe[data-nl-ready], #nl-badge, .nl-badge';

function purgeHostBadges() {
  document.querySelectorAll(BADGE_SELECTOR).forEach((el) => {
    el.remove();
  });
}

export function HideHostBadge() {
  useEffect(() => {
    purgeHostBadges();

    const observer = new MutationObserver(() => {
      purgeHostBadges();
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
