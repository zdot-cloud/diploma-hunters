import { redirect } from "next/navigation";
import { PanelLoginScreen } from "@/components/auth/panel-login-form";
import { devLoginAction } from "@/app/actions/panel-auth";
import { isDevSessionValid } from "@/lib/panel-auth";

export const metadata = {
  title: "ZDOTS Dev Login",
  robots: { index: false, follow: false },
};

export default async function ZdotsDevLoginPage() {
  const authenticated = await isDevSessionValid();
  if (authenticated) {
    redirect("/zdots-dev");
  }
  return <PanelLoginScreen kind="dev" action={devLoginAction} />;
}
