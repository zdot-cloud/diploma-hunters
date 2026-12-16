import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/auth/password-forms";
import { getLocale } from "@/lib/locale";

export const metadata: Metadata = { title: "Forgot password" };

export default async function ForgotPasswordPage() {
  const locale = await getLocale();
  return <ForgotPasswordForm locale={locale} />;
}
