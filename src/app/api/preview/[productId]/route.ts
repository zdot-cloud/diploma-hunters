import { NextResponse, type NextRequest } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { PREVIEW_BUCKET } from "@/lib/constants";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  const { productId } = await params;

  if (isSupabaseConfigured) {
    try {
      const admin = createSupabaseAdminClient();
      const { data: product } = await admin
        .from("products")
        .select("preview_path, is_active")
        .eq("id", productId)
        .maybeSingle();

      if (product?.preview_path && product.is_active) {
        const { data: blob, error } = await admin.storage
          .from(PREVIEW_BUCKET)
          .download(product.preview_path);
        if (!error && blob) {
          const bytes = await blob.arrayBuffer();
          return new NextResponse(bytes, {
            status: 200,
            headers: {
              "Content-Type": "application/pdf",
              "Content-Disposition": "inline",
              "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
              "CDN-Cache-Control": "public, max-age=86400, stale-while-revalidate=86400",
              "X-Content-Type-Options": "nosniff",
            },
          });
        }
      }
    } catch {
      // fall through to sample preview
    }
  }

  try {
    const samplePath = path.join(process.cwd(), "public", "sample.pdf");
    const buffer = await fs.readFile(samplePath);
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "inline",
        "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
        "CDN-Cache-Control": "public, max-age=86400, stale-while-revalidate=86400",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json({ error: "Preview not available." }, { status: 404 });
  }
}
