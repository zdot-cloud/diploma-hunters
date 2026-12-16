import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { enforceSingleDeviceOnLogin } from "@/lib/device-lock";
import { safeNextPath } from "@/lib/server-utils";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = safeNextPath(searchParams.get("next"), "/dashboard");
  const errorDescription = searchParams.get("error_description");

  if (errorDescription) {
    return NextResponse.redirect(
      `${origin}/login?error=oauth`
    );
  }

  if (code && isSupabaseConfigured) {
    try {
      const supabase = await createSupabaseServerClient();
      const { data, error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) {
        if (data.user) {
          const check = await enforceSingleDeviceOnLogin(data.user.id);
          if (check.banned) {
            return NextResponse.redirect(`${origin}/suspended?reason=device`);
          }
        }
        return NextResponse.redirect(`${origin}${next}`);
      }
    } catch {
      // fall through to error redirect
    }
  }

  return NextResponse.redirect(`${origin}/login?error=oauth`);
}
