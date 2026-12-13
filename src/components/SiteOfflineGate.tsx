"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { PowerOff } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { assetUrl } from "@/lib/assetPath";

function OfflineGateInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { siteControl } = useStore();

  // Hidden Developer Panel ALWAYS bypasses the kill-switch
  const isDevRoute = pathname.startsWith("/zdots-dev");

  if (siteControl.isOffline && !isDevRoute) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B1628] px-4 text-center text-white">
        <div className="w-full max-w-md rounded-2xl border border-[#F5A623]/30 bg-[#14233C] p-8 shadow-xl">
          <div className="mx-auto relative h-16 w-16 overflow-hidden rounded-full bg-white ring-2 ring-[#F5A623]">
            <Image
              src={assetUrl("/images/channel-logo.jpg")}
              alt="Diploma Hunters"
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
          <div className="mx-auto mt-4 inline-flex items-center gap-1.5 rounded-full bg-red-500/20 px-3 py-1 text-xs font-bold text-red-300">
            <PowerOff className="h-3.5 w-3.5" />
            <span>ওয়েবসাইট সাময়িকভাবে বন্ধ</span>
          </div>
          <h1 className="font-heading mt-4 text-2xl font-bold text-white">
            Diploma <span className="text-[#F5A623]">Hunters</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {siteControl.offlineMessage}
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

export function SiteOfflineGate({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<>{children}</>}>
      <OfflineGateInner>{children}</OfflineGateInner>
    </Suspense>
  );
}
