import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/ThemeProvider";
import { FloatingSupport } from "@/components/layout/FloatingSupport";
import { DemoStoreProvider } from "@/lib/demo-store";
import { DemoModeSwitcher } from "@/components/layout/DemoModeSwitcher";

export const metadata: Metadata = {
  title: "Diploma Hunters | ডিপ্লোমা ইঞ্জিনিয়ারিং অনলাইন লার্নিং প্ল্যাটফর্ম",
  description: "বাংলাদেশ কারিগরি শিক্ষা বোর্ডের (BTEB) ডিপ্লোমা ইঞ্জিনিয়ারিং ছাত্র-ছাত্রীদের বিশ্বস্ত অনলাইন কোর্স ও লার্নিং প্ল্যাটফর্ম।",
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#070707",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@300;400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800;900&family=Hind+Siliguri:wght@400;500;600;700&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="font-sans min-h-[100dvh] w-full max-w-full overflow-x-hidden flex flex-col bg-[#070707] text-white transition-colors duration-200 antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark" disableTransitionOnChange>
          <DemoStoreProvider>
            <Navbar />
            <main className="flex-1 flex flex-col w-full max-w-full overflow-x-hidden">
              {children}
            </main>
            <Footer />
            <FloatingSupport />
            <DemoModeSwitcher />
            <Toaster richColors position="top-right" />
          </DemoStoreProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
