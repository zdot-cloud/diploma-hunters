"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSiteSettings } from "@/lib/data";
import { defaultSettings, COVER_BUCKET, MAX_COVER_BYTES, MAX_PDF_BYTES, PDF_BUCKET, PREVIEW_BUCKET } from "@/lib/constants";
import { bundlePdfItemSchema, paymentSettingsSchema, productSchema, siteSettingsSchema } from "@/lib/validation";
import type { BundlePdfItem, SiteSettings } from "@/lib/types";

export type AdminActionState = {
  success?: string;
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

function fileExtension(name: string) {
  const parts = name.split(".");
  return parts.length > 1 ? parts.pop()!.toLowerCase() : "";
}

const uploadKinds = {
  cover: {
    bucket: COVER_BUCKET,
    max: MAX_COVER_BYTES,
    allowed: ["png", "jpg", "jpeg", "webp"],
    mime: ["image/png", "image/jpeg", "image/webp"],
  },
  pdf: {
    bucket: PDF_BUCKET,
    max: MAX_PDF_BYTES,
    allowed: ["pdf"],
    mime: ["application/pdf"],
  },
  preview: {
    bucket: PREVIEW_BUCKET,
    max: MAX_PDF_BYTES,
    allowed: ["pdf"],
    mime: ["application/pdf"],
  },
} as const;

export type UploadKind = keyof typeof uploadKinds;

export async function createUploadTargetAction(
  kind: UploadKind,
  originalName: string,
  size: number
): Promise<{ error?: string; bucket?: string; path?: string; token?: string }> {
  await requireAdmin();
  const config = uploadKinds[kind];
  if (!config) return { error: "Invalid upload type." };

  const ext = fileExtension(originalName);
  if (!(config.allowed as readonly string[]).includes(ext)) {
    return { error: `Unsupported file type. Allowed: ${config.allowed.join(", ")}` };
  }
  if (!Number.isFinite(size) || size <= 0) return { error: "Invalid file." };
  if (size > config.max) {
    return { error: `File is too large. Maximum ${(config.max / 1024 / 1024).toFixed(0)} MB.` };
  }

  try {
    const admin = createSupabaseAdminClient();
    const path = `${kind}/${crypto.randomUUID()}.${ext}`;
    const { data, error } = await admin.storage.from(config.bucket).createSignedUploadUrl(path);
    if (error || !data) return { error: "Could not prepare the upload. Try again." };
    return { bucket: config.bucket, path: data.path ?? path, token: data.token };
  } catch {
    return { error: "Storage is not configured. Check your Supabase environment variables." };
  }
}

export async function saveProductAction(formData: FormData): Promise<{ error?: string }> {
  const auth = await requireAdmin();

  const raw = {
    id: (formData.get("id") as string) || undefined,
    title: formData.get("title"),
    slug: formData.get("slug"),
    shortDescription: formData.get("shortDescription"),
    description: formData.get("description"),
    priceBdt: formData.get("priceBdt"),
    category: formData.get("category"),
    pageCount: formData.get("pageCount") || 0,
    edition: formData.get("edition") || undefined,
    coverPath: formData.get("coverPath") || undefined,
    filePath: formData.get("filePath") || undefined,
    previewPath: formData.get("previewPath") || undefined,
    fileSizeBytes: formData.get("fileSizeBytes") || 0,
    isActive: formData.get("isActive") === "true",
    isFeatured: formData.get("isFeatured") === "true",
    sortOrder: formData.get("sortOrder") || 0,
  };

  const parsed = productSchema.safeParse(raw);
  if (!parsed.success) {
    const first = Object.values(parsed.error.flatten().fieldErrors)[0]?.[0];
    return { error: first ?? "Please check the product fields." };
  }

  const data = parsed.data;

  let bundlePdfs: BundlePdfItem[] = [];
  const rawBundle = formData.get("bundlePdfs");
  if (typeof rawBundle === "string" && rawBundle.trim()) {
    try {
      const parsedJson = JSON.parse(rawBundle);
      if (Array.isArray(parsedJson)) {
        const validated = parsedJson.map((item) => bundlePdfItemSchema.safeParse(item));
        const failed = validated.find((v) => !v.success);
        if (failed) {
          return { error: "Please check all included PDF titles in the bundle." };
        }
        bundlePdfs = validated.flatMap((v) => (v.success ? [v.data] : []));
      }
    } catch {
      return { error: "Invalid bundle PDFs data." };
    }
  }

  for (const item of bundlePdfs) {
    if (item.filePath && !item.filePath.startsWith("pdf/")) {
      return { error: "Invalid bundle PDF file path." };
    }
  }

  const firstBundlePath = bundlePdfs.find((b) => b.filePath)?.filePath ?? null;
  const resolvedFilePath = data.filePath ?? firstBundlePath;

  if (!data.id && !resolvedFilePath && bundlePdfs.length === 0) {
    return { error: "Upload at least one PDF file before publishing." };
  }
  if (data.coverPath && !data.coverPath.startsWith("cover/")) {
    return { error: "Invalid cover path." };
  }
  if (resolvedFilePath && !resolvedFilePath.startsWith("pdf/")) {
    return { error: "Invalid PDF path." };
  }
  if (data.previewPath && !data.previewPath.startsWith("preview/")) {
    return { error: "Invalid preview path." };
  }

  const admin = createSupabaseAdminClient();
  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(auth.user.id);

  const payload: Record<string, unknown> = {
    title: data.title,
    slug: data.slug,
    short_description: data.shortDescription,
    description: data.description,
    price_bdt: data.priceBdt,
    category: data.category,
    file_path: resolvedFilePath,
    preview_path: data.previewPath ?? null,
    file_size_bytes: data.fileSizeBytes ?? null,
    page_count: data.pageCount || null,
    edition: data.edition || null,
    is_active: data.isActive,
    is_featured: data.isFeatured,
    sort_order: data.sortOrder,
    bundle_pdfs: bundlePdfs,
  };

  if (isUuid && !data.id) {
    payload.created_by = auth.user.id;
  }

  const coverUrlInput = String(formData.get("coverUrl") ?? "").trim();
  const removeCover = formData.get("removeCover") === "true";

  if (data.coverPath) {
    const { data: publicUrl } = admin.storage.from(COVER_BUCKET).getPublicUrl(data.coverPath);
    payload.cover_url = publicUrl.publicUrl;
  } else if (removeCover) {
    payload.cover_url = null;
  } else if (coverUrlInput && /^https?:\/\//i.test(coverUrlInput)) {
    payload.cover_url = coverUrlInput;
  }

  const runSave = (body: Record<string, unknown>) =>
    data.id ? admin.from("products").update(body).eq("id", data.id) : admin.from("products").insert(body);

  let { error } = await runSave(payload);
  if (error && error.code === "42703") {
    const { bundle_pdfs: _ignored, ...fallbackPayload } = payload;
    ({ error } = await runSave(fallbackPayload));
  }
  if (error) {
    if (error.code === "23505") return { error: "That slug is already used by another PDF." };
    return { error: "Could not save the product. Please try again." };
  }

  revalidatePath("/", "layout");
  revalidatePath("/dh-admin/products");
  redirect("/dh-admin/products");
}

export async function deleteProductAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) redirect("/dh-admin/products");

  const admin = createSupabaseAdminClient();
  const { data: product } = await admin
    .from("products")
    .select("cover_url, file_path, preview_path, bundle_pdfs")
    .eq("id", id)
    .maybeSingle();

  const { error } = await admin.from("products").delete().eq("id", id);
  if (error) {
    redirect(`/dh-admin/products?error=${encodeURIComponent("This PDF has orders attached and can’t be deleted. Deactivate it instead.")}`);
  }

  const pdfPathsToRemove = new Set<string>();
  if (product?.file_path) pdfPathsToRemove.add(product.file_path);
  if (Array.isArray(product?.bundle_pdfs)) {
    for (const item of product.bundle_pdfs as { filePath?: string | null }[]) {
      if (item?.filePath) pdfPathsToRemove.add(item.filePath);
    }
  }
  if (pdfPathsToRemove.size > 0) {
    await admin.storage.from(PDF_BUCKET).remove(Array.from(pdfPathsToRemove));
  }
  if (product?.preview_path) {
    await admin.storage.from(PREVIEW_BUCKET).remove([product.preview_path]);
  }
  if (product?.cover_url) {
    const marker = `/object/public/${COVER_BUCKET}/`;
    const idx = product.cover_url.indexOf(marker);
    if (idx !== -1) {
      await admin.storage.from(COVER_BUCKET).remove([product.cover_url.slice(idx + marker.length)]);
    }
  }

  revalidatePath("/", "layout");
  revalidatePath("/dh-admin/products");
  redirect("/dh-admin/products?deleted=1");
}

export async function toggleProductActiveAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const next = formData.get("next") === "true";
  if (!id) return;
  const admin = createSupabaseAdminClient();
  await admin.from("products").update({ is_active: next }).eq("id", id);
  revalidatePath("/", "layout");
  revalidatePath("/dh-admin/products");
}

export async function reviewOrderAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const decision = String(formData.get("decision") ?? "");
  const note = String(formData.get("note") ?? "").slice(0, 1000);
  if (!id || !["approve", "reject"].includes(decision)) redirect("/dh-admin/orders");

  const admin = createSupabaseAdminClient();
  const { data: order, error: fetchErr } = await admin
    .from("orders")
    .select("id, user_id, product_id, status")
    .eq("id", id)
    .maybeSingle();

  if (fetchErr || !order) {
    redirect(`/dh-admin/orders/${id}?error=${encodeURIComponent("Order not found.")}`);
  }
  if (order.status !== "pending") {
    redirect(`/dh-admin/orders/${id}?error=${encodeURIComponent("This order has already been reviewed.")}`);
  }

  const nextStatus = decision === "approve" ? "approved" : "rejected";
  const { error: updateErr } = await admin
    .from("orders")
    .update({
      status: nextStatus,
      admin_note: note || null,
      reviewed_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (updateErr) {
    redirect(`/dh-admin/orders/${id}?error=${encodeURIComponent(updateErr.message)}`);
  }

  if (nextStatus === "approved") {
    const { error: purchaseErr } = await admin
      .from("purchases")
      .upsert(
        { user_id: order.user_id, product_id: order.product_id, order_id: order.id },
        { onConflict: "user_id,product_id" }
      );
    if (purchaseErr) {
      redirect(`/dh-admin/orders/${id}?error=${encodeURIComponent(purchaseErr.message)}`);
    }
  }

  revalidatePath("/dh-admin");
  revalidatePath("/dh-admin/orders");
  revalidatePath(`/dh-admin/orders/${id}`);
  revalidatePath("/dashboard", "layout");
  redirect(`/dh-admin/orders/${id}?reviewed=1`);
}

export async function suspendStudentAction(formData: FormData) {
  const auth = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const suspend = formData.get("suspend") === "true";
  const returnTo = String(formData.get("returnTo") ?? "");
  if (!id) redirect("/dh-admin/students");

  const targetBase =
    returnTo === "/dh-admin" || returnTo === "/dh-admin/students"
      ? returnTo
      : `/dh-admin/students/${id}`;

  if (id === auth.user.id) {
    redirect(`${targetBase}?error=${encodeURIComponent("You cannot suspend your own account.")}`);
  }

  const admin = createSupabaseAdminClient();
  const { data: existingProfile } = await admin
    .from("profiles")
    .select("session_version")
    .eq("id", id)
    .maybeSingle();
  const nextSessionVersion =
    Number((existingProfile as { session_version?: number } | null)?.session_version ?? 1) + 1;

  const updateBody: Record<string, unknown> = suspend
    ? {
        is_suspended: true,
        ban_reason: "অ্যাডমিন কর্তৃক অ্যাকাউন্ট ব্যান/স্থগিত করা হয়েছে।",
        session_version: nextSessionVersion,
      }
    : {
        is_suspended: false,
        active_device_id: null,
        ban_reason: null,
        device_locked_at: null,
        session_version: nextSessionVersion,
      };
  let { error } = await admin.from("profiles").update(updateBody).eq("id", id);
  if (error && error.code === "42703") {
    const fallbackBody = suspend
      ? { is_suspended: true, ban_reason: "অ্যাডমিন কর্তৃক অ্যাকাউন্ট ব্যান/স্থগিত করা হয়েছে।" }
      : { is_suspended: false, active_device_id: null, ban_reason: null, device_locked_at: null };
    ({ error } = await admin.from("profiles").update(fallbackBody).eq("id", id));
  }
  if (error) {
    redirect(`${targetBase}?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/dh-admin");
  revalidatePath("/dh-admin/students");
  revalidatePath(`/dh-admin/students/${id}`);
  revalidatePath("/dashboard", "layout");
  revalidatePath("/suspended");
  redirect(`${targetBase}?updated=1`);
}

export async function resetStudentPasswordAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const newPassword = String(formData.get("newPassword") ?? "").trim();

  if (!id) redirect("/dh-admin/students");
  if (newPassword.length < 6) {
    redirect(
      `/dh-admin/students/${id}?error=${encodeURIComponent("নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।")}`
    );
  }

  const admin = createSupabaseAdminClient();
  const { error } = await admin.auth.admin.updateUserById(id, { password: newPassword });
  if (error) {
    redirect(`/dh-admin/students/${id}?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath(`/dh-admin/students/${id}`);
  redirect(`/dh-admin/students/${id}?passwordReset=1`);
}

async function writeSiteSettings(partial: Partial<SiteSettings>) {
  const admin = createSupabaseAdminClient();
  const current = await getSiteSettings();
  const merged: SiteSettings = {
    ...defaultSettings,
    ...current,
    ...partial,
    socialLinks: { ...current.socialLinks, ...(partial.socialLinks ?? {}) },
  };
  const { error } = await admin
    .from("site_settings")
    .upsert({ key: "site", value: merged, updated_at: new Date().toISOString() });
  return error;
}

export async function updatePaymentSettingsAction(
  _prev: AdminActionState | undefined,
  formData: FormData
): Promise<AdminActionState> {
  await requireAdmin();
  const parsed = paymentSettingsSchema.safeParse({
    bkashNumber: formData.get("bkashNumber"),
    nagadNumber: formData.get("nagadNumber"),
    rocketNumber: formData.get("rocketNumber"),
    paymentInstructions: formData.get("paymentInstructions"),
  });
  if (!parsed.success) {
    return {
      error: "Please check the payment fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const error = await writeSiteSettings(parsed.data);
  if (error) return { error: "Could not save payment settings." };

  revalidatePath("/", "layout");
  revalidatePath("/checkout", "layout");
  revalidatePath("/dh-admin/settings");
  return { success: "Payment settings saved." };
}

export async function updateSiteSettingsAction(
  _prev: AdminActionState | undefined,
  formData: FormData
): Promise<AdminActionState> {
  await requireAdmin();
  const parsed = siteSettingsSchema.safeParse({
    brandName: formData.get("brandName"),
    tagline: formData.get("tagline"),
    heroEyebrow: formData.get("heroEyebrow"),
    heroHeading: formData.get("heroHeading"),
    heroSubheading: formData.get("heroSubheading"),
    announcement: formData.get("announcement"),
    contactEmail: formData.get("contactEmail"),
    contactPhone: formData.get("contactPhone"),
    contactAddress: formData.get("contactAddress"),
    whatsappUsername: formData.get("whatsappUsername") ?? "@diplomahunters.byshad",
    howToBuyVideoUrl: formData.get("howToBuyVideoUrl") ?? "",
    youtube: formData.get("youtube"),
    facebook: formData.get("facebook"),
    telegram: formData.get("telegram"),
    instagram: formData.get("instagram"),
  });
  if (!parsed.success) {
    return {
      error: "Please check the website fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const {
    youtube,
    facebook,
    telegram,
    instagram,
    ...rest
  } = parsed.data;

  const error = await writeSiteSettings({
    ...rest,
    socialLinks: { youtube, facebook, telegram, instagram },
  });
  if (error) return { error: "Could not save website settings." };

  revalidatePath("/", "layout");
  revalidatePath("/dh-admin/settings");
  return { success: "Website settings saved." };
}
