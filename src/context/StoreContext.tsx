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

async function postStoreAction(
  action: string,
  payload?: Record<string, unknown>
) {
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
    fetch("/api/store", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: LocalDbSchema | null) => {
        if (!cancelled && data) setDb(data);
      })
      .catch(() => {});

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
    writeClient((prev) => ({
      ...prev,
      userEmail: res.account?.email || prev.userEmail || input.buyerEmail,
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
