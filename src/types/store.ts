export type PaymentMethod = "bkash" | "nagad";

export type OrderStatus = "pending" | "approved" | "rejected";

export interface PdfPageContent {
  pageNumber: number;
  heading: string;
  subheading: string;
  lines: string[];
  highlightBox?: {
    title: string;
    formula: string;
  };
}

export interface BookProduct {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  subjectCode: string;
  priceBdt: number;
  totalPages: number;
  coverColor: string;
  coverImageUrl?: string;
  pdfFileName?: string;
  hasUploadedPdf?: boolean;
  topics: string[];
  pages: PdfPageContent[];
}

export interface OrderBookItem {
  bookId: string;
  bookSlug: string;
  bookTitle: string;
  priceBdt: number;
}

export interface OrderRecord {
  id: string;
  orderCode: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  items: OrderBookItem[];
  bookIds: string[];
  bookTitle: string;
  amountBdt: number;
  paymentMethod: PaymentMethod;
  senderNumber: string;
  trxId: string;
  note?: string;
  status: OrderStatus;
  rejectionReason?: string;
  createdAt: string;
}

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  department: string;
  provider: "google" | "email";
  role: "customer" | "admin";
  isBanned: boolean;
  activeSessionId: string;
  joinedAt: string;
}

export interface PaymentSettings {
  bkashNumber: string;
  bkashType: string;
  nagadNumber: string;
  nagadType: string;
  instruction: string;
}

export interface SiteControlState {
  isOffline: boolean;
  offlineMessage: string;
  adminEmail: string;
  adminPassword: string;
  devEmail: string;
  devPassword: string;
}

export interface LocalDbSchema {
  users: UserAccount[];
  books: BookProduct[];
  orders: OrderRecord[];
  paymentSettings: PaymentSettings;
  siteControl: SiteControlState;
}
