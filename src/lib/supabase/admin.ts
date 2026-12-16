import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_URL } from "./config";

let adminClient: SupabaseClient | null = null;

/**
 * Server-only Supabase client using the service role key.
 * NEVER import this from a client component. Always authorize the caller
 * (requireAdmin) before using it.
 */
export function createSupabaseAdminClient(): SupabaseClient {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!SUPABASE_URL || !serviceKey) {
    throw new Error("Supabase service role credentials are not configured.");
  }
  if (!adminClient) {
    adminClient = createClient(SUPABASE_URL, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  }
  return adminClient;
}
