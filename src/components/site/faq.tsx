import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Locale } from "@/lib/i18n";

const FAQ_EN = [
  {
    question: "What exactly do I get after buying?",
    answer:
      "You get a high-quality PDF study pack for the selected First Semester subject. Each pack contains concise theory, solved examples, formula or revision sheets and previous-year-style questions. Access is granted in your dashboard immediately after admin approval.",
  },
  {
    question: "How does payment work without a gateway?",
    answer:
      "Pay manually using bKash or Nagad 'Send Money', then submit the Transaction ID and sender number with your order. Our admin verifies the transaction and unlocks your download. This keeps prices low and works for students without cards.",
  },
  {
    question: "How long does approval take?",
    answer:
      "Most orders are verified within a few hours. During peak exam periods it can take up to 24 hours. You can track the live status under Dashboard → Orders.",
  },
  {
    question: "Can I download the PDF more than once?",
    answer:
      "Yes. Once approved, the PDF stays in your account under My Purchases. Downloads use short-lived signed links, so your files are never exposed publicly.",
  },
  {
    question: "Are these notes aligned with the BTEB syllabus?",
    answer:
      "Yes — the collection is built specifically for the Polytechnic Diploma First Year, First Semester curriculum. Content is revised each year and mapped to the published syllabus and common board questions.",
  },
  {
    question: "What if my payment is rejected?",
    answer:
      "If a transaction can't be verified, the order is marked rejected with an internal note. Contact support with your order reference and a screenshot of the bKash/Nagad confirmation SMS so we can resolve it quickly.",
  },
] as const;

const FAQ_BN = [
  {
    question: "কেনার পর ঠিক কী পাবো?",
    answer:
      "নির্বাচিত প্রথম সেমিস্টার বিষয়ের একটি উচ্চমানের পিডিএফ স্টাডি প্যাক পাবো। প্রতিটি প্যাকে সংক্ষিপ্ত থিওরি, সলভ করা উদাহরণ, ফর্মুলা বা রিভিশন শিট এবং আগের বছরের ধাঁচের প্রশ্ন থাকে। অ্যাডমিন অনুমোদনের পরই ড্যাশবোর্ডে অ্যাক্সেস চালু হয়।",
  },
  {
    question: "গেটওয়ে ছাড়া পেমেন্ট কীভাবে কাজ করে?",
    answer:
      "bKash, Nagad বা Rocket-এ ‘সেন্ড মানি’ দিয়ে সরাসরি পেমেন্ট করো, তারপর অর্ডারের সাথে TrxID ও সেন্ডার নম্বর জমা দাও। আমাদের অ্যাডমিন লেনদেন যাচাই করে তোমার অনলাইন রিডিং অ্যাক্সেস চালু করেন।",
  },
  {
    question: "অনুমোদনে কত সময় লাগে?",
    answer:
      "বেশিরভাগ অর্ডার কয়েক ঘণ্টার মধ্যে যাচাই হয়। পরীক্ষার সময়ে সর্বোচ্চ ২৪ ঘণ্টা লাগতে পারে। ড্যাশবোর্ড → অর্ডার থেকে লাইভ স্ট্যাটাস দেখতে পারবে।",
  },
  {
    question: "পিডিএফ কীভাবে পড়তে পারবো?",
    answer:
      "অনুমোদনের পর তোমার ড্যাশবোর্ড থেকে সরাসরি অনলাইনে সবগুলো পিডিএফ পড়তে পারবে। নিরাপত্তার জন্য ডাউনলোড ও কপি বন্ধ রাখা হয়েছে এবং প্রতিটি অ্যাকাউন্ট শুধুমাত্র একটি ডিভাইসে ব্যবহার করা যাবে।",
  },
  {
    question: "নোটগুলো কি BTEB সিলেবাস অনুযায়ী?",
    answer:
      "হ্যাঁ — কালেকশনটি পলিটেকনিক ডিপ্লোমা প্রথম বর্ষ, প্রথম সেমিস্টারের পাঠ্যক্রমের জন্য বিশেষভাবে তৈরি। প্রতি বছর কনটেন্ট হালনাগাদ হয় এবং প্রকাশিত সিলেবাস ও কমন বোর্ড প্রশ্নের সাথে মিলিয়ে সাজানো।",
  },
  {
    question: "পেমেন্ট রিজেক্ট হলে কী হবে?",
    answer:
      "লেনদেন যাচাই করা না গেলে অর্ডারটি ইন্টারনাল নোটসহ রিজেক্ট হিসেবে চিহ্নিত হয়। অর্ডার রেফারেন্স আর bKash/Nagad/Rocket কনফার্মেশন SMS-এর স্ক্রিনশট নিয়ে সাপোর্টে যোগাযোগ করো, দ্রুত সমাধান করে দেবো।",
  },
] as const;

export const FAQ_ITEMS = FAQ_EN;

const faqByLocale = { bn: FAQ_BN, en: FAQ_EN };

export function FaqSection({ locale = "bn" }: { locale?: Locale }) {
  const items = faqByLocale[locale];
  return (
    <Accordion type="single" collapsible className="w-full">
      {items.map((item, index) => (
        <AccordionItem
          key={item.question}
          value={`item-${index}`}
          className="border-b border-black/10 px-1"
        >
          <AccordionTrigger className="py-5 text-left font-display text-base font-semibold text-ink hover:no-underline sm:text-lg">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="pb-5 pr-8 text-[14.5px] leading-relaxed text-black/60">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
