import { z } from "zod";

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Email is required.")
  .email("Enter a valid email address.");

function normalizeBdPhone(raw: string) {
  const cleaned = raw.replace(/[\s-]/g, "");
  if (/^\+8801[3-9]\d{8}$/.test(cleaned)) return cleaned.slice(3);
  if (/^8801[3-9]\d{8}$/.test(cleaned)) return cleaned.slice(2);
  return cleaned;
}

export const phoneSchema = z
  .string()
  .trim()
  .transform(normalizeBdPhone)
  .refine((v) => /^01[3-9]\d{8}$/.test(v), "সঠিক ১১ ডিজিটের মোবাইল নাম্বার দিন (যেমন 017XXXXXXXX)।");

export const passwordSchema = z
  .string()
  .min(6, "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।")
  .max(72, "পাসওয়ার্ড অনেক বড়।");

export const signUpSchema = z.object({
  fullName: z.string().trim().min(2, "আপনার পূর্ণ নাম লিখুন।").max(80, "নাম অনেক বড়।"),
  phone: phoneSchema,
  department: z.string().trim().min(2, "আপনার ডিপার্টমেন্ট নির্বাচন করুন।").max(120),
  password: passwordSchema,
  agreedTerms: z.literal(true, {
    message: "এগিয়ে যেতে শর্তাবলীতে টিক চিহ্ন দিন।",
  }),
});

export const signInSchema = z.object({
  phone: phoneSchema,
  password: z.string().min(1, "পাসওয়ার্ড দিন।"),
});

export const forgotPasswordSchema = z.object({ email: emailSchema });

export const resetPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export const profileSchema = z.object({
  fullName: z.string().trim().min(3, "Enter your full name.").max(80, "Name is too long."),
  phone: z
    .string()
    .trim()
    .max(20, "Phone number is too long.")
    .regex(/^[0-9+\-\s]*$/, "Enter a valid phone number.")
    .optional()
    .or(z.literal("")),
});

export const checkoutSchema = z.object({
  productId: z.string().uuid("Invalid product."),
  method: z.enum(["bkash", "nagad", "rocket"], { message: "পেমেন্ট মাধ্যম নির্বাচন করুন।" }),
  payerName: z.string().trim().min(2, "আপনার নাম লিখুন।").max(100, "নাম অনেক বড়।"),
  transactionId: z
    .string()
    .trim()
    .transform((v) => v.toUpperCase())
    .refine((v) => v.length >= 6, "সঠিক ট্রানজেকশন আইডি (TrxID) দিন।")
    .refine((v) => v.length <= 60, "ট্রানজেকশন আইডি অনেক বড়।")
    .refine((v) => /^[A-Z0-9-]+$/.test(v), "শুধুমাত্র ইংরেজি অক্ষর ও সংখ্যা ব্যবহার করুন।"),
  senderNumber: z
    .string()
    .trim()
    .transform(normalizeBdPhone)
    .refine((v) => /^01[3-9]\d{8}$/.test(v), "যে ১১ ডিজিটের নম্বর থেকে টাকা পাঠিয়েছেন সেটি দিন।"),
});

export const productSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(3, "Title is required.").max(140),
  slug: z
    .string()
    .trim()
    .min(3, "Slug is required.")
    .max(80)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and dashes."),
  shortDescription: z.string().trim().min(10, "Short description is required.").max(240),
  description: z.string().trim().min(30, "Description is required.").max(6000),
  priceBdt: z.coerce.number().int().min(0, "Price cannot be negative.").max(100000),
  category: z.string().trim().min(1, "Category is required.").max(40),
  pageCount: z.coerce.number().int().min(0).max(5000).optional(),
  edition: z.string().trim().max(60).optional(),
  coverPath: z.string().trim().max(300).optional(),
  filePath: z.string().trim().max(300).optional(),
  previewPath: z.string().trim().max(300).optional(),
  fileSizeBytes: z.coerce.number().int().min(0).optional(),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const paymentSettingsSchema = z.object({
  bkashNumber: z.string().trim().min(6, "Add the bKash number.").max(30),
  nagadNumber: z.string().trim().min(6, "Add the Nagad number.").max(30),
  rocketNumber: z.string().trim().min(6, "Add the Rocket number.").max(30),
  paymentInstructions: z.string().trim().min(20, "Add clear payment instructions.").max(2000),
});

export const bundlePdfItemSchema = z.object({
  id: z.string().trim().min(1).max(80),
  title: z.string().trim().min(1, "PDF title is required.").max(140),
  filePath: z.string().trim().max(300).nullable().optional().default(null),
  fileSizeBytes: z.coerce.number().int().min(0).nullable().optional().default(null),
  pageCount: z.coerce.number().int().min(0).max(5000).nullable().optional().default(null),
});

export const siteSettingsSchema = z.object({
  brandName: z.string().trim().min(2).max(80),
  tagline: z.string().trim().min(4).max(240),
  heroEyebrow: z.string().trim().max(180),
  heroHeading: z.string().trim().min(3).max(200),
  heroSubheading: z.string().trim().min(10).max(500),
  announcement: z.string().trim().max(300),
  contactEmail: emailSchema,
  contactPhone: z.string().trim().max(30),
  contactAddress: z.string().trim().max(160),
  whatsappUsername: z.string().trim().max(80).optional().default("@diplomahunters.byshad"),
  howToBuyVideoUrl: z.string().trim().max(300).optional().default(""),
  youtube: z.string().trim().max(240),
  facebook: z.string().trim().max(240),
  telegram: z.string().trim().max(240),
  instagram: z.string().trim().max(240),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
