import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log('Setting all classes to YouTube...');

  // Update all live classes to YOUTUBE_LIVE platform with YouTube video/stream IDs
  const youtubeSamples = [
    'kJQP7kiw5Fk', // Python / C Intro
    'rfscVS0vtbw', // Basic Electricity
    'fBNz5xF-Kx4', // Circuit Analysis
    'bMknfKXIFA8', // Data Structure
  ];

  const liveClasses = await prisma.liveClass.findMany();
  for (let i = 0; i < liveClasses.length; i++) {
    const lc = liveClasses[i];
    const ytId = youtubeSamples[i % youtubeSamples.length];
    await prisma.liveClass.update({
      where: { id: lc.id },
      data: {
        platform: 'YOUTUBE_LIVE',
        joinUrl: ytId,
        recordingUrl: lc.status === 'COMPLETED' ? ytId : lc.recordingUrl ? ytId : null,
      }
    });
    console.log(`Updated Live Class "${lc.title}" -> YOUTUBE_LIVE (${ytId})`);
  }

  const updatedClasses = await prisma.liveClass.findMany({ select: { id: true, title: true, platform: true, joinUrl: true } });
  console.log('All Live Classes now on YouTube:', updatedClasses);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
