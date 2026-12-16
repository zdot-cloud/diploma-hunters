import { PowerOff } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { PoweredByZdots } from "@/components/site/powered-by-zdots";

export function MaintenanceScreen({ message }: { message: string }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="grid flex-1 place-items-center px-5 py-12">
        <div className="w-full max-w-md rounded-3xl border border-black/10 bg-white p-8 text-center shadow-soft">
          <div className="inline-flex">
            <Logo />
          </div>
          <span className="mx-auto mt-7 grid size-14 place-items-center rounded-2xl bg-brand-soft text-ink">
            <PowerOff className="size-7" />
          </span>
          <h1 className="mt-5 font-display text-2xl font-bold text-ink">
            ওয়েবসাইট সাময়িকভাবে বন্ধ আছে
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-black/60">{message}</p>
        </div>
      </div>
      <PoweredByZdots />
    </div>
  );
}
