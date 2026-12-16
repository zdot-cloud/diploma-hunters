import { cookies } from "next/headers";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const DEVICE_COOKIE_NAME = "dh_device_id";
export const AUTO_BAN_REASON =
  "অন্য ডিভাইস থেকে লগইন করার চেষ্টা করায় আপনার অ্যাকাউন্ট স্বয়ংক্রিয়ভাবে ব্যান করা হয়েছে। পরবর্তীতে শুধুমাত্র অ্যাডমিন যাচাই করে আনব্যান করতে পারবেন।";

export async function readDeviceId(): Promise<string | null> {
  const store = await cookies();
  return store.get(DEVICE_COOKIE_NAME)?.value ?? null;
}

export async function getOrCreateDeviceId(): Promise<string> {
  const store = await cookies();
  const existing = store.get(DEVICE_COOKIE_NAME)?.value;
  if (existing) return existing;

  const nextId = crypto.randomUUID();
  store.set(DEVICE_COOKIE_NAME, nextId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365 * 2,
  });
  return nextId;
}

export async function enforceSingleDeviceOnLogin(
  userId: string
): Promise<{ banned: boolean; reason?: string }> {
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
      .select("is_suspended, active_device_id, ban_reason")
      .eq("id", userId)
      .maybeSingle();

    if (error || !profile) {
      return { banned: false };
    }

    if (profile.is_suspended) {
      return {
        banned: true,
        reason: (profile.ban_reason as string | null) ?? AUTO_BAN_REASON,
      };
    }

    const currentDeviceId = await getOrCreateDeviceId();

    if (!profile.active_device_id) {
      await admin
        .from("profiles")
        .update({
          active_device_id: currentDeviceId,
          device_locked_at: new Date().toISOString(),
        })
        .eq("id", userId);
      return { banned: false };
    }

    if (profile.active_device_id !== currentDeviceId) {
      await admin
        .from("profiles")
        .update({
          is_suspended: true,
          ban_reason: AUTO_BAN_REASON,
        })
        .eq("id", userId);
      return { banned: true, reason: AUTO_BAN_REASON };
    }

    return { banned: false };
  } catch {
    return { banned: false };
  }
}

export async function verifyActiveDeviceSession(
  userId: string,
  isAdmin: boolean,
  activeDeviceId: string | null | undefined
): Promise<boolean> {
  if (!isSupabaseConfigured || isAdmin) return true;

  const currentDeviceId = await readDeviceId();

  // If Admin recently unbanned & reset device lock (activeDeviceId is null), re-bind to current device immediately
  if (!activeDeviceId) {
    if (currentDeviceId) {
      try {
        const admin = createSupabaseAdminClient();
        await admin
          .from("profiles")
          .update({
            active_device_id: currentDeviceId,
            device_locked_at: new Date().toISOString(),
          })
          .eq("id", userId)
          .is("active_device_id", null);
      } catch {
        // non-fatal
      }
    }
    return true;
  }

  if (currentDeviceId === activeDeviceId) return true;

  try {
    const admin = createSupabaseAdminClient();
    await admin
      .from("profiles")
      .update({
        is_suspended: true,
        ban_reason: AUTO_BAN_REASON,
      })
      .eq("id", userId);
  } catch {
    // fallback still blocks session
  }
  return false;
}
