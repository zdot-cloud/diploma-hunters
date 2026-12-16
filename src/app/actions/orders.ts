"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getProductBySlug } from "@/lib/data";
import { checkoutSchema } from "@/lib/validation";
import { orderCode } from "@/lib/format";

export type CheckoutState = { error?: string; fieldErrors?: Record<string, string[] | undefined> };

export async function beginCheckoutAction(formData: FormData) {
  const slug = String(formData.get("slug") ?? "");
  if (!slug) redirect("/store");

  const auth = await requireUser(`/store/${slug}`);

  if (!isSupabaseConfigured) {
    redirect(`/store/${slug}?notice=not-configured`);
  }

  const product = await getProductBySlug(slug);
  if (!product) redirect("/store");

  const supabase = await createSupabaseServerClient();

  const { data: existingPurchase } = await supabase
    .from("purchases")
    .select("id")
    .eq("user_id", auth.user.id)
    .eq("product_id", product.id)
    .maybeSingle();

  if (existingPurchase) {
    redirect("/dashboard");
  }

  const { data: existingOrder } = await supabase
    .from("orders")
    .select("order_code")
    .eq("user_id", auth.user.id)
    .eq("product_id", product.id)
    .eq("status", "pending")
    .maybeSingle();

  if (existingOrder?.order_code) {
    redirect(`/checkout/${existingOrder.order_code}`);
  }

  const { data, error } = await supabase
    .from("orders")
    .insert({
      order_code: orderCode(),
      user_id: auth.user.id,
      product_id: product.id,
      amount_bdt: product.priceBdt,
      status: "pending",
    })
    .select("order_code")
    .single();

  if (error || !data) {
    redirect(`/store/${slug}?notice=order-failed`);
  }

  revalidatePath("/dashboard/orders");
  redirect(`/checkout/${data.order_code}`);
}

export async function submitPaymentAction(
  _prev: CheckoutState | undefined,
  formData: FormData
): Promise<CheckoutState> {
  if (!isSupabaseConfigured) {
    return { error: "Payments are not configured yet. Add your Supabase keys and try again." };
  }

  const auth = await requireUser("/dashboard/orders");
  const code = String(formData.get("orderCode") ?? "");

  const parsed = checkoutSchema.safeParse({
    productId: formData.get("productId"),
    method: formData.get("method"),
    payerName: formData.get("payerName"),
    transactionId: formData.get("transactionId"),
    senderNumber: formData.get("senderNumber"),
  });

  if (!parsed.success) {
    return {
      error: "অনুগ্রহ করে সব ঘর সঠিকভাবে পূরণ করুন।",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const supabase = await createSupabaseServerClient();

  const { data: order } = await supabase
    .from("orders")
    .select("id, order_code, status, product_id, user_id")
    .eq("order_code", code)
    .eq("user_id", auth.user.id)
    .maybeSingle();

  if (!order) return { error: "অর্ডার পাওয়া যায়নি।" };
  if (order.status !== "pending") return { error: "এই অর্ডার ইতিমধ্যে যাচাই করা হয়েছে।" };
  if (order.product_id !== parsed.data.productId) return { error: "অর্ডার মেলেনি। পেজ রিফ্রেশ করুন।" };

  const { data: existing } = await supabase
    .from("payments")
    .select("id")
    .eq("order_id", order.id)
    .maybeSingle();

  if (existing) {
    redirect(`/checkout/${encodeURIComponent(code)}?submitted=1`);
  }

  const { error } = await supabase.from("payments").insert({
    order_id: order.id,
    method: parsed.data.method,
    payer_name: parsed.data.payerName,
    transaction_id: parsed.data.transactionId,
    sender_number: parsed.data.senderNumber,
  });

  if (error) {
    if (error.code === "23505") {
      return {
        error:
          "এই ট্রানজেকশন আইডি (TrxID) আগেই জমা দেওয়া হয়েছে। ভুল মনে হলে অর্ডার কোডসহ হোয়াটসঅ্যাপে যোগাযোগ করুন।",
      };
    }
    if (error.code === "23514" || error.code === "42501") {
      return { error: "এই অর্ডারে আর পেমেন্ট জমা দেওয়া যাবে না।" };
    }
    return { error: "পেমেন্ট সেভ করা যায়নি। আবার চেষ্টা করুন।" };
  }

  revalidatePath(`/checkout/${code}`);
  revalidatePath("/dashboard/orders");
  revalidatePath("/dashboard");
  revalidatePath("/dh-admin");
  revalidatePath("/dh-admin/orders");
  redirect(`/checkout/${encodeURIComponent(code)}?submitted=1`);
}
