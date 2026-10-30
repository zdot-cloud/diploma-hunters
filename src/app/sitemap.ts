import { MetadataRoute } from 'next';
import { prisma } from '@/lib/db';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://diplomahunters.com';

  const courses = await prisma.course.findMany({
    where: { isPublished: true },
    select: { slug: true, updatedAt: true },
  });

  const courseUrls: MetadataRoute.Sitemap = courses.map((course) => ({
    url: `${baseUrl}/courses/${course.slug}`,
    lastModified: course.updatedAt || new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const staticPages = [
    '',
    '/courses',
    '/cgpa-calculator',
    '/notices',
    '/syllabus',
    '/about',
    '/testimonials',
    '/board-result',
    '/instructors',
    '/exams',
    '/products',
    '/ebooks',
    '/contact',
    '/faq',
    '/terms',
    '/privacy',
  ];

  const staticUrls: MetadataRoute.Sitemap = staticPages.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : 0.7,
  }));

  return [...staticUrls, ...courseUrls];
}
