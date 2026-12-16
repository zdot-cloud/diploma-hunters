import { ExternalLink, Play, Youtube } from "lucide-react";
import type { Locale } from "@/lib/i18n";

function toEmbedUrl(url: string): { type: "iframe" | "video" | "none"; src: string } {
  const trimmed = url.trim();
  if (!trimmed) return { type: "none", src: "" };

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

    if (host === "youtu.be") {
      const id = parsed.pathname.slice(1).split("/")[0];
      if (id) return { type: "iframe", src: `https://www.youtube.com/embed/${id}` };
    }

    if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsed.pathname.startsWith("/embed/")) {
        return { type: "iframe", src: trimmed };
      }
      if (parsed.pathname.startsWith("/shorts/")) {
        const id = parsed.pathname.split("/shorts/")[1]?.split("/")[0];
        if (id) return { type: "iframe", src: `https://www.youtube.com/embed/${id}` };
      }
      const v = parsed.searchParams.get("v");
      if (v) return { type: "iframe", src: `https://www.youtube.com/embed/${v}` };
    }

    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(parsed.pathname)) {
      return { type: "video", src: trimmed };
    }
  } catch {
    return { type: "none", src: "" };
  }

  return { type: "none", src: "" };
}

export function HowToBuyVideo({
  videoUrl,
  youtubeUrl,
}: {
  videoUrl?: string;
  youtubeUrl?: string;
  locale?: Locale;
}) {
  const media = toEmbedUrl(videoUrl ?? "");
  const channelLink = youtubeUrl || "https://www.youtube.com/@Diplomahunters";

  return (
    <section
      id="how-to-buy-video"
      className="scroll-mt-20 border-t border-black/8 bg-white py-14 md:py-18"
    >
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-brand-soft px-3.5 py-1 text-xs font-bold text-ink">
            <Youtube className="size-3.5 text-red-600" />
            ভিডিও গাইড
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
            কিভাবে কিনবেন — <span className="yellow-highlight">ভিডিওতে দেখে নিন</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-black/60 sm:text-base">
            পেমেন্ট থেকে শুরু করে ড্যাশবোর্ডে পিডিএফ পড়া পর্যন্ত পুরো প্রক্রিয়াটি নিচের ভিডিওতে দেখানো হয়েছে।
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-3xl">
          <div className="overflow-hidden rounded-3xl border border-black/10 bg-ink shadow-lift">
            <div className="relative aspect-video w-full">
              {media.type === "iframe" ? (
                <iframe
                  src={media.src}
                  title="কিভাবে কিনবেন — ভিডিও গাইড"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="size-full border-0"
                />
              ) : media.type === "video" ? (
                <video src={media.src} controls className="size-full object-cover" />
              ) : (
                <a
                  href={channelLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube-এ কিভাবে কিনবেন ভিডিও দেখুন"
                  className="group relative block size-full overflow-hidden"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/how-to-buy-thumbnail.jpg"
                    alt="কিভাবে কিনবো PDF — Diploma Hunters"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-black/20 transition-colors duration-300 group-hover:bg-black/35" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="grid size-16 place-items-center rounded-full bg-red-600 text-white shadow-xl ring-8 ring-white/25 transition-transform duration-300 group-hover:scale-110 sm:size-20">
                      <Play className="ml-1 size-7 fill-current sm:size-8" />
                    </span>
                  </div>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                    <Youtube className="size-4 text-red-500" />
                    YouTube-এ দেখুন
                    <ExternalLink className="size-3" />
                  </span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
