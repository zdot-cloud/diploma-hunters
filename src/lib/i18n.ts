export type Locale = "bn" | "en";

export const LOCALE_COOKIE = "dh_locale";
export const defaultLocale: Locale = "bn";

export function normalizeLocale(value?: string | null): Locale {
  return value === "en" ? "en" : "bn";
}

const bn = {
  language: { bn: "বাংলা", en: "English", switch: "ভাষা বদলান" },
  nav: {
    home: "হোম",
    store: "পিডিএফ স্টোর",
    howToBuy: "কীভাবে কিনবেন",
    faq: "প্রশ্নোত্তর",
    search: "পিডিএফ খুঁজুন",
    result: "রেজাল্ট দেখুন",
  },
  header: {
    shopNow: "এখনই কিনুন",
    account: "অ্যাকাউন্ট",
    dashboard: "ড্যাশবোর্ড",
    purchases: "আমার কেনাকাটা",
    settings: "অ্যাকাউন্ট সেটিংস",
    admin: "অ্যাডমিন ড্যাশবোর্ড",
    logout: "লগ আউট",
    login: "লগ ইন",
    signup: "শুরু করুন",
    openMenu: "মেনু খুলুন",
    closeMenu: "মেনু বন্ধ করুন",
    resultPortal: "অফিসিয়াল রেজাল্ট পোর্টাল",
    resultBlurb: "সরকারি পোর্টালে সরাসরি আপনার BTEB রেজাল্ট দেখুন।",
    secure: "সুরক্ষিত চেকআউট · যাচাইকৃত অ্যাক্সেস",
    createAccount: "ফ্রি অ্যাকাউন্ট খুলুন",
  },
  footer: {
    blurb:
      "পলিটেকনিক ডিপ্লোমা শিক্ষার্থীদের জন্য পরীক্ষা-কেন্দ্রিক পিডিএফ নোট। যারা এই পথ পেরিয়ে এসেছে তাদের হাতে তৈরি — তোমার সময় বাঁচাতে ও CGPA বাড়াতে।",
    explore: "ঘুরে দেখুন",
    allPdfs: "সব পিডিএফ",
    howToBuy: "কীভাবে কিনবেন",
    dashboard: "শিক্ষার্থী ড্যাশবোর্ড",
    faq: "প্রশ্নোত্তর",
    support: "সহায়তা",
    signIn: "সাইন ইন",
    createAccount: "অ্যাকাউন্ট খুলুন",
    accountHelp: "অ্যাকাউন্ট সহায়তা",
    contactSupport: "সাপোর্টে যোগাযোগ",
    getInTouch: "যোগাযোগ",
    rights: "সর্বস্বত্ব সংরক্ষিত।",
    safe: "ম্যানুয়াল যাচাই প্রতিটি কেনাকাটা নিরাপদ রাখে",
    disclaimer:
      "Diploma Hunters একটি স্বাধীন স্টাডি-রিসোর্স প্ল্যাটফর্ম, BTEB বা কোনো সরকারি সংস্থার সাথে সম্পৃক্ত নয়।",
  },
  auth: {
    login: "লগ ইন",
    signup: "অ্যাকাউন্ট খুলুন",
  },
  dashboard: {
    overview: "ওভারভিউ",
    purchases: "আমার কেনাকাটা",
    orders: "অর্ডার",
    settings: "সেটিংস",
    browse: "পিডিএফ দেখুন",
    studentArea: "শিক্ষার্থী এলাকা",
    studentDashboard: "শিক্ষার্থী ড্যাশবোর্ড",
    adminAccess: "অ্যাডমিন অ্যাক্সেস",
    adminBlurb: "প্রোডাক্ট, অর্ডার ও শিক্ষার্থী পরিচালনা করুন।",
    openAdmin: "অ্যাডমিন খুলুন",
    logout: "লগ আউট",
  },
  admin: {
    overview: "ওভারভিউ",
    products: "পিডিএফ",
    orders: "অর্ডার",
    students: "শিক্ষার্থী",
    settings: "সেটিংস",
    viewSite: "সাইট দেখুন",
    viewStore: "স্টোরফ্রন্ট দেখুন",
    manage: "স্টোর পরিচালনা",
    adminDashboard: "অ্যাডমিন ড্যাশবোর্ড",
    administrator: "অ্যাডমিন",
    logout: "লগ আউট",
  },
};

export type Dict = typeof bn;

const en: Dict = {
  language: { bn: "বাংলা", en: "English", switch: "Change language" },
  nav: {
    home: "Home",
    store: "PDF Store",
    howToBuy: "How to Buy",
    faq: "FAQ",
    search: "Search PDFs",
    result: "Check Result",
  },
  header: {
    shopNow: "Shop now",
    account: "Account",
    dashboard: "Dashboard",
    purchases: "My purchases",
    settings: "Account settings",
    admin: "Admin dashboard",
    logout: "Log out",
    login: "Log in",
    signup: "Get started",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    resultPortal: "Official result portal",
    resultBlurb: "Check your BTEB result directly on the government portal.",
    secure: "Secure checkout · Verified access",
    createAccount: "Create free account",
  },
  footer: {
    blurb:
      "Exam-focused PDF notes for Polytechnic Diploma students. Made by students who have been through it — built to save you time and boost your CGPA.",
    explore: "Explore",
    allPdfs: "All PDFs",
    howToBuy: "How to buy",
    dashboard: "Student dashboard",
    faq: "FAQ",
    support: "Support",
    signIn: "Sign in",
    createAccount: "Create account",
    accountHelp: "Account help",
    contactSupport: "Contact support",
    getInTouch: "Get in touch",
    rights: "All rights reserved.",
    safe: "Manual verification keeps every purchase safe",
    disclaimer:
      "Diploma Hunters is an independent study-resource platform and is not affiliated with BTEB or any government body. Result checks are performed on the official BTEB portal.",
  },
  auth: {
    login: "Log in",
    signup: "Create account",
  },
  dashboard: {
    overview: "Overview",
    purchases: "My Purchases",
    orders: "Orders",
    settings: "Settings",
    browse: "Browse PDFs",
    studentArea: "Student area",
    studentDashboard: "Student dashboard",
    adminAccess: "Admin access",
    adminBlurb: "Manage products, orders and students.",
    openAdmin: "Open admin",
    logout: "Log out",
  },
  admin: {
    overview: "Overview",
    products: "PDFs",
    orders: "Orders",
    students: "Students",
    settings: "Settings",
    viewSite: "View site",
    viewStore: "View storefront",
    manage: "Manage store",
    adminDashboard: "Admin dashboard",
    administrator: "Administrator",
    logout: "Log out",
  },
};

const dicts: Record<Locale, Dict> = { bn, en };

export function getDict(locale: Locale): Dict {
  return dicts[locale];
}
