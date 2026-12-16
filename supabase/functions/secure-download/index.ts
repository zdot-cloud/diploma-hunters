// Supabase Edge Function: secure-download
// Deploy: supabase functions deploy secure-download
// Secrets (auto-provided by Supabase): SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY
//
// Returns a short-lived signed URL only when the caller is authenticated and has
// an approved purchase (or is an admin). The PDF bucket stays private.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const authHeader = req.headers.get("Authorization") ?? "";
  const token = authHeader.replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "Authentication required" }, 401);

  const url = Deno.env.get("SUPABASE_URL")!;
  const anon = Deno.env.get("SUPABASE_ANON_KEY")!;
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

  const userClient = createClient(url, anon, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false },
  });

  const { data: userData, error: userError } = await userClient.auth.getUser();
  if (userError || !userData.user) return json({ error: "Invalid session" }, 401);
  const user = userData.user;

  let productId: string | undefined;
  try {
    const body = await req.json();
    productId = body?.product_id;
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }
  if (!productId) return json({ error: "product_id is required" }, 400);

  const admin = createClient(url, service, { auth: { persistSession: false } });

  const { data: profile } = await admin
    .from("profiles")
    .select("is_suspended")
    .eq("id", user.id)
    .maybeSingle();
  if (profile?.is_suspended) return json({ error: "Account suspended" }, 403);

  const { data: adminRole } = await admin
    .from("admin_roles")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();
  const isAdmin = Boolean(adminRole?.role);

  if (!isAdmin) {
    const { data: purchase } = await admin
      .from("purchases")
      .select("id")
      .eq("user_id", user.id)
      .eq("product_id", productId)
      .maybeSingle();
    if (!purchase) return json({ error: "No approved purchase for this PDF" }, 403);
  }

  const { data: product, error: productError } = await admin
    .from("products")
    .select("title, file_path")
    .eq("id", productId)
    .maybeSingle();
  if (productError || !product?.file_path) return json({ error: "PDF not found" }, 404);

  const { data: signed, error: signError } = await admin.storage
    .from("pdfs")
    .createSignedUrl(product.file_path, 60, {
      download: `${product.title.replace(/[^a-zA-Z0-9-_ ]/g, "").trim() || "notes"}.pdf`,
    });
  if (signError || !signed?.signedUrl) return json({ error: "Could not sign URL" }, 500);

  return json({ url: signed.signedUrl, expires_in: 60 });
});
