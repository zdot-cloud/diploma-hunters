import { cache } from "react";
import { redirect } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "./supabase/server";
import { isSupabaseConfigured } from "./supabase/config";
import { verifyActiveDeviceSession } from "./device-lock";
import { isAdminSessionValid } from "./panel-auth";
import type { Profile } from "./types";

export type AuthContext = {
  user: User;
  profile: Profile | null;
  isAdmin: boolean;
};

export const getCurrentUser = cache(async (): Promise<AuthContext | null> => {
  if (!isSupabaseConfigured) return null;
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;

    const [{ data: profileRow }, { data: adminRow }] = await Promise.all([
      supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
      supabase.from("admin_roles").select("role").eq("user_id", user.id).maybeSingle(),
    ]);

    const profile: Profile | null = profileRow
      ? {
          id: profileRow.id,
          fullName: profileRow.full_name ?? user.user_metadata?.full_name ?? "",
          email: profileRow.email ?? user.email ?? "",
          phone: profileRow.phone ?? null,
          department: (profileRow.department as string | null) ?? null,
          avatarUrl: profileRow.avatar_url ?? null,
          isSuspended: Boolean(profileRow.is_suspended),
          activeDeviceId: (profileRow.active_device_id as string | null) ?? null,
          banReason: (profileRow.ban_reason as string | null) ?? null,
          sessionVersion: Number(profileRow.session_version ?? 1),
          createdAt: profileRow.created_at,
        }
      : null;

    return { user, profile, isAdmin: Boolean(adminRow?.role) };
  } catch {
    return null;
  }
});

export async function requireUser(nextPath = "/dashboard"): Promise<AuthContext> {
  const auth = await getCurrentUser();
  if (!auth) {
    redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  }
  if (auth.profile?.isSuspended) {
    redirect("/suspended?reason=device");
  }
  const status = await verifyActiveDeviceSession(
    auth.user.id,
    auth.isAdmin,
    auth.profile
  );
  if (status === "banned") {
    redirect("/suspended?reason=device");
  }
  if (status === "relogin") {
    redirect(`/login?notice=relogin&next=${encodeURIComponent(nextPath)}`);
  }
  return auth;
}

export async function requireAdmin(): Promise<AuthContext> {
  const panelValid = await isAdminSessionValid();
  if (panelValid) {
    const auth = await getCurrentUser();
    if (auth) return { ...auth, isAdmin: true };
    return {
      user: { id: "panel-admin", email: "admin@diplomahunters.com" } as User,
      profile: null,
      isAdmin: true,
    };
  }
  const auth = await getCurrentUser();
  if (!auth || !auth.isAdmin) {
    redirect("/dh-admin/login");
  }
  return auth;
}
