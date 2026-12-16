"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  clearAdminSessionCookie,
  clearDevSessionCookie,
  getAdminCredentials,
  isAdminSessionValid,
  saveAdminCredentials,
  setAdminSessionCookie,
  setDevSessionCookie,
  verifyAdminLogin,
  verifyDevLogin,
} from "@/lib/panel-auth";

export type PanelAuthState = {
  error?: string;
  success?: string;
};

export async function adminLoginAction(
  _prev: PanelAuthState | undefined,
  formData: FormData
): Promise<PanelAuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "ইমেইল এবং পাসওয়ার্ড দিন।" };
  }

  const ok = await verifyAdminLogin(email, password);
  if (!ok) {
    return { error: "অ্যাডমিন ইমেইল বা পাসওয়ার্ড সঠিক নয়।" };
  }

  await setAdminSessionCookie(email);
  redirect("/dh-admin");
}

export async function adminLogoutAction() {
  await clearAdminSessionCookie();
  redirect("/dh-admin/login");
}

export async function updateAdminCredentialsAction(
  _prev: PanelAuthState | undefined,
  formData: FormData
): Promise<PanelAuthState> {
  const valid = await isAdminSessionValid();
  if (!valid) {
    return { error: "অনুমতি নেই। আবার লগইন করুন।" };
  }

  const currentPassword = String(formData.get("currentPassword") ?? "");
  const newEmail = String(formData.get("newEmail") ?? "").trim().toLowerCase();
  const newPassword = String(formData.get("newPassword") ?? "");

  if (!newEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
    return { error: "সঠিক নতুন ইমেইল ঠিকানা দিন।" };
  }
  if (newPassword.length < 6) {
    return { error: "নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।" };
  }

  const current = await getAdminCredentials();
  const currentOk = await verifyAdminLogin(current.email, currentPassword);
  if (!currentOk) {
    return { error: "বর্তমান পাসওয়ার্ড সঠিক নয়।" };
  }

  await saveAdminCredentials(newEmail, newPassword);
  await setAdminSessionCookie(newEmail);
  revalidatePath("/dh-admin/settings");
  return { success: "অ্যাডমিন ইমেইল ও পাসওয়ার্ড সফলভাবে পরিবর্তন করা হয়েছে।" };
}

export async function devLoginAction(
  _prev: PanelAuthState | undefined,
  formData: FormData
): Promise<PanelAuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "ইমেইল এবং পাসওয়ার্ড দিন।" };
  }

  if (!verifyDevLogin(email, password)) {
    return { error: "ডেভেলপার ইমেইল বা পাসওয়ার্ড সঠিক নয়।" };
  }

  await setDevSessionCookie();
  redirect("/zdots-dev");
}

export async function devLogoutAction() {
  await clearDevSessionCookie();
  redirect("/zdots-dev/login");
}
