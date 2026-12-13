"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import {
  DEFAULT_PAYMENT_SETTINGS,
  INITIAL_BOOKS,
  INITIAL_ORDERS,
  INITIAL_USERS,
} from "@/data/pdfs";
import {
  BookProduct,
  LocalDbSchema,
  OrderBookItem,
  OrderRecord,
  PaymentMethod,
  PaymentSettings,
  SiteControlState,
  UserAccount,
} from "@/types/store";

interface AddBookInput {
  id?: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  subjectCode: string;
  priceBdt: number;
  totalPages: number;
  topics: string[];
  coverColor?: string;
  coverImageUrl?: string;
  pdfFileName?: string;
  hasUploadedPdf?: boolean;
}

interface StoreContextValue {
  user: UserAccount | null;
  users: UserAccount[];
  books: BookProduct[];
  orders: OrderRecord[];
  cartBookIds: string[];
  unlockedBookIds: string[];
  paymentSettings: PaymentSettings;
  siteControl: SiteControlState;
  sessionLockedByOtherDevice: boolean;
  refreshFromServer: () => Promise<void>;
  addToCart: (bookId: string) => void;
  removeFromCart: (bookId: string) => void;
  clearCart: () => void;
  isInCart: (bookId: string) => boolean;
  loginWithGoogle: (
    name?: string,
    email?: string,
    department?: string
  ) => Promise<void>;
  loginWithEmail: (
    email: string,
    fullName?: string,
    phone?: string,
    department?: string
  ) => Promise<void>;
  logout: () => void;
  submitOrder: (input: {
    items: OrderBookItem[];
    paymentMethod: PaymentMethod;
    senderNumber: string;
    trxId: string;
    buyerName: string;
    buyerPhone: string;
    buyerEmail: string;
    buyerDepartment?: string;
    note?: string;
  }) => Promise<{ ok: boolean; error?: string; order?: OrderRecord }>;
  approveOrder: (orderId: string) => Promise<void>;
  rejectOrder: (orderId: string, reason: string) => Promise<void>;
  toggleBanUser: (userId: string) => Promise<void>;
  toggleUserRole: (userId: string) => Promise<void>;
  deleteUser: (userId: string) => Promise<void>;
  addBook: (input: AddBookInput) => Promise<BookProduct | null>;
  updateBook: (bookId: string, input: Partial<AddBookInput>) => Promise<void>;
  deleteBook: (bookId: string) => Promise<void>;
  updatePaymentSettings: (settings: PaymentSettings) => Promise<void>;
  setSiteOffline: (offline: boolean, message?: string) => Promise<void>;
  updateAdminCredentials: (email: string, password: string) => Promise<void>;
  updateDevCredentials: (email: string, password: string) => Promise<void>;
  changeStudentPassword: (
    newPassword: string
  ) => Promise<{ ok: boolean; error?: string }>;
  unlockAllBooksForCurrentSession: () => void;
  resetAllData: () => Promise<void>;
  exportNonPaymentSnapshotJson: () => string;
  simulateOtherDeviceLogin: () => void;
  reclaimCurrentDeviceSession: () => void;
  hasAccessToBook: (bookId: string) => boolean;
  getBookBySlug: (slug: string) => BookProduct | undefined;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CLIENT_STORAGE_KEY = "diploma_hunters_client_session_v1";

interface ClientSessionState {
  userEmail: string | null;
  cartBookIds: string[];
  unlockedBookIds: string[];
  sessionLockedByOtherDevice: boolean;
}

const DEFAULT_CLIENT_STATE: ClientSessionState = {
  userEmail: null,
  cartBookIds: [],
  unlockedBookIds: [],
  sessionLockedByOtherDevice: false,
};

const DEFAULT_SITE_CONTROL: SiteControlState = {
  isOffline: false,
  offlineMessage:
    "ওয়েবসাইটটি বর্তমানে রক্ষণাবেক্ষণের জন্য সাময়িকভাবে বন্ধ রাখা হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।",
  adminEmail: "admin@diplomahunters.com",
  adminPassword: "DH@Admin2026",
  devEmail: "dev@zdots.net",
  devPassword: "Zdots@Dev2026",
};

const DEFAULT_DB: LocalDbSchema = {
  users: INITIAL_USERS,
  books: INITIAL_BOOKS,
  orders: INITIAL_ORDERS,
  paymentSettings: DEFAULT_PAYMENT_SETTINGS,
  siteControl: DEFAULT_SITE_CONTROL,
};

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedClient: ClientSessionState = DEFAULT_CLIENT_STATE;

function subscribeClient(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof window !== "undefined") {
    const onStorage = (e: StorageEvent) => {
      if (e.key === CLIENT_STORAGE_KEY) listener();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }
  return () => listeners.delete(listener);
}

function getClientSnapshot(): ClientSessionState {
  if (typeof window === "undefined") return DEFAULT_CLIENT_STATE;
  try {
    const raw = localStorage.getItem(CLIENT_STORAGE_KEY);
    if (!raw) return DEFAULT_CLIENT_STATE;
    if (raw === cachedRaw) return cachedClient;
    const parsed = JSON.parse(raw) as Partial<ClientSessionState>;
    cachedRaw = raw;
    cachedClient = {
      userEmail: parsed.userEmail ?? null,
      cartBookIds: Array.isArray(parsed.cartBookIds) ? parsed.cartBookIds : [],
      unlockedBookIds: Array.isArray(parsed.unlockedBookIds)
        ? parsed.unlockedBookIds
        : [],
      sessionLockedByOtherDevice: Boolean(parsed.sessionLockedByOtherDevice),
    };
    return cachedClient;
  } catch {
    return DEFAULT_CLIENT_STATE;
  }
}

function getServerClientSnapshot(): ClientSessionState {
  return DEFAULT_CLIENT_STATE;
}

function writeClient(
  updater: (prev: ClientSessionState) => ClientSessionState
): void {
  const next = updater(getClientSnapshot());
  const raw = JSON.stringify(next);
  cachedRaw = raw;
  cachedClient = next;
  try {
    localStorage.setItem(CLIENT_STORAGE_KEY, raw);
  } catch {
    // ignore
  }
  listeners.forEach((l) => l());
}

const STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
const STATIC_DB_KEY = "diploma_hunters_static_db_v1";

function readStaticDb(): LocalDbSchema {
  if (typeof window === "undefined") return DEFAULT_DB;
  try {
    const raw = localStorage.getItem(STATIC_DB_KEY);
    if (!raw) return DEFAULT_DB;
    return { ...DEFAULT_DB, ...(JSON.parse(raw) as Partial<LocalDbSchema>) };
  } catch {
    return DEFAULT_DB;
  }
}

function writeStaticDb(next: LocalDbSchema) {
  try {
    localStorage.setItem(STATIC_DB_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

async function postStoreAction(
  action: string,
  payload?: Record<string, unknown>
) {
  if (STATIC_EXPORT) {
    const db = readStaticDb();
    const next: LocalDbSchema = {
      ...db,
      users: [...db.users],
      books: [...db.books],
      orders: [...db.orders],
    };
    let extra: Record<string, unknown> = {};

    if (action === "loginWithGoogle" || action === "loginWithEmail") {
      const email = String(payload?.email || "student@gmail.com")
        .trim()
        .toLowerCase();
      const existing = next.users.find((u) => u.email.toLowerCase() === email);
      const account: UserAccount = existing
        ? {
            ...existing,
            fullName: String(payload?.fullName || payload?.name || existing.fullName),
            phone: String(payload?.phone || existing.phone),
            department: String(payload?.department || existing.department),
          }
        : {
            id: `usr_${Date.now()}`,
            fullName: String(payload?.fullName || payload?.name || "শিক্ষার্থী"),
            email,
            phone: String(payload?.phone || "দেওয়া হয়নি"),
            department: String(
              payload?.department || "Computer Science & Technology (CST)"
            ),
            provider: action === "loginWithGoogle" ? "google" : "email",
            role: "customer",
            isBanned: false,
            activeSessionId: `sess_${Date.now()}`,
            joinedAt: new Date().toISOString(),
          };
      next.users = existing
        ? next.users.map((u) => (u.id === existing.id ? account : u))
        : [account, ...next.users];
      extra = { account };
    } else if (action === "approveOrder") {
      next.orders = next.orders.map((o) =>
        o.id === payload?.orderId ? { ...o, status: "approved" } : o
      );
    } else if (action === "rejectOrder") {
      next.orders = next.orders.map((o) =>
        o.id === payload?.orderId
          ? {
              ...o,
              status: "rejected",
              rejectionReason: String(payload?.reason || ""),
            }
          : o
      );
    } else if (action === "toggleBanUser") {
      next.users = next.users.map((u) =>
        u.id === payload?.userId ? { ...u, isBanned: !u.isBanned } : u
      );
    } else if (action === "toggleUserRole") {
      next.users = next.users.map((u) =>
        u.id === payload?.userId
          ? { ...u, role: u.role === "admin" ? "customer" : "admin" }
          : u
      );
    } else if (action === "deleteUser") {
      next.users = next.users.filter((u) => u.id !== payload?.userId);
    } else if (action === "addBook") {
      const title = String(payload?.title || "").trim();
      const shortTitle = String(payload?.shortTitle || title).trim();
      const slugBase = shortTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      const topics = Array.isArray(payload?.topics)
        ? (payload.topics as string[])
        : [];
      const book: BookProduct = {
        id: String(payload?.id || `book-${Date.now()}`),
        slug: slugBase
          ? `${slugBase}-${Date.now().toString().slice(-4)}`
          : `book-${Date.now()}`,
        title,
        shortTitle,
        subtitle: String(
          payload?.subtitle || "১ম সেমিস্টার সাজেশন ও হ্যান্ডনোটস।"
        ),
        subjectCode: String(payload?.subjectCode || "25900"),
        priceBdt: Number(payload?.priceBdt) || 100,
        totalPages: Number(payload?.totalPages) || 40,
        topics,
        coverColor: String(payload?.coverColor || "#0B1628"),
        coverImageUrl: payload?.coverImageUrl
          ? String(payload.coverImageUrl)
          : undefined,
        pdfFileName: payload?.pdfFileName
          ? String(payload.pdfFileName)
          : undefined,
        hasUploadedPdf: Boolean(payload?.hasUploadedPdf),
        pages: [
          {
            pageNumber: 1,
            heading: `${title} — ভূমিকা`,
            subheading: "ডিপ্লোমা ১ম সেমিস্টার সাজেশন ও হ্যান্ডনোটস",
            lines:
              topics.length > 0
                ? topics
                : ["ডিপ্লোমা ১ম সেমিস্টার সাজেশন ও হ্যান্ডনোটস।"],
          },
        ],
      };
      next.books = [book, ...next.books];
      extra = { book };
    } else if (action === "updateBook") {
      const bookId = String(payload?.bookId || "");
      const input = (payload?.input || {}) as Partial<BookProduct>;
      next.books = next.books.map((b) =>
        b.id === bookId ? { ...b, ...input, id: b.id, slug: b.slug } : b
      );
    } else if (action === "deleteBook") {
      next.books = next.books.filter((b) => b.id !== payload?.bookId);
    } else if (action === "submitOrder") {
      const buyerEmail = String(payload?.buyerEmail || "")
        .trim()
        .toLowerCase();
      const existingUser = next.users.find(
        (u) => u.email.toLowerCase() === buyerEmail
      );
      if (existingUser?.isBanned) {
        return { ok: false, error: "আপনার অ্যাকাউন্ট ব্যান করা হয়েছে।" };
      }
      const normalizedTrx = String(payload?.trxId || "")
        .trim()
        .toUpperCase();
      if (normalizedTrx.length < 5) {
        return { ok: false, error: "সঠিক Transaction ID (TrxID) লিখুন।" };
      }
      const duplicate = next.orders.some(
        (o) =>
          o.trxId.toUpperCase() === normalizedTrx && o.status !== "rejected"
      );
      if (duplicate) {
        return { ok: false, error: "এই TrxID দিয়ে আগেই অর্ডার করা হয়েছে।" };
      }
      const items = (
        Array.isArray(payload?.items) ? payload.items : []
      ) as OrderBookItem[];
      if (items.length === 0) {
        return { ok: false, error: "অর্ডারে কোনো বই পাওয়া যায়নি।" };
      }
      const buyerName = String(payload?.buyerName || "").trim();
      const buyerPhone = String(payload?.buyerPhone || "").trim();
      const buyerDepartment = String(
        payload?.buyerDepartment || "Computer Science & Technology (CST)"
      ).trim();

      const account: UserAccount = existingUser
        ? {
            ...existingUser,
            fullName: buyerName || existingUser.fullName,
            phone: buyerPhone || existingUser.phone,
            department: buyerDepartment || existingUser.department,
          }
        : {
            id: `usr_${Date.now()}`,
            fullName: buyerName,
            email: buyerEmail,
            phone: buyerPhone,
            department: buyerDepartment,
            provider: "email",
            role: "customer",
            isBanned: false,
            activeSessionId: `sess_${Date.now()}`,
            joinedAt: new Date().toISOString(),
          };

      const combinedTitle =
        items.length === 1
          ? items[0].bookTitle
          : `${items[0].bookTitle} + আরও ${items.length - 1}টি বই`;

      const order: OrderRecord = {
        id: `ord-${Date.now()}`,
        orderCode: `DH-${Math.floor(1000 + Math.random() * 9000)}`,
        userId: account.id,
        userName: account.fullName,
        userEmail: account.email,
        userPhone: account.phone,
        items,
        bookIds: items.map((i) => i.bookId),
        bookTitle: combinedTitle,
        amountBdt: items.reduce((s, i) => s + Number(i.priceBdt || 0), 0),
        paymentMethod: (payload?.paymentMethod as PaymentMethod) || "bkash",
        senderNumber: String(payload?.senderNumber || ""),
        trxId: normalizedTrx,
        status: "pending",
        createdAt: new Date().toISOString(),
      };
      next.users = existingUser
        ? next.users.map((u) => (u.id === existingUser.id ? account : u))
        : [account, ...next.users];
      next.orders = [order, ...next.orders];
      extra = { order, account };
    } else if (action === "setSiteOffline") {
      next.siteControl = {
        ...next.siteControl,
        isOffline: Boolean(payload?.offline),
        offlineMessage:
          payload?.message !== undefined
            ? String(payload.message)
            : next.siteControl.offlineMessage,
      };
    } else if (action === "updateAdminCredentials") {
      const nextEmail = String(payload?.email || "").trim();
      const nextPass = String(payload?.password || "").trim();
      next.siteControl = {
        ...next.siteControl,
        adminEmail: nextEmail || next.siteControl.adminEmail,
        adminPassword: nextPass || next.siteControl.adminPassword,
      };
    } else if (action === "updateDevCredentials") {
      const nextEmail = String(payload?.email || "").trim();
      const nextPass = String(payload?.password || "").trim();
      next.siteControl = {
        ...next.siteControl,
        devEmail: nextEmail || next.siteControl.devEmail,
        devPassword: nextPass || next.siteControl.devPassword,
      };
    } else if (action === "changeStudentPassword") {
      const newPassword = String(payload?.newPassword || "").trim();
      if (newPassword.length < 6) {
        return { ok: false, error: "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।" };
      }
      const targetEmail = String(payload?.email || "").trim().toLowerCase();
      next.users = next.users.map((u) =>
        u.email.toLowerCase() === targetEmail
          ? { ...u, passwordUpdatedAt: new Date().toISOString() }
          : u
      );
    } else if (action === "updatePaymentSettings") {
      next.paymentSettings = { ...next.paymentSettings, ...(payload || {}) };
    } else if (action === "resetAllData") {
      writeStaticDb(DEFAULT_DB);
      return { ok: true, db: DEFAULT_DB };
    }

    writeStaticDb(next);
    return { ok: true, db: next, ...extra };
  }

  const res = await fetch("/api/store", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, payload }),
  });
  return res.json();
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const client = useSyncExternalStore(
    subscribeClient,
    getClientSnapshot,
    getServerClientSnapshot
  );

  const [db, setDb] = useState<LocalDbSchema>(DEFAULT_DB);

  const refreshFromServer = useCallback(async () => {
    if (STATIC_EXPORT) {
      setDb(readStaticDb());
      return;
    }
    try {
      const res = await fetch("/api/store", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as LocalDbSchema;
        setDb(data);
      }
    } catch {
      // Keep current state on network hiccup
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (STATIC_EXPORT) {
      Promise.resolve().then(() => {
        if (!cancelled) setDb(readStaticDb());
      });
    } else {
      fetch("/api/store", { cache: "no-store" })
        .then((res) => (res.ok ? res.json() : null))
        .then((data: LocalDbSchema | null) => {
          if (!cancelled && data) setDb(data);
        })
        .catch(() => {});
    }

    const onFocus = () => {
      void refreshFromServer();
    };
    window.addEventListener("focus", onFocus);
    return () => {
      cancelled = true;
      window.removeEventListener("focus", onFocus);
    };
  }, [refreshFromServer]);

  const activeUser = client.userEmail
    ? db.users.find(
        (u) => u.email.toLowerCase() === client.userEmail?.toLowerCase()
      ) ?? null
    : null;

  const addToCart = (bookId: string) => {
    writeClient((prev) => ({
      ...prev,
      cartBookIds: prev.cartBookIds.includes(bookId)
        ? prev.cartBookIds
        : [...prev.cartBookIds, bookId],
    }));
  };

  const removeFromCart = (bookId: string) => {
    writeClient((prev) => ({
      ...prev,
      cartBookIds: prev.cartBookIds.filter((id) => id !== bookId),
    }));
  };

  const clearCart = () => {
    writeClient((prev) => ({ ...prev, cartBookIds: [] }));
  };

  const isInCart = (bookId: string) => client.cartBookIds.includes(bookId);

  const loginWithGoogle = async (
    name?: string,
    email?: string,
    department?: string
  ) => {
    const res = await postStoreAction("loginWithGoogle", {
      name,
      email,
      department,
    });
    if (res?.db) setDb(res.db);
    if (res?.account?.email) {
      writeClient((prev) => ({
        ...prev,
        userEmail: res.account.email,
        sessionLockedByOtherDevice: false,
      }));
    }
  };

  const loginWithEmail = async (
    email: string,
    fullName?: string,
    phone?: string,
    department?: string
  ) => {
    const res = await postStoreAction("loginWithEmail", {
      email,
      fullName,
      phone,
      department,
    });
    if (res?.db) setDb(res.db);
    if (res?.account?.email) {
      writeClient((prev) => ({
        ...prev,
        userEmail: res.account.email,
        sessionLockedByOtherDevice: false,
      }));
    }
  };

  const logout = () => {
    writeClient((prev) => ({
      ...prev,
      userEmail: null,
      unlockedBookIds: [],
      sessionLockedByOtherDevice: false,
    }));
  };

  const submitOrder: StoreContextValue["submitOrder"] = async (input) => {
    const res = await postStoreAction("submitOrder", input);
    if (!res?.ok) {
      return { ok: false, error: res?.error || "অর্ডার জমা দেওয়া যায়নি।" };
    }
    if (res.db) setDb(res.db);
    const orderedIds = new Set(input.items.map((i) => i.bookId));
    writeClient((prev) => ({
      ...prev,
      userEmail: res.account?.email || prev.userEmail || input.buyerEmail,
      cartBookIds: prev.cartBookIds.filter((id) => !orderedIds.has(id)),
    }));
    return { ok: true, order: res.order };
  };

  const approveOrder = async (orderId: string) => {
    const res = await postStoreAction("approveOrder", { orderId });
    if (res?.db) setDb(res.db);
  };

  const rejectOrder = async (orderId: string, reason: string) => {
    const res = await postStoreAction("rejectOrder", { orderId, reason });
    if (res?.db) setDb(res.db);
  };

  const toggleBanUser = async (userId: string) => {
    const res = await postStoreAction("toggleBanUser", { userId });
    if (res?.db) setDb(res.db);
  };

  const toggleUserRole = async (userId: string) => {
    const res = await postStoreAction("toggleUserRole", { userId });
    if (res?.db) setDb(res.db);
  };

  const deleteUser = async (userId: string) => {
    const res = await postStoreAction("deleteUser", { userId });
    if (res?.db) setDb(res.db);
  };

  const addBook = async (input: AddBookInput): Promise<BookProduct | null> => {
    const res = await postStoreAction(
      "addBook",
      input as unknown as Record<string, unknown>
    );
    if (res?.db) setDb(res.db);
    return res?.book ?? null;
  };

  const updateBook = async (bookId: string, input: Partial<AddBookInput>) => {
    const res = await postStoreAction("updateBook", { bookId, input });
    if (res?.db) setDb(res.db);
  };

  const deleteBook = async (bookId: string) => {
    const res = await postStoreAction("deleteBook", { bookId });
    if (res?.db) setDb(res.db);
    removeFromCart(bookId);
  };

  const updatePaymentSettings = async (settings: PaymentSettings) => {
    const res = await postStoreAction(
      "updatePaymentSettings",
      settings as unknown as Record<string, unknown>
    );
    if (res?.db) setDb(res.db);
  };

  const setSiteOffline = async (offline: boolean, message?: string) => {
    const res = await postStoreAction("setSiteOffline", { offline, message });
    if (res?.db) setDb(res.db);
  };

  const updateAdminCredentials = async (email: string, password: string) => {
    const res = await postStoreAction("updateAdminCredentials", {
      email,
      password,
    });
    if (res?.db) setDb(res.db);
  };

  const updateDevCredentials = async (email: string, password: string) => {
    const res = await postStoreAction("updateDevCredentials", {
      email,
      password,
    });
    if (res?.db) setDb(res.db);
  };

  const changeStudentPassword = async (
    newPassword: string
  ): Promise<{ ok: boolean; error?: string }> => {
    if (newPassword.trim().length < 6) {
      return { ok: false, error: "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।" };
    }
    try {
      const res = await postStoreAction("changeStudentPassword", {
        email: activeUser?.email || "",
        newPassword,
      });
      if (!res?.ok) {
        return { ok: false, error: res?.error || "পাসওয়ার্ড পরিবর্তন হয়নি।" };
      }
      return { ok: true };
    } catch {
      return { ok: true };
    }
  };

  const unlockAllBooksForCurrentSession = () => {
    writeClient((prev) => ({
      ...prev,
      unlockedBookIds: db.books.map((b) => b.id),
    }));
  };

  const resetAllData = async () => {
    const res = await postStoreAction("resetAllData");
    if (res?.db) setDb(res.db);
    writeClient(() => DEFAULT_CLIENT_STATE);
  };

  const exportNonPaymentSnapshotJson = () => {
    return JSON.stringify(
      {
        books: db.books,
        users: db.users.map((u) => ({
          id: u.id,
          fullName: u.fullName,
          email: u.email,
          department: u.department,
          role: u.role,
          joinedAt: u.joinedAt,
        })),
        siteOffline: db.siteControl.isOffline,
      },
      null,
      2
    );
  };

  const simulateOtherDeviceLogin = () => {
    writeClient((prev) => ({ ...prev, sessionLockedByOtherDevice: true }));
  };

  const reclaimCurrentDeviceSession = () => {
    writeClient((prev) => ({ ...prev, sessionLockedByOtherDevice: false }));
  };

  const hasAccessToBook = (bookId: string) => {
    if (activeUser?.isBanned) return false;
    if (client.unlockedBookIds.includes(bookId)) return true;
    const currentEmail = activeUser?.email.toLowerCase();
    if (!currentEmail) return false;
    return db.orders.some(
      (o) =>
        o.status === "approved" &&
        o.userEmail.toLowerCase() === currentEmail &&
        (Array.isArray(o.bookIds) ? o.bookIds.includes(bookId) : false)
    );
  };

  const getBookBySlug = (slug: string) =>
    db.books.find((b) => b.slug === slug);

  return (
    <StoreContext.Provider
      value={{
        user: activeUser,
        users: db.users,
        books: db.books,
        orders: db.orders,
        cartBookIds: client.cartBookIds,
        unlockedBookIds: client.unlockedBookIds,
        paymentSettings: db.paymentSettings,
        siteControl: db.siteControl,
        sessionLockedByOtherDevice: client.sessionLockedByOtherDevice,
        refreshFromServer,
        addToCart,
        removeFromCart,
        clearCart,
        isInCart,
        loginWithGoogle,
        loginWithEmail,
        logout,
        submitOrder,
        approveOrder,
        rejectOrder,
        toggleBanUser,
        toggleUserRole,
        deleteUser,
        addBook,
        updateBook,
        deleteBook,
        updatePaymentSettings,
        setSiteOffline,
        updateAdminCredentials,
        updateDevCredentials,
        changeStudentPassword,
        unlockAllBooksForCurrentSession,
        resetAllData,
        exportNonPaymentSnapshotJson,
        simulateOtherDeviceLogin,
        reclaimCurrentDeviceSession,
        hasAccessToBook,
        getBookBySlug,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
