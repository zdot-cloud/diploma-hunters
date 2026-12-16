import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { isAdminSessionValid, isDevSessionValid } from "@/lib/panel-auth";
import { verifyActiveDeviceSession } from "@/lib/device-lock";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!isSupabaseConfigured) {
    return NextResponse.json({ ok: true });
  }

  const productId = new URL(request.url).searchParams.get("productId");
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Pure panel admin/dev (no regular student logged in) can preview safely
  if (!user) {
    const [panelAdmin, panelDev] = await Promise.all([isAdminSessionValid(), isDevSessionValid()]);
    if (panelAdmin || panelDev) {
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json(
      { ok: false, reason: "relogin" },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const [{ data: profile }, { data: adminRow }] = await Promise.all([
    supabase
      .from("profiles")
      .select("is_suspended, active_device_id, session_version")
      .eq("id", user.id)
      .maybeSingle(),
    supabase.from("admin_roles").select("role").eq("user_id", user.id).maybeSingle(),
  ]);

  const isAdmin = Boolean(adminRow?.role);
  if (isAdmin) {
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  }

  const status = await verifyActiveDeviceSession(user.id, false, {
    isSuspended: Boolean(profile?.is_suspended),
    activeDeviceId: (profile?.active_device_id as string | null) ?? null,
    sessionVersion: Number(profile?.session_version ?? 1),
  });

  if (status !== "ok") {
    return NextResponse.json(
      { ok: false, reason: status },
      { status: 403, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (productId) {
    const { data: purchase } = await supabase
      .from("purchases")
      .select("id")
      .eq("user_id", user.id)
      .eq("product_id", productId)
      .maybeSingle();

    if (!purchase) {
      return NextResponse.json(
        { ok: false, reason: "unpurchased" },
        { status: 403, headers: { "Cache-Control": "no-store" } }
      );
    }
  }

  return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
