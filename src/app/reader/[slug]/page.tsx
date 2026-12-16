import { notFound, redirect } from "next/navigation";
import { BundleReader } from "@/components/reader/bundle-reader";
import { MaintenanceScreen } from "@/components/site/maintenance-screen";
import { getCurrentUser, requireUser } from "@/lib/auth";
import { getProductBySlug } from "@/lib/data";
import { hasPurchased } from "@/lib/orders";
import { isAdminSessionValid } from "@/lib/panel-auth";
import { getSiteStatus } from "@/lib/site-status";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

export default async function PdfReaderPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ pdf?: string }>;
}) {
  const [{ slug }, { pdf }, panelAdmin, siteStatus] = await Promise.all([
    params,
    searchParams,
    isAdminSessionValid(),
    getSiteStatus(),
  ]);

  const auth = await getCurrentUser();
  // IMPORTANT: If a non-admin student account is logged in, ALWAYS enforce student ban/device-lock/purchase rules
  // even if a panel admin cookie also exists in the same browser!
  const isPurePanelAdmin = panelAdmin && !auth;
  const isAdmin = isPurePanelAdmin || Boolean(auth?.isAdmin);

  if (!siteStatus.siteEnabled && !isAdmin && !panelAdmin) {
    return <MaintenanceScreen message={siteStatus.maintenanceMessage} />;
  }

  const product = await getProductBySlug(slug);
  if (!product) notFound();

  if (isSupabaseConfigured && !isAdmin) {
    await requireUser(`/reader/${slug}`);
    const owned = await hasPurchased(product.id);
    if (!owned) {
      redirect(`/store/${product.slug}`);
    }
  }

  const watermarkText = auth?.profile?.phone
    ? `Diploma Hunters · ${auth.profile.phone}`
    : "Diploma Hunters";

  return (
    <BundleReader
      productId={product.id}
      productTitle={product.title}
      bundlePdfs={product.bundlePdfs ?? []}
      initialPdfId={pdf}
      useSignedApi={isSupabaseConfigured}
      userSeed={auth?.user?.id || "panel-admin"}
      watermarkText={watermarkText}
    />
  );
}
