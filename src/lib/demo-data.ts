import type { Product } from "./types";

const base = {
  coverUrl: null,
  filePath: null,
  previewPath: null,
  isActive: true,
  isFeatured: false,
  createdAt: "2026-01-05T09:00:00.000Z",
  updatedAt: "2026-01-05T09:00:00.000Z",
  edition: "2026 Edition",
};

export const demoProducts: Product[] = [
  {
    ...base,
    id: "a1111111-1111-4111-8111-111111111101",
    title: "১ম সেমিস্টার অল-ইন-ওয়ান পিডিএফ প্যাক",
    slug: "engineering-drawing",
    shortDescription:
      "একটি প্যাকেই ১ম সেমিস্টারের সব গুরুত্বপূর্ণ বিষয়ের পিডিএফ — একবার কিনলেই ভেতরের সবগুলো পিডিএফ একসাথে পাবেন।",
    description:
      "একটি প্যাকেই পলিটেকনিক ১ম বর্ষ ১ম সেমিস্টারের সব গুরুত্বপূর্ণ বিষয়ের সহজ হ্যান্ডনোট পিডিএফ। একবার কিনলেই ভেতরের সবগুলো পিডিএফ সরাসরি আপনার ড্যাশবোর্ড থেকে অনলাইনে পড়তে পারবেন। অ্যাডমিন থেকে প্রয়োজনমতো পিডিএফ যোগ বা পরিবর্তন করা যাবে।",
    priceBdt: 200,
    category: "All-in-One",
    fileSizeBytes: 18_400_000,
    pageCount: 240,
    isFeatured: true,
    sortOrder: 1,
    accent: "#F5B014",
    bundlePdfs: [
      { id: "pdf-1", title: "Engineering Drawing", filePath: null, pageCount: 48 },
      { id: "pdf-2", title: "Mathematics-1", filePath: null, pageCount: 56 },
      { id: "pdf-3", title: "Physics-1", filePath: null, pageCount: 46 },
      { id: "pdf-4", title: "Chemistry", filePath: null, pageCount: 44 },
      { id: "pdf-5", title: "Basic Electricity / English", filePath: null, pageCount: 46 },
    ],
  },
];

export const demoStudents = [
  {
    id: "b2222222-2222-4222-8222-222222222201",
    fullName: "Rafiul Islam",
    email: "rafiul.islam@example.com",
    phone: "01712-345678",
    department: "Computer Science & Technology (CST)",
    isSuspended: false,
    createdAt: "2026-02-11T08:20:00.000Z",
  },
  {
    id: "b2222222-2222-4222-8222-222222222202",
    fullName: "Sumaiya Akter",
    email: "sumaiya.akter@example.com",
    phone: "01822-112233",
    department: "Civil Technology",
    isSuspended: false,
    createdAt: "2026-02-14T11:05:00.000Z",
  },
  {
    id: "b2222222-2222-4222-8222-222222222203",
    fullName: "Tanvir Hasan",
    email: "tanvir.hasan@example.com",
    phone: "01933-445566",
    department: "Electrical Technology",
    isSuspended: false,
    createdAt: "2026-02-18T15:40:00.000Z",
  },
  {
    id: "b2222222-2222-4222-8222-222222222204",
    fullName: "Nusrat Jahan",
    email: "nusrat.jahan@example.com",
    phone: "01611-778899",
    department: "Mechanical Technology",
    isSuspended: false,
    createdAt: "2026-02-21T10:12:00.000Z",
  },
];
