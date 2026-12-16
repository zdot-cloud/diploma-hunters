import crypto from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { cookies } from "next/headers";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";

// Immutable ZDOTS Developer Credentials — CANNOT be changed
const ZDOTS_DEV_EMAIL = "dev@zdots.net";
const ZDOTS_DEV_PASSWORD = "ilovezdots404";

// Initial random Admin Credentials — Admin can change both email & password inside /dh-admin/settings
export const DEFAULT_ADMIN_EMAIL = "admin.dh792@diplomahunters.com";
export const DEFAULT_ADMIN_PASSWORD = "DH#Adm792!xK9";

export const ADMIN_COOKIE = "dh_admin_session";
export const DEV_COOKIE = "dh_dev_session";

const LOCAL_ADMIN_CREDS_PATH = path.join(process.cwd(), ".next", "admin-credentials.json");
const SESSION_SECRET =
  process.env.PANEL_SESSION_SECRET ||
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  "diploma-hunters-zdots-session-secret-2026";

type StoredAdminCreds = {
  email: string;
  passwordHash: string;
  updatedAt: string;
};

function hashPassword(password: string) {
  return crypto.createHash("sha256").update(`dh-salt:${password}`).digest("hex");
}

function signToken(payload: string) {
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

function verifyToken(token: string | undefined, expectedPrefix: string): boolean {
  if (!token) return false;
  const lastDot = token.lastIndexOf(".");
  if (lastDot === -1) return false;
  const payload = token.slice(0, lastDot);
  const sig = token.slice(lastDot + 1);
  if (!payload.startsWith(`${expectedPrefix}:`)) return false;
  const expectedSig = crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function getAdminCredentials(): Promise<StoredAdminCreds> {
  const fallback: StoredAdminCreds = {
    email: DEFAULT_ADMIN_EMAIL,
    passwordHash: hashPassword(DEFAULT_ADMIN_PASSWORD),
    updatedAt: new Date(0).toISOString(),
  };

  if (isSupabaseConfigured) {
    try {
      const admin = createSupabaseAdminClient();
      const { data } = await admin
        .from("site_settings")
        .select("value")
        .eq("key", "admin_credentials")
        .maybeSingle();
      if (data?.value && typeof data.value === "object") {
        const val = data.value as Partial<StoredAdminCreds>;
        if (val.email && val.passwordHash) {
          return {
            email: val.email,
            passwordHash: val.passwordHash,
            updatedAt: val.updatedAt || new Date().toISOString(),
          };
        }
      }
      return fallback;
    } catch {
      return fallback;
    }
  }

  try {
    const raw = await fs.readFile(LOCAL_ADMIN_CREDS_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<StoredAdminCreds>;
    if (parsed.email && parsed.passwordHash) {
      return {
        email: parsed.email,
        passwordHash: parsed.passwordHash,
        updatedAt: parsed.updatedAt || new Date().toISOString(),
      };
    }
  } catch {
    // use fallback
  }
  return fallback;
}

export async function saveAdminCredentials(email: string, newPassword: string): Promise<void> {
  const record: StoredAdminCreds = {
    email: email.trim().toLowerCase(),
    passwordHash: hashPassword(newPassword),
    updatedAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured) {
    const admin = createSupabaseAdminClient();
    await admin
      .from("site_settings")
      .upsert({ key: "admin_credentials", value: record, updated_at: record.updatedAt });
    return;
  }

  await fs.mkdir(path.dirname(LOCAL_ADMIN_CREDS_PATH), { recursive: true });
  await fs.writeFile(LOCAL_ADMIN_CREDS_PATH, JSON.stringify(record, null, 2), "utf8");
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function verifyAdminLogin(email: string, password: string): Promise<boolean> {
  const creds = await getAdminCredentials();
  const normalized = email.trim().toLowerCase();
  return (
    safeEqual(normalized, creds.email.toLowerCase()) &&
    safeEqual(hashPassword(password), creds.passwordHash)
  );
}

export function verifyDevLogin(email: string, password: string): boolean {
  return (
    safeEqual(email.trim().toLowerCase(), ZDOTS_DEV_EMAIL) &&
    safeEqual(password, ZDOTS_DEV_PASSWORD)
  );
}

export async function setAdminSessionCookie(email: string) {
  const store = await cookies();
  store.set(ADMIN_COOKIE, signToken(`admin:${email.toLowerCase()}`), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearAdminSessionCookie() {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
}

export async function isAdminSessionValid(): Promise<boolean> {
  const store = await cookies();
  return verifyToken(store.get(ADMIN_COOKIE)?.value, "admin");
}

export async function setDevSessionCookie() {
  const store = await cookies();
  store.set(DEV_COOKIE, signToken(`dev:${ZDOTS_DEV_EMAIL}`), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearDevSessionCookie() {
  const store = await cookies();
  store.delete(DEV_COOKIE);
}

export async function isDevSessionValid(): Promise<boolean> {
  const store = await cookies();
  return verifyToken(store.get(DEV_COOKIE)?.value, "dev");
}
