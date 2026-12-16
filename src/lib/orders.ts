import { createSupabaseServerClient } from "./supabase/server";
import { isSupabaseConfigured } from "./supabase/config";
import { mapProduct } from "./data";
import type { OrderWithProduct, Payment, Product, Purchase } from "./types";

type Row = Record<string, unknown>;

export function mapPayment(row: Row): Payment {
  const raw = String(row.method ?? "").toLowerCase();
  const method = raw === "nagad" ? "nagad" : raw === "rocket" ? "rocket" : "bkash";
  return {
    id: String(row.id),
    orderId: String(row.order_id),
    method,
    payerName: (row.payer_name as string | null) ?? null,
    transactionId: String(row.transaction_id),
    senderNumber: String(row.sender_number),
    createdAt: String(row.created_at),
  };
}

export function mapOrder(row: Row): OrderWithProduct {
  const payments = Array.isArray(row.payments)
    ? (row.payments as Row[]).map(mapPayment)
    : row.payments
      ? [mapPayment(row.payments as Row)]
      : null;

  return {
    id: String(row.id),
    orderCode: String(row.order_code),
    userId: String(row.user_id),
    productId: String(row.product_id),
    amountBdt: Number(row.amount_bdt),
    status: row.status as OrderWithProduct["status"],
    adminNote: (row.admin_note as string | null) ?? null,
    createdAt: String(row.created_at),
    reviewedAt: (row.reviewed_at as string | null) ?? null,
    reviewedBy: (row.reviewed_by as string | null) ?? null,
    products: row.products ? mapProduct(row.products as Row) : null,
    payments,
  };
}

export async function getOrderByCode(code: string): Promise<OrderWithProduct | null> {
  if (!isSupabaseConfigured) return null;
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("orders")
    .select("*, products(*), payments(*)")
    .eq("order_code", code)
    .maybeSingle();
  return data ? mapOrder(data) : null;
}

export async function getUserOrders(): Promise<OrderWithProduct[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];
  const { data } = await supabase
    .from("orders")
    .select("*, products(*), payments(*)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });
  return (data ?? []).map(mapOrder);
}

export type PurchaseWithProduct = Purchase & { product: Product | null };

export async function getUserPurchases(): Promise<PurchaseWithProduct[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];
  const { data } = await supabase
    .from("purchases")
    .select("*, products(*)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });
  return (data ?? []).map((row: Row) => ({
    id: String(row.id),
    userId: String(row.user_id),
    productId: String(row.product_id),
    orderId: (row.order_id as string | null) ?? null,
    createdAt: String(row.created_at),
    product: row.products ? mapProduct(row.products as Row) : null,
  }));
}

export async function hasPurchased(productId: string): Promise<boolean> {
  if (!isSupabaseConfigured) return false;
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return false;
  const { data } = await supabase
    .from("purchases")
    .select("id")
    .eq("user_id", user.id)
    .eq("product_id", productId)
    .maybeSingle();
  return Boolean(data);
}

export async function getPendingOrder(productId: string): Promise<OrderWithProduct | null> {
  if (!isSupabaseConfigured) return null;
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase
    .from("orders")
    .select("*, products(*), payments(*)")
    .eq("user_id", user.id)
    .eq("product_id", productId)
    .eq("status", "pending")
    .maybeSingle();
  return data ? mapOrder(data) : null;
}
