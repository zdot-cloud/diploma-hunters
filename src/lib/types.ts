export type BundlePdfItem = {
  id: string;
  title: string;
  filePath: string | null;
  fileSizeBytes?: number | null;
  pageCount?: number | null;
};

export type Product = {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  priceBdt: number;
  category: string;
  coverUrl: string | null;
  filePath: string | null;
  previewPath: string | null;
  fileSizeBytes: number | null;
  pageCount: number | null;
  edition: string | null;
  isActive: boolean;
  isFeatured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  accent?: string;
  bundlePdfs?: BundlePdfItem[];
};

export type Profile = {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  department?: string | null;
  avatarUrl: string | null;
  isSuspended: boolean;
  activeDeviceId?: string | null;
  banReason?: string | null;
  sessionVersion?: number;
  createdAt: string;
};

export type OrderStatus = "pending" | "approved" | "rejected";

export type Order = {
  id: string;
  orderCode: string;
  userId: string;
  productId: string;
  amountBdt: number;
  status: OrderStatus;
  adminNote: string | null;
  createdAt: string;
  reviewedAt: string | null;
  reviewedBy: string | null;
};

export type PaymentMethod = "bkash" | "nagad" | "rocket";

export type Payment = {
  id: string;
  orderId: string;
  method: PaymentMethod;
  payerName?: string | null;
  transactionId: string;
  senderNumber: string;
  createdAt: string;
};

export type Purchase = {
  id: string;
  userId: string;
  productId: string;
  orderId: string | null;
  createdAt: string;
};

export type OrderWithProduct = Order & {
  products: Product | null;
  payments: Payment[] | null;
};

export type SiteSettings = {
  brandName: string;
  tagline: string;
  heroEyebrow: string;
  heroHeading: string;
  heroSubheading: string;
  announcement: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  whatsappUsername?: string;
  bkashNumber: string;
  nagadNumber: string;
  rocketNumber: string;
  paymentInstructions: string;
  howToBuyVideoUrl: string;
  siteEnabled?: boolean;
  maintenanceMessage?: string;
  socialLinks: {
    youtube: string;
    facebook: string;
    telegram: string;
    instagram: string;
  };
};

export type AdminOverview = {
  totalStudents: number;
  totalProducts: number;
  totalOrders: number;
  pendingOrders: number;
  approvedOrders: number;
  rejectedOrders: number;
  totalRevenue: number;
};
