import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { HideHostBadge } from "@/components/site/hide-host-badge";
import { ContentProtection } from "@/components/site/content-protection";
import { getLocale } from "@/lib/locale";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://diplomahunters.netlify.app"),
  title: {
    default: "Diploma Hunters — First Semester PDF Notes for Diploma Students",
    template: "%s | Diploma Hunters",
  },
  description:
    "Premium, exam-focused PDF notes for Polytechnic Diploma First Year, First Semester students. Curated by Diploma Hunters.",
  keywords: [
    "Diploma Hunters",
    "polytechnic notes",
    "diploma first semester PDF",
    "BTEB exam notes",
    "engineering drawing notes",
    "diploma Bangladesh",
  ],
  authors: [{ name: "Diploma Hunters" }],
  creator: "Diploma Hunters",
  openGraph: {
    type: "website",
    locale: "en_BD",
    siteName: "Diploma Hunters",
    title: "Diploma Hunters — First Semester PDF Notes",
    description:
      "Exam-focused PDF notes for Polytechnic Diploma First Year, First Semester. Learn smarter, score higher.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Diploma Hunters — First Semester PDF Notes",
    description: "Exam-focused PDF notes for Polytechnic Diploma students in Bangladesh.",
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Baloo+Da+2:wght@500;600;700;800&family=Hind+Siliguri:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <HideHostBadge />
        <ContentProtection />
        <TooltipProvider>
          <Toaster position="top-center" richColors />
          {children}
        </TooltipProvider>
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
