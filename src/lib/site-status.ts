import { promises as fs } from "fs";
import path from "path";
import { defaultSettings } from "@/lib/constants";
import { getSiteSettings } from "@/lib/data";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { SiteSettings } from "@/lib/types";

const LOCAL_STATE_PATH = path.join(process.cwd(), ".next", "site-status.json");

export type SiteStatus = {
  siteEnabled: boolean;
  maintenanceMessage: string;
};

async function readLocalStatus(): Promise<SiteStatus> {
  try {
    const raw = await fs.readFile(LOCAL_STATE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<SiteStatus>;
    return {
      siteEnabled: parsed.siteEnabled ?? true,
      maintenanceMessage: parsed.maintenanceMessage || defaultSettings.maintenanceMessage!,
    };
  } catch {
    return {
      siteEnabled: true,
      maintenanceMessage: defaultSettings.maintenanceMessage!,
    };
  }
}

export async function getSiteStatus(): Promise<SiteStatus> {
  if (!isSupabaseConfigured) {
    return readLocalStatus();
  }
  const settings = await getSiteSettings();
  return {
    siteEnabled: settings.siteEnabled ?? true,
    maintenanceMessage: settings.maintenanceMessage || defaultSettings.maintenanceMessage!,
  };
}

export async function setSiteStatus(next: SiteStatus): Promise<void> {
  if (!isSupabaseConfigured) {
    await fs.mkdir(path.dirname(LOCAL_STATE_PATH), { recursive: true });
    await fs.writeFile(LOCAL_STATE_PATH, JSON.stringify(next, null, 2), "utf8");
    return;
  }

  const admin = createSupabaseAdminClient();
  const current = await getSiteSettings();
  const merged: SiteSettings = {
    ...defaultSettings,
    ...current,
    siteEnabled: next.siteEnabled,
    maintenanceMessage: next.maintenanceMessage,
  };
  await admin
    .from("site_settings")
    .upsert({ key: "site", value: merged, updated_at: new Date().toISOString() });
}
