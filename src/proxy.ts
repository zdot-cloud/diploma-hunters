import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { isSupabaseConfigured, SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/supabase/config";
import {
  createSignedDeviceCookieValue,
  DEVICE_COOKIE_NAME,
  extractVerifiedDeviceId,
  SESSION_VER_COOKIE_NAME,
  signExistingDeviceId,
  triggerAutoBan,
  verifySessionVersionCookieValue,
} from "@/lib/device-lock";

const AUTH_PAGES = ["/login", "/signup", "/forgot-password"];
const STUDENT_PROTECTED_PREFIXES = ["/dashboard", "/checkout", "/reader"];

function ensureSignedDeviceCookie(
  request: NextRequest,
  response: NextResponse
): { response: NextResponse; deviceId: string } {
  const existing = extractVerifiedDeviceId(request.cookies.get(DEVICE_COOKIE_NAME)?.value);
  if (existing) {
    return { response, deviceId: existing };
  }

  const { deviceId, cookieValue } = createSignedDeviceCookieValue();
  response.cookies.set(DEVICE_COOKIE_NAME, cookieValue, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365 * 2,
  });
  return { response, deviceId };
}

function clearSupabaseCookiesOnResponse(request: NextRequest, response: NextResponse) {
  for (const cookie of request.cookies.getAll()) {
    if (cookie.name.startsWith("sb-") || cookie.name === SESSION_VER_COOKIE_NAME) {
      response.cookies.set(cookie.name, "", {
        path: "/",
        maxAge: 0,
      });
    }
  }
}

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  if (!isSupabaseConfigured) {
    return ensureSignedDeviceCookie(request, response).response;
  }

  const { pathname } = request.nextUrl;

  // Never run student session checks on hidden admin/dev routes
  if (pathname.startsWith("/dh-admin") || pathname.startsWith("/zdots-dev")) {
    return ensureSignedDeviceCookie(request, response).response;
  }

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return ensureSignedDeviceCookie(request, response).response;
  }

  // Enforce strict online single-device + ban + session_version check for EVERY logged-in student on EVERY page
  const [{ data: profile }, { data: adminRow }] = await Promise.all([
    supabase
      .from("profiles")
      .select("is_suspended, active_device_id, session_version")
      .eq("id", user.id)
      .maybeSingle(),
    supabase.from("admin_roles").select("role").eq("user_id", user.id).maybeSingle(),
  ]);

  const isAdmin = Boolean(adminRow?.role);

  if (!isAdmin) {
    const rawDeviceCookie = request.cookies.get(DEVICE_COOKIE_NAME)?.value;
    let existingDeviceId = extractVerifiedDeviceId(rawDeviceCookie);

    // Gracefully upgrade a legacy unsigned UUID cookie ONLY if it matches this user's own locked active_device_id
    if (!existingDeviceId && rawDeviceCookie && profile?.active_device_id && rawDeviceCookie === profile.active_device_id) {
      existingDeviceId = rawDeviceCookie;
      response.cookies.set(DEVICE_COOKIE_NAME, signExistingDeviceId(rawDeviceCookie), {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 365 * 2,
      });
    }

    const sessionVerRaw = request.cookies.get(SESSION_VER_COOKIE_NAME)?.value;
    const expectedVersion = Number(profile?.session_version ?? 1);

    // 1. Account is suspended/banned -> wipe auth cookies & force /suspended
    if (profile?.is_suspended) {
      if (pathname === "/suspended") {
        clearSupabaseCookiesOnResponse(request, response);
        return ensureSignedDeviceCookie(request, response).response;
      }
      const url = request.nextUrl.clone();
      url.pathname = "/suspended";
      url.search = "?reason=device";
      const redirectRes = NextResponse.redirect(url);
      clearSupabaseCookiesOnResponse(request, redirectRes);
      return ensureSignedDeviceCookie(request, redirectRes).response;
    }

    // 2. A DIFFERENT device presenting an active session cookie -> INSTANT AUTO-BAN
    if (profile?.active_device_id && existingDeviceId && existingDeviceId !== profile.active_device_id) {
      try {
        await triggerAutoBan(user.id, expectedVersion);
      } catch {
        // still redirect to suspended
      }
      const url = request.nextUrl.clone();
      url.pathname = "/suspended";
      url.search = "?reason=device";
      const redirectRes = NextResponse.redirect(url);
      clearSupabaseCookiesOnResponse(request, redirectRes);
      return ensureSignedDeviceCookie(request, redirectRes).response;
    }

    // 3. Stale session (e.g., right after Admin clicked Unban -> active_device_id is null or session_version bumped)
    const validSession =
      Boolean(profile?.active_device_id) &&
      verifySessionVersionCookieValue(sessionVerRaw, user.id, expectedVersion, existingDeviceId);

    if (!validSession) {
      const isProtected = STUDENT_PROTECTED_PREFIXES.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
      );
      if (isProtected) {
        const url = request.nextUrl.clone();
        url.pathname = "/login";
        url.search = `?notice=relogin&next=${encodeURIComponent(pathname)}`;
        const redirectRes = NextResponse.redirect(url);
        clearSupabaseCookiesOnResponse(request, redirectRes);
        return ensureSignedDeviceCookie(request, redirectRes).response;
      }
      // On /login, /signup, /, /store: clear stale cookies and let them load cleanly (so /login DOES NOT redirect to /dashboard!)
      clearSupabaseCookiesOnResponse(request, response);
      return ensureSignedDeviceCookie(request, response).response;
    }
  }

  // Only redirect verified active users away from /login or /signup
  if (AUTH_PAGES.includes(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    url.search = "";
    const redirectRes = NextResponse.redirect(url);
    return ensureSignedDeviceCookie(request, redirectRes).response;
  }

  return ensureSignedDeviceCookie(request, response).response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|webp|ico|mjs|pdf)$).*)",
  ],
};
