import { SignJWT, jwtVerify } from 'jose';
import { SESSION_MAX_AGE_SECONDS } from '@/lib/constants';

/**
 * Edge-safe JWT helpers (no Prisma/Node APIs) — used by middleware AND server code.
 * The JWT is only a hint for routing; server code re-validates against the DB
 * (status, tokenVersion, admin role) in src/lib/auth/index.ts.
 */
export interface SessionPayload {
  sub: string; // user id
  t: 'STUDENT' | 'ADMIN';
  r?: string; // admin role
  v: number; // token version
}

function secretKey() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    if (process.env.NODE_ENV === 'production') throw new Error('AUTH_SECRET must be set (min 32 chars)');
  }
  return new TextEncoder().encode(secret || 'dev-only-insecure-secret-change-me-please-123');
}

export async function signSession(payload: SessionPayload) {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(secretKey());
}

export async function verifySession(token: string | undefined | null): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey(), { algorithms: ['HS256'] });
    if (typeof payload.sub !== 'string') return null;
    return payload as unknown as SessionPayload;
  } catch {
    return null;
  }
}
