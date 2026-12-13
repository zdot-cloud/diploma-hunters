import fs from "fs";
import path from "path";
import {
  DEFAULT_PAYMENT_SETTINGS,
  INITIAL_BOOKS,
  INITIAL_ORDERS,
  INITIAL_USERS,
} from "@/data/pdfs";
import { LocalDbSchema, SiteControlState } from "@/types/store";

export const DATA_DIR = path.join(process.cwd(), "data");
export const DB_FILE = path.join(DATA_DIR, "db.json");
export const COVERS_DIR = path.join(DATA_DIR, "uploads", "covers");
export const PDFS_DIR = path.join(DATA_DIR, "uploads", "pdfs");

export const DEFAULT_SITE_CONTROL: SiteControlState = {
  isOffline: false,
  offlineMessage:
    "ওয়েবসাইটটি বর্তমানে রক্ষণাবেক্ষণের জন্য সাময়িকভাবে বন্ধ রাখা হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।",
  adminEmail: "admin@diplomahunters.com",
  adminPassword: "DH@Admin2026",
  devEmail: "dev@zdots.net",
  devPassword: "Zdots@Dev2026",
};

export function createDefaultDb(): LocalDbSchema {
  return {
    users: INITIAL_USERS,
    books: INITIAL_BOOKS,
    orders: INITIAL_ORDERS,
    paymentSettings: DEFAULT_PAYMENT_SETTINGS,
    siteControl: DEFAULT_SITE_CONTROL,
  };
}

export function ensureDataDirs(): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(COVERS_DIR, { recursive: true });
  fs.mkdirSync(PDFS_DIR, { recursive: true });
}

export function readLocalDb(): LocalDbSchema {
  ensureDataDirs();
  if (!fs.existsSync(DB_FILE)) {
    const initial = createDefaultDb();
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<LocalDbSchema>;
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      books: Array.isArray(parsed.books) ? parsed.books : INITIAL_BOOKS,
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      paymentSettings: parsed.paymentSettings ?? DEFAULT_PAYMENT_SETTINGS,
      siteControl: {
        ...DEFAULT_SITE_CONTROL,
        ...(parsed.siteControl ?? {}),
      },
    };
  } catch {
    const fallback = createDefaultDb();
    fs.writeFileSync(DB_FILE, JSON.stringify(fallback, null, 2), "utf8");
    return fallback;
  }
}

export function writeLocalDb(db: LocalDbSchema): void {
  ensureDataDirs();
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf8");
}

export function deleteUploadedPdf(bookId: string): void {
  const safeId = bookId.replace(/[^a-zA-Z0-9_-]/g, "");
  const filePath = path.join(PDFS_DIR, `${safeId}.pdf`);
  if (fs.existsSync(filePath)) {
    try {
      fs.unlinkSync(filePath);
    } catch {
      // ignore
    }
  }
}
