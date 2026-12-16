import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone, Send, Youtube } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { PoweredByZdots } from "@/components/site/powered-by-zdots";
import type { SiteSettings } from "@/lib/types";
import type { Locale, Dict } from "@/lib/i18n";

const socialIcons = {
  youtube: Youtube,
  facebook: Facebook,
  telegram: Send,
  instagram: Instagram,
} as const;

export function SiteFooter({ settings, t }: { settings: SiteSettings; locale: Locale; t: Dict }) {
  const year = new Date().getFullYear();
  const waClean = (settings.whatsappUsername || "@diplomahunters.byshad").trim().replace(/^@+/, "");
  const waUrl = `https://wa.me/${encodeURIComponent(waClean)}`;

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 hidden size-72 rounded-full bg-brand/10 blur-3xl sm:block" />
      <div className="container-page relative py-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              {t.footer.blurb}
            </p>
            <div className="mt-5 flex items-center gap-2">
              {(Object.entries(settings.socialLinks) as [keyof typeof socialIcons, string][]).map(
                ([key, href]) => {
                  if (!href) return null;
                  const Icon = socialIcons[key];
                  return (
                    <a
                      key={key}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={key}
                      className="grid size-9 place-items-center rounded-full border border-white/12 bg-white/5 text-white/70 transition hover:border-brand hover:bg-brand hover:text-ink"
                    >
                      <Icon className="size-4" />
                    </a>
                  );
                }
              )}
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand">{t.footer.explore}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              <li><Link href="/store" className="transition hover:text-white">{t.footer.allPdfs}</Link></li>
              <li><Link href="/#how-it-works" className="transition hover:text-white">{t.footer.howToBuy}</Link></li>
              <li><Link href="/dashboard" className="transition hover:text-white">{t.footer.dashboard}</Link></li>
              <li><Link href="/dashboard/orders" className="transition hover:text-white">আমার অর্ডার</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand">{t.footer.support}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              <li><Link href="/login" className="transition hover:text-white">{t.footer.signIn}</Link></li>
              <li><Link href="/signup" className="transition hover:text-white">{t.footer.createAccount}</Link></li>
              <li>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                  {t.footer.accountHelp} (WhatsApp)
                </a>
              </li>
              <li>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                  {t.footer.contactSupport}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand">{t.footer.getInTouch}</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-green-400" />
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  <span className="block text-[11px] text-white/40">WhatsApp সাপোর্ট</span>
                  <span className="font-semibold text-white">@{waClean}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Facebook className="mt-0.5 size-4 shrink-0 text-brand" />
                <a
                  href={settings.socialLinks.facebook || "https://www.facebook.com/diplomahunters.byshad"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  <span className="block text-[11px] text-white/40">Facebook</span>
                  <span className="font-semibold text-white">@diplomahunters.byshad</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-white/35" />
                <span>{settings.contactPhone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-white/35" />
                <a href={`mailto:${settings.contactEmail}`} className="break-all hover:text-white">
                  {settings.contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-white/35" />
                <span>{settings.contactAddress}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>© {year} Diploma Hunters. {t.footer.rights}</p>
            <span className="text-white/25">·</span>
            <p>
              Powered by{" "}
              <a
                href="https://zdots.net"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-brand underline-offset-4 transition hover:underline"
              >
                ZDOTS
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-green-400" /> {t.footer.safe}
            </span>
            <span>bKash</span>
            <span>Nagad</span>
            <span>Rocket</span>
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-[11px] leading-relaxed text-white/25">
          {t.footer.disclaimer}
        </p>
      </div>
      <PoweredByZdots tone="dark" className="bg-black/20 py-3.5" />
    </footer>
  );
}
