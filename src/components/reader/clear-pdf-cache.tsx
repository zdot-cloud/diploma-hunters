"use client";

import { useEffect } from "react";
import { clearEncryptedPdfCache } from "@/lib/encrypted-pdf-cache";

export function ClearPdfCacheOnMount() {
  useEffect(() => {
    void clearEncryptedPdfCache();
  }, []);
  return null;
}
