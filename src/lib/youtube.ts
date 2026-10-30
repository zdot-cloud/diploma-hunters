/**
 * YouTube Utility Helpers for Diploma Hunters
 * Ensures all video/live links are safely extracted, embedded, and shielded.
 */

export function extractYouTubeId(urlOrId: string | null | undefined): string | null {
  if (!urlOrId) return null;
  const trimmed = urlOrId.trim();

  // If already an 11-char ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  // Handle standard, mobile, shorts, live, unlisted, and embed URLs
  const match = trimmed.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|live\/|shorts\/))([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

/**
 * Returns a secure, hardened embed URL with branding/recommendations suppressed
 */
export function getSecureEmbedUrl(videoIdOrUrl: string | null | undefined, autoPlay = false): string | null {
  const id = extractYouTubeId(videoIdOrUrl);
  if (!id) return null;

  const params = new URLSearchParams({
    rel: '0',                     // Show only channel-related videos
    modestbranding: '1',          // Suppress YouTube branding
    iv_load_policy: '3',          // Hide annotations
    playsinline: '1',             // Prevent iOS full screen breakout
    enablejsapi: '1',             // Allow API control
    disablekb: '0',
    autoplay: autoPlay ? '1' : '0',
  });

  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}
