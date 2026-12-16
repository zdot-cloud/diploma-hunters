import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/auth/password-forms";
import { getLocale } from "@/lib/locale";

export const metadata: Metadata = { title: "Reset password" };

export default async function ResetPasswordPage() {
  const locale = await getLocale();
  return <ResetPasswordForm locale={locale} />;
}
