"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isDevSessionValid } from "@/lib/panel-auth";
import { setSiteStatus } from "@/lib/site-status";
import { defaultSettings } from "@/lib/constants";

export async function toggleSiteStatusAction(formData: FormData) {
  const valid = await isDevSessionValid();
  if (!valid) {
    redirect("/zdots-dev/login");
  }

  const nextEnabled = formData.get("siteEnabled") === "true";
  const maintenanceMessage =
    String(formData.get("maintenanceMessage") ?? "").trim() ||
    defaultSettings.maintenanceMessage!;

  await setSiteStatus({
    siteEnabled: nextEnabled,
    maintenanceMessage,
  });

  revalidatePath("/", "layout");
  revalidatePath("/dashboard", "layout");
  revalidatePath("/zdots-dev");
}
