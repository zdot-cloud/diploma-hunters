// Diploma Hunters — Unified Client-Demo Seed Data & Types
// Powers the entire app locally without requiring an external database.

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  avatarUrl: string;
  type: 'STUDENT' | 'ADMIN';
  adminRole?: 'SUPER_ADMIN' | 'COURSE_MANAGER';
  status: 'ACTIVE' | 'SUSPENDED';
  createdAt: string;
}

export interface DemoCategory {
  id: string;
  name: string;
  slug: string;
  order: number;
  isActive: boolean;
}

export interface DemoLesson {
  id: string;
  title: string;
  description?: string;
  videoUrl: string;
  videoId: string;
  durationText: string;
  isFreePreview: boolean;
  isPublished: boolean;
  order: number;
}

export interface DemoModule {
  id: string;
  title: string;
  order: number;
  lessons: DemoLesson[];
}

export interface DemoCourse {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  thumbnailUrl: string;
  categoryId: string;
  instructorName: string;
  instructorTitle: string;
  instructorAvatarUrl?: string;
  instructorBio?: string;
  price: number;
  discountPrice: number | null;
  durationText: string;
  level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'ALL_LEVELS';
  learningOutcomes: string[];
  requirements: string[];
  isPublished: boolean;
  isFeatured: boolean;
  isPopular: boolean;
  certificateEnabled: boolean;
  ratingAvg: number;
  ratingCount: number;
  studentCount: number;
  createdAt: string;
  modules: DemoModule[];
}

export interface DemoEnrollment {
  id: string;
  userId: string;
  courseId: string;
  source: 'ORDER' | 'MANUAL' | 'FREE';
  status: 'ACTIVE' | 'REVOKED';
  progressPercent: number;
  completedLessonIds: string[];
  completedAt: string | null;
  note?: string;
  createdAt: string;
}

export interface DemoOrder {
  id: string;
  orderNumber: string;
  userId: string;
  courseId: string;
  originalPrice: number;
  courseDiscount: number;
  couponDiscount: number;
  couponCode?: string;
  finalAmount: number;
  provider: 'bkash_manual' | 'nagad_manual' | 'rocket_manual' | 'free';
  transactionId: string;
  senderPhone: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  rejectionReason?: string;
  createdAt: string;
}

export interface DemoCoupon {
  id: string;
  code: string;
  description: string;
  discountType: 'PERCENT' | 'FIXED';
  discountValue: number;
  maxDiscount: number | null;
  minOrderAmount: number;
  usageLimit: number | null;
  usedCount: number;
  isActive: boolean;
  createdAt: string;
}

export interface DemoReview {
  id: string;
  userId: string;
  userName: string;
  courseId: string;
  rating: number;
  comment: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
}

export interface DemoCertificate {
  id: string;
  certificateNo: string;
  userId: string;
  courseId: string;
  studentName: string;
  courseTitle: string;
  instructorName: string;
  issuedAt: string;
  status: 'VALID' | 'REVOKED';
}

export interface DemoFAQ {
  id: string;
  question: string;
  answer: string;
  order: number;
  isActive: boolean;
}

export interface DemoNotice {
  id: string;
  title: string;
  category: 'routine' | 'formfill' | 'result' | 'academic';
  categoryLabel: string;
  date: string;
  isUrgent: boolean;
  summary: string;
  downloadUrl: string;
  refNo: string;
}

export interface DemoNotification {
  id: string;
  userId: string | null; // null = broadcast to all students
  audience: 'USER' | 'ALL' | 'ADMINS';
  title: string;
  message: string;
  link: string | null;
  isRead: boolean;
  createdAt: string;
}

export interface DemoSettings {
  site_name: string;
  site_logo: string;
  guide_video_id: string;
  bkash_number: string;
  nagad_number: string;
  rocket_number: string;
  payment_instructions: string;
  helpline_phone: string;
  support_phone: string;
  whatsapp_number: string;
  support_email: string;
  telegram_link: string;
  office_address: string;
  youtube_url: string;
  facebook_url: string;
}

export interface DemoExamResult {
  id: string;
  examId: string;
  examTitle: string;
  score: number;
  total: number;
  date: string;
}

export interface DemoDatabase {
  version: number;
  updatedAt: string;
  users: DemoUser[];
  categories: DemoCategory[];
  courses: DemoCourse[];
  enrollments: DemoEnrollment[];
  orders: DemoOrder[];
  coupons: DemoCoupon[];
  reviews: DemoReview[];
  certificates: DemoCertificate[];
  faqs: DemoFAQ[];
  notices: DemoNotice[];
  notifications: DemoNotification[];
  settings: DemoSettings;
  examResults: DemoExamResult[];
}

export const DEMO_DB_VERSION = 2;

export const INITIAL_SETTINGS: DemoSettings = {
  site_name: 'Diploma Hunters',
  site_logo: '/logo.jpg',
  guide_video_id: 'BAFMXDA17tk',
  bkash_number: '01712-345678',
  nagad_number: '01812-345678',
  rocket_number: '01912-345678',
  payment_instructions:
    'নিচের বিকাশ, নগদ অথবা রকেট নাম্বারে Send Money করুন এবং ট্রানজেকশন আইডি (TrxID) দিয়ে সাবমিট করুন। অ্যাডমিন ভেরিফাই করলেই সাথে সাথে আপনার কোর্সটি আনলক হয়ে যাবে।',
  helpline_phone: '01712345678',
  support_phone: '+880 1712-345678',
  whatsapp_number: '+8801712345678',
  support_email: 'support@diplomahunters.com',
  telegram_link: 'https://t.me/diplomahunters',
  office_address: 'মিরপুর-১০, ঢাকা - ১২১৬, বাংলাদেশ',
  youtube_url: 'https://www.youtube.com/@Diplomahunters',
  facebook_url: 'https://www.facebook.com/engineering.education.byShad',
};

export function createInitialDemoDb(): DemoDatabase {
  const now = '2026-12-01T10:00:00.000Z';

  return {
    version: DEMO_DB_VERSION,
    updatedAt: now,
    users: [
      {
        id: 'user-admin-1',
        name: 'Shad Sir (Super Admin)',
        email: 'admin@diplomahunters.com',
        phone: '01712345678',
        password: 'password123',
        avatarUrl: '',
        type: 'ADMIN',
        adminRole: 'SUPER_ADMIN',
        status: 'ACTIVE',
        createdAt: '2026-01-10T08:00:00.000Z',
      },
      {
        id: 'user-student-1',
        name: 'আরিফুল ইসলাম',
        email: 'student@diplomahunters.com',
        phone: '01711223344',
        password: 'password123',
        avatarUrl: '',
        type: 'STUDENT',
        status: 'ACTIVE',
        createdAt: '2026-09-12T10:30:00.000Z',
      },
      {
        id: 'user-student-2',
        name: 'সাকিব আল হাসান',
        email: 'sakib.poly@gmail.com',
        phone: '01822334455',
        password: 'password123',
        avatarUrl: '',
        type: 'STUDENT',
        status: 'ACTIVE',
        createdAt: '2026-10-05T14:20:00.000Z',
      },
      {
        id: 'user-student-3',
        name: 'নুসরাত জাহান মিম',
        email: 'nusrat.cst@gmail.com',
        phone: '01933445566',
        password: 'password123',
        avatarUrl: '',
        type: 'STUDENT',
        status: 'ACTIVE',
        createdAt: '2026-10-18T09:15:00.000Z',
      },
      {
        id: 'user-student-4',
        name: 'তানভীর আহমেদ',
        email: 'tanvir.eee@gmail.com',
        phone: '01644556677',
        password: 'password123',
        avatarUrl: '',
        type: 'STUDENT',
        status: 'ACTIVE',
        createdAt: '2026-11-02T16:45:00.000Z',
      },
    ],
    categories: [
      { id: 'cat-1st-sem', name: '১ম সেমিস্টার', slug: '1st-semester', order: 1, isActive: true },
      { id: 'cat-admission', name: 'ভর্তি প্রস্তুতি ও ডুয়েট', slug: 'admission-duet', order: 2, isActive: true },
      { id: 'cat-guideline', name: 'একাডেমিক গাইডলাইন', slug: 'academic-career', order: 3, isActive: true },
      { id: 'cat-cst', name: 'কম্পিউটার টেকনোলজি', slug: 'computer-technology', order: 4, isActive: true },
      { id: 'cat-eee', name: 'ইলেকট্রিক্যাল টেকনোলজি', slug: 'electrical-technology', order: 5, isActive: true },
    ],
    courses: [
      {
        id: 'course-math-1',
        title: 'ডিপ্লোমা ১ম সেমিস্টার ম্যাথমেটিক্স-১ (Mathematics-1 Full Course)',
        slug: 'diploma-1st-sem-math-1',
        shortDescription:
          'বিটিইবি ১ম সেমিস্টার সকল বিভাগের জন্য ম্যাথমেটিক্স-১ এর সম্পূর্ণ কনসেপ্ট, ম্যাট্রিক্স, নির্ণায়ক ও ত্রিকোণমিতি সমাধান।',
        description:
          '<p>ডিপ্লোমা ১ম সেমিস্টার ম্যাথমেটিক্স-১ সম্পূর্ণ সিলেবাসভিত্তিক অনলাইন কোর্স। ম্যাট্রিক্স, নির্ণায়ক, ত্রিকোণমিতি অধ্যায় ৭, ৮ ও ৯ এর বোর্ড প্রশ্নের সহজ ও শতভাগ কমন উপযোগী সমাধান এবং শর্টকাট টেকনিক এখানে ধাপে ধাপে শেখানো হয়েছে।</p>',
        thumbnailUrl: 'https://img.youtube.com/vi/mTxaCjNOAI0/hqdefault.jpg',
        categoryId: 'cat-1st-sem',
        instructorName: 'Shad Sir',
        instructorTitle: 'Senior Mathematics Faculty & Founder, Diploma Hunters',
        instructorBio: 'প্রতিষ্ঠাতা ও প্রধান মেন্টর, ডিপ্লোমা হান্টার্স। হাজারো পলিটেকনিক শিক্ষার্থীদের নির্ভরতার প্রতীক।',
        price: 1500,
        discountPrice: 750,
        durationText: '১৮ ঘণ্টা',
        level: 'BEGINNER',
        learningOutcomes: [
          'ম্যাট্রিক্স ও নির্ণায়কের পূর্ণাঙ্গ সমাধান',
          'ত্রিকোণমিতি অধ্যায় ৭, ৮ ও ৯ এর বোর্ড প্রশ্নের সহজ সমাধান',
          'হাতের আঙুল দিয়ে কোণের মান নির্ণয়ের ম্যাজিক ট্রিকস',
          'বিটিইবি সেমিস্টার ফাইনাল পরীক্ষায় A+ নিশ্চিত করার প্রস্তুতি',
        ],
        requirements: ['এসএসসি পাস অথবা ডিপ্লোমা ১ম পর্বের শিক্ষার্থী'],
        isPublished: true,
        isFeatured: true,
        isPopular: true,
        certificateEnabled: true,
        ratingAvg: 4.9,
        ratingCount: 348,
        studentCount: 2450,
        createdAt: '2026-08-15T10:00:00.000Z',
        modules: [
          {
            id: 'mod-m1-1',
            title: 'ম্যাট্রিক্স ও নির্ণায়ক (Matrix & Determinants)',
            order: 1,
            lessons: [
              {
                id: 'les-m1-1',
                title: 'লেসন ০১: ম্যাথমেটিক্স-১ অধ্যায় ২ ম্যাট্রিক্স পরিচিতি (পার্ট-১)',
                videoId: '3SP4A1qw2yw',
                videoUrl: 'https://www.youtube.com/watch?v=3SP4A1qw2yw',
                durationText: '৪১ মিনিট',
                isFreePreview: true,
                isPublished: true,
                order: 1,
              },
              {
                id: 'les-m1-2',
                title: 'লেসন ০২: অধ্যায় ২ ম্যাট্রিক্স ফুল ক্লাস ও বোর্ড প্রশ্ন সমাধান',
                videoId: 'Vf81-gCatzY',
                videoUrl: 'https://www.youtube.com/watch?v=Vf81-gCatzY',
                durationText: '৪৫ মিনিট',
                isFreePreview: false,
                isPublished: true,
                order: 2,
              },
            ],
          },
          {
            id: 'mod-m1-2',
            title: 'অধ্যায় ৭ ও ত্রিকোণমিতির জাদুকরী শর্টকাট',
            order: 2,
            lessons: [
              {
                id: 'les-m1-3',
                title: 'লেসন ০১: অধ্যায় ৭ ত্রিকোণমিতি বেসিক ও সহজ সমাধান (পার্ট-১)',
                videoId: '_-JyKsuVnlI',
                videoUrl: 'https://www.youtube.com/watch?v=_-JyKsuVnlI',
                durationText: '৪০ মিনিট',
                isFreePreview: true,
                isPublished: true,
                order: 1,
              },
              {
                id: 'les-m1-4',
                title: 'লেসন ০২: অধ্যায়-৭ ত্রিকোণমিতি বিস্তারিত গাণিতিক সমাধান (পার্ট-২)',
                videoId: 'Pb5cTRKgC6Q',
                videoUrl: 'https://www.youtube.com/watch?v=Pb5cTRKgC6Q',
                durationText: '১ ঘণ্টা ১৭ মিনিট',
                isFreePreview: false,
                isPublished: true,
                order: 2,
              },
              {
                id: 'les-m1-5',
                title: 'লেসন ০৩: হাতের আঙুল দিয়ে ত্রিকোণমিতির মান নির্ণয় (০°-৯০°)',
                videoId: 'shjnoLgbxyk',
                videoUrl: 'https://www.youtube.com/watch?v=shjnoLgbxyk',
                durationText: '৬ মিনিট',
                isFreePreview: true,
                isPublished: true,
                order: 3,
              },
            ],
          },
          {
            id: 'mod-m1-3',
            title: 'অধ্যায় ৮ ও অধ্যায় ৯ (সংযুক্ত ও যৌগিক কোণ)',
            order: 3,
            lessons: [
              {
                id: 'les-m1-6',
                title: 'লেসন ০১: অধ্যায় ৮ ত্রিকোণমিতি স্পেশাল ক্লাস ১ (পার্ট-১)',
                videoId: 'XaMjw6GPuqE',
                videoUrl: 'https://www.youtube.com/watch?v=XaMjw6GPuqE',
                durationText: '৩৯ মিনিট',
                isFreePreview: false,
                isPublished: true,
                order: 1,
              },
              {
                id: 'les-m1-7',
                title: 'লেসন ০২: অধ্যায় ৮ বোর্ড ম্যাথ সমাধান ও প্রশ্নোত্তর (পার্ট-২)',
                videoId: 'jgCbU1jt4Es',
                videoUrl: 'https://www.youtube.com/watch?v=jgCbU1jt4Es',
                durationText: '৫১ মিনিট',
                isFreePreview: false,
                isPublished: true,
                order: 2,
              },
              {
                id: 'les-m1-8',
                title: 'লেসন ০৩: অধ্যায়-৯ বিস্তারিত সমাধান ও ফাইনাল রিভিশন',
                videoId: 'mTxaCjNOAI0',
                videoUrl: 'https://www.youtube.com/watch?v=mTxaCjNOAI0',
                durationText: '৪৫ মিনিট',
                isFreePreview: false,
                isPublished: true,
                order: 3,
              },
            ],
          },
        ],
      },
      {
        id: 'course-physics-1',
        title: 'ডিপ্লোমা ১ম সেমিস্টার ফিজিক্স-১ (Physics-1 Full Course)',
        slug: 'diploma-1st-sem-physics-1',
        shortDescription:
          'বিটিইবি ডিপ্লোমা ১ম পর্বের ফিজিক্স-১ এর সকল অধ্যায়ের থিওরি, সূত্রের প্রমাণ ও বোর্ড গাণিতিক সমাধান।',
        description:
          '<p>ডিপ্লোমা ১ম পর্বের সকল টেকনোলজির জন্য ফিজিক্স-১ এর গতিবিদ্যা, বলবিদ্যা, কাজ ক্ষমতা শক্তি ও বলের সামান্তরিক সূত্রের বিস্তারিত বিশ্লেষণ।</p>',
        thumbnailUrl: 'https://img.youtube.com/vi/DCsTZd7aCdg/hqdefault.jpg',
        categoryId: 'cat-1st-sem',
        instructorName: 'Diploma Hunters Faculty',
        instructorTitle: 'Applied Physics & Engineering Specialist',
        instructorBio: 'বিটিইবি কারিকুলাম ও বোর্ড প্রশ্নের গভীর বিশ্লেষক।',
        price: 1200,
        discountPrice: 600,
        durationText: '১৪ ঘণ্টা',
        level: 'BEGINNER',
        learningOutcomes: [
          'বলের সামান্তরিক সূত্রের গাণিতিক প্রতিপাদন',
          'গতিবিদ্যা ও বলবিদ্যার জটিল বোর্ড প্রশ্নের সহজ সমাধান',
          'কাজ, ক্ষমতা ও শক্তির রূপান্তর থিওরি',
          'ফিজিক্স-১ পরীক্ষায় নিশ্চিত এ-প্লাস পাওয়ার প্রস্তুতি',
        ],
        requirements: ['ডিপ্লোমা ১ম পর্বের শিক্ষার্থী'],
        isPublished: true,
        isFeatured: true,
        isPopular: true,
        certificateEnabled: true,
        ratingAvg: 4.8,
        ratingCount: 215,
        studentCount: 1820,
        createdAt: '2026-08-20T10:00:00.000Z',
        modules: [
          {
            id: 'mod-p1-1',
            title: 'ভেক্টর ও সামান্তরিক সূত্রের প্রমাণ',
            order: 1,
            lessons: [
              {
                id: 'les-p1-1',
                title: 'লেসন ০১: ফিজিক্স-১ বলের সামান্তরিক সূত্রের প্রমাণ ও বিশ্লেষণ',
                videoId: 'DCsTZd7aCdg',
                videoUrl: 'https://www.youtube.com/watch?v=DCsTZd7aCdg',
                durationText: '৩২ মিনিট',
                isFreePreview: true,
                isPublished: true,
                order: 1,
              },
              {
                id: 'les-p1-2',
                title: 'লেসন ০২: ফিজিক্স-১ লাইভ স্পেশাল ক্লাস (৩য় ও ৪র্থ অধ্যায়)',
                videoId: 'iqM-ZxHW2iI',
                videoUrl: 'https://www.youtube.com/watch?v=iqM-ZxHW2iI',
                durationText: '৪৪ মিনিট',
                isFreePreview: true,
                isPublished: true,
                order: 2,
              },
            ],
          },
          {
            id: 'mod-p1-2',
            title: 'গতিবিদ্যা, কাজ, ক্ষমতা ও শক্তি (অধ্যায় ৩ ও ৪)',
            order: 2,
            lessons: [
              {
                id: 'les-p1-3',
                title: 'লেসন ০১: ফিজিক্স-১ অধ্যায়-৩ গতি ও বলের বিস্তারিত আলোচনা',
                videoId: 'qgWSbWTamSw',
                videoUrl: 'https://www.youtube.com/watch?v=qgWSbWTamSw',
                durationText: '৮ মিনিট',
                isFreePreview: false,
                isPublished: true,
                order: 1,
              },
              {
                id: 'les-p1-4',
                title: 'লেসন ০২: ফিজিক্স-১ অধ্যায়-৪ কাজ, ক্ষমতা ও শক্তির বোর্ড সমস্যা সমাধান',
                videoId: 'KYaQnmNfG20',
                videoUrl: 'https://www.youtube.com/watch?v=KYaQnmNfG20',
                durationText: '৩১ মিনিট',
                isFreePreview: false,
                isPublished: true,
                order: 2,
              },
            ],
          },
        ],
      },
      {
        id: 'course-admission',
        title: 'পলিটেকনিক ভর্তি প্রস্তুতি ও সুপার সাজেশন ২০২৬',
        slug: 'polytechnic-admission-2026',
        shortDescription:
          'সরকারি পলিটেকনিকে শীর্ষ ডিপার্টমেন্টে নিশ্চিত চান্স পাওয়ার সুপার সাজেশন ও শর্টকাট টেকনিক।',
        description:
          '<p>পলিটেকনিক ভর্তি পরীক্ষা ২০২৬ ও ডুয়েট বেসিক ফাউন্ডেশন। গণিত, ইংরেজি, বাংলা ও সাধারণ বিজ্ঞানের বিগত বছরের প্রশ্ন এবং শতভাগ কমন উপযোগী সাজেশন।</p>',
        thumbnailUrl: 'https://img.youtube.com/vi/hGibqIWHOms/hqdefault.jpg',
        categoryId: 'cat-admission',
        instructorName: 'Shad Sir',
        instructorTitle: 'Founder & Senior Mentor, Diploma Hunters',
        instructorBio: 'বিগত ৫ বছর ধরে পলিটেকনিক ভর্তিতে সেরা ফলাফলের কারিগর।',
        price: 1000,
        discountPrice: 450,
        durationText: '২২ ঘণ্টা',
        level: 'ALL_LEVELS',
        learningOutcomes: [
          'গণিত ১০০% কমন সাজেশন ও সুপার শর্টকাট ট্রিকস',
          'ইংরেজি গ্রামার ও আর্টিকেল রুলস মাস্টারক্লাস',
          'পরিসংখ্যান ও সাধারণ বিজ্ঞান মডেল সমাধান',
          'টপ সরকারি পলিটেকনিকে কাঙ্ক্ষিত ডিপার্টমেন্টে চান্স পাওয়ার কৌশল',
        ],
        requirements: ['এসএসসি পাস শিক্ষার্থী'],
        isPublished: true,
        isFeatured: true,
        isPopular: true,
        certificateEnabled: true,
        ratingAvg: 4.9,
        ratingCount: 410,
        studentCount: 3150,
        createdAt: '2026-08-25T10:00:00.000Z',
        modules: [
          {
            id: 'mod-adm-1',
            title: 'গণিত ও পরিসংখ্যান সুপার সাজেশন',
            order: 1,
            lessons: [
              {
                id: 'les-adm-1',
                title: 'লেসন ০১: ডিপ্লোমা ভর্তি গণিত ১০০% কমন সুপার সাজেশন ক্লাস',
                videoId: 'hGibqIWHOms',
                videoUrl: 'https://www.youtube.com/watch?v=hGibqIWHOms',
                durationText: '২ ঘণ্টা ৩৪ মিনিট',
                isFreePreview: true,
                isPublished: true,
                order: 1,
              },
              {
                id: 'les-adm-2',
                title: 'লেসন ০২: পরিসংখ্যান (Statistics) ১০০% সাজেশন ও টেকনিক',
                videoId: 'praH4E3TId8',
                videoUrl: 'https://www.youtube.com/watch?v=praH4E3TId8',
                durationText: '১২ মিনিট',
                isFreePreview: false,
                isPublished: true,
                order: 2,
              },
            ],
          },
          {
            id: 'mod-adm-2',
            title: 'ইংরেজি ও বাংলা চূড়ান্ত প্রস্তুতি',
            order: 2,
            lessons: [
              {
                id: 'les-adm-3',
                title: 'লেসন ০১: English Article শর্টকাট রুলস',
                videoId: '801iNjsD2cU',
                videoUrl: 'https://www.youtube.com/watch?v=801iNjsD2cU',
                durationText: '১৬ মিনিট',
                isFreePreview: true,
                isPublished: true,
                order: 1,
              },
              {
                id: 'les-adm-4',
                title: 'লেসন ০২: English Parts of Speech এক ক্লাসে সম্পূর্ণ শেষ',
                videoId: 'VCprPx_4dRI',
                videoUrl: 'https://www.youtube.com/watch?v=VCprPx_4dRI',
                durationText: '৮ মিনিট',
                isFreePreview: false,
                isPublished: true,
                order: 2,
              },
            ],
          },
        ],
      },
      {
        id: 'course-guideline',
        title: 'পলিটেকনিক ১ম সেমিস্টার গাইডলাইন ও ক্যারিয়ার প্ল্যানিং',
        slug: 'polytechnic-academic-career-guideline',
        shortDescription:
          '১ম সেমিস্টারে ভালো সিজিপিএ অর্জন, পড়াশোনার কৌশল এবং ভবিষ্যৎ ক্যারিয়ার গঠনের ফ্রি নির্দেশিকা।',
        description:
          '<p>পলিটেকনিক ১ম সেমিস্টারে ভর্তি হয়েই কী কী করবেন, কীভাবে পড়ার রুটিন তৈরি করবেন এবং ডিপ্লোমা ইঞ্জিনিয়ারিংয়ের ভবিষ্যৎ ক্যারিয়ার কেমন তা নিয়ে পূর্ণাঙ্গ ফ্রি মাস্টারক্লাস।</p>',
        thumbnailUrl: 'https://img.youtube.com/vi/aDwZ5-13s74/hqdefault.jpg',
        categoryId: 'cat-guideline',
        instructorName: 'Shad Sir & Mentors',
        instructorTitle: 'Academic & Career Counselor',
        instructorBio: 'পলিটেকনিক শিক্ষার্থীদের পড়াশোনা ও ক্যারিয়ার নির্দেশক।',
        price: 0,
        discountPrice: 0,
        durationText: '৫ ঘণ্টা',
        level: 'BEGINNER',
        learningOutcomes: [
          '১ম সেমিস্টারের পড়াশোনার সঠিক স্ট্র্যাটেজি',
          'ভর্তি নিশ্চয়ন ও স্কলারশিপের যাবতীয় তথ্য',
          'ডিপ্লোমা শেষে উচ্চশিক্ষা ও চাকুরির সুযোগ',
          'পলিটেকনিক জীবনে সময় ব্যবস্থাপনার নিয়ম',
        ],
        requirements: ['যেকোনো আগ্রহী শিক্ষার্থী'],
        isPublished: true,
        isFeatured: true,
        isPopular: false,
        certificateEnabled: true,
        ratingAvg: 5.0,
        ratingCount: 520,
        studentCount: 4800,
        createdAt: '2026-09-01T10:00:00.000Z',
        modules: [
          {
            id: 'mod-gd-1',
            title: '১ম সেমিস্টার ওরিয়েন্টেশন ও রুটিন',
            order: 1,
            lessons: [
              {
                id: 'les-gd-1',
                title: 'লেসন ০১: ১ম সেমিস্টারে ভর্তি হয়েই কী করবেন',
                videoId: 'aDwZ5-13s74',
                videoUrl: 'https://www.youtube.com/watch?v=aDwZ5-13s74',
                durationText: '১১ মিনিট',
                isFreePreview: true,
                isPublished: true,
                order: 1,
              },
              {
                id: 'les-gd-2',
                title: 'লেসন ০২: ভর্তি নিশ্চয়ন ও পেমেন্ট সতর্কতা নির্দেশিকা',
                videoId: 'BAFMXDA17tk',
                videoUrl: 'https://www.youtube.com/watch?v=BAFMXDA17tk',
                durationText: '৮ মিনিট',
                isFreePreview: true,
                isPublished: true,
                order: 2,
              },
            ],
          },
        ],
      },
      {
        id: 'course-c-prog',
        title: 'Structured Programming Language (C) - ডিপ্লোমা ৩য় পর্ব',
        slug: 'structured-programming-c',
        shortDescription:
          'বিটিইবি ৩য় সেমিস্টার কম্পিউটার টেকনোলজির সি প্রোগ্রামিং ল্যাঙ্গুয়েজ ও প্র্যাকটিক্যাল কোডিং।',
        description:
          '<p>কম্পিউটার টেকনোলজির শিক্ষার্থীদের জন্য সি প্রোগ্রামিংয়ের ভেরিয়েবল, কন্ডিশন, লুপ, অ্যারে, ফাংশন ও বিটিইবি বোর্ড প্রশ্ন সমাধান।</p>',
        thumbnailUrl: 'https://img.youtube.com/vi/3SP4A1qw2yw/hqdefault.jpg',
        categoryId: 'cat-cst',
        instructorName: 'ইঞ্জিঃ রায়হান চৌধুরী',
        instructorTitle: 'Computer Engineering Faculty',
        instructorBio: 'সফটওয়্যার ইঞ্জিনিয়ার ও বিটিইবি কম্পিউটার টেকনোলজি ট্রেইনার।',
        price: 1800,
        discountPrice: 900,
        durationText: '২০ ঘণ্টা',
        level: 'INTERMEDIATE',
        learningOutcomes: [
          'সি প্রোগ্রামিংয়ের বেসিক ও সিনট্যাক্স মাস্টার করা',
          'লজিক বিল্ডিং ও বোর্ড প্রশ্ন সমাধান',
          'লুপ, অ্যারে ও ফাংশন প্র্যাকটিক্যাল প্রজেক্ট',
        ],
        requirements: ['কম্পিউটার ও বেসিক অপারেটিং জ্ঞান'],
        isPublished: true,
        isFeatured: true,
        isPopular: true,
        certificateEnabled: true,
        ratingAvg: 4.8,
        ratingCount: 142,
        studentCount: 1100,
        createdAt: '2026-09-10T10:00:00.000Z',
        modules: [
          {
            id: 'mod-c-1',
            title: 'প্রোগ্রামিং পরিচিতি ও বেসিক ধারণা',
            order: 1,
            lessons: [
              {
                id: 'les-c-1',
                title: 'লেসন ০১: কম্পিউটার লজিক বিল্ডিং ও পরিচিতি',
                videoId: '3SP4A1qw2yw',
                videoUrl: 'https://www.youtube.com/watch?v=3SP4A1qw2yw',
                durationText: '৪১ মিনিট',
                isFreePreview: true,
                isPublished: true,
                order: 1,
              },
              {
                id: 'les-c-2',
                title: 'লেসন ০২: ভেরিয়েবল, ডাটা টাইপ ও ইনপুট-আউটপুট',
                videoId: 'Vf81-gCatzY',
                videoUrl: 'https://www.youtube.com/watch?v=Vf81-gCatzY',
                durationText: '৪৫ মিনিট',
                isFreePreview: false,
                isPublished: true,
                order: 2,
              },
            ],
          },
        ],
      },
      {
        id: 'course-electricity',
        title: 'Basic Electricity (বেসিক ইলেকট্রিসিটি - ডিপ্লোমা ১ম পর্ব)',
        slug: 'basic-electricity',
        shortDescription:
          'বিটিইবি ১ম পর্ব সকল বিভাগের জন্য বেসিক ইলেকট্রিসিটি ও ডিসি সার্কিটের বেসিক-টু-অ্যাডভান্সড কোর্স।',
        description:
          '<p>ইলেকট্রিক্যাল, ইলেকট্রনিক্স ও মেকানিক্যাল সহ সকল বিভাগের ১ম সেমিস্টারের বেসিক ইলেকট্রিসিটি, ওহমের সূত্র, কার্শফের সূত্র ও গাণিতিক সমস্যার সমাধান।</p>',
        thumbnailUrl: 'https://img.youtube.com/vi/iqM-ZxHW2iI/hqdefault.jpg',
        categoryId: 'cat-eee',
        instructorName: 'ইঞ্জিঃ মাহফুজুর রহমান',
        instructorTitle: 'Electrical Engineering Dept.',
        instructorBio: 'ইলেকট্রিক্যাল সার্কিট ও নেটওয়ার্ক অ্যানালাইসিস বিশেষজ্ঞ।',
        price: 1500,
        discountPrice: 750,
        durationText: '১৬ ঘণ্টা',
        level: 'BEGINNER',
        learningOutcomes: [
          'কারেন্ট, ভোল্টেজ ও পাওয়ারের বেসিক সূত্র',
          'ওহমের সূত্র ও সার্কিট গণনা',
          'সিরিজ ও প্যারালাল সার্কিট সমাধান',
        ],
        requirements: ['ডিপ্লোমা ১ম পর্বের শিক্ষার্থী'],
        isPublished: true,
        isFeatured: true,
        isPopular: true,
        certificateEnabled: true,
        ratingAvg: 4.9,
        ratingCount: 289,
        studentCount: 1950,
        createdAt: '2026-09-18T10:00:00.000Z',
        modules: [
          {
            id: 'mod-e-1',
            title: 'ফান্ডামেন্টালস ও ওহমের সূত্র',
            order: 1,
            lessons: [
              {
                id: 'les-e-1',
                title: 'লেসন ০১: কারেন্ট, ভোল্টেজ ও রেজিস্ট্যান্সের মূল ধারণা',
                videoId: 'DCsTZd7aCdg',
                videoUrl: 'https://www.youtube.com/watch?v=DCsTZd7aCdg',
                durationText: '৩২ মিনিট',
                isFreePreview: true,
                isPublished: true,
                order: 1,
              },
              {
                id: 'les-e-2',
                title: 'লেসন ০২: ওহমের সূত্র ও ডিসি সার্কিট বিশ্লেষণ',
                videoId: 'iqM-ZxHW2iI',
                videoUrl: 'https://www.youtube.com/watch?v=iqM-ZxHW2iI',
                durationText: '৪৪ মিনিট',
                isFreePreview: false,
                isPublished: true,
                order: 2,
              },
            ],
          },
        ],
      },
    ],
    enrollments: [
      {
        id: 'enr-1',
        userId: 'user-student-1',
        courseId: 'course-math-1',
        source: 'ORDER',
        status: 'ACTIVE',
        progressPercent: 100,
        completedLessonIds: [
          'les-m1-1',
          'les-m1-2',
          'les-m1-3',
          'les-m1-4',
          'les-m1-5',
          'les-m1-6',
          'les-m1-7',
          'les-m1-8',
        ],
        completedAt: '2026-11-15T12:00:00.000Z',
        createdAt: '2026-10-04T09:00:00.000Z',
      },
      {
        id: 'enr-2',
        userId: 'user-student-2',
        courseId: 'course-c-prog',
        source: 'ORDER',
        status: 'ACTIVE',
        progressPercent: 50,
        completedLessonIds: ['les-c-1'],
        completedAt: null,
        createdAt: '2026-10-20T11:30:00.000Z',
      },
      {
        id: 'enr-3',
        userId: 'user-student-3',
        courseId: 'course-admission',
        source: 'MANUAL',
        status: 'ACTIVE',
        progressPercent: 25,
        completedLessonIds: ['les-adm-1'],
        completedAt: null,
        note: 'স্কলারশিপ ব্যাচ',
        createdAt: '2026-11-05T15:00:00.000Z',
      },
    ],
    orders: [
      {
        id: 'ord-1',
        orderNumber: 'DH-261004-9876',
        userId: 'user-student-1',
        courseId: 'course-math-1',
        originalPrice: 1500,
        courseDiscount: 750,
        couponDiscount: 0,
        finalAmount: 750,
        provider: 'bkash_manual',
        transactionId: 'BKASH998877',
        senderPhone: '01711223344',
        status: 'APPROVED',
        createdAt: '2026-10-04T08:45:00.000Z',
      },
      {
        id: 'ord-2',
        orderNumber: 'DH-261209-4521',
        userId: 'user-student-1',
        courseId: 'course-physics-1',
        originalPrice: 1200,
        courseDiscount: 600,
        couponDiscount: 0,
        finalAmount: 600,
        provider: 'bkash_manual',
        transactionId: '9A7XBN2P8K',
        senderPhone: '01711223344',
        status: 'PENDING',
        createdAt: '2026-12-09T14:20:00.000Z',
      },
      {
        id: 'ord-3',
        orderNumber: 'DH-261210-7731',
        userId: 'user-student-4',
        courseId: 'course-electricity',
        originalPrice: 1500,
        courseDiscount: 750,
        couponDiscount: 150,
        couponCode: 'POLY20',
        finalAmount: 600,
        provider: 'nagad_manual',
        transactionId: 'NGD77412KL',
        senderPhone: '01644556677',
        status: 'PENDING',
        createdAt: '2026-12-10T18:10:00.000Z',
      },
    ],
    coupons: [
      {
        id: 'cpn-1',
        code: 'POLY20',
        description: 'পলিটেকনিক শিক্ষার্থীদের জন্য ২০% বিশেষ ছাড়',
        discountType: 'PERCENT',
        discountValue: 20,
        maxDiscount: 500,
        minOrderAmount: 0,
        usageLimit: 500,
        usedCount: 42,
        isActive: true,
        createdAt: '2026-09-01T00:00:00.000Z',
      },
      {
        id: 'cpn-2',
        code: 'WELCOME100',
        description: 'নতুন শিক্ষার্থীদের জন্য ৳১০০ ফ্ল্যাট ডিসকাউন্ট',
        discountType: 'FIXED',
        discountValue: 100,
        maxDiscount: null,
        minOrderAmount: 300,
        usageLimit: 200,
        usedCount: 19,
        isActive: true,
        createdAt: '2026-10-01T00:00:00.000Z',
      },
    ],
    reviews: [
      {
        id: 'rev-1',
        userId: 'user-student-1',
        userName: 'আরিফুল ইসলাম (ঢাকা পলিটেকনিক)',
        courseId: 'course-math-1',
        rating: 5,
        comment: 'Shad Sir এর ম্যাট্রিক্স ও ত্রিকোণমিতি শর্টকাট ক্লাসগুলো অসাধারণ! ১ম সেমিস্টারে ম্যাথে A+ পেয়েছি।',
        status: 'APPROVED',
        createdAt: '2026-11-16T10:00:00.000Z',
      },
      {
        id: 'rev-2',
        userId: 'user-student-2',
        userName: 'সাকিব আল হাসান (চট্টগ্রাম পলিটেকনিক)',
        courseId: 'course-math-1',
        rating: 5,
        comment: 'প্রতিটি অধ্যায়ের বোর্ড প্রশ্ন এত সহজ করে বুঝিয়েছেন যে আলাদা প্রাইভেট পড়ার কোনো দরকার হয়নি।',
        status: 'APPROVED',
        createdAt: '2026-11-20T15:30:00.000Z',
      },
      {
        id: 'rev-3',
        userId: 'user-student-3',
        userName: 'নুসরাত জাহান মিম',
        courseId: 'course-physics-1',
        rating: 5,
        comment: 'ভেক্টর ও সামান্তরিক সূত্রের প্রমাণটা একদম ক্লিয়ার হয়ে গেছে। ধন্যবাদ ডিপ্লোমা হান্টার্স!',
        status: 'APPROVED',
        createdAt: '2026-11-28T09:00:00.000Z',
      },
    ],
    certificates: [
      {
        id: 'cert-1',
        certificateNo: 'DH-BGJ77EFD',
        userId: 'user-student-1',
        courseId: 'course-math-1',
        studentName: 'আরিফুল ইসলাম',
        courseTitle: 'ডিপ্লোমা ১ম সেমিস্টার ম্যাথমেটিক্স-১ (Mathematics-1 Full Course)',
        instructorName: 'Shad Sir',
        issuedAt: '2026-11-15T12:00:00.000Z',
        status: 'VALID',
      },
    ],
    faqs: [
      {
        id: 'faq-1',
        question: 'কীভাবে কোর্সে ভর্তি বা এনরোল করবো?',
        answer:
          'আপনার পছন্দের কোর্সটি নির্বাচন করে "কোর্সটি শুরু করুন" বাটনে ক্লিক করুন। এরপর বিকাশ/নগদে পেমেন্ট সম্পন্ন করে ট্রানজেকশন আইডি (TrxID) সাবমিট করলেই অ্যাডমিন যাচাই করে কোর্সটি আনলক করে দিবে।',
        order: 1,
        isActive: true,
      },
      {
        id: 'faq-2',
        question: 'কোর্সগুলো কি মোবাইল ও ল্যাপটপ উভয় থেকেই দেখা যাবে?',
        answer:
          'হ্যাঁ, আপনি যেকোনো অ্যান্ড্রয়েড মোবাইল, আইফোন, ট্যাব কিংবা ল্যাপটপের ব্রাউজার থেকে লগইন করে ২৪ ঘণ্টা আনলিমিটেড ক্লাস দেখতে পারবেন।',
        order: 2,
        isActive: true,
      },
      {
        id: 'faq-3',
        question: 'ভর্তি হওয়ার আগে কি ফ্রি ডেমো ক্লাস দেখা যাবে?',
        answer:
          'অবশ্যই! প্রতিটি কোর্সের কারিকুলামে একাধিক "ফ্রি প্রিভিউ" লেকচার দেওয়া আছে। আপনি লগইন করে অথবা কোর্স পেজ থেকে সরাসরি ফ্রি ক্লাস দেখে মান যাচাই করতে পারবেন।',
        order: 3,
        isActive: true,
      },
      {
        id: 'faq-4',
        question: 'কোর্স শেষ করলে কি সার্টিফিকেট পাওয়া যাবে?',
        answer:
          'হ্যাঁ, কোর্সের সবগুলো লেকচার ১০০% সম্পন্ন করলে স্বয়ংক্রিয়ভাবে আপনার নামে ভেরিফাইড সার্টিফিকেট তৈরি হবে, যা ড্যাশবোর্ড থেকে প্রিন্ট ও অনলাইনে যাচাই করা যাবে।',
        order: 4,
        isActive: true,
      },
      {
        id: 'faq-5',
        question: 'কুপন কোড কীভাবে ব্যবহার করবো?',
        answer:
          'চেকআউট পেজে "ডিসকাউন্ট কুপন কোড" ঘরে বৈধ কোড (যেমন: POLY20) লিখে "প্রয়োগ করুন" বাটনে ক্লিক করলেই তাৎক্ষণিক ডিসকাউন্ট যুক্ত হবে।',
        order: 5,
        isActive: true,
      },
      {
        id: 'faq-6',
        question: 'ক্লাস বুঝতে সমস্যা হলে সাপোর্ট কীভাবে পাবো?',
        answer:
          'প্রতিটি লেকচারের নিচে প্রশ্ন ও উত্তর (Q&A) ফোরাম রয়েছে। এছাড়া আমাদের হেল্পলাইন নম্বর ও ফেসবুক কমিউনিটিতে সরাসরি শিক্ষকদের সাথে যোগাযোগ করতে পারবেন।',
        order: 6,
        isActive: true,
      },
    ],
    notices: [
      {
        id: 'bteb-2026-01',
        title: 'ডিপ্লোমা ইন ইঞ্জিনিয়ারিং সেমিস্টার ফাইনাল পরীক্ষার সংশোধিত সময়সূচি ও রুটিন',
        category: 'routine',
        categoryLabel: 'পরীক্ষার রুটিন',
        date: '১০ ডিসেম্বর, ২০২৬',
        isUrgent: true,
        summary:
          'বাংলাদেশ কারিগরি শিক্ষা বোর্ডের আওতাধীন সকল সরকারি ও বেসরকারি পলিটেকনিক ইনস্টিটিউটের ১ম, ৩য়, ৫ম ও ৭ম পর্বের সেমিস্টার ফাইনাল পরীক্ষার সংশোধিত পূর্ণাঙ্গ রুটিন প্রকাশিত হয়েছে।',
        downloadUrl: 'https://bteb.gov.bd/site/notices',
        refNo: 'BTEB/EXAM/2026/894',
      },
      {
        id: 'bteb-2026-02',
        title: 'শিক্ষাবর্ষের নিয়মিত ও অনিয়মিত শিক্ষার্থীদের পরীক্ষার ফরম পূরণের বর্ধিত বিজ্ঞপ্তি',
        category: 'formfill',
        categoryLabel: 'ফরম পূরণ',
        date: '০৫ ডিসেম্বর, ২০২৬',
        isUrgent: true,
        summary:
          'বিলম্বে ফি সহ সেমিস্টার ফাইনাল পরীক্ষার অনলাইন ফরম পূরণ ও ডাটা এন্ট্রির সময়সীমা আগামী ২০ ডিসেম্বর পর্যন্ত বৃদ্ধি করা হলো।',
        downloadUrl: 'https://bteb.gov.bd/site/notices',
        refNo: 'BTEB/CAD/2026/412',
      },
      {
        id: 'bteb-2026-03',
        title: 'পলিটেকনিক ২য়, ৪র্থ ও ৬ষ্ঠ পর্বের বোর্ড পরীক্ষার ফলাফল ও পুনঃনিরীক্ষণের আবেদন',
        category: 'result',
        categoryLabel: 'রেজাল্ট সংক্রান্ত',
        date: '২৮ নভেম্বর, ২০২৬',
        isUrgent: false,
        summary:
          'সম্প্রতি প্রকাশিত সেমিস্টার পরীক্ষার ফলাফলে সংক্ষুব্ধ শিক্ষার্থীরা আগামী ১০ কার্যদিবসের মধ্যে অনলাইনে উত্তরপত্র পুনঃনিরীক্ষণের আবেদন করতে পারবেন।',
        downloadUrl: 'https://result.bteb.gov.bd',
        refNo: 'BTEB/RES/2026/102',
      },
      {
        id: 'bteb-2026-04',
        title: 'ডিপ্লোমা ইন ইঞ্জিনিয়ারিং ২০২২ প্রবিধানের সিলেবাস ও ক্রেডিট নির্দেশিকা হালনাগাদ',
        category: 'academic',
        categoryLabel: 'একাডেমিক',
        date: '২০ নভেম্বর, ২০২৬',
        isUrgent: false,
        summary:
          'কম্পিউটার, ইলেকট্রিক্যাল ও সিভিল টেকনোলজির আধুনিকীকৃত সিলেবাস অনুযায়ী নতুন ক্রেডিট ডিস্ট্রিবিউশন ও প্র্যাকটিক্যাল ল্যাব মূল্যায়ন নির্দেশিকা প্রকাশ করা হয়েছে।',
        downloadUrl: 'https://bteb.gov.bd/site/notices',
        refNo: 'BTEB/CURR/2026/78',
      },
    ],
    notifications: [
      {
        id: 'notif-welcome-1',
        userId: null,
        audience: 'ALL',
        title: 'স্বাগতম ডিপ্লোমা হান্টার্সে!',
        message: 'পলিটেকনিক শিক্ষার্থীদের সেরা অনলাইন লার্নিং প্ল্যাটফর্মে আপনাকে স্বাগতম। POLY20 কুপনে পাচ্ছেন ২০% ছাড়!',
        link: '/courses',
        isRead: false,
        createdAt: '2026-12-10T09:00:00.000Z',
      },
      {
        id: 'notif-admin-1',
        userId: null,
        audience: 'ADMINS',
        title: '২টি নতুন পেমেন্ট অনুমোদনের অপেক্ষায়',
        message: 'আরিফুল ইসলাম ও তানভীর আহমেদের পেমেন্ট রিকোয়েস্ট যাচাই করার জন্য অপেক্ষমাণ আছে।',
        link: '/admin/payments',
        isRead: false,
        createdAt: '2026-12-10T18:15:00.000Z',
      },
    ],
    settings: INITIAL_SETTINGS,
    examResults: [],
  };
}
