import type { AdminRole } from '@/lib/constants';

/**
 * Role → permission matrix. Enforced server-side by requireAdmin(permission).
 * The admin UI also uses `can()` to hide navigation, but that is cosmetic only.
 */
export const PERMISSIONS = [
  'dashboard.view',
  'courses.manage', // courses, categories, modules, lessons, videos, resources, course FAQ
  'orders.manage', // orders + payment verification
  'enrollments.manage', // manual enrollment / revoke
  'coupons.manage',
  'students.view',
  'students.manage',
  'reviews.manage',
  'notifications.manage',
  'certificates.manage',
  'cms.manage', // homepage, banners, FAQ
  'settings.manage', // site + payment settings
  'admins.manage',
] as const;
export type Permission = (typeof PERMISSIONS)[number];

const ROLE_PERMISSIONS: Record<AdminRole, readonly Permission[]> = {
  SUPER_ADMIN: PERMISSIONS,
  COURSE_MANAGER: ['dashboard.view', 'courses.manage'],
  PAYMENT_MANAGER: ['dashboard.view', 'orders.manage', 'enrollments.manage', 'coupons.manage', 'students.view'],
  SUPPORT: ['dashboard.view', 'students.view', 'students.manage', 'reviews.manage', 'notifications.manage'],
};

export function can(role: string | null | undefined, permission: Permission): boolean {
  if (!role) return false;
  const perms = ROLE_PERMISSIONS[role as AdminRole];
  return !!perms && perms.includes(permission);
}

export function permissionsFor(role: string | null | undefined): Permission[] {
  if (!role) return [];
  return [...(ROLE_PERMISSIONS[role as AdminRole] ?? [])];
}
