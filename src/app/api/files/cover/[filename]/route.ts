import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { COVERS_DIR } from "@/lib/localDb";

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

export async function GET(
  _req: Request,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;
  const safeName = path.basename(filename);
  const fullPath = path.join(COVERS_DIR, safeName);

  if (!fs.existsSync(fullPath)) {
    return new NextResponse("Not found", { status: 404 });
  }

  const ext = path.extname(safeName).toLowerCase();
  const data = fs.readFileSync(fullPath);

  return new NextResponse(data, {
    headers: {
      "Content-Type": MIME_BY_EXT[ext] || "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
