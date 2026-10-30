import { ApiError } from '@/lib/api';

/**
 * Simple fixed-window in-memory rate limiter.
 * Good for single-instance deployments; swap for Redis/Upstash in multi-instance prod.
 */
type Bucket = { count: number; resetAt: number };
const store: Map<string, Bucket> = (globalThis as any).__dhRate ?? new Map();
(globalThis as any).__dhRate = store;

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const b = store.get(key);
  if (!b || b.resetAt < now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1 };
  }
  b.count += 1;
  if (store.size > 5000) {
    for (const [k, v] of store) if (v.resetAt < now) store.delete(k);
  }
  return { ok: b.count <= limit, remaining: Math.max(0, limit - b.count), retryAfter: Math.ceil((b.resetAt - now) / 1000) };
}

/** Throw 429 if limit exceeded */
export function enforceRateLimit(key: string, limit: number, windowMs: number) {
  const r = rateLimit(key, limit, windowMs);
  if (!r.ok) throw new ApiError(429, `Too many attempts. Please try again in ${r.retryAfter}s.`);
}
