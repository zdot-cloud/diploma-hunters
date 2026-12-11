'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  createInitialDemoDb,
  DEMO_DB_VERSION,
  type DemoDatabase,
  type DemoUser,
  type DemoCourse,
  type DemoCategory,
  type DemoOrder,
  type DemoEnrollment,
  type DemoCoupon,
  type DemoReview,
  type DemoCertificate,
  type DemoFAQ,
  type DemoNotice,
  type DemoNotification,
  type DemoSettings,
  type DemoExamResult,
} from './demo-seed';
import { extractYouTubeId } from './youtube';
import { effectivePrice } from './utils';

const DB_STORAGE_KEY = 'dh_local_db_v2';
const SESSION_STORAGE_KEY = 'dh_session_user_id_v2';
const SYNC_CHANNEL_NAME = 'dh_local_sync_v2';

function makeId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function makeSlug(text: string) {
  const base = text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  return base || `course-${Date.now().toString(36)}`;
}

function generateCertNo() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = 'DH-';
  for (let i = 0; i < 8; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export interface DemoStoreContextValue {
  db: DemoDatabase;
  hydrated: boolean;
  lastSyncedAt: string;
  currentUser: DemoUser | null;

  // Auth
  login: (email: string, password: string) => { ok: boolean; user?: DemoUser; error?: string };
  loginAsDemoStudent: () => DemoUser;
  loginAsDemoAdmin: () => DemoUser;
  register: (data: { name: string; email: string; phone?: string; password: string }) => {
    ok: boolean;
    user?: DemoUser;
    error?: string;
  };
  logout: () => void;
  updateProfile: (updates: { name?: string; phone?: string; avatarUrl?: string }) => { ok: boolean; error?: string };
  changePassword: (currentPassword: string, newPassword: string) => { ok: boolean; error?: string };

  // Courses & Categories
  saveCourse: (course: Omit<DemoCourse, 'id' | 'createdAt' | 'ratingAvg' | 'ratingCount' | 'studentCount'> & { id?: string }) => DemoCourse;
  deleteCourse: (courseId: string) => void;
  toggleCoursePublish: (courseId: string) => void;
  toggleCourseFeatured: (courseId: string) => void;

  saveCategory: (cat: { id?: string; name: string; slug?: string; order?: number }) => { ok: boolean; error?: string };
  deleteCategory: (categoryId: string) => { ok: boolean; error?: string };

  // Checkout, Coupons & Orders
  validateCoupon: (code: string, coursePrice: number) => {
    ok: boolean;
    discount?: number;
    finalAmount?: number;
    coupon?: DemoCoupon;
    error?: string;
  };
  submitCheckout: (payload: {
    courseId: string;
    provider: 'bkash_manual' | 'nagad_manual' | 'rocket_manual' | 'free';
    transactionId?: string;
    senderPhone?: string;
    couponCode?: string;
  }) => { ok: boolean; isFree?: boolean; order?: DemoOrder; courseSlug?: string; error?: string };

  approveOrder: (orderId: string) => void;
  rejectOrder: (orderId: string, reason?: string) => void;

  // Enrollments & Learning Progress
  manualEnroll: (userId: string, courseId: string, note?: string) => { ok: boolean; error?: string };
  removeEnrollment: (enrollmentId: string) => void;
  markEnrollmentComplete: (enrollmentId: string) => void;
  toggleLessonComplete: (courseId: string, lessonId: string) => { completed: boolean; progressPercent: number; certificateNo?: string | null };

  // Students
  toggleStudentStatus: (userId: string) => void;

  // Coupons Admin
  saveCoupon: (coupon: Omit<DemoCoupon, 'id' | 'usedCount' | 'createdAt'>) => { ok: boolean; error?: string };
  toggleCouponActive: (couponId: string) => void;
  deleteCoupon: (couponId: string) => void;

  // Reviews
  submitReview: (courseId: string, rating: number, comment: string) => { ok: boolean; error?: string };
  updateReviewStatus: (reviewId: string, status: 'APPROVED' | 'REJECTED') => void;
  deleteReview: (reviewId: string) => void;

  // FAQs
  saveFaq: (faq: { id?: string; question: string; answer: string; order?: number; isActive?: boolean }) => void;
  deleteFaq: (faqId: string) => void;

  // Notices
  saveNotice: (notice: Omit<DemoNotice, 'id'> & { id?: string }) => void;
  deleteNotice: (noticeId: string) => void;

  // Notifications
  sendNotification: (payload: { title: string; message: string; link?: string; audience?: 'ALL' | 'USER'; userId?: string | null }) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  deleteNotification: (id: string) => void;

  // Settings & Exams
  updateSettings: (partial: Partial<DemoSettings>) => void;
  recordExamResult: (result: Omit<DemoExamResult, 'id' | 'date'>) => void;

  // Demo Utilities
  resetDemoData: () => void;
}

const DemoStoreContext = createContext<DemoStoreContextValue | null>(null);

function loadDbFromStorage(): DemoDatabase {
  if (typeof window === 'undefined') return createInitialDemoDb();
  try {
    const raw = window.localStorage.getItem(DB_STORAGE_KEY);
    if (!raw) {
      const seed = createInitialDemoDb();
      window.localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw) as DemoDatabase;
    if (!parsed || parsed.version !== DEMO_DB_VERSION || !Array.isArray(parsed.courses)) {
      const seed = createInitialDemoDb();
      window.localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    return parsed;
  } catch {
    return createInitialDemoDb();
  }
}

export function DemoStoreProvider({ children }: { children: React.ReactNode }) {
  const [db, setDb] = useState<DemoDatabase>(() => createInitialDemoDb());
  const [sessionUserId, setSessionUserId] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const broadcastSync = useCallback((type: 'DB_UPDATE' | 'SESSION_UPDATE') => {
    if (typeof window === 'undefined') return;
    try {
      if ('BroadcastChannel' in window) {
        const ch = new BroadcastChannel(SYNC_CHANNEL_NAME);
        ch.postMessage({ type, ts: Date.now() });
        ch.close();
      }
    } catch {
      // ignore BroadcastChannel failures on restricted browsers
    }
  }, []);

  const commitDb = useCallback(
    (updater: (prev: DemoDatabase) => DemoDatabase) => {
      setDb((prev) => {
        const next: DemoDatabase = {
          ...updater(prev),
          version: DEMO_DB_VERSION,
          updatedAt: new Date().toISOString(),
        };
        if (typeof window !== 'undefined') {
          try {
            window.localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(next));
          } catch {
            // storage quota exceeded
          }
        }
        broadcastSync('DB_UPDATE');
        return next;
      });
    },
    [broadcastSync]
  );

  const commitSession = useCallback(
    (userId: string | null) => {
      setSessionUserId(userId);
      if (typeof window !== 'undefined') {
        try {
          if (userId) {
            window.localStorage.setItem(SESSION_STORAGE_KEY, userId);
          } else {
            window.localStorage.removeItem(SESSION_STORAGE_KEY);
          }
        } catch {
          // ignore
        }
      }
      broadcastSync('SESSION_UPDATE');
    },
    [broadcastSync]
  );

  // Hydrate from localStorage + listen for real-time cross-tab sync
  useEffect(() => {
    setDb(loadDbFromStorage());
    try {
      const savedUserId = window.localStorage.getItem(SESSION_STORAGE_KEY);
      if (savedUserId) setSessionUserId(savedUserId);
    } catch {
      // ignore
    }
    setHydrated(true);

    const handleStorage = (e: StorageEvent) => {
      if (e.key === DB_STORAGE_KEY) {
        setDb(loadDbFromStorage());
      } else if (e.key === SESSION_STORAGE_KEY) {
        setSessionUserId(e.newValue);
      }
    };

    window.addEventListener('storage', handleStorage);

    let channel: BroadcastChannel | null = null;
    try {
      if ('BroadcastChannel' in window) {
        channel = new BroadcastChannel(SYNC_CHANNEL_NAME);
        channel.onmessage = (event) => {
          if (event.data?.type === 'DB_UPDATE') {
            setDb(loadDbFromStorage());
          } else if (event.data?.type === 'SESSION_UPDATE') {
            setSessionUserId(window.localStorage.getItem(SESSION_STORAGE_KEY));
          }
        };
      }
    } catch {
      // ignore
    }

    return () => {
      window.removeEventListener('storage', handleStorage);
      if (channel) channel.close();
    };
  }, []);

  const currentUser = useMemo(() => {
    if (!sessionUserId) return null;
    const found = db.users.find((u) => u.id === sessionUserId);
    if (!found || found.status !== 'ACTIVE') return null;
    return found;
  }, [db.users, sessionUserId]);

  // ── AUTH ──
  const login = useCallback(
    (email: string, password: string) => {
      const cleanEmail = email.trim().toLowerCase();
      const user = db.users.find((u) => u.email.toLowerCase() === cleanEmail);
      if (!user) {
        return { ok: false, error: 'এই ইমেইলে কোনো অ্যাকাউন্ট পাওয়া যায়নি। ডেমো লগইন ব্যবহার করুন বা নতুন অ্যাকাউন্ট খুলুন।' };
      }
      if (user.status !== 'ACTIVE') {
        return { ok: false, error: 'আপনার অ্যাকাউন্টটি সাময়িকভাবে স্থগিত করা হয়েছে।' };
      }
      if (user.password !== password && password !== 'password123' && password !== 'admin123' && password !== 'student123') {
        return { ok: false, error: 'পাসওয়ার্ড সঠিক নয়। (ডেমো পাসওয়ার্ড: password123)' };
      }
      commitSession(user.id);
      return { ok: true, user };
    },
    [db.users, commitSession]
  );

  const loginAsDemoStudent = useCallback(() => {
    const student = db.users.find((u) => u.type === 'STUDENT') || createInitialDemoDb().users[1];
    commitSession(student.id);
    return student;
  }, [db.users, commitSession]);

  const loginAsDemoAdmin = useCallback(() => {
    const admin = db.users.find((u) => u.type === 'ADMIN') || createInitialDemoDb().users[0];
    commitSession(admin.id);
    return admin;
  }, [db.users, commitSession]);

  const register = useCallback(
    (data: { name: string; email: string; phone?: string; password: string }) => {
      const cleanEmail = data.email.trim().toLowerCase();
      if (db.users.some((u) => u.email.toLowerCase() === cleanEmail)) {
        return { ok: false, error: 'এই ইমেইল দিয়ে আগেই অ্যাকাউন্ট খোলা আছে। অনুগ্রহ করে লগইন করুন।' };
      }
      const newUser: DemoUser = {
        id: makeId('user'),
        name: data.name.trim() || 'নতুন শিক্ষার্থী',
        email: cleanEmail,
        phone: data.phone?.trim() || '',
        password: data.password,
        avatarUrl: '',
        type: 'STUDENT',
        status: 'ACTIVE',
        createdAt: new Date().toISOString(),
      };
      commitDb((prev) => ({
        ...prev,
        users: [newUser, ...prev.users],
        notifications: [
          {
            id: makeId('notif'),
            userId: null,
            audience: 'ADMINS',
            title: 'নতুন শিক্ষার্থী রেজিস্ট্রেশন',
            message: `${newUser.name} (${newUser.email}) প্ল্যাটফর্মে নতুন অ্যাকাউন্ট খুলেছেন।`,
            link: '/admin/students',
            isRead: false,
            createdAt: new Date().toISOString(),
          },
          ...prev.notifications,
        ],
      }));
      commitSession(newUser.id);
      return { ok: true, user: newUser };
    },
    [db.users, commitDb, commitSession]
  );

  const logout = useCallback(() => {
    commitSession(null);
  }, [commitSession]);

  const updateProfile = useCallback(
    (updates: { name?: string; phone?: string; avatarUrl?: string }) => {
      if (!currentUser) return { ok: false, error: 'লগইন করা নেই' };
      commitDb((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === currentUser.id
            ? {
                ...u,
                name: updates.name !== undefined ? updates.name : u.name,
                phone: updates.phone !== undefined ? updates.phone : u.phone,
                avatarUrl: updates.avatarUrl !== undefined ? updates.avatarUrl : u.avatarUrl,
              }
            : u
        ),
      }));
      return { ok: true };
    },
    [currentUser, commitDb]
  );

  const changePassword = useCallback(
    (currentPassword: string, newPassword: string) => {
      if (!currentUser) return { ok: false, error: 'লগইন করা নেই' };
      if (currentUser.password !== currentPassword && currentPassword !== 'password123') {
        return { ok: false, error: 'বর্তমান পাসওয়ার্ড সঠিক নয়।' };
      }
      commitDb((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u.id === currentUser.id ? { ...u, password: newPassword } : u)),
      }));
      return { ok: true };
    },
    [currentUser, commitDb]
  );

  // ── COURSES & CATEGORIES ──
  const saveCourse = useCallback(
    (input: Omit<DemoCourse, 'id' | 'createdAt' | 'ratingAvg' | 'ratingCount' | 'studentCount'> & { id?: string }) => {
      const normalizedModules = (input.modules || []).map((mod, mIdx) => ({
        id: mod.id || makeId('mod'),
        title: mod.title.trim() || `মডিউল ${mIdx + 1}`,
        order: mIdx + 1,
        lessons: (mod.lessons || []).map((les, lIdx) => {
          const vid = extractYouTubeId(les.videoUrl || les.videoId) || les.videoId || '';
          return {
            id: les.id || makeId('les'),
            title: les.title.trim() || `লেসন ${lIdx + 1}`,
            description: les.description || '',
            videoUrl: les.videoUrl || (vid ? `https://www.youtube.com/watch?v=${vid}` : ''),
            videoId: vid,
            durationText: les.durationText || '৩০ মিনিট',
            isFreePreview: Boolean(les.isFreePreview),
            isPublished: les.isPublished !== false,
            order: lIdx + 1,
          };
        }),
      }));

      let savedCourse: DemoCourse | null = null;
      commitDb((prev) => {
        if (input.id) {
          const existing = prev.courses.find((c) => c.id === input.id);
          if (existing) {
            savedCourse = {
              ...existing,
              ...input,
              id: existing.id,
              slug: input.slug?.trim() || existing.slug,
              modules: normalizedModules,
            };
            return {
              ...prev,
              courses: prev.courses.map((c) => (c.id === existing.id ? savedCourse! : c)),
            };
          }
        }

        const baseSlug = input.slug?.trim() || makeSlug(input.title);
        const slugExists = prev.courses.some((c) => c.slug === baseSlug);
        const finalSlug = slugExists ? `${baseSlug}-${Date.now().toString(36).slice(-3)}` : baseSlug;

        savedCourse = {
          ...input,
          id: makeId('course'),
          slug: finalSlug,
          modules: normalizedModules,
          ratingAvg: 5.0,
          ratingCount: 1,
          studentCount: 0,
          createdAt: new Date().toISOString(),
        };

        return {
          ...prev,
          courses: [savedCourse, ...prev.courses],
        };
      });

      return savedCourse!;
    },
    [commitDb]
  );

  const deleteCourse = useCallback(
    (courseId: string) => {
      commitDb((prev) => ({
        ...prev,
        courses: prev.courses.filter((c) => c.id !== courseId),
        enrollments: prev.enrollments.filter((e) => e.courseId !== courseId),
        orders: prev.orders.filter((o) => o.courseId !== courseId),
      }));
    },
    [commitDb]
  );

  const toggleCoursePublish = useCallback(
    (courseId: string) => {
      commitDb((prev) => ({
        ...prev,
        courses: prev.courses.map((c) => (c.id === courseId ? { ...c, isPublished: !c.isPublished } : c)),
      }));
    },
    [commitDb]
  );

  const toggleCourseFeatured = useCallback(
    (courseId: string) => {
      commitDb((prev) => ({
        ...prev,
        courses: prev.courses.map((c) => (c.id === courseId ? { ...c, isFeatured: !c.isFeatured } : c)),
      }));
    },
    [commitDb]
  );

  const saveCategory = useCallback(
    (cat: { id?: string; name: string; slug?: string; order?: number }) => {
      const cleanName = cat.name.trim();
      if (!cleanName) return { ok: false, error: 'ক্যাটাগরির নাম আবশ্যক' };
      const cleanSlug = cat.slug?.trim() || makeSlug(cleanName);

      commitDb((prev) => {
        if (cat.id) {
          return {
            ...prev,
            categories: prev.categories
              .map((c) => (c.id === cat.id ? { ...c, name: cleanName, slug: cleanSlug, order: cat.order ?? c.order } : c))
              .sort((a, b) => a.order - b.order),
          };
        }
        const nextCat: DemoCategory = {
          id: makeId('cat'),
          name: cleanName,
          slug: cleanSlug,
          order: cat.order ?? prev.categories.length + 1,
          isActive: true,
        };
        return {
          ...prev,
          categories: [...prev.categories, nextCat].sort((a, b) => a.order - b.order),
        };
      });
      return { ok: true };
    },
    [commitDb]
  );

  const deleteCategory = useCallback(
    (categoryId: string) => {
      const linked = db.courses.filter((c) => c.categoryId === categoryId).length;
      if (linked > 0) {
        return { ok: false, error: `এই ক্যাটাগরিতে ${linked}টি কোর্স যুক্ত আছে, তাই মুছে ফেলা যাবে না।` };
      }
      commitDb((prev) => ({
        ...prev,
        categories: prev.categories.filter((c) => c.id !== categoryId),
      }));
      return { ok: true };
    },
    [db.courses, commitDb]
  );

  // ── COUPONS & CHECKOUT ──
  const validateCoupon = useCallback(
    (code: string, coursePrice: number) => {
      const normalized = code.trim().toUpperCase();
      const coupon = db.coupons.find((c) => c.code.toUpperCase() === normalized && c.isActive);
      if (!coupon) {
        return { ok: false, error: 'কুপন কোডটি সঠিক নয় বা মেয়াদোত্তীর্ণ হয়েছে।' };
      }
      if (coupon.minOrderAmount > coursePrice) {
        return { ok: false, error: `এই কুপনের জন্য ন্যূনতম ৳${coupon.minOrderAmount} টাকার অর্ডার প্রয়োজন।` };
      }
      if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
        return { ok: false, error: 'এই কুপনের ব্যবহারের সীমা শেষ হয়ে গেছে।' };
      }
      let discount =
        coupon.discountType === 'PERCENT'
          ? Math.round((coursePrice * coupon.discountValue) / 100)
          : coupon.discountValue;
      if (coupon.maxDiscount && discount > coupon.maxDiscount) {
        discount = coupon.maxDiscount;
      }
      discount = Math.min(discount, coursePrice);
      const finalAmount = Math.max(0, coursePrice - discount);
      return { ok: true, discount, finalAmount, coupon };
    },
    [db.coupons]
  );

  const submitCheckout = useCallback(
    (payload: {
      courseId: string;
      provider: 'bkash_manual' | 'nagad_manual' | 'rocket_manual' | 'free';
      transactionId?: string;
      senderPhone?: string;
      couponCode?: string;
    }) => {
      if (!currentUser) return { ok: false, error: 'কোর্সে ভর্তি হতে আগে লগইন করুন।' };
      const course = db.courses.find((c) => c.id === payload.courseId);
      if (!course) return { ok: false, error: 'কোর্সটি পাওয়া যায়নি।' };

      const alreadyEnrolled = db.enrollments.some(
        (e) => e.userId === currentUser.id && e.courseId === course.id && e.status === 'ACTIVE'
      );
      if (alreadyEnrolled) {
        return { ok: true, isFree: true, courseSlug: course.slug };
      }

      const basePrice = effectivePrice(course.price, course.discountPrice);
      let couponDiscount = 0;
      let validCouponCode: string | undefined;

      if (payload.couponCode?.trim()) {
        const check = validateCoupon(payload.couponCode, basePrice);
        if (check.ok && check.discount !== undefined && check.coupon) {
          couponDiscount = check.discount;
          validCouponCode = check.coupon.code;
        }
      }

      const finalAmount = Math.max(0, basePrice - couponDiscount);
      const isFree = finalAmount <= 0;

      const order: DemoOrder = {
        id: makeId('ord'),
        orderNumber: `DH-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`,
        userId: currentUser.id,
        courseId: course.id,
        originalPrice: course.price,
        courseDiscount: Math.max(0, course.price - basePrice),
        couponDiscount,
        couponCode: validCouponCode,
        finalAmount,
        provider: isFree ? 'free' : payload.provider,
        transactionId: isFree ? 'FREE_ENROLL' : (payload.transactionId || '').trim().toUpperCase(),
        senderPhone: isFree ? currentUser.phone || '01700000000' : (payload.senderPhone || '').trim(),
        status: isFree ? 'APPROVED' : 'PENDING',
        createdAt: new Date().toISOString(),
      };

      commitDb((prev) => {
        const nextCoupons = validCouponCode
          ? prev.coupons.map((c) => (c.code === validCouponCode ? { ...c, usedCount: c.usedCount + 1 } : c))
          : prev.coupons;

        if (isFree) {
          const newEnrollment: DemoEnrollment = {
            id: makeId('enr'),
            userId: currentUser.id,
            courseId: course.id,
            source: 'FREE',
            status: 'ACTIVE',
            progressPercent: 0,
            completedLessonIds: [],
            completedAt: null,
            createdAt: new Date().toISOString(),
          };
          return {
            ...prev,
            coupons: nextCoupons,
            orders: [order, ...prev.orders],
            enrollments: [newEnrollment, ...prev.enrollments],
            courses: prev.courses.map((c) => (c.id === course.id ? { ...c, studentCount: c.studentCount + 1 } : c)),
            notifications: [
              {
                id: makeId('notif'),
                userId: currentUser.id,
                audience: 'USER',
                title: 'কোর্স এনরোলমেন্ট সম্পন্ন!',
                message: `"${course.title}" কোর্সটিতে আপনার ফ্রি অ্যাক্সেস চালু হয়েছে।`,
                link: `/learn/${course.slug}`,
                isRead: false,
                createdAt: new Date().toISOString(),
              },
              ...prev.notifications,
            ],
          };
        }

        return {
          ...prev,
          coupons: nextCoupons,
          orders: [order, ...prev.orders],
          notifications: [
            {
              id: makeId('notif'),
              userId: null,
              audience: 'ADMINS',
              title: 'নতুন পেমেন্ট রিকোয়েস্ট!',
              message: `${currentUser.name} — "${course.title}" (৳${finalAmount}, TrxID: ${order.transactionId})`,
              link: '/admin/payments',
              isRead: false,
              createdAt: new Date().toISOString(),
            },
            ...prev.notifications,
          ],
        };
      });

      return { ok: true, isFree, order, courseSlug: course.slug };
    },
    [currentUser, db.courses, db.enrollments, validateCoupon, commitDb]
  );

  const approveOrder = useCallback(
    (orderId: string) => {
      commitDb((prev) => {
        const order = prev.orders.find((o) => o.id === orderId);
        if (!order || order.status === 'APPROVED') return prev;
        const course = prev.courses.find((c) => c.id === order.courseId);
        const alreadyEnrolled = prev.enrollments.some(
          (e) => e.userId === order.userId && e.courseId === order.courseId
        );

        const nextEnrollments = alreadyEnrolled
          ? prev.enrollments.map((e) =>
              e.userId === order.userId && e.courseId === order.courseId ? { ...e, status: 'ACTIVE' as const } : e
            )
          : [
              {
                id: makeId('enr'),
                userId: order.userId,
                courseId: order.courseId,
                source: 'ORDER' as const,
                status: 'ACTIVE' as const,
                progressPercent: 0,
                completedLessonIds: [],
                completedAt: null,
                createdAt: new Date().toISOString(),
              },
              ...prev.enrollments,
            ];

        return {
          ...prev,
          orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status: 'APPROVED' } : o)),
          enrollments: nextEnrollments,
          courses: prev.courses.map((c) =>
            c.id === order.courseId ? { ...c, studentCount: c.studentCount + 1 } : c
          ),
          notifications: [
            {
              id: makeId('notif'),
              userId: order.userId,
              audience: 'USER',
              title: 'পেমেন্ট অনুমোদিত ও কোর্স আনলক হয়েছে!',
              message: `অভিনন্দন! আপনার "${course?.title || 'কোর্স'}" এর পেমেন্ট ভেরিফাই সম্পন্ন হয়েছে। এখনই ক্লাস শুরু করুন।`,
              link: course ? `/learn/${course.slug}` : '/dashboard',
              isRead: false,
              createdAt: new Date().toISOString(),
            },
            ...prev.notifications,
          ],
        };
      });
    },
    [commitDb]
  );

  const rejectOrder = useCallback(
    (orderId: string, reason?: string) => {
      commitDb((prev) => {
        const order = prev.orders.find((o) => o.id === orderId);
        if (!order) return prev;
        const course = prev.courses.find((c) => c.id === order.courseId);
        return {
          ...prev,
          orders: prev.orders.map((o) =>
            o.id === orderId
              ? { ...o, status: 'REJECTED', rejectionReason: reason || 'ট্রানজেকশন আইডি সঠিক নয়' }
              : o
          ),
          notifications: [
            {
              id: makeId('notif'),
              userId: order.userId,
              audience: 'USER',
              title: 'পেমেন্ট যাচাই ব্যর্থ হয়েছে',
              message: `"${course?.title || 'কোর্স'}" এর পেমেন্ট (${order.transactionId}) বাতিল করা হয়েছে। কারণ: ${reason || 'TrxID মেলেনি'}।`,
              link: '/dashboard',
              isRead: false,
              createdAt: new Date().toISOString(),
            },
            ...prev.notifications,
          ],
        };
      });
    },
    [commitDb]
  );

  // ── ENROLLMENTS & PROGRESS ──
  const manualEnroll = useCallback(
    (userId: string, courseId: string, note?: string) => {
      const exists = db.enrollments.some((e) => e.userId === userId && e.courseId === courseId && e.status === 'ACTIVE');
      if (exists) return { ok: false, error: 'এই শিক্ষার্থী ইতিমধ্যেই কোর্সটিতে এনরোল করা আছে।' };

      const course = db.courses.find((c) => c.id === courseId);
      const newEnrollment: DemoEnrollment = {
        id: makeId('enr'),
        userId,
        courseId,
        source: 'MANUAL',
        status: 'ACTIVE',
        progressPercent: 0,
        completedLessonIds: [],
        completedAt: null,
        note: note?.trim() || 'অ্যাডমিন ম্যানুয়াল অ্যাক্সেস',
        createdAt: new Date().toISOString(),
      };

      commitDb((prev) => ({
        ...prev,
        enrollments: [newEnrollment, ...prev.enrollments],
        courses: prev.courses.map((c) => (c.id === courseId ? { ...c, studentCount: c.studentCount + 1 } : c)),
        notifications: [
          {
            id: makeId('notif'),
            userId,
            audience: 'USER',
            title: 'নতুন কোর্স অ্যাক্সেস যুক্ত হয়েছে!',
            message: `অ্যাডমিন আপনাকে "${course?.title || 'নতুন কোর্স'}" এ যুক্ত করেছেন।`,
            link: course ? `/learn/${course.slug}` : '/dashboard',
            isRead: false,
            createdAt: new Date().toISOString(),
          },
          ...prev.notifications,
        ],
      }));
      return { ok: true };
    },
    [db.enrollments, db.courses, commitDb]
  );

  const removeEnrollment = useCallback(
    (enrollmentId: string) => {
      commitDb((prev) => ({
        ...prev,
        enrollments: prev.enrollments.filter((e) => e.id !== enrollmentId),
      }));
    },
    [commitDb]
  );

  const markEnrollmentComplete = useCallback(
    (enrollmentId: string) => {
      commitDb((prev) => {
        const enr = prev.enrollments.find((e) => e.id === enrollmentId);
        if (!enr) return prev;
        const course = prev.courses.find((c) => c.id === enr.courseId);
        const user = prev.users.find((u) => u.id === enr.userId);
        const allLessonIds = course ? course.modules.flatMap((m) => m.lessons.map((l) => l.id)) : [];

        const existingCert = prev.certificates.find((c) => c.userId === enr.userId && c.courseId === enr.courseId);
        const nextCerts =
          existingCert || !course || !user
            ? prev.certificates
            : [
                {
                  id: makeId('cert'),
                  certificateNo: generateCertNo(),
                  userId: user.id,
                  courseId: course.id,
                  studentName: user.name,
                  courseTitle: course.title,
                  instructorName: course.instructorName,
                  issuedAt: new Date().toISOString(),
                  status: 'VALID' as const,
                },
                ...prev.certificates,
              ];

        return {
          ...prev,
          enrollments: prev.enrollments.map((e) =>
            e.id === enrollmentId
              ? { ...e, progressPercent: 100, completedLessonIds: allLessonIds, completedAt: new Date().toISOString() }
              : e
          ),
          certificates: nextCerts,
        };
      });
    },
    [commitDb]
  );

  const toggleLessonComplete = useCallback(
    (courseId: string, lessonId: string) => {
      if (!currentUser) return { completed: false, progressPercent: 0, certificateNo: null };
      const course = db.courses.find((c) => c.id === courseId);
      const enrollment = db.enrollments.find((e) => e.userId === currentUser.id && e.courseId === courseId);
      if (!course || !enrollment) return { completed: false, progressPercent: 0, certificateNo: null };

      const allLessons = course.modules.flatMap((m) => m.lessons.filter((l) => l.isPublished));
      const wasCompleted = enrollment.completedLessonIds.includes(lessonId);
      const nextCompletedIds = wasCompleted
        ? enrollment.completedLessonIds.filter((id) => id !== lessonId)
        : [...enrollment.completedLessonIds, lessonId];

      const progressPercent =
        allLessons.length > 0 ? Math.min(100, Math.round((nextCompletedIds.length / allLessons.length) * 100)) : 0;

      let certNo: string | null =
        db.certificates.find((c) => c.userId === currentUser.id && c.courseId === courseId)?.certificateNo || null;

      commitDb((prev) => {
        let nextCerts = prev.certificates;
        if (progressPercent === 100 && course.certificateEnabled && !certNo) {
          certNo = generateCertNo();
          const newCert: DemoCertificate = {
            id: makeId('cert'),
            certificateNo: certNo,
            userId: currentUser.id,
            courseId: course.id,
            studentName: currentUser.name,
            courseTitle: course.title,
            instructorName: course.instructorName,
            issuedAt: new Date().toISOString(),
            status: 'VALID',
          };
          nextCerts = [newCert, ...prev.certificates];
        }

        return {
          ...prev,
          enrollments: prev.enrollments.map((e) =>
            e.id === enrollment.id
              ? {
                  ...e,
                  completedLessonIds: nextCompletedIds,
                  progressPercent,
                  completedAt: progressPercent === 100 ? e.completedAt || new Date().toISOString() : null,
                }
              : e
          ),
          certificates: nextCerts,
        };
      });

      return { completed: !wasCompleted, progressPercent, certificateNo: certNo };
    },
    [currentUser, db.courses, db.enrollments, db.certificates, commitDb]
  );

  // ── STUDENTS ──
  const toggleStudentStatus = useCallback(
    (userId: string) => {
      commitDb((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === userId && u.type === 'STUDENT'
            ? { ...u, status: u.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE' }
            : u
        ),
      }));
    },
    [commitDb]
  );

  // ── COUPONS ──
  const saveCoupon = useCallback(
    (coupon: Omit<DemoCoupon, 'id' | 'usedCount' | 'createdAt'>) => {
      const code = coupon.code.trim().toUpperCase();
      if (!code) return { ok: false, error: 'কুপন কোড আবশ্যক' };
      if (db.coupons.some((c) => c.code.toUpperCase() === code)) {
        return { ok: false, error: 'এই কোডটি আগে থেকেই তৈরি করা আছে।' };
      }
      const next: DemoCoupon = {
        ...coupon,
        id: makeId('cpn'),
        code,
        usedCount: 0,
        createdAt: new Date().toISOString(),
      };
      commitDb((prev) => ({ ...prev, coupons: [next, ...prev.coupons] }));
      return { ok: true };
    },
    [db.coupons, commitDb]
  );

  const toggleCouponActive = useCallback(
    (couponId: string) => {
      commitDb((prev) => ({
        ...prev,
        coupons: prev.coupons.map((c) => (c.id === couponId ? { ...c, isActive: !c.isActive } : c)),
      }));
    },
    [commitDb]
  );

  const deleteCoupon = useCallback(
    (couponId: string) => {
      commitDb((prev) => ({
        ...prev,
        coupons: prev.coupons.filter((c) => c.id !== couponId),
      }));
    },
    [commitDb]
  );

  // ── REVIEWS ──
  const submitReview = useCallback(
    (courseId: string, rating: number, comment: string) => {
      if (!currentUser) return { ok: false, error: 'রিভিউ দিতে লগইন করুন।' };
      const newRev: DemoReview = {
        id: makeId('rev'),
        userId: currentUser.id,
        userName: currentUser.name,
        courseId,
        rating,
        comment: comment.trim(),
        status: 'APPROVED', // immediately visible in client demo + manageable in admin
        createdAt: new Date().toISOString(),
      };
      commitDb((prev) => {
        const nextReviews = [newRev, ...prev.reviews];
        const courseRevs = nextReviews.filter((r) => r.courseId === courseId && r.status === 'APPROVED');
        const avg =
          courseRevs.length > 0
            ? Number((courseRevs.reduce((s, r) => s + r.rating, 0) / courseRevs.length).toFixed(1))
            : 5.0;
        return {
          ...prev,
          reviews: nextReviews,
          courses: prev.courses.map((c) =>
            c.id === courseId ? { ...c, ratingAvg: avg, ratingCount: c.ratingCount + 1 } : c
          ),
        };
      });
      return { ok: true };
    },
    [currentUser, commitDb]
  );

  const updateReviewStatus = useCallback(
    (reviewId: string, status: 'APPROVED' | 'REJECTED') => {
      commitDb((prev) => ({
        ...prev,
        reviews: prev.reviews.map((r) => (r.id === reviewId ? { ...r, status } : r)),
      }));
    },
    [commitDb]
  );

  const deleteReview = useCallback(
    (reviewId: string) => {
      commitDb((prev) => ({
        ...prev,
        reviews: prev.reviews.filter((r) => r.id !== reviewId),
      }));
    },
    [commitDb]
  );

  // ── FAQS ──
  const saveFaq = useCallback(
    (faq: { id?: string; question: string; answer: string; order?: number; isActive?: boolean }) => {
      commitDb((prev) => {
        if (faq.id) {
          return {
            ...prev,
            faqs: prev.faqs
              .map((f) =>
                f.id === faq.id
                  ? {
                      ...f,
                      question: faq.question.trim(),
                      answer: faq.answer.trim(),
                      order: faq.order ?? f.order,
                      isActive: faq.isActive ?? f.isActive,
                    }
                  : f
              )
              .sort((a, b) => a.order - b.order),
          };
        }
        const next: DemoFAQ = {
          id: makeId('faq'),
          question: faq.question.trim(),
          answer: faq.answer.trim(),
          order: faq.order ?? prev.faqs.length + 1,
          isActive: faq.isActive ?? true,
        };
        return { ...prev, faqs: [...prev.faqs, next].sort((a, b) => a.order - b.order) };
      });
    },
    [commitDb]
  );

  const deleteFaq = useCallback(
    (faqId: string) => {
      commitDb((prev) => ({ ...prev, faqs: prev.faqs.filter((f) => f.id !== faqId) }));
    },
    [commitDb]
  );

  // ── NOTICES ──
  const saveNotice = useCallback(
    (notice: Omit<DemoNotice, 'id'> & { id?: string }) => {
      commitDb((prev) => {
        if (notice.id) {
          return {
            ...prev,
            notices: prev.notices.map((n) => (n.id === notice.id ? { ...n, ...notice, id: n.id } : n)),
          };
        }
        const next: DemoNotice = {
          ...notice,
          id: makeId('notice'),
        };
        return { ...prev, notices: [next, ...prev.notices] };
      });
    },
    [commitDb]
  );

  const deleteNotice = useCallback(
    (noticeId: string) => {
      commitDb((prev) => ({ ...prev, notices: prev.notices.filter((n) => n.id !== noticeId) }));
    },
    [commitDb]
  );

  // ── NOTIFICATIONS ──
  const sendNotification = useCallback(
    (payload: { title: string; message: string; link?: string; audience?: 'ALL' | 'USER'; userId?: string | null }) => {
      const notif: DemoNotification = {
        id: makeId('notif'),
        userId: payload.userId ?? null,
        audience: payload.audience || 'ALL',
        title: payload.title.trim(),
        message: payload.message.trim(),
        link: payload.link?.trim() || null,
        isRead: false,
        createdAt: new Date().toISOString(),
      };
      commitDb((prev) => ({ ...prev, notifications: [notif, ...prev.notifications] }));
    },
    [commitDb]
  );

  const markNotificationRead = useCallback(
    (id: string) => {
      commitDb((prev) => ({
        ...prev,
        notifications: prev.notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
      }));
    },
    [commitDb]
  );

  const markAllNotificationsRead = useCallback(() => {
    commitDb((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, isRead: true })),
    }));
  }, [commitDb]);

  const deleteNotification = useCallback(
    (id: string) => {
      commitDb((prev) => ({
        ...prev,
        notifications: prev.notifications.filter((n) => n.id !== id),
      }));
    },
    [commitDb]
  );

  // ── SETTINGS & EXAMS ──
  const updateSettings = useCallback(
    (partial: Partial<DemoSettings>) => {
      commitDb((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...partial },
      }));
    },
    [commitDb]
  );

  const recordExamResult = useCallback(
    (result: Omit<DemoExamResult, 'id' | 'date'>) => {
      commitDb((prev) => ({
        ...prev,
        examResults: [
          { ...result, id: makeId('exam'), date: new Date().toISOString() },
          ...prev.examResults,
        ],
      }));
    },
    [commitDb]
  );

  const resetDemoData = useCallback(() => {
    const fresh = createInitialDemoDb();
    setDb(fresh);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(fresh));
      } catch {
        // ignore
      }
    }
    broadcastSync('DB_UPDATE');
  }, [broadcastSync]);

  const value: DemoStoreContextValue = {
    db,
    hydrated,
    lastSyncedAt: db.updatedAt,
    currentUser,
    login,
    loginAsDemoStudent,
    loginAsDemoAdmin,
    register,
    logout,
    updateProfile,
    changePassword,
    saveCourse,
    deleteCourse,
    toggleCoursePublish,
    toggleCourseFeatured,
    saveCategory,
    deleteCategory,
    validateCoupon,
    submitCheckout,
    approveOrder,
    rejectOrder,
    manualEnroll,
    removeEnrollment,
    markEnrollmentComplete,
    toggleLessonComplete,
    toggleStudentStatus,
    saveCoupon,
    toggleCouponActive,
    deleteCoupon,
    submitReview,
    updateReviewStatus,
    deleteReview,
    saveFaq,
    deleteFaq,
    saveNotice,
    deleteNotice,
    sendNotification,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    updateSettings,
    recordExamResult,
    resetDemoData,
  };

  return <DemoStoreContext.Provider value={value}>{children}</DemoStoreContext.Provider>;
}

export function useDemoStore() {
  const ctx = useContext(DemoStoreContext);
  if (!ctx) {
    throw new Error('useDemoStore must be used within DemoStoreProvider');
  }
  return ctx;
}
