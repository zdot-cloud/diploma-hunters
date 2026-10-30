import 'server-only';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/db';
import { SESSION_COOKIE, SESSION_MAX_AGE_SECONDS, type AdminRole } from '@/lib/constants';
import { signSession, verifySession } from './jwt';
import { can, type Permission } from './permissions';
import { ApiError } from '@/lib/api';

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  avatarUrl: string | null;
  type: 'STUDENT' | 'ADMIN';
  status: string;
  adminRole: AdminRole | null;
  createdAt: Date;
};

export async function hashPassword(plain: string) {
  return bcrypt.hash(plain, 12);
}

export async function verifyPassword(plain: string, hash: string) {
  return bcrypt.compare(plain, hash);
}

/** Issue a session cookie for a user (call from route handlers / server actions). */
export async function createSession(user: { id: string; type: string; tokenVersion: number; adminRole?: string | null }) {
  const token = await signSession({
    sub: user.id,
    t: user.type === 'ADMIN' ? 'ADMIN' : 'STUDENT',
    r: user.adminRole ?? undefined,
    v: user.tokenVersion,
  });
  cookies().set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production' && (process.env.NEXT_PUBLIC_SITE_URL ?? '').startsWith('https'),
    path: '/',
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export function destroySession() {
  cookies().set(SESSION_COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 });
}

/**
 * Authoritative current user: verifies JWT AND re-checks DB state
 * (suspension, token version, admin role). Returns null if invalid.
 */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  const token = cookies().get(SESSION_COOKIE)?.value;
  const payload = await verifySession(token);
  if (!payload) return null;

  const user = await prisma.user.findUnique({
    where: { id: payload.sub },
    include: { adminProfile: true },
  });
  if (!user || user.status !== 'ACTIVE' || user.tokenVersion !== payload.v) return null;

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    avatarUrl: user.avatarUrl,
    type: user.type === 'ADMIN' ? 'ADMIN' : 'STUDENT',
    status: user.status,
    adminRole: user.type === 'ADMIN' ? ((user.adminProfile?.role as AdminRole) ?? null) : null,
    createdAt: user.createdAt,
  };
}

// ── Guards for Route Handlers (throw ApiError → handled by withApi) ──

export async function requireUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) throw new ApiError(401, 'Please log in to continue.');
  return user;
}

export async function requireAdmin(permission?: Permission): Promise<CurrentUser> {
  const user = await requireUser();
  if (user.type !== 'ADMIN' || !user.adminRole) throw new ApiError(403, 'Admin access required.');
  if (permission && !can(user.adminRole, permission)) {
    throw new ApiError(403, 'You do not have permission to perform this action.');
  }
  return user;
}

// ── Guards for Server Components / pages (redirect instead of throw) ──

export async function requireUserPage(next?: string): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect(`/login${next ? `?next=${encodeURIComponent(next)}` : ''}`);
  return user;
}

export async function requireAdminPage(permission?: Permission): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect('/login?next=/admin');
  if (user.type !== 'ADMIN' || !user.adminRole) redirect('/dashboard');
  if (permission && !can(user.adminRole, permission)) redirect('/admin?denied=1');
  return user;
}
