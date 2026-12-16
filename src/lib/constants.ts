import type { SiteSettings } from "./types";

export const RESULT_URL = "https://result.bteb.gov.bd/result-search";

export const SITE_NAME = "Diploma Hunters";
export const SITE_TAGLINE = "First Semester PDF Notes, Built for Diploma Students";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/store", label: "PDF Store" },
  { href: "/#how-it-works", label: "How to Buy" },
  { href: "/#faq", label: "FAQ" },
];

export const CATEGORIES = [
  "All",
  "All-in-One",
  "Engineering",
  "Science",
  "Computer",
  "Language",
  "Common",
] as const;

export const MAX_PDF_BYTES = 25 * 1024 * 1024;
export const MAX_COVER_BYTES = 5 * 1024 * 1024;

export const PDF_BUCKET = "pdfs";
export const PREVIEW_BUCKET = "previews";
export const COVER_BUCKET = "covers";

export const defaultSettings: SiteSettings = {
  brandName: "Diploma Hunters",
  tagline: "পলিটেকনিক ডিপ্লোমা ১ম সেমিস্টারের স্পেশাল অনলাইন হ্যান্ডনোট",
  heroEyebrow: "পলিটেকনিক ডিপ্লোমা · ১ম বর্ষ ১ম সেমিস্টার",
  heroHeading: "সহজ ও গোছানো অনলাইন পিডিএফ গাইড।",
  heroSubheading:
    "ডিপ্লোমা ১ম সেমিস্টারের স্পেশাল হ্যান্ডনোট — সহজ ভাষায় সাজানো প্রশ্নোত্তর, পেমেন্টের পর সরাসরি ড্যাশবোর্ডে ১০০% অনলাইনে পড়ুন।",
  announcement: "২০২৬ সংস্করণের স্পেশাল হ্যান্ডনোট এখন লাইভ — একটি প্যাকেই সব গুরুত্বপূর্ণ পিডিএফ।",
  contactEmail: "diplomahunters@gmail.com",
  contactPhone: "01943758926",
  contactAddress: "Dhaka, Bangladesh",
  whatsappUsername: "@diplomahunters.byshad",
  bkashNumber: "01943758926",
  nagadNumber: "01943758926",
  rocketNumber: "01943758926",
  paymentInstructions:
    "উপরের bKash, Nagad বা Rocket নম্বরে Send Money করে সঠিক পরিমাণ টাকা পাঠান। কনফার্মেশন SMS থেকে TrxID কপি করে নিচে জমা দিন। অ্যাডমিন যাচাই করলেই অনলাইনে পড়তে পারবেন।",
  howToBuyVideoUrl: "",
  siteEnabled: true,
  maintenanceMessage:
    "ওয়েবসাইটটি সাময়িকভাবে রক্ষণাবেক্ষণের জন্য বন্ধ রাখা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।",
  socialLinks: {
    youtube: "https://www.youtube.com/@Diplomahunters",
    facebook: "https://www.facebook.com/diplomahunters.byshad",
    telegram: "https://t.me/DiplomaHunters",
    instagram: "https://www.instagram.com/DiplomaHunters",
  },
};

export const PAYMENT_METHOD_LABELS = {
  bkash: "bKash",
  nagad: "Nagad",
  rocket: "Rocket",
} as const;

export const DEPARTMENTS = [
  "Computer Science & Technology (CST)",
  "Civil Technology",
  "Mechanical Technology",
  "Electrical Technology",
  "Electronics Technology",
  "Power Technology",
  "Architecture Technology",
  "Automobile Technology",
  "Refrigeration & Air Conditioning (RAC)",
  "Textile Engineering",
  "Food Technology",
  "Chemical Technology",
  "Telecommunication Technology",
  "Electro-Medical Technology",
  "Environmental Technology",
  "Marine / Shipbuilding Technology",
  "Survey / Construction Technology",
  "অন্যান্য ডিপার্টমেন্ট",
] as const;
