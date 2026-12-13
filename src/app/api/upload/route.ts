import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { COVERS_DIR, ensureDataDirs, PDFS_DIR } from "@/lib/localDb";

export async function POST(req: Request) {
  try {
    ensureDataDirs();
    const formData = await req.formData();
    const file = formData.get("file");
    const kind = String(formData.get("kind") || "");
    const bookId = String(formData.get("bookId") || "").replace(
      /[^a-zA-Z0-9_-]/g,
      ""
    );

    if (!(file instanceof File) || !bookId) {
      return NextResponse.json(
        { ok: false, error: "ফাইল বা বইয়ের আইডি পাওয়া যায়নি।" },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    if (kind === "cover") {
      const ext = path.extname(file.name).toLowerCase() || ".jpg";
      const safeExt = [".jpg", ".jpeg", ".png", ".webp"].includes(ext)
        ? ext
        : ".jpg";
      const filename = `${bookId}-${Date.now()}${safeExt}`;
      fs.writeFileSync(path.join(COVERS_DIR, filename), buffer);
      return NextResponse.json({
        ok: true,
        url: `/api/files/cover/${filename}`,
        fileName: file.name,
      });
    }

    if (kind === "pdf") {
      const filename = `${bookId}.pdf`;
      fs.writeFileSync(path.join(PDFS_DIR, filename), buffer);
      return NextResponse.json({
        ok: true,
        url: `/api/files/pdf/${bookId}`,
        fileName: file.name,
      });
    }

    return NextResponse.json(
      { ok: false, error: "অবৈধ ফাইল ধরন।" },
      { status: 400 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "ফাইল আপলোড ব্যর্থ হয়েছে।" },
      { status: 500 }
    );
  }
}
