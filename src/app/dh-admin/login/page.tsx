import { redirect } from "next/navigation";
import { isAdminSessionValid } from "@/lib/panel-auth";

export const metadata = {
  title: "অ্যাডমিন লগ ইন — Diploma Hunters",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const authenticated = await isAdminSessionValid();
  if (authenticated) {
    redirect("/dh-admin");
  }
  return null;
}
