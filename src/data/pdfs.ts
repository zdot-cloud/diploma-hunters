import { BookProduct, OrderRecord, PaymentSettings, UserAccount } from "@/types/store";

export const CHANNEL_INFO = {
  name: "Diploma Hunters",
  handle: "@Diplomahunters",
  youtubeUrl: "https://www.youtube.com/@Diplomahunters",
  facebookUrl: "https://www.facebook.com/share/18hgrPCtxc",
};

export const DIPLOMA_DEPARTMENTS = [
  "Computer Science & Technology (CST)",
  "Civil Technology",
  "Electrical Technology",
  "Mechanical Technology",
  "Electronics Technology",
  "Power / Automobile Technology",
  "Architecture / Surveying",
  "অন্যান্য ডিপার্টমেন্ট",
] as const;

export const DEFAULT_PAYMENT_SETTINGS: PaymentSettings = {
  bkashNumber: "01700-000000",
  bkashType: "Personal (Send Money)",
  nagadNumber: "01800-000000",
  nagadType: "Personal (Send Money)",
  instruction:
    "উপরের নম্বরে সঠিক টাকা Send Money করুন। এরপর আপনার Sender নম্বর ও Transaction ID (TrxID) নিচের ফর্মে জমা দিন।",
};

export const INITIAL_BOOKS: BookProduct[] = [
  {
    id: "book-math-1",
    slug: "mathematics-1",
    title: "Mathematics-1 (ম্যাথম্যাটিক্স-১) সম্পূর্ণ হ্যান্ডনোটস ও সাজেশন",
    shortTitle: "Mathematics-1",
    subtitle:
      "নির্ণায়ক, ম্যাট্রিক্স, বহুপদী, জটিল সংখ্যা ও ত্রিকোণমিতির সহজ বাংলা সমাধান।",
    subjectCode: "25911",
    priceBdt: 150,
    totalPages: 68,
    coverColor: "#0B1628",
    topics: [
      "অধ্যায় ১: নির্ণায়ক ও ক্র্যামারের সূত্র",
      "অধ্যায় ২: ম্যাট্রিক্স ও বিপরীত ম্যাট্রিক্স",
      "অধ্যায় ৩: বহুপদী ও বহুপদী সমীকরণ",
      "অধ্যায় ৪: জটিল সংখ্যা ও এককের ঘনমূল",
      "অধ্যায় ৭-৮: ত্রিকোণমিতি ও বোর্ড সাজেশন",
    ],
    pages: [
      {
        pageNumber: 1,
        heading: "অধ্যায় ১: নির্ণায়ক (Determinants)",
        subheading: "১ম সেমিস্টার • Mathematics-1 (25911)",
        lines: [
          "১. নির্ণায়ক: কোনো বর্গ ম্যাট্রিক্সের উপাদানগুলোকে দুটি খাড়া রেখার মধ্যে সাজিয়ে যে মান পাওয়া যায়, তাকে নির্ণায়ক বলে।",
          "২. গুরুত্বপূর্ণ ধর্মাবলি:",
          "   • দুটি সারি বা কলাম অভিন্ন হলে নির্ণায়কের মান ০ হয়।",
          "   • পরস্পর দুটি সারি বা কলাম স্থান বিনিময় করলে চিহ্ন পরিবর্তন হয়।",
        ],
        highlightBox: {
          title: "ক্রেমারের সূত্র",
          formula: "x = Dx / D,   y = Dy / D,   z = Dz / D   (D ≠ 0)",
        },
      },
      {
        pageNumber: 2,
        heading: "নির্ণায়কের প্রমাণ — বোর্ড স্পেশাল",
        subheading: "রচনামূলক সাজেশন #০১",
        lines: [
          "প্রশ্ন: প্রমাণ কর যে, | 1  a  a² ; 1  b  b² ; 1  c  c² | = (a - b)(b - c)(c - a)",
          "ধাপ ১: R1' = R1 - R2 এবং R2' = R2 - R3 প্রয়োগ করি।",
          "ধাপ ২: (a - b) ও (b - c) কমন নিয়ে ১ম কলাম বরাবর বিস্তার করি।",
        ],
        highlightBox: {
          title: "পরীক্ষার টিপস",
          formula: "যেকোনো ২টি ভুক্তি ০ বানাতে পারলেই অংক ৯০% শেষ।",
        },
      },
      {
        pageNumber: 3,
        heading: "অধ্যায় ২: বিপরীত ম্যাট্রিক্স",
        subheading: "Matrix সমাধান নোট",
        lines: [
          "• |A| = 0 হলে ম্যাট্রিক্সটি ব্যতিক্রমী, এর বিপরীত ম্যাট্রিক্স নির্ণয় করা যায় না।",
          "• সহগুণক ম্যাট্রিক্সের ট্রান্সপোজ নিলে Adj(A) পাওয়া যায়।",
        ],
        highlightBox: {
          title: "বিপরীত ম্যাট্রিক্স সূত্র",
          formula: "A⁻¹ = (1 / |A|) × Adj(A)",
        },
      },
    ],
  },
  {
    id: "book-physics-1",
    slug: "physics-1",
    title: "Physics-1 (ফিজিক্স-১) শর্ট সাজেশন ও সূত্র ব্যাংক",
    shortTitle: "Physics-1",
    subtitle:
      "ভেক্টর, সামান্তরিক সূত্রের প্রমাণ, কেন্দ্রমুখী বল, কাজ-শক্তি ও তাপগতিবিদ্যা।",
    subjectCode: "25912",
    priceBdt: 120,
    totalPages: 54,
    coverColor: "#142642",
    topics: [
      "ভেক্টর ও সামান্তরিক সূত্রের প্রমাণ",
      "রৈখিক গতি, প্রাস ও কেন্দ্রমুখী বল",
      "কাজ, ক্ষমতা, পাম্পের অংক ও শক্তি",
      "তাপমাত্রা স্কেল ও তাপগতিবিদ্যা",
    ],
    pages: [
      {
        pageNumber: 1,
        heading: "ভেক্টরের সামান্তরিক সূত্র",
        subheading: "১ম সেমিস্টার • Physics-1 (25912)",
        lines: [
          "• দুটি ভেক্টর P ও Q পরস্পর α কোণে ক্রিয়া করলে লব্ধি R = √(P² + Q² + 2PQ cosα)।",
          "• দুটি ভেক্টর লম্ব হওয়ার শর্ত: A · B = 0।",
        ],
        highlightBox: {
          title: "মূল সূত্র",
          formula: "R = √(P² + Q² + 2PQ cosα)  |  A · B = AB cosθ",
        },
      },
      {
        pageNumber: 2,
        heading: "কেন্দ্রমুখী বলের প্রমাণ",
        subheading: "অধ্যায় ৪ • বোর্ড কমন",
        lines: [
          "• বৃত্তাকার পথে ঘূর্ণায়মান বস্তুর কেন্দ্রমুখী ত্বরণ a = v² / r।",
          "• কেন্দ্রমুখী বল F = mv² / r = mω²r।",
        ],
        highlightBox: {
          title: "কেন্দ্রমুখী বল",
          formula: "F = mv² / r = mω²r",
        },
      },
    ],
  },
  {
    id: "book-chemistry",
    slug: "chemistry",
    title: "Chemistry (কেমিস্ট্রি) অধ্যায়ভিত্তিক নোট ও সাজেশন",
    shortTitle: "Chemistry",
    subtitle:
      "পরমাণুর গঠন, রাসায়নিক বন্ধন, PV = nRT প্রমাণ, pH অংক ও পানির খরতা।",
    subjectCode: "25913",
    priceBdt: 100,
    totalPages: 48,
    coverColor: "#1B2A4A",
    topics: [
      "পরমাণুর গঠন ও কোয়ান্টাম সংখ্যা",
      "আয়নিক ও সমযোজী বন্ধন",
      "আদর্শ গ্যাস সমীকরণ (PV = nRT প্রমাণ)",
      "pH অংক ও পানির খরতা দূরীকরণ",
    ],
    pages: [
      {
        pageNumber: 1,
        heading: "আদর্শ গ্যাস সমীকরণ PV = nRT প্রমাণ",
        subheading: "১ম সেমিস্টার • Chemistry (25913)",
        lines: [
          "• বয়েলের সূত্র: V ∝ 1/P (স্থির T)",
          "• চার্লসের সূত্র: V ∝ T (স্থির P)",
          "• অ্যাভোগ্যাড্রোর সূত্র: V ∝ n (স্থির P, T)",
          "সমন্বয় করে পাই: PV = nRT।",
        ],
        highlightBox: {
          title: "সার্বজনীন গ্যাস ধ্রুবক",
          formula: "PV = nRT   |   R = 8.314 J·mol⁻¹·K⁻¹",
        },
      },
      {
        pageNumber: 2,
        heading: "pH ও পানির খরতা",
        subheading: "গুরুত্বপূর্ণ সংক্ষিপ্ত ও অংক",
        lines: [
          "• pH = -log[H⁺] এবং pH + pOH = 14।",
          "• অস্থায়ী খরতা ফুটিয়ে এবং স্থায়ী খরতা পারমুটিট প্রণালিতে দূর করা হয়।",
        ],
      },
    ],
  },
  {
    id: "book-basic-electricity",
    slug: "basic-electricity",
    title: "Basic Electricity (বেসিক ইলেকট্রিসিটি) ম্যাথ ও প্রমাণ গাইড",
    shortTitle: "Basic Electricity",
    subtitle:
      "ওহমের সূত্র, সিরিজ-প্যারালাল সার্কিট, KCL/KVL এবং বিদ্যুৎ বিল অংক সমাধান।",
    subjectCode: "26711",
    priceBdt: 130,
    totalPages: 56,
    coverColor: "#0F223A",
    topics: [
      "ওহমের সূত্র ও তুল্য রোধ নির্ণয়",
      "সার্কিট প্রমাণ ও ভোল্টেজ ডিভাইডার",
      "কার্শফের সূত্র (KCL ও KVL) ম্যাথ",
      "পাওয়ার ও বিদ্যুৎ বিল হিসাব",
    ],
    pages: [
      {
        pageNumber: 1,
        heading: "ওহমের সূত্র ও তুল্য রোধ",
        subheading: "১ম সেমিস্টার • Basic Electricity (26711)",
        lines: [
          "• গাণিতিক রূপ: V = I × R।",
          "• সিরিজ সার্কিট: R = R1 + R2 + R3।",
          "• প্যারালাল সার্কিট: 1/R = 1/R1 + 1/R2 + 1/R3।",
        ],
        highlightBox: {
          title: "সার্কিট সূত্র",
          formula: "V = IR   |   P = VI = I²R = V²/R",
        },
      },
      {
        pageNumber: 2,
        heading: "বিদ্যুৎ বিল নির্ণয়ের অংক",
        subheading: "অধ্যায় ৫ • বোর্ড কমন",
        lines: [
          "• ১ ইউনিট = ১ kWh = ১০০০ ওয়াট-ঘণ্টা।",
          "• মোট ইউনিট = (মোট ওয়াট × ঘণ্টা × দিন) / ১০০০।",
        ],
      },
    ],
  },
];

// Zero fake/demo users or orders — starts clean!
export const INITIAL_USERS: UserAccount[] = [];

export const INITIAL_ORDERS: OrderRecord[] = [];

export function formatBdt(amount: number): string {
  return `৳${amount.toLocaleString("en-US")}`;
}

export function slugifyTitle(text: string): string {
  const base = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return base || `book-${Date.now()}`;
}
