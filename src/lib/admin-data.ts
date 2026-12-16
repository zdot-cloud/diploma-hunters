import { createSupabaseAdminClient } from "./supabase/admin";
import { mapProduct } from "./data";
import { mapOrder } from "./orders";
import type { AdminOverview, OrderStatus, OrderWithProduct, Product, Profile } from "./types";

type Row = Record<string, unknown>;

export type AdminOrder = OrderWithProduct & {
  student: {
    fullName: string;
    email: string;
    phone: string | null;
    department: string | null;
  } | null;
};

export type AdminStudent = Profile & {
  purchaseCount: number;
  approvedCount: number;
  pendingCount: number;
};

async function fetchAllBatched<T>(
  fetchPage: (from: number, to: number) => Promise<{ data: T[] | null }>,
  pageSize = 1000,
  maxRows = 10000
): Promise<T[]> {
  const all: T[] = [];
  for (let offset = 0; offset < maxRows; offset += pageSize) {
    const { data } = await fetchPage(offset, offset + pageSize - 1);
    const chunk = data ?? [];
    all.push(...chunk);
    if (chunk.length < pageSize) break;
  }
  return all;
}

export async function getAdminOverview(): Promise<AdminOverview> {
  const admin = createSupabaseAdminClient();
  const [students, products, rows] = await Promise.all([
    admin.from("profiles").select("id", { count: "exact", head: true }),
    admin.from("products").select("id", { count: "exact", head: true }),
    fetchAllBatched<{ status: OrderStatus; amount_bdt: number }>(async (from, to) => {
      const res = await admin.from("orders").select("status, amount_bdt").range(from, to);
      return { data: (res.data ?? []) as { status: OrderStatus; amount_bdt: number }[] };
    }),
  ]);

  return {
    totalStudents: students.count ?? 0,
    totalProducts: products.count ?? 0,
    totalOrders: rows.length,
    pendingOrders: rows.filter((o) => o.status === "pending").length,
    approvedOrders: rows.filter((o) => o.status === "approved").length,
    rejectedOrders: rows.filter((o) => o.status === "rejected").length,
    totalRevenue: rows
      .filter((o) => o.status === "approved")
      .reduce((sum, o) => sum + Number(o.amount_bdt ?? 0), 0),
  };
}

export async function getAdminOrders(status?: OrderStatus | "all"): Promise<AdminOrder[]> {
  const admin = createSupabaseAdminClient();
  const data = await fetchAllBatched<Row>(async (from, to) => {
    let query = admin
      .from("orders")
      .select("*, products(*), payments(*)")
      .order("created_at", { ascending: false })
      .range(from, to);

    if (status && status !== "all") query = query.eq("status", status);
    const res = await query;
    return { data: (res.data ?? []) as Row[] };
  }, 500, 5000);

  if (data.length === 0) return [];

  const userIds = Array.from(new Set(data.map((row: Row) => String(row.user_id))));
  const profileMap = new Map<
    string,
    { fullName: string; email: string; phone: string | null; department: string | null }
  >();

  // Chunk `.in(...)` to avoid HTTP 414 URI Too Long with 1,000+ students
  for (let i = 0; i < userIds.length; i += 150) {
    const chunk = userIds.slice(i, i + 150);
    const { data: profiles } = await admin
      .from("profiles")
      .select("id, full_name, email, phone, department")
      .in("id", chunk);

    (profiles ?? []).forEach((p: Row) =>
      profileMap.set(String(p.id), {
        fullName: String(p.full_name ?? ""),
        email: String(p.email ?? ""),
        phone: (p.phone as string | null) ?? null,
        department: (p.department as string | null) ?? null,
      })
    );
  }

  return data.map((row: Row) => ({
    ...mapOrder(row),
    student: profileMap.get(String(row.user_id)) ?? null,
  }));
}

export async function getAdminOrder(id: string): Promise<AdminOrder | null> {
  const admin = createSupabaseAdminClient();
  const { data } = await admin
    .from("orders")
    .select("*, products(*), payments(*)")
    .eq("id", id)
    .maybeSingle();
  if (!data) return null;

  const { data: profile } = await admin
    .from("profiles")
    .select("full_name, email, phone, department")
    .eq("id", data.user_id)
    .maybeSingle();

  return {
    ...mapOrder(data),
    student: profile
      ? {
          fullName: String(profile.full_name ?? ""),
          email: String(profile.email ?? ""),
          phone: (profile.phone as string | null) ?? null,
          department: (profile.department as string | null) ?? null,
        }
      : null,
  };
}

export async function getAdminProducts(): Promise<Product[]> {
  const admin = createSupabaseAdminClient();
  const { data } = await admin.from("products").select("*").order("sort_order", { ascending: true });
  return (data ?? []).map(mapProduct);
}

export async function getAdminProduct(id: string): Promise<Product | null> {
  const admin = createSupabaseAdminClient();
  const { data } = await admin.from("products").select("*").eq("id", id).maybeSingle();
  return data ? mapProduct(data) : null;
}

export async function getAdminStudents(search?: string): Promise<AdminStudent[]> {
  const admin = createSupabaseAdminClient();
  const safe = search ? search.replace(/[%,]/g, " ").trim() : "";

  const [data, purchases, orders] = await Promise.all([
    fetchAllBatched<Row>(async (from, to) => {
      let query = admin
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false })
        .range(from, to);
      if (safe) {
        query = query.or(
          `full_name.ilike.%${safe}%,phone.ilike.%${safe}%,department.ilike.%${safe}%,email.ilike.%${safe}%`
        );
      }
      const res = await query;
      return { data: (res.data ?? []) as Row[] };
    }),
    fetchAllBatched<Row>(async (from, to) => {
      const res = await admin.from("purchases").select("user_id").range(from, to);
      return { data: (res.data ?? []) as Row[] };
    }),
    fetchAllBatched<Row>(async (from, to) => {
      const res = await admin.from("orders").select("user_id, status").range(from, to);
      return { data: (res.data ?? []) as Row[] };
    }),
  ]);

  if (data.length === 0) return [];

  const purchaseCounts = new Map<string, number>();
  purchases.forEach((p: Row) =>
    purchaseCounts.set(String(p.user_id), (purchaseCounts.get(String(p.user_id)) ?? 0) + 1)
  );
  const approvedCounts = new Map<string, number>();
  const pendingCounts = new Map<string, number>();
  orders.forEach((o: Row) => {
    const id = String(o.user_id);
    if (o.status === "approved") approvedCounts.set(id, (approvedCounts.get(id) ?? 0) + 1);
    if (o.status === "pending") pendingCounts.set(id, (pendingCounts.get(id) ?? 0) + 1);
  });

  return data.map((row: Row) => ({
    id: String(row.id),
    fullName: String(row.full_name ?? ""),
    email: String(row.email ?? ""),
    phone: (row.phone as string | null) ?? null,
    department: (row.department as string | null) ?? null,
    avatarUrl: (row.avatar_url as string | null) ?? null,
    isSuspended: Boolean(row.is_suspended),
    activeDeviceId: (row.active_device_id as string | null) ?? null,
    banReason: (row.ban_reason as string | null) ?? null,
    createdAt: String(row.created_at),
    purchaseCount: purchaseCounts.get(String(row.id)) ?? 0,
    approvedCount: approvedCounts.get(String(row.id)) ?? 0,
    pendingCount: pendingCounts.get(String(row.id)) ?? 0,
  }));
}

export async function getAdminStudent(id: string) {
  const admin = createSupabaseAdminClient();
  const [{ data: profile }, { data: orders }, { data: purchases }] = await Promise.all([
    admin.from("profiles").select("*").eq("id", id).maybeSingle(),
    admin
      .from("orders")
      .select("*, products(*), payments(*)")
      .eq("user_id", id)
      .order("created_at", { ascending: false }),
    admin
      .from("purchases")
      .select("*, products(*)")
      .eq("user_id", id)
      .order("created_at", { ascending: false }),
  ]);

  if (!profile) return null;

  return {
    profile: {
      id: String(profile.id),
      fullName: String(profile.full_name ?? ""),
      email: String(profile.email ?? ""),
      phone: (profile.phone as string | null) ?? null,
      department: (profile.department as string | null) ?? null,
      avatarUrl: (profile.avatar_url as string | null) ?? null,
      isSuspended: Boolean(profile.is_suspended),
      activeDeviceId: (profile.active_device_id as string | null) ?? null,
      banReason: (profile.ban_reason as string | null) ?? null,
      createdAt: String(profile.created_at),
    } satisfies Profile,
    orders: (orders ?? []).map(mapOrder),
    purchases: (purchases ?? []).map((row: Row) => ({
      id: String(row.id),
      productId: String(row.product_id),
      createdAt: String(row.created_at),
      product: row.products ? mapProduct(row.products as Row) : null,
    })),
  };
}

export async function getPendingOrderCount(): Promise<number> {
  try {
    const admin = createSupabaseAdminClient();
    const { count } = await admin
      .from("orders")
      .select("id", { count: "exact", head: true })
      .eq("status", "pending");
    return count ?? 0;
  } catch {
    return 0;
  }
}
