import { ProductForm } from "@/components/admin/product-form";
import { getLocale } from "@/lib/locale";

export const metadata = { title: "Upload PDF", robots: { index: false } };

export default async function NewProductPage() {
  const locale = await getLocale();
  return <ProductForm locale={locale} />;
}
