import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/supabase/config";

export default function robots(): MetadataRoute.Robots {
  const base = siteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/dashboard",
          "/checkout",
          "/reader",
          "/suspended",
          "/api",
          "/auth",
          "/reset-password",
          "/verify-email",
        ],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
