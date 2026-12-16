import { NextResponse, type NextRequest } from "next/server";
import { isDevSessionValid } from "@/lib/panel-auth";
import { getAdminProducts } from "@/lib/admin-data";
import { getProducts } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase/config";

function escapeCsv(value: unknown) {
  const str = String(value ?? "");
  return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}

export async function GET(request: NextRequest) {
  const valid = await isDevSessionValid();
  if (!valid) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const format = new URL(request.url).searchParams.get("format") === "csv" ? "csv" : "json";
  const products = isSupabaseConfigured ? await getAdminProducts() : await getProducts();

  const rows = products.flatMap((product) => {
    if (product.bundlePdfs && product.bundlePdfs.length > 0) {
      return product.bundlePdfs.map((item) => ({
        productId: product.id,
        packTitle: product.title,
        slug: product.slug,
        priceBdt: product.priceBdt,
        pdfId: item.id,
        pdfTitle: item.title,
        pageCount: item.pageCount ?? "",
        filePath: item.filePath ?? "/sample.pdf",
      }));
    }
    return [
      {
        productId: product.id,
        packTitle: product.title,
        slug: product.slug,
        priceBdt: product.priceBdt,
        pdfId: "main",
        pdfTitle: product.title,
        pageCount: product.pageCount ?? "",
        filePath: product.filePath ?? "/sample.pdf",
      },
    ];
  });

  if (format === "csv") {
    const header = "productId,packTitle,slug,priceBdt,pdfId,pdfTitle,pageCount,filePath";
    const body = rows
      .map((r) =>
        [
          r.productId,
          r.packTitle,
          r.slug,
          r.priceBdt,
          r.pdfId,
          r.pdfTitle,
          r.pageCount,
          r.filePath,
        ]
          .map(escapeCsv)
          .join(",")
      )
      .join("\n");
    return new NextResponse(`\uFEFF${header}\n${body}`, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="diploma-hunters-pdfs.csv"',
      },
    });
  }

  return new NextResponse(JSON.stringify(rows, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": 'attachment; filename="diploma-hunters-pdfs.json"',
    },
  });
}
