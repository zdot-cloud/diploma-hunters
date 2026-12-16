import crypto from "crypto";
import { cookies } from "next/headers";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const DEVICE_COOKIE_NAME = "dh_device_id";
export const SESSION_VER_COOKIE_NAME = "dh_session_ver";

export const AUTO_BAN_REASON =
  "অন্য ডিভাইস থেকে লগইন করার চেষ্টা করায় আপনার অ্যাকাউন্ট স্বয়ংক্রিয়ভাবে ব্যান করা হয়েছে। পরবর্তীতে শুধুমাত্র অ্যাডমিন যাচাই করে আনব্যান করতে পারবেন।";

const COOKIE_SECRET =
  process.env.PANEL_SESSION_SECRET ||
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  "diploma-hunters-device-lock-secret-2026";

function signValue(payload: string): string {
  const sig = crypto.createHmac("sha256", COOKIE_SECRET).update(payload).digest("hex").slice(0, 32);
  return `${payload}.${sig}`;
}

function verifySignedValue(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const lastDot = raw.lastIndexOf(".");
  if (lastDot <= 0) return null;
  const payload = raw.slice(0, lastDot);
  const sig = raw.slice(lastDot + 1);
  const expected = crypto
    .createHmac("sha256", COOKIE_SECRET)
    .update(payload)
    .digest("hex")
    .slice(0, 32);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return null;
  return crypto.timingSafeEqual(a, b) ? payload : null;
}

export function createSignedDeviceCookieValue(): { deviceId: string; cookieValue: string } {
  const deviceId = crypto.randomUUID();
  return { deviceId, cookieValue: signValue(deviceId) };
}

export function extractVerifiedDeviceId(raw: string | undefined | null): string | null {
  return verifySignedValue(raw);
}

export function signExistingDeviceId(deviceId: string): string {
  return signValue(deviceId);
}

export function buildSessionVersionCookieValue(
  userId: string,
  sessionVersion: number,
  deviceId: string
): string {
  return signValue(`${userId}:${sessionVersion}:${deviceId}`);
}

export function verifySessionVersionCookieValue(
  raw: string | undefined | null,
  userId: string,
  sessionVersion: number,
  deviceId: string | null
): boolean {
  if (!deviceId) return false;
  const payload = verifySignedValue(raw);
  if (!payload) return false;
  return payload === `${userId}:${sessionVersion}:${deviceId}`;
}

export async function readDeviceId(): Promise<string | null> {
  const store = await cookies();
  return extractVerifiedDeviceId(store.get(DEVICE_COOKIE_NAME)?.value);
}

export async function getOrCreateDeviceId(): Promise<string> {
  const store = await cookies();
  const existing = extractVerifiedDeviceId(store.get(DEVICE_COOKIE_NAME)?.value);
  if (existing) return existing;

  const { deviceId, cookieValue } = createSignedDeviceCookieValue();
  store.set(DEVICE_COOKIE_NAME, cookieValue, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365 * 2,
  });
  return deviceId;
}

export async function setSessionVersionCookie(
  userId: string,
  sessionVersion: number,
  deviceId: string
): Promise<void> {
  const store = await cookies();
  store.set(SESSION_VER_COOKIE_NAME, buildSessionVersionCookieValue(userId, sessionVersion, deviceId), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}

export async function clearSessionVersionCookie(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_VER_COOKIE_NAME);
}

export async function triggerAutoBan(userId: string, currentSessionVersion?: number | null) {
  const admin = createSupabaseAdminClient();
  let nextVersion = Number(currentSessionVersion ?? 1) + 1;

  if (currentSessionVersion == null) {
    const { data } = await admin
      .from("profiles")
      .select("session_version")
      .eq("id", userId)
      .maybeSingle();
    nextVersion = Number((data as { session_version?: number } | null)?.session_version ?? 1) + 1;
  }

  const { error } = await admin
    .from("profiles")
    .update({
      is_suspended: true,
      ban_reason: AUTO_BAN_REASON,
      session_version: nextVersion,
    })
    .eq("id", userId);

  if (error && error.code === "42703") {
    await admin
      .from("profiles")
      .update({
        is_suspended: true,
        ban_reason: AUTO_BAN_REASON,
      })
      .eq("id", userId);
  }
}

export async function enforceSingleDeviceOnLogin(
  userId: string
): Promise<{ banned: boolean; reason?: string; error?: string }> {
  if (!isSupabaseConfigured) return { banned: false };

  try {
    const admin = createSupabaseAdminClient();

    const { data: adminRow } = await admin
      .from("admin_roles")
      .select("role")
      .eq("user_id", userId)
      .maybeSingle();

    if (adminRow?.role) {
      return { banned: false };
    }

    const { data: profile, error } = await admin
      .from("profiles")
      .select("is_suspended, active_device_id, ban_reason, session_version")
      .eq("id", userId)
      .maybeSingle();

    if (error || !profile) {
      return { banned: false, error: "অ্যাকাউন্ট ভেরিফাই করা যায়নি। আবার চেষ্টা করুন।" };
    }

    const sessionVersion = Number(profile.session_version ?? 1);

    if (profile.is_suspended) {
      await clearSessionVersionCookie();
      return {
        banned: true,
        reason: (profile.ban_reason as string | null) ?? AUTO_BAN_REASON,
      };
    }

    const currentDeviceId = await getOrCreateDeviceId();

    // First login ever OR first fresh login after Admin Unban (active_device_id is null)
    if (!profile.active_device_id) {
      const { data: lockedRow, error: lockErr } = await admin
        .from("profiles")
        .update({
          active_device_id: currentDeviceId,
          device_locked_at: new Date().toISOString(),
        })
        .eq("id", userId)
        .is("active_device_id", null)
        .eq("is_suspended", false)
        .select("active_device_id, session_version")
        .maybeSingle();

      if (lockErr) {
        return { banned: false, error: "ডিভাইস লক সেভ করা যায়নি। আবার চেষ্টা করুন।" };
      }

      if (lockedRow?.active_device_id === currentDeviceId) {
        await setSessionVersionCookie(
          userId,
          Number(lockedRow.session_version ?? sessionVersion),
          currentDeviceId
        );
        return { banned: false };
      }

      // Concurrent login race: re-read profile; if another device locked it first -> instant ban!
      const { data: fresh } = await admin
        .from("profiles")
        .select("is_suspended, active_device_id, session_version")
        .eq("id", userId)
        .maybeSingle();

      if (fresh?.is_suspended || (fresh?.active_device_id && fresh.active_device_id !== currentDeviceId)) {
        await triggerAutoBan(userId, fresh?.session_version ?? sessionVersion);
        await clearSessionVersionCookie();
        return { banned: true, reason: AUTO_BAN_REASON };
      }

      await setSessionVersionCookie(userId, Number(fresh?.session_version ?? sessionVersion), currentDeviceId);
      return { banned: false };
    }

    // 2nd device / 2nd browser / incognito trying to log in -> UNCONDITIONAL AUTO-BAN
    if (profile.active_device_id !== currentDeviceId) {
      await triggerAutoBan(userId, sessionVersion);
      await clearSessionVersionCookie();
      return { banned: true, reason: AUTO_BAN_REASON };
    }

    // Same locked device logging back in
    await setSessionVersionCookie(userId, sessionVersion, currentDeviceId);
    return { banned: false };
  } catch {
    return { banned: false, error: "নিরাপত্তা যাচাইয়ে সমস্যা হয়েছে। আবার চেষ্টা করুন।" };
  }
}

export type SessionCheckStatus = "ok" | "banned" | "relogin";

export async function verifyActiveDeviceSession(
  userId: string,
  isAdmin: boolean,
  profile: {
    isSuspended?: boolean;
    activeDeviceId?: string | null;
    sessionVersion?: number;
  } | null
): Promise<SessionCheckStatus> {
  if (!isSupabaseConfigured || isAdmin) return "ok";
  if (!profile) return "relogin";
  if (profile.isSuspended) return "banned";

  const store = await cookies();
  const currentDeviceId = extractVerifiedDeviceId(store.get(DEVICE_COOKIE_NAME)?.value);
  const sessionVerRaw = store.get(SESSION_VER_COOKIE_NAME)?.value;
  const expectedVersion = Number(profile.sessionVersion ?? 1);

  // If Admin recently unbanned & reset device lock (active_device_id is null),
  // NEVER let stale pre-unban sessions continue silently — force fresh login so device locks cleanly!
  if (!profile.activeDeviceId) {
    return "relogin";
  }

  // If this browser has a different verified device ID (or missing device ID) than the locked device -> AUTO-BAN!
  if (!currentDeviceId || currentDeviceId !== profile.activeDeviceId) {
    try {
      await triggerAutoBan(userId, expectedVersion);
    } catch {
      // still ban
    }
    return "banned";
  }

  // Session version must match DB (prevents pre-ban/pre-unban stale sessions from bypassing)
  const validVersion = verifySessionVersionCookieValue(
    sessionVerRaw,
    userId,
    expectedVersion,
    currentDeviceId
  );
  if (!validVersion) {
    return "relogin";
  }

  return "ok";
}
