/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { assetUrl } from "@/lib/assetPath";
import { StoreProvider } from "@/context/StoreContext";
import { GlobalSecurityShield } from "@/components/GlobalSecurityShield";
import { SiteOfflineGate } from "@/components/SiteOfflineGate";

export const metadata: Metadata = {
  title: "Diploma Hunters — ১ম সেমিস্টার PDF নোটস ও সাজেশন",
  description:
    "Diploma Hunters (@Diplomahunters) — ডিপ্লোমা ১ম সেমিস্টারের PDF হ্যান্ডনোটস ও সাজেশন। bKash ও Nagad-এ কিনুন এবং সরাসরি ব্রাউজারে পড়ুন।",
  icons: {
    icon: assetUrl("/images/channel-logo.jpg"),
    apple: assetUrl("/images/channel-logo.jpg"),
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1628",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Baloo+Da+2:wght@500;600;700;800&family=Hind+Siliguri:wght@400;500;600;700&family=Noto+Serif+Bengali:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-full flex-col bg-[#F8FAFC] text-[#0B1628]">
        <GlobalSecurityShield />
        <StoreProvider>
          <SiteOfflineGate>{children}</SiteOfflineGate>
        </StoreProvider>
      </body>
    </html>
  );
}
