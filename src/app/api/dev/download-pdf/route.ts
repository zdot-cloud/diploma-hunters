import { NextResponse, type NextRequest } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { isDevSessionValid } from "@/lib/panel-auth";
import { getAdminProduct } from "@/lib/admin-data";
import { getProductById } from "@/lib/data";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { PDF_BUCKET } from "@/lib/constants";

export async function GET(request: NextRequest) {
  const valid = await isDevSessionValid();
  if (!valid) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const productId = searchParams.get("productId") ?? "";
  const pdfId = searchParams.get("pdfId") ?? "";

  const product = productId
    ? isSupabaseConfigured
      ? await getAdminProduct(productId)
      : await getProductById(productId)
    : null;
  let targetTitle = product?.title || "diploma-hunters-pdf";
  let targetPath: string | null = product?.filePath ?? null;

  if (product && pdfId && product.bundlePdfs?.length) {
    const found = product.bundlePdfs.find((b) => b.id === pdfId);
    if (found) {
      targetTitle = found.title || targetTitle;
      targetPath = found.filePath ?? targetPath;
    }
  }

  const safeName = `${targetTitle.replace(/[^a-zA-Z0-9-_ ]/g, "").trim() || "diploma-hunters"}.pdf`;

  if (isSupabaseConfigured && targetPath) {
    try {
      const admin = createSupabaseAdminClient();
      const { data, error } = await admin.storage
        .from(PDF_BUCKET)
        .createSignedUrl(targetPath, 60, { download: safeName });
      if (!error && data?.signedUrl) {
        return NextResponse.redirect(data.signedUrl);
      }
    } catch {
      // fall through to local sample if unavailable
    }
  }

  try {
    const samplePath = path.join(process.cwd(), "public", "sample.pdf");
    const buffer = await fs.readFile(samplePath);
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${safeName}"`,
      },
    });
  } catch {
    return NextResponse.json({ error: "PDF file not found." }, { status: 404 });
  }
}
