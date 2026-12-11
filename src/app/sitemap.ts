import { MetadataRoute } from 'next';
import { createInitialDemoDb } from '@/lib/demo-seed';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://diploma-hunters.zihan.xyz';
  const seed = createInitialDemoDb();

  const courseUrls: MetadataRoute.Sitemap = seed.courses
    .filter((c) => c.isPublished)
    .map((course) => ({
      url: `${baseUrl}/courses/${course.slug}`,
      lastModified: new Date(),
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
