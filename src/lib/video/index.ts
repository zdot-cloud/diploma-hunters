/**
 * Pluggable video provider registry.
 * Lessons store { videoProvider, videoUrl, videoId }. To add Vimeo/Bunny/etc.,
 * implement VideoProvider and register it below — no other code changes needed.
 *
 * NOTE: YouTube "Unlisted" is NOT DRM. Access control is enforced by our server:
 * the videoId of a protected lesson is never sent to non-enrolled users.
 */
export interface VideoProvider {
  key: string;
  label: string;
  /** Extract a provider video id from a URL or raw id. Returns null if invalid. */
  parse(input: string): string | null;
  embedUrl(videoId: string, opts?: { autoplay?: boolean; start?: number }): string;
  thumbnailUrl(videoId: string): string;
  watchUrl(videoId: string): string;
}

const YT_ID = /^[a-zA-Z0-9_-]{11}$/;

export const youtubeProvider: VideoProvider = {
  key: 'youtube',
  label: 'YouTube',
  parse(input) {
    const raw = (input || '').trim();
    if (!raw) return null;
    if (YT_ID.test(raw)) return raw;
    let url: URL;
    try {
      url = new URL(raw.startsWith('http') ? raw : `https://${raw}`);
    } catch {
      return null;
    }
    const host = url.hostname.replace(/^www\.|^m\.|^music\./, '');
    let id: string | null = null;
    if (host === 'youtu.be') {
      id = url.pathname.split('/')[1] ?? null;
    } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      if (url.pathname === '/watch') id = url.searchParams.get('v');
      else {
        const m = url.pathname.match(/^\/(embed|shorts|live|v)\/([^/?#]+)/);
        if (m) id = m[2] ?? null;
      }
    }
    return id && YT_ID.test(id) ? id : null;
  },
  embedUrl(videoId, opts) {
    const p = new URLSearchParams({ rel: '0', modestbranding: '1', playsinline: '1' });
    if (opts?.autoplay) p.set('autoplay', '1');
    if (opts?.start) p.set('start', String(Math.floor(opts.start)));
    return `https://www.youtube-nocookie.com/embed/${videoId}?${p.toString()}`;
  },
  thumbnailUrl(videoId) {
    return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  },
  watchUrl(videoId) {
    return `https://www.youtube.com/watch?v=${videoId}`;
  },
};

const providers: Record<string, VideoProvider> = {
  [youtubeProvider.key]: youtubeProvider,
};

export function getVideoProvider(key: string | null | undefined): VideoProvider {
  return providers[key ?? 'youtube'] ?? youtubeProvider;
}

export function listVideoProviders() {
  return Object.values(providers).map((p) => ({ key: p.key, label: p.label }));
}

/** Convenience: parse a YouTube URL/ID. */
export function extractYouTubeId(input: string) {
  return youtubeProvider.parse(input);
}
