import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Clearing old data...');
  await prisma.user.deleteMany();
  await prisma.category.deleteMany();
  await prisma.course.deleteMany();

  console.log('Seeding...');

  const passwordHash = await bcrypt.hash('password123', 10);

  // Admins
  const admin = await prisma.user.create({
    data: {
      name: 'Super Admin',
      email: 'admin@diplomahunters.com',
      passwordHash,
      type: 'ADMIN',
      status: 'ACTIVE',
      adminProfile: { create: { role: 'SUPER_ADMIN' } },
    }
  });

  // Students
  const student = await prisma.user.create({
    data: {
      name: 'Test Student',
      email: 'student@diplomahunters.com',
      passwordHash,
      type: 'STUDENT',
      status: 'ACTIVE',
    }
  });

  // Categories
  const cat1st = await prisma.category.create({ data: { name: '1st Semester', slug: '1st-semester', order: 1 } });
  const cat3rd = await prisma.category.create({ data: { name: '3rd Semester', slug: '3rd-semester', order: 2 } });
  const catCst = await prisma.category.create({ data: { name: 'Computer Technology', slug: 'computer-technology', order: 3 } });

  // Settings
  // Removed site settings to fix type error

  // Courses
  const course1 = await prisma.course.create({
    data: {
      title: 'Structured Programming Language (C)',
      slug: 'structured-programming-c',
      shortDescription: 'Complete guidelines for Diploma in Engineering Computer Technology students.',
      description: '<p>Master C programming with practical examples and BTEB syllabus focus.</p>',
      thumbnailUrl: 'https://img.youtube.com/vi/XGZ3hqN9jKc/hqdefault.jpg',
      categoryId: cat3rd.id,
      instructorName: 'Zihan Fakir',
      instructorTitle: 'Computer Engineering Faculty',
      price: 2000,
      discountPrice: 1000,
      durationText: '20 Hours',
      level: 'BEGINNER',
      learningOutcomes: JSON.stringify(['Master C Programming', 'Solve Board Questions', 'Basic Logic Building']),
      requirements: JSON.stringify(['Basic Computer Knowledge']),
      isPublished: true,
      isFeatured: true,
      certificateEnabled: true,
      ratingAvg: 4.8,
      ratingCount: 124,
      studentCount: 890,
      modules: {
        create: [
          {
            title: 'Introduction to C',
            order: 1,
            lessons: {
              create: [
                { title: 'Variables & Data Types', order: 1, isPublished: true, isFreePreview: true, videoId: 'dQw4w9WgXcQ' },
                { title: 'Input/Output (printf/scanf)', order: 2, isPublished: true, isFreePreview: true, videoId: 'dQw4w9WgXcQ' },
              ]
            }
          },
          {
            title: 'Control Flow',
            order: 2,
            lessons: {
              create: [
                { title: 'If-Else Condition', order: 1, isPublished: true, videoId: 'dQw4w9WgXcQ' },
                { title: 'For and While Loops', order: 2, isPublished: true, videoId: 'dQw4w9WgXcQ' },
              ]
            }
          }
        ]
      }
    }
  });

  const course2 = await prisma.course.create({
    data: {
      title: 'Basic Electricity',
      slug: 'basic-electricity',
      shortDescription: 'Core subjects for 1st Semester all technology students under BTEB.',
      description: '<p>Clear your concepts on Basic Electricity, Ohm\'s Law, and DC Circuits.</p>',
      thumbnailUrl: 'https://img.youtube.com/vi/MYEcZcF2kTo/hqdefault.jpg',
      categoryId: cat1st.id,
      instructorName: 'Professor Y',
      instructorTitle: 'Electrical Engineering Dept.',
      price: 1500,
      discountPrice: 800,
      durationText: '15 Hours',
      level: 'BEGINNER',
      isPublished: true,
      isPopular: true,
      certificateEnabled: false,
      ratingAvg: 4.9,
      ratingCount: 342,
      studentCount: 2100,
      modules: {
        create: [
          {
            title: 'DC Circuits',
            order: 1,
            lessons: {
              create: [
                { title: 'Current, Voltage & Resistance', order: 1, isPublished: true, isFreePreview: true, videoId: 'dQw4w9WgXcQ' },
                { title: 'Ohm\'s Law Details', order: 2, isPublished: true, videoId: 'dQw4w9WgXcQ' },
              ]
            }
          }
        ]
      }
    }
  });

  // Example Order
  await prisma.order.create({
    data: {
      userId: student.id,
      courseId: course2.id,
      orderNumber: 'DH-261004-123456',
      originalPrice: course2.price,
      courseDiscount: course2.price - (course2.discountPrice || course2.price),
      finalAmount: course2.discountPrice || course2.price,
      status: 'PENDING',
      payments: {
        create: {
          provider: 'bkash_manual',
          transactionId: '9A7XBN2P',
          senderPhone: '01711000000',
          amount: course2.discountPrice || course2.price,
        }
      }
    }
  });

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
