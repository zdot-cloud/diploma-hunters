import { createSupabaseServerClient } from "./supabase/server";
import { isSupabaseConfigured } from "./supabase/config";
import { defaultSettings } from "./constants";
import { demoProducts } from "./demo-data";
import type { BundlePdfItem, Product, SiteSettings } from "./types";

function parseBundlePdfs(raw: unknown): BundlePdfItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === "object")
    .map((item, idx) => ({
      id: String(item.id ?? `pdf-${idx + 1}`),
      title: String(item.title ?? `PDF ${idx + 1}`),
      filePath: (item.filePath as string | null) ?? (item.file_path as string | null) ?? null,
      fileSizeBytes: item.fileSizeBytes != null ? Number(item.fileSizeBytes) : null,
      pageCount: item.pageCount != null ? Number(item.pageCount) : null,
    }));
}

function mapProduct(row: Record<string, unknown>): Product {
  return {
    id: String(row.id),
    title: String(row.title),
    slug: String(row.slug),
    shortDescription: String(row.short_description ?? ""),
    description: String(row.description ?? ""),
    priceBdt: Number(row.price_bdt ?? 0),
    category: String(row.category ?? "First Semester"),
    coverUrl: (row.cover_url as string | null) ?? null,
    filePath: (row.file_path as string | null) ?? null,
    previewPath: (row.preview_path as string | null) ?? null,
    fileSizeBytes: row.file_size_bytes ? Number(row.file_size_bytes) : null,
    pageCount: row.page_count ? Number(row.page_count) : null,
    edition: (row.edition as string | null) ?? null,
    isActive: Boolean(row.is_active),
    isFeatured: Boolean(row.is_featured),
    sortOrder: Number(row.sort_order ?? 0),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at ?? row.created_at),
    bundlePdfs: parseBundlePdfs(row.bundle_pdfs),
  };
}

function filterDemo(opts?: { search?: string; category?: string; featuredOnly?: boolean }) {
  let items = [...demoProducts];
  if (opts?.featuredOnly) items = items.filter((p) => p.isFeatured);
  if (opts?.category && opts.category !== "All") {
    items = items.filter((p) => p.category.toLowerCase() === opts.category!.toLowerCase());
  }
  if (opts?.search) {
    const q = opts.search.toLowerCase();
    items = items.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }
  return items;
}

export async function getProducts(opts?: {
  search?: string;
  category?: string;
  featuredOnly?: boolean;
  limit?: number;
}): Promise<Product[]> {
  if (!isSupabaseConfigured) {
    const items = filterDemo(opts);
    return opts?.limit ? items.slice(0, opts.limit) : items;
  }
  try {
    const supabase = await createSupabaseServerClient();
    let query = supabase
      .from("products")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (opts?.featuredOnly) query = query.eq("is_featured", true);
    if (opts?.category && opts.category !== "All") query = query.ilike("category", opts.category);
    if (opts?.search) {
      const safe = opts.search.replace(/[%,]/g, " ").trim();
      if (safe) {
        query = query.or(
          `title.ilike.%${safe}%,short_description.ilike.%${safe}%,category.ilike.%${safe}%`
        );
      }
    }
    if (opts?.limit) query = query.limit(opts.limit);

    const { data, error } = await query;
    if (error || !data) return filterDemo(opts);
    return data.map(mapProduct);
  } catch {
    return filterDemo(opts);
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!isSupabaseConfigured) {
    return demoProducts.find((p) => p.slug === slug) ?? null;
  }
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .eq("is_active", true)
      .maybeSingle();
    if (error || !data) return null;
    return mapProduct(data);
  } catch {
    return null;
  }
}

export async function getProductById(id: string): Promise<Product | null> {
  if (!isSupabaseConfigured) return demoProducts.find((p) => p.id === id) ?? null;
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.from("products").select("*").eq("id", id).maybeSingle();
    if (error || !data) return null;
    return mapProduct(data);
  } catch {
    return null;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!isSupabaseConfigured) return defaultSettings;
  try {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("site_settings")
      .select("value")
      .eq("key", "site")
      .maybeSingle();
    if (!data?.value) return defaultSettings;
    const value = data.value as Partial<SiteSettings>;
    return {
      ...defaultSettings,
      ...value,
      socialLinks: { ...defaultSettings.socialLinks, ...(value.socialLinks ?? {}) },
    };
  } catch {
    return defaultSettings;
  }
}

export { mapProduct };
