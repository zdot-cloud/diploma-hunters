import { prisma } from '@/lib/db';
import { HomeFAQ } from '@/components/home/HomeFAQ';

export const metadata = {
  title: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলী (FAQ) | Diploma Hunters',
  description: 'ডিপ্লোমা হান্টার্স প্ল্যাটফর্মের কোর্স, পেমেন্ট, ক্লাস এবং সার্টিফিকেট সম্পর্কিত প্রয়োজনীয় সকল প্রশ্নের উত্তর।',
};

export const dynamic = 'force-dynamic';

export default async function FaqPage() {
  const faqs = await prisma.fAQ.findMany({
    where: { isActive: true },
    orderBy: { order: 'asc' },
  });

  return (
    <div className="min-h-[75vh] bg-[#070707] text-white">
      <HomeFAQ faqs={faqs} />
    </div>
  );
}
