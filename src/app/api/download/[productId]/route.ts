import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { isAdminSessionValid, isDevSessionValid } from "@/lib/panel-auth";
import { verifyActiveDeviceSession } from "@/lib/device-lock";
import { PDF_BUCKET } from "@/lib/constants";

const buckets = new Map<string, { count: number; reset: number }>();

function rateLimited(key: string, limit = 60, windowMs = 60_000) {
  const now = Date.now();
  const entry = buckets.get(key);
  if (!entry || entry.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  const { productId } = await params;
  const origin = new URL(request.url).origin;

  if (!isSupabaseConfigured) {
    return NextResponse.redirect(`${origin}/login?error=not-configured`);
  }

  const [panelAdmin, panelDev] = await Promise.all([isAdminSessionValid(), isDevSessionValid()]);
  const isPanelAuthorized = panelAdmin || panelDev;

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && !isPanelAuthorized) {
    return NextResponse.redirect(`${origin}/login?next=${encodeURIComponent(`/api/download/${productId}`)}`);
  }

  // Only treat as admin bypass when pure panel admin/dev (no regular student logged in) or user has admin_roles
  let isAdmin = !user && isPanelAuthorized;

  if (user) {
    const { data: adminRow } = await supabase
      .from("admin_roles")
      .select("role")
      .eq("user_id", user.id)
      .maybeSingle();
    isAdmin = Boolean(adminRow?.role);

    if (!isAdmin) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("is_suspended, active_device_id, session_version")
        .eq("id", user.id)
        .maybeSingle();

      const status = await verifyActiveDeviceSession(user.id, false, {
        isSuspended: Boolean(profile?.is_suspended),
        activeDeviceId: (profile?.active_device_id as string | null) ?? null,
        sessionVersion: Number(profile?.session_version ?? 1),
      });
      if (status !== "ok") {
        return NextResponse.json(
          { error: status === "banned" ? "Account suspended / device lock violation." : "Session expired. Please log in again." },
          { status: 403 }
        );
      }
      if (rateLimited(`${user.id}:${productId}`, 60)) {
        return NextResponse.json({ error: "Too many requests. Please wait a minute." }, { status: 429 });
      }
    }
  }

  const adminClient = createSupabaseAdminClient();
  const { data: product } = await adminClient
    .from("products")
    .select("id, title, file_path, bundle_pdfs, is_active")
    .eq("id", productId)
    .maybeSingle();

  if (!product) {
    return NextResponse.json({ error: "PDF not found." }, { status: 404 });
  }

  if (!isAdmin && user) {
    const { data: purchase } = await supabase
      .from("purchases")
      .select("id")
      .eq("user_id", user.id)
      .eq("product_id", productId)
      .maybeSingle();

    if (!purchase) {
      return NextResponse.json(
        { error: "You don't have approved access to this PDF." },
        { status: 403 }
      );
    }
  }

  const url = new URL(request.url);
  const pdfId = url.searchParams.get("pdfId");
  const inline = url.searchParams.get("inline") === "1";

  if (!isAdmin && !inline) {
    return NextResponse.json(
      { error: "পিডিএফ ডাউনলোড বন্ধ রয়েছে। শুধুমাত্র অনলাইনে পড়া যাবে।" },
      { status: 403 }
    );
  }

  // Block direct browser navigation / URL pasting / download managers for non-admin inline reader fetches
  if (!isAdmin && inline) {
    const readerHeader = request.headers.get("x-dh-reader");
    const fetchMode = request.headers.get("sec-fetch-mode");
    const fetchDest = request.headers.get("sec-fetch-dest");
    if (readerHeader !== "1" || fetchMode === "navigate" || fetchDest === "document") {
      return NextResponse.json(
        { error: "সরাসরি ফাইল লিংক অ্যাক্সেস বন্ধ রয়েছে। ওয়েবসাইটের রিডার থেকে পড়ুন।" },
        { status: 403 }
      );
    }
  }

  let targetPath: string | null = product.file_path ?? null;
  let targetTitle: string = product.title;

  if (pdfId && Array.isArray(product.bundle_pdfs)) {
    const found = (product.bundle_pdfs as { id?: string; title?: string; filePath?: string | null }[]).find(
      (item) => item.id === pdfId
    );
    if (found?.filePath) {
      targetPath = found.filePath;
      targetTitle = found.title || targetTitle;
    }
  }

  if (!targetPath) {
    return NextResponse.json(
      { error: "The PDF file is not available yet. Please contact support." },
      { status: 409 }
    );
  }

  try {
    const admin = createSupabaseAdminClient();

    // Stream PDF bytes directly for inline canvas viewer (never expose raw Supabase URL)
    if (inline) {
      const { data: blob, error } = await admin.storage.from(PDF_BUCKET).download(targetPath);
      if (error || !blob) {
        return NextResponse.json({ error: "Could not load PDF." }, { status: 500 });
      }
      const bytes = await blob.arrayBuffer();
      return new NextResponse(bytes, {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": "inline",
          "Cache-Control": "no-store, no-cache, must-revalidate, private",
          "X-Content-Type-Options": "nosniff",
        },
      });
    }

    const safeName = `${targetTitle.replace(/[^a-zA-Z0-9-_ ]/g, "").trim() || "diploma-hunters-notes"}.pdf`;
    const { data, error } = await admin.storage
      .from(PDF_BUCKET)
      .createSignedUrl(targetPath, 60, { download: safeName });

    if (error || !data?.signedUrl) {
      return NextResponse.json({ error: "Could not create a download link." }, { status: 500 });
    }

    return NextResponse.redirect(data.signedUrl);
  } catch {
    return NextResponse.json({ error: "Download service unavailable." }, { status: 500 });
  }
}