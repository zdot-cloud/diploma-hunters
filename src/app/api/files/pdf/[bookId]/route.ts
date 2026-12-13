import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { PDFS_DIR, readLocalDb } from "@/lib/localDb";

export async function GET(
  req: Request,
  context: { params: Promise<{ bookId: string }> }
) {
  const { bookId } = await context.params;
  const safeId = bookId.replace(/[^a-zA-Z0-9_-]/g, "");
  const fullPath = path.join(PDFS_DIR, `${safeId}.pdf`);

  if (!fs.existsSync(fullPath)) {
    return new NextResponse("PDF not uploaded", { status: 404 });
  }

  const db = readLocalDb();
  const book = db.books.find((b) => b.id === safeId);
  const download = new URL(req.url).searchParams.get("download") === "1";
  const fileName = book?.pdfFileName || `${safeId}.pdf`;
  const data = fs.readFileSync(fullPath);

  return new NextResponse(data, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": download
        ? `attachment; filename="${encodeURIComponent(fileName)}"`
        : "inline",
      "Cache-Control": "no-store",
    },
  });
}
