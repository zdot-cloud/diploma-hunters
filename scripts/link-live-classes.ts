import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const courses = await prisma.course.findMany({ select: { id: true, title: true, slug: true } });
  const liveClasses = await prisma.liveClass.findMany();
  console.log('Courses count:', courses.length);
  console.log('Live Classes count:', liveClasses.length);

  for (const lc of liveClasses) {
    let matchedCourse = null;
    if (lc.title.includes('C Programming') || lc.subject?.includes('C Programming')) {
      matchedCourse = courses.find(c => c.slug === 'structured-programming-c');
    } else if (lc.title.includes('Basic Electricity') || lc.subject?.includes('Electricity')) {
      matchedCourse = courses.find(c => c.slug === 'basic-electricity');
    } else if (lc.title.includes('ডাটা স্ট্রাকচার') || lc.title.includes('অ্যালগরিদম') || lc.subject?.includes('Python')) {
      matchedCourse = courses.find(c => c.slug === 'python-programming-bteb');
    } else if (lc.title.includes('ইলেকট্রনিক্স') || lc.title.includes('সার্কিট')) {
      matchedCourse = courses.find(c => c.slug === 'electrical-circuit-network');
    }

    if (matchedCourse) {
      await prisma.liveClass.update({
        where: { id: lc.id },
        data: { courseId: matchedCourse.id }
      });
      console.log(`Linked "${lc.title}" -> "${matchedCourse.title}" (${matchedCourse.id})`);
    } else if (courses.length > 0) {
      await prisma.liveClass.update({
        where: { id: lc.id },
        data: { courseId: courses[0].id }
      });
      console.log(`Fallback linked "${lc.title}" -> "${courses[0].title}"`);
    }
  }

  const updated = await prisma.liveClass.findMany({
    include: { course: { select: { title: true, slug: true } } }
  });
  console.log('Updated Live Classes:', updated.map(u => ({ id: u.id, title: u.title, course: u.course?.title })));
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
