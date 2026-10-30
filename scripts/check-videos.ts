import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const lessons = await prisma.lesson.findMany({ select: { id: true, title: true, videoId: true } });
  const liveClasses = await prisma.liveClass.findMany({ select: { id: true, title: true, platform: true, joinUrl: true, recordingUrl: true } });
  console.log('LESSONS COUNT:', lessons.length);
  console.log('SAMPLE LESSONS:', lessons);
  console.log('LIVE CLASSES:', liveClasses);
}

main().finally(() => prisma.$disconnect());
