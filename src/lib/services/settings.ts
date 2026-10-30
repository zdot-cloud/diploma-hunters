import 'server-only';
import { prisma } from '@/lib/db';

/** Settings are stored as JSON in SiteSetting(key). Defaults are merged on read. */

export interface SiteSettings {
  siteName: string;
  tagline: string;
  supportEmail: string;
  supportPhone: string;
  address: string;
  facebookUrl: string;
  youtubeUrl: string;
  footerText: string;
}

export interface ManualMethodSettings {
  enabled: boolean;
  number: string;
  accountType: string; // e.g. "Personal", "Merchant", "Agent"
  instructions: string;
}

export interface PaymentSettings {
  bkash: ManualMethodSettings;
  nagad: ManualMethodSettings;
  generalInstructions: string;
}

export interface HomepageSection {
  enabled: boolean;
  title: string;
  subtitle: string;
}

export interface HomepageSettings {
  hero: {
    eyebrow: string;
    title: string;
    highlight: string; // part of the title rendered in brand colour
    description: string;
    primaryCtaLabel: string;
    primaryCtaUrl: string;
    secondaryCtaLabel: string;
    secondaryCtaUrl: string;
    imageUrl: string;
  };
  featured: HomepageSection & { courseIds: string[] }; // empty → auto (isFeatured)
  popular: HomepageSection & { courseIds: string[] }; // empty → auto (isPopular / studentCount)
  categories: HomepageSection;
  why: HomepageSection & { items: { icon: string; title: string; description: string }[] };
  how: HomepageSection & { steps: { title: string; description: string }[] };
  reviews: HomepageSection;
  promo: { enabled: boolean };
  faq: HomepageSection;
  finalCta: { enabled: boolean; title: string; description: string; ctaLabel: string; ctaUrl: string };
}

export const DEFAULT_SITE: SiteSettings = {
  siteName: 'Diploma Hunters',
  tagline: 'Skills that get you hired.',
  supportEmail: 'support@diplomahunters.com',
  supportPhone: '+880 1700-000000',
  address: 'Dhaka, Bangladesh',
  facebookUrl: 'https://www.facebook.com/engineering.education.byShad',
  youtubeUrl: 'https://www.youtube.com/@Diplomahunters',
  footerText: 'Professional, practical courses built for learners in Bangladesh.',
};

export const DEFAULT_PAYMENT: PaymentSettings = {
  bkash: {
    enabled: true,
    number: '01700-000000',
    accountType: 'Personal',
    instructions:
      'Open your bKash app → Send Money → enter the number above → enter the exact amount → complete with your PIN. Copy the Transaction ID (TrxID) from the confirmation SMS.',
  },
  nagad: {
    enabled: true,
    number: '01800-000000',
    accountType: 'Personal',
    instructions:
      'Open your Nagad app → Send Money → enter the number above → enter the exact amount → confirm with your PIN. Copy the Transaction ID from the confirmation message.',
  },
  generalInstructions:
    'Send the exact final amount. Our team verifies payments manually, usually within a few hours (9am–11pm). You will be notified once your course is unlocked.',
};

export const DEFAULT_HOMEPAGE: HomepageSettings = {
  hero: {
    eyebrow: 'Practical skills · Bangla instruction',
    title: 'Learn the skills that',
    highlight: 'move your career forward',
    description:
      'Structured, project-based courses taught by working professionals. Learn at your own pace, track every lesson, and earn certificates that prove what you can do.',
    primaryCtaLabel: 'Explore Courses',
    primaryCtaUrl: '/courses',
    secondaryCtaLabel: 'Start Learning',
    secondaryCtaUrl: '/register',
    imageUrl: '',
  },
  featured: { enabled: true, title: 'Featured courses', subtitle: 'Hand-picked by our team to get you started.', courseIds: [] },
  popular: { enabled: true, title: 'Most popular right now', subtitle: 'Courses students are enrolling in this month.', courseIds: [] },
  categories: { enabled: true, title: 'Browse by category', subtitle: 'Find the right track for your goals.' },
  why: {
    enabled: true,
    title: 'Why learners choose Diploma Hunters',
    subtitle: 'Everything you need to actually finish a course — and use what you learned.',
    items: [
      { icon: 'Target', title: 'Job-focused curriculum', description: 'Every module maps to real tasks you will do at work, not theory for its own sake.' },
      { icon: 'PlayCircle', title: 'Learn anywhere', description: 'Lightweight video lessons that work smoothly on any phone, even on slower connections.' },
      { icon: 'LineChart', title: 'Track your progress', description: 'See exactly where you are, pick up where you left off, and stay motivated.' },
      { icon: 'Award', title: 'Verifiable certificates', description: 'Earn certificates with a unique ID that employers can verify online.' },
    ],
  },
  how: {
    enabled: true,
    title: 'How it works',
    subtitle: 'From sign-up to certificate in four simple steps.',
    steps: [
      { title: 'Choose a course', description: 'Browse the catalog, watch free preview lessons and pick what fits you.' },
      { title: 'Pay with bKash or Nagad', description: 'Send money and submit your Transaction ID. No card needed.' },
      { title: 'Get unlocked', description: 'Our team verifies your payment and your course appears in your dashboard.' },
      { title: 'Learn & get certified', description: 'Complete lessons at your pace and earn your certificate.' },
    ],
  },
  reviews: { enabled: true, title: 'What our students say', subtitle: 'Real reviews from enrolled learners.' },
  promo: { enabled: true },
  faq: { enabled: true, title: 'Frequently asked questions', subtitle: 'Everything you need to know before you enrol.' },
  finalCta: {
    enabled: true,
    title: 'Ready to start learning?',
    description: 'Create your free account and watch preview lessons today.',
    ctaLabel: 'Create free account',
    ctaUrl: '/register',
  },
};

function deepMerge<T>(base: T, override: unknown): T {
  if (Array.isArray(base)) return (Array.isArray(override) ? override : base) as T;
  if (base && typeof base === 'object') {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    if (override && typeof override === 'object' && !Array.isArray(override)) {
      for (const [k, v] of Object.entries(override as Record<string, unknown>)) {
        out[k] = k in out ? deepMerge(out[k], v) : v;
      }
    }
    return out as T;
  }
  return (override === undefined || override === null ? base : override) as T;
}

async function readSetting<T>(key: string, defaults: T): Promise<T> {
  const row = await prisma.siteSetting.findUnique({ where: { key } });
  if (!row) return defaults;
  try {
    return deepMerge(defaults, JSON.parse(row.value));
  } catch {
    return defaults;
  }
}

async function writeSetting<T>(key: string, value: T) {
  const json = JSON.stringify(value);
  await prisma.siteSetting.upsert({ where: { key }, create: { key, value: json }, update: { value: json } });
  return value;
}

export const getSiteSettings = async (): Promise<SiteSettings> => {
  const base = await readSetting('site', DEFAULT_SITE);
  const rows = await prisma.siteSetting.findMany({
    where: { key: { in: ['site_title', 'site_tagline', 'support_email', 'support_phone', 'office_address', 'facebook_url', 'youtube_url'] } }
  });
  const map: Record<string, string> = {};
  rows.forEach(r => { map[r.key] = r.value; });
  if (map['site_title']) base.siteName = map['site_title'];
  if (map['site_tagline']) base.tagline = map['site_tagline'];
  if (map['support_email']) base.supportEmail = map['support_email'];
  if (map['support_phone']) base.supportPhone = map['support_phone'];
  if (map['office_address']) base.address = map['office_address'];
  if (map['facebook_url']) base.facebookUrl = map['facebook_url'];
  if (map['youtube_url']) base.youtubeUrl = map['youtube_url'];
  return base;
};

export const getPaymentSettings = async (): Promise<PaymentSettings> => {
  const base = await readSetting('payment', DEFAULT_PAYMENT);
  const rows = await prisma.siteSetting.findMany({
    where: { key: { in: ['bkash_number', 'nagad_number', 'payment_instructions'] } }
  });
  const map: Record<string, string> = {};
  rows.forEach(r => { map[r.key] = r.value; });
  if (map['bkash_number']) {
    base.bkash.number = map['bkash_number'];
    base.bkash.enabled = true;
  }
  if (map['nagad_number']) {
    base.nagad.number = map['nagad_number'];
    base.nagad.enabled = true;
  }
  if (map['payment_instructions']) {
    base.generalInstructions = map['payment_instructions'];
  }
  return base;
};

export const getHomepageSettings = () => readSetting('homepage', DEFAULT_HOMEPAGE);

export const saveSiteSettings = (v: SiteSettings) => writeSetting('site', v);
export const savePaymentSettings = (v: PaymentSettings) => writeSetting('payment', v);
export const saveHomepageSettings = (v: HomepageSettings) => writeSetting('homepage', v);
