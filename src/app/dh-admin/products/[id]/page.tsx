import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/product-form";
import { getAdminProduct } from "@/lib/admin-data";
import { getLocale } from "@/lib/locale";

export const metadata = { title: "Edit PDF", robots: { index: false } };

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, locale] = await Promise.all([getAdminProduct(id), getLocale()]);
  if (!product) notFound();
  return <ProductForm product={product} locale={locale} />;
}
