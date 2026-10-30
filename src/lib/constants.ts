// Central list of allowed string-enum values. Keep in sync with prisma/schema.prisma comments.

export const USER_TYPES = ['STUDENT', 'ADMIN'] as const;
export type UserType = (typeof USER_TYPES)[number];

export const USER_STATUSES = ['ACTIVE', 'SUSPENDED'] as const;
export type UserStatus = (typeof USER_STATUSES)[number];

export const ADMIN_ROLES = ['SUPER_ADMIN', 'COURSE_MANAGER', 'PAYMENT_MANAGER', 'SUPPORT'] as const;
export type AdminRole = (typeof ADMIN_ROLES)[number];

export const ADMIN_ROLE_LABELS: Record<AdminRole, string> = {
  SUPER_ADMIN: 'Super Admin',
  COURSE_MANAGER: 'Course Manager',
  PAYMENT_MANAGER: 'Payment Manager',
  SUPPORT: 'Support',
};

export const COURSE_LEVELS = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'ALL_LEVELS'] as const;
export type CourseLevel = (typeof COURSE_LEVELS)[number];
export const COURSE_LEVEL_LABELS: Record<CourseLevel, string> = {
  BEGINNER: 'Beginner',
  INTERMEDIATE: 'Intermediate',
  ADVANCED: 'Advanced',
  ALL_LEVELS: 'All Levels',
};

export const ORDER_STATUSES = ['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED', 'REFUNDED'] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];
export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING: 'Pending Verification',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
  CANCELLED: 'Cancelled',
  REFUNDED: 'Refunded',
};
/** Badge class for each order status (see globals.css) */
export const ORDER_STATUS_BADGE: Record<OrderStatus, string> = {
  PENDING: 'badge-warning',
  APPROVED: 'badge-success',
  REJECTED: 'badge-danger',
  CANCELLED: 'badge-gray',
  REFUNDED: 'badge-info',
};

export const PAYMENT_STATUSES = ['SUBMITTED', 'VERIFIED', 'REJECTED'] as const;
export const ENROLLMENT_SOURCES = ['ORDER', 'MANUAL', 'FREE'] as const;
export const ENROLLMENT_STATUSES = ['ACTIVE', 'REVOKED'] as const;
export const REVIEW_STATUSES = ['PENDING', 'APPROVED', 'REJECTED'] as const;
export type ReviewStatus = (typeof REVIEW_STATUSES)[number];
export const COUPON_TYPES = ['PERCENT', 'FIXED'] as const;
export const BANNER_PLACEMENTS = ['HOME_PROMO', 'HOME_TOP'] as const;

export const NOTIFICATION_TYPES = [
  // student
  'PAYMENT_SUBMITTED',
  'PAYMENT_APPROVED',
  'PAYMENT_REJECTED',
  'COURSE_UNLOCKED',
  'COURSE_ANNOUNCEMENT',
  'COURSE_COMPLETED',
  'CERTIFICATE_AVAILABLE',
  'ACCESS_REVOKED',
  'ORDER_CANCELLED',
  'ORDER_REFUNDED',
  'SECURITY',
  // admin
  'NEW_STUDENT',
  'NEW_PAYMENT',
  'NEW_REVIEW',
  'NEW_ORDER',
] as const;
export type NotificationType = (typeof NOTIFICATION_TYPES)[number];

export const SESSION_COOKIE = 'dh_session';
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 14; // 14 days

export const UPLOAD_LIMITS = {
  imageMaxBytes: 3 * 1024 * 1024, // 3 MB
  allowedImageMime: ['image/jpeg', 'image/png', 'image/webp'] as const,
};
