import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Clearing old data...');
  // Delete child records first to respect foreign keys
  await prisma.lessonProgress.deleteMany();
  await prisma.courseResource.deleteMany();
  await prisma.courseFAQ.deleteMany();
  await prisma.review.deleteMany();
  await prisma.certificate.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.order.deleteMany();
  await prisma.enrollment.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.module.deleteMany();
  await prisma.course.deleteMany();
  await prisma.category.deleteMany();
  await prisma.adminProfile.deleteMany();
  await prisma.user.deleteMany();

  console.log('Seeding official Diploma Hunters data...');

  const passwordHash = await bcrypt.hash('password123', 10);

  // Super Admin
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

  // Test Student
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
  const cat1st = await prisma.category.create({
    data: { name: '১ম সেমিস্টার (1st Semester)', slug: '1st-semester', order: 1 }
  });
  const catAdmission = await prisma.category.create({
    data: { name: 'ভর্তি প্রস্তুতি ও ডুয়েট (Admission & DUET)', slug: 'admission-duet', order: 2 }
  });
  const catGuideline = await prisma.category.create({
    data: { name: 'একাডেমিক ও ক্যারিয়ার গাইডলাইন', slug: 'academic-career', order: 3 }
  });
  const catCst = await prisma.category.create({
    data: { name: 'কম্পিউটার টেকনোলজি (Computer Tech)', slug: 'computer-technology', order: 4 }
  });
  const catEee = await prisma.category.create({
    data: { name: 'ইলেকট্রিক্যাল টেকনোলজি (Electrical Tech)', slug: 'electrical-technology', order: 5 }
  });

  // Course 1: Mathematics-1 (Official Diploma Hunters)
  const course1 = await prisma.course.create({
    data: {
      title: 'ডিপ্লোমা ১ম সেমিস্টার ম্যাথমেটিক্স-১ (Mathematics-1 Full Course)',
      slug: 'diploma-1st-sem-math-1',
      shortDescription: 'বিটিইবি ১ম সেমিস্টার সকল বিভাগের জন্য ম্যাথমেটিক্স-১ এর সম্পূর্ণ কনসেপ্ট, ম্যাট্রিক্স, নির্ণায়ক, ও ত্রিকোণমিতি সমাধান।',
      description: '<p>ডিপ্লোমা ১ম সেমিস্টার ম্যাথমেটিক্স-১ সম্পূর্ণ সিলেবাসভিত্তিক অনলাইন কোর্স। ম্যাট্রিক্স, নির্ণায়ক, ত্রিকোণমিতি অধ্যায় ৭, ৮ ও ৯ এর বোর্ড প্রশ্নের সহজ ও শতভাগ কমন উপযোগী সমাধান এবং শর্টকাট টেকনিক।</p>',
      thumbnailUrl: 'https://img.youtube.com/vi/mTxaCjNOAI0/hqdefault.jpg',
      categoryId: cat1st.id,
      instructorName: 'Shad Sir',
      instructorTitle: 'Senior Mathematics Faculty & Founder, Diploma Hunters',
      instructorBio: 'প্রতিষ্ঠাতা ও প্রধান মেন্টর, ডিপ্লোমা হান্টার্স। হাজারো পলিটেকনিক শিক্ষার্থীদের নির্ভরতার প্রতীক।',
      price: 1500,
      discountPrice: 750,
      durationText: '১৮ ঘণ্টা',
      level: 'BEGINNER',
      learningOutcomes: JSON.stringify([
        'ম্যাট্রিক্স ও নির্ণায়কের পূর্ণাঙ্গ সমাধান',
        'ত্রিকোণমিতি অধ্যায় ৭, ৮ ও ৯ এর বোর্ড প্রশ্নের সহজ সমাধান',
        'হাতের আঙুল দিয়ে কোণের মান নির্ণয়ের ম্যাজিক ট্রিকস',
        'বিটিইবি সেমিস্টার ফাইনাল পরীক্ষায় A+ নিশ্চিত করার প্রস্তুতি'
      ]),
      requirements: JSON.stringify(['এসএসসি পাস অথবা ডিপ্লোমা ১ম পর্বের শিক্ষার্থী']),
      isPublished: true,
      isFeatured: true,
      isPopular: true,
      certificateEnabled: true,
      ratingAvg: 4.9,
      ratingCount: 348,
      studentCount: 2450,
      modules: {
        create: [
          {
            title: 'মডিউল ০১: ম্যাট্রিক্স ও নির্ণায়ক (Matrix & Determinants)',
            order: 1,
            lessons: {
              create: [
                {
                  title: 'লেসন ০১: ম্যাথমেটিক্স-১ অধ্যায় ২ ম্যাট্রিক্স পরিচিতি (পার্ট-১)',
                  videoId: '3SP4A1qw2yw',
                  videoUrl: 'https://www.youtube.com/watch?v=3SP4A1qw2yw',
                  durationText: '৪১ মিনিট',
                  isFreePreview: true,
                  isPublished: true,
                  order: 1
                },
                {
                  title: 'লেসন ০২: অধ্যায় ২ ম্যাট্রিক্স ফুল ক্লাস ও বোর্ড প্রশ্ন সমাধান',
                  videoId: 'Vf81-gCatzY',
                  videoUrl: 'https://www.youtube.com/watch?v=Vf81-gCatzY',
                  durationText: '৪৫ মিনিট',
                  isFreePreview: false,
                  isPublished: true,
                  order: 2
                }
              ]
            }
          },
          {
            title: 'মডিউল ০২: অধ্যায় ৭ ও ত্রিকোণমিতির জাদুকরী শর্টকাট',
            order: 2,
            lessons: {
              create: [
                {
                  title: 'লেসন ০১: অধ্যায় ৭ ত্রিকোণমিতি বেসিক ও সহজ সমাধান (পার্ট-১)',
                  videoId: '_-JyKsuVnlI',
                  videoUrl: 'https://www.youtube.com/watch?v=_-JyKsuVnlI',
                  durationText: '৪০ মিনিট',
                  isFreePreview: true,
                  isPublished: true,
                  order: 1
                },
                {
                  title: 'লেসন ০২: অধ্যায়-৭ ত্রিকোণমিতি বিস্তারিত গাণিতিক সমাধান (পার্ট-২)',
                  videoId: 'Pb5cTRKgC6Q',
                  videoUrl: 'https://www.youtube.com/watch?v=Pb5cTRKgC6Q',
                  durationText: '১ ঘণ্টা ১৭ মিনিট',
                  isFreePreview: false,
                  isPublished: true,
                  order: 2
                },
                {
                  title: 'লেসন ০৩: হাতের আঙুল দিয়ে ত্রিকোণমিতির মান নির্ণয় (০°-৯০°)',
                  videoId: 'shjnoLgbxyk',
                  videoUrl: 'https://www.youtube.com/watch?v=shjnoLgbxyk',
                  durationText: '৬ মিনিট',
                  isFreePreview: true,
                  isPublished: true,
                  order: 3
                }
              ]
            }
          },
          {
            title: 'মডিউল ০৩: অধ্যায় ৮ ও অধ্যায় ৯ (সংযুক্ত ও যৌগিক কোণ)',
            order: 3,
            lessons: {
              create: [
                {
                  title: 'লেসন ০১: অধ্যায় ৮ ত্রিকোণমিতি স্পেশাল ক্লাস ১ (পার্ট-১)',
                  videoId: 'XaMjw6GPuqE',
                  videoUrl: 'https://www.youtube.com/watch?v=XaMjw6GPuqE',
                  durationText: '৩৯ মিনিট',
                  isFreePreview: false,
                  isPublished: true,
                  order: 1
                },
                {
                  title: 'লেসন ০২: অধ্যায় ৮ বোর্ড ম্যাথ সমাধান ও প্রশ্নোত্তর (পার্ট-২)',
                  videoId: 'jgCbU1jt4Es',
                  videoUrl: 'https://www.youtube.com/watch?v=jgCbU1jt4Es',
                  durationText: '৫১ মিনিট',
                  isFreePreview: false,
                  isPublished: true,
                  order: 2
                },
                {
                  title: 'লেসন ০৩: অধ্যায় ৮ রচনামূলক প্রশ্ন সমাধান (পার্ট-৩)',
                  videoId: '0hDH3mNFJgs',
                  videoUrl: 'https://www.youtube.com/watch?v=0hDH3mNFJgs',
                  durationText: '২০ মিনিট',
                  isFreePreview: false,
                  isPublished: true,
                  order: 3
                },
                {
                  title: 'লেসন ০৪: অধ্যায় ৯ ত্রিকোণমিতি ক্লাস (পার্ট-১)',
                  videoId: '2-x_1v5UfRY',
                  videoUrl: 'https://www.youtube.com/watch?v=2-x_1v5UfRY',
                  durationText: '৩১ মিনিট',
                  isFreePreview: false,
                  isPublished: true,
                  order: 4
                },
                {
                  title: 'লেসন ০৫: অধ্যায়-৯ বিস্তারিত সমাধান ও ফাইনাল রিভিশন (পার্ট-২)',
                  videoId: 'mTxaCjNOAI0',
                  videoUrl: 'https://www.youtube.com/watch?v=mTxaCjNOAI0',
                  durationText: '৪৫ মিনিট',
                  isFreePreview: false,
                  isPublished: true,
                  order: 5
                }
              ]
            }
          }
        ]
      }
    }
  });

  // Course 2: Physics-1 (Official Diploma Hunters)
  const course2 = await prisma.course.create({
    data: {
      title: 'ডিপ্লোমা ১ম সেমিস্টার ফিজিক্স-১ (Physics-1 Full Course)',
      slug: 'diploma-1st-sem-physics-1',
      shortDescription: 'বিটিইবি ডিপ্লোমা ১ম পর্বের ফিজিক্স-১ এর সকল অধ্যায়ের থিওরি, সূত্রের প্রমাণ ও বোর্ড গাণিতিক সমাধান।',
      description: '<p>ডিপ্লোমা ১ম পর্বের সকল টেকনোলজির জন্য ফিজিক্স-১ এর গতিবিদ্যা, বলবিদ্যা, কাজ ক্ষমতা শক্তি ও বলের সামান্তরিক সূত্রের বিস্তারিত বিশ্লেষণ ও হ্যান্ডনোট।</p>',
      thumbnailUrl: 'https://img.youtube.com/vi/DCsTZd7aCdg/hqdefault.jpg',
      categoryId: cat1st.id,
      instructorName: 'Diploma Hunters Faculty',
      instructorTitle: 'Applied Physics & Engineering Specialist',
      instructorBio: 'বিটিইবি কারিকুলাম ও বোর্ড প্রশ্নের গভীর বিশ্লেষক।',
      price: 1200,
      discountPrice: 600,
      durationText: '১৪ ঘণ্টা',
      level: 'BEGINNER',
      learningOutcomes: JSON.stringify([
        'বলের সামান্তরিক সূত্রের গাণিতিক প্রতিপাদন',
        'গতিবিদ্যা ও বলবিদ্যার জটিল বোর্ড প্রশ্নের সহজ সমাধান',
        'কাজ, ক্ষমতা ও শক্তির রূপান্তর থিওরি',
        'ফিজিক্স-১ পরীক্ষায় নিশ্চিত এ-প্লাস পাওয়ার প্রস্তুতি'
      ]),
      requirements: JSON.stringify(['ডিপ্লোমা ১ম পর্বের শিক্ষার্থী']),
      isPublished: true,
      isFeatured: true,
      isPopular: true,
      certificateEnabled: true,
      ratingAvg: 4.8,
      ratingCount: 215,
      studentCount: 1820,
      modules: {
        create: [
          {
            title: 'মডিউল ০১: ভেক্টর ও সামান্তরিক সূত্রের প্রমাণ',
            order: 1,
            lessons: {
              create: [
                {
                  title: 'লেসন ০১: ফিজিক্স-১ বলের সামান্তরিক সূত্রের প্রমাণ ও বিশ্লেষণ',
                  videoId: 'DCsTZd7aCdg',
                  videoUrl: 'https://www.youtube.com/watch?v=DCsTZd7aCdg',
                  durationText: '৩২ মিনিট',
                  isFreePreview: true,
                  isPublished: true,
                  order: 1
                },
                {
                  title: 'লেসন ০২: ফিজিক্স-১ লাইভ স্পেশাল ক্লাস (৩য় ও ৪র্থ অধ্যায়)',
                  videoId: 'iqM-ZxHW2iI',
                  videoUrl: 'https://www.youtube.com/watch?v=iqM-ZxHW2iI',
                  durationText: '৪৪ মিনিট',
                  isFreePreview: true,
                  isPublished: true,
                  order: 2
                }
              ]
            }
          },
          {
            title: 'মডিউল ০২: গতিবিদ্যা, কাজ, ক্ষমতা ও শক্তি (অধ্যায় ৩ ও ৪)',
            order: 2,
            lessons: {
              create: [
                {
                  title: 'লেসন ০১: ফিজিক্স-১ অধ্যায়-৩ গতি ও বলের বিস্তারিত আলোচনা',
                  videoId: 'qgWSbWTamSw',
                  videoUrl: 'https://www.youtube.com/watch?v=qgWSbWTamSw',
                  durationText: '৮ মিনিট',
                  isFreePreview: false,
                  isPublished: true,
                  order: 1
                },
                {
                  title: 'লেসন ০২: ফিজিক্স-১ অধ্যায়-৪ কাজ, ক্ষমতা ও শক্তির বোর্ড সমস্যা সমাধান',
                  videoId: 'KYaQnmNfG20',
                  videoUrl: 'https://www.youtube.com/watch?v=KYaQnmNfG20',
                  durationText: '৩১ মিনিট',
                  isFreePreview: false,
                  isPublished: true,
                  order: 2
                }
              ]
            }
          }
        ]
      }
    }
  });

  // Course 3: Admission & DUET Foundation
  const course3 = await prisma.course.create({
    data: {
      title: 'পলিটেকনিক ভর্তি প্রস্তুতি ও সুপার সাজেশন ২০২৬',
      slug: 'polytechnic-admission-2026',
      shortDescription: 'সরকারি পলিটেকনিকে শীর্ষ ডিপার্টমেন্টে নিশ্চিত চান্স পাওয়ার সুপার সাজেশন ও শর্টকাট টেকনিক।',
      description: '<p>পলিটেকনিক ভর্তি পরীক্ষা ২০২৬ ও ডুয়েট বেসিক ফাউন্ডেশন। গণিত, ইংরেজি, বাংলা ও সাধারণ বিজ্ঞানের বিগত বছরের প্রশ্ন এবং শতভাগ কমন উপযোগী সাজেশন।</p>',
      thumbnailUrl: 'https://img.youtube.com/vi/hGibqIWHOms/hqdefault.jpg',
      categoryId: catAdmission.id,
      instructorName: 'Shad Sir',
      instructorTitle: 'Founder & Senior Mentor, Diploma Hunters',
      instructorBio: 'বিগত ৫ বছর ধরে পলিটেকনিক ভর্তিতে সেরা ফলাফলের কারিগর।',
      price: 1000,
      discountPrice: 450,
      durationText: '২২ ঘণ্টা',
      level: 'ALL_LEVELS',
      learningOutcomes: JSON.stringify([
        'গণিত ১০০% কমন সাজেশন ও সুপার শর্টকাট ট্রিকস',
        'ইংরেজি গ্রামার ও আর্টিকেল রুলস মাস্টারক্লাস',
        'পরিসংখ্যান ও সাধারণ বিজ্ঞান মডেল সমাধান',
        'টপ সরকারি পলিটেকনিকে কাঙ্ক্ষিত ডিপার্টমেন্টে চান্স পাওয়ার কৌশল'
      ]),
      requirements: JSON.stringify(['এসএসসি পাস শিক্ষার্থী']),
      isPublished: true,
      isFeatured: true,
      isPopular: true,
      certificateEnabled: true,
      ratingAvg: 4.9,
      ratingCount: 410,
      studentCount: 3150,
      modules: {
        create: [
          {
            title: 'মডিউল ০১: গণিত ও পরিসংখ্যান সুপার সাজেশন',
            order: 1,
            lessons: {
              create: [
                {
                  title: 'লেসন ০১: ডিপ্লোমা ভর্তি গণিত ১০০% কমন সুপার সাজেশন ক্লাস',
                  videoId: 'hGibqIWHOms',
                  videoUrl: 'https://www.youtube.com/watch?v=hGibqIWHOms',
                  durationText: '২ ঘণ্টা ৩৪ মিনিট',
                  isFreePreview: true,
                  isPublished: true,
                  order: 1
                },
                {
                  title: 'লেসন ০২: পরিসংখ্যান (Statistics) ১০০% সাজেশন ও টেকনিক',
                  videoId: 'praH4E3TId8',
                  videoUrl: 'https://www.youtube.com/watch?v=praH4E3TId8',
                  durationText: '১২ মিনিট',
                  isFreePreview: false,
                  isPublished: true,
                  order: 2
                },
                {
                  title: 'লেসন ০৩: ভর্তি পরীক্ষার নতুন নিয়ম ও ক্যালকুলেটর ব্যবহারের নিয়মাবলী',
                  videoId: 'oUOiyiBXB_Q',
                  videoUrl: 'https://www.youtube.com/watch?v=oUOiyiBXB_Q',
                  durationText: '৩ মিনিট',
                  isFreePreview: true,
                  isPublished: true,
                  order: 3
                }
              ]
            }
          },
          {
            title: 'মডিউল ০২: ইংরেজি ও বাংলা চূড়ান্ত প্রস্তুতি',
            order: 2,
            lessons: {
              create: [
                {
                  title: 'লেসন ০১: English Article শর্টকাট রুলস (১-২ মার্ক নিশ্চিত কমন)',
                  videoId: '801iNjsD2cU',
                  videoUrl: 'https://www.youtube.com/watch?v=801iNjsD2cU',
                  durationText: '১৬ মিনিট',
                  isFreePreview: true,
                  isPublished: true,
                  order: 1
                },
                {
                  title: 'লেসন ০২: English Parts of Speech এক ক্লাসে সম্পূর্ণ শেষ',
                  videoId: 'VCprPx_4dRI',
                  videoUrl: 'https://www.youtube.com/watch?v=VCprPx_4dRI',
                  durationText: '৮ মিনিট',
                  isFreePreview: false,
                  isPublished: true,
                  order: 2
                },
                {
                  title: 'লেসন ০৩: পলিটেকনিক ভর্তি পরীক্ষায় বাংলায় ১০০% কমন সাজেশন ২০২৬',
                  videoId: 'y-fp8WAtHhY',
                  videoUrl: 'https://www.youtube.com/watch?v=y-fp8WAtHhY',
                  durationText: '৮ মিনিট',
                  isFreePreview: false,
                  isPublished: true,
                  order: 3
                },
                {
                  title: 'লেসন ০৪: ভর্তি পরীক্ষার শেষ রাতের অল সাবজেক্ট সুপার সাজেশন',
                  videoId: 'z0e--lVX6Z8',
                  videoUrl: 'https://www.youtube.com/watch?v=z0e--lVX6Z8',
                  durationText: '৪ মিনিট',
                  isFreePreview: false,
                  isPublished: true,
                  order: 4
                }
              ]
            }
          }
        ]
      }
    }
  });

  // Course 4: Academic & Career Guideline (100% Free Orientation)
  const course4 = await prisma.course.create({
    data: {
      title: 'পলিটেকনিক ১ম সেমিস্টার গাইডলাইন ও ক্যারিয়ার প্ল্যানিং',
      slug: 'polytechnic-academic-career-guideline',
      shortDescription: '১ম সেমিস্টারে ভালো সিজিপিএ অর্জন, পড়াশোনার কৌশল এবং ভবিষ্যৎ ক্যারিয়ার গঠনের নির্দেশিকা।',
      description: '<p>পলিটেকনিক ১ম সেমিস্টারে ভর্তি হয়েই কী কী করবেন, কীভাবে পড়ার রুটিন তৈরি করবেন এবং ডিপ্লোমা ইঞ্জিনিয়ারিংয়ের ভবিষ্যৎ ক্যারিয়ার কেমন তা নিয়ে পূর্ণাঙ্গ মাস্টারক্লাস।</p>',
      thumbnailUrl: 'https://img.youtube.com/vi/aDwZ5-13s74/hqdefault.jpg',
      categoryId: catGuideline.id,
      instructorName: 'Shad Sir & Mentors',
      instructorTitle: 'Academic & Career Counselor',
      instructorBio: 'পলিটেকনিক শিক্ষার্থীদের পড়াশোনা ও ক্যারিয়ার নির্দেশক।',
      price: 0,
      discountPrice: 0,
      durationText: '৫ ঘণ্টা',
      level: 'BEGINNER',
      learningOutcomes: JSON.stringify([
        '১ম সেমিস্টারের পড়াশোনার সঠিক স্ট্র্যাটেজি',
        'ভর্তি নিশ্চয়ন ও স্কলারশিপের যাবতীয় তথ্য',
        'ডিপ্লোমা শেষে উচ্চশিক্ষা ও চাকুরির সুযোগ',
        'পলিটেকনিক জীবনে সময় ব্যবস্থাপনার নিয়ম'
      ]),
      requirements: JSON.stringify(['যেকোনো আগ্রহী শিক্ষার্থী']),
      isPublished: true,
      isFeatured: true,
      isPopular: false,
      certificateEnabled: true,
      ratingAvg: 5.0,
      ratingCount: 520,
      studentCount: 4800,
      modules: {
        create: [
          {
            title: 'মডিউল ০১: ১ম সেমিস্টার ওরিয়েন্টেশন ও রুটিন',
            order: 1,
            lessons: {
              create: [
                {
                  title: 'লেসন ০১: ১ম সেমিস্টারে ভর্তি হয়েই কী করবেন (Do\'s and Don\'ts)',
                  videoId: 'aDwZ5-13s74',
                  videoUrl: 'https://www.youtube.com/watch?v=aDwZ5-13s74',
                  durationText: '১১ মিনিট',
                  isFreePreview: true,
                  isPublished: true,
                  order: 1
                },
                {
                  title: 'লেসন ০২: ডিপ্লোমা ১ম সেমিস্টার ফুল কোর্স ওরিয়েন্টেশন',
                  videoId: 'xaS-ew3jrxc',
                  videoUrl: 'https://www.youtube.com/watch?v=xaS-ew3jrxc',
                  durationText: '২ মিনিট',
                  isFreePreview: true,
                  isPublished: true,
                  order: 2
                },
                {
                  title: 'লেসন ০৩: ভর্তি নিশ্চয়ন ও পেমেন্ট সতর্কতা নির্দেশিকা',
                  videoId: 'BAFMXDA17tk',
                  videoUrl: 'https://www.youtube.com/watch?v=BAFMXDA17tk',
                  durationText: '৮ মিনিট',
                  isFreePreview: true,
                  isPublished: true,
                  order: 3
                },
                {
                  title: 'লেসন ০৪: ভর্তি নিশ্চয়ন না করলে কী হবে? শিক্ষার্থীদের সতর্কতা',
                  videoId: 'vep-e8hv2vE',
                  videoUrl: 'https://www.youtube.com/watch?v=vep-e8hv2vE',
                  durationText: '৬ মিনিট',
                  isFreePreview: true,
                  isPublished: true,
                  order: 4
                }
              ]
            }
          },
          {
            title: 'মডিউল ০২: মোটিভেশন ও ভবিষ্যৎ ক্যারিয়ার দিকনির্দেশনা',
            order: 2,
            lessons: {
              create: [
                {
                  title: 'লেসন ০১: পলিটেকনিক শিক্ষার্থীদের জন্য গুরুত্বপূর্ণ বার্তা ও বাস্তব শিক্ষা',
                  videoId: 'Ixu_YtvEVy0',
                  videoUrl: 'https://www.youtube.com/watch?v=Ixu_YtvEVy0',
                  durationText: '৫ মিনিট',
                  isFreePreview: true,
                  isPublished: true,
                  order: 1
                },
                {
                  title: 'লেসন ০২: পলিটেকনিকের আসল বাস্তবতা ও ক্যারিয়ার',
                  videoId: 'jbpHTYUtJ0A',
                  videoUrl: 'https://www.youtube.com/watch?v=jbpHTYUtJ0A',
                  durationText: '২ মিনিট',
                  isFreePreview: true,
                  isPublished: true,
                  order: 2
                },
                {
                  title: 'লেসন ০৩: পলিটেকনিকে আসন বণ্টন ও চান্স পাওয়ার পরবর্তী পদক্ষেপ',
                  videoId: 'r5q2rrduPpQ',
                  videoUrl: 'https://www.youtube.com/watch?v=r5q2rrduPpQ',
                  durationText: '১০ মিনিট',
                  isFreePreview: true,
                  isPublished: true,
                  order: 3
                }
              ]
            }
          }
        ]
      }
    }
  });

  // Course 5: Structured Programming in C (Computer Tech)
  const course5 = await prisma.course.create({
    data: {
      title: 'Structured Programming Language (C) - ডিপ্লোমা ৩য় পর্ব',
      slug: 'structured-programming-c',
      shortDescription: 'বিটিইবি ৩য় সেমিস্টার কম্পিউটার টেকনোলজির সি প্রোগ্রামিং ল্যাঙ্গুয়েজ ও প্র্যাকটিক্যাল কোডিং।',
      description: '<p>কম্পিউটার টেকনোলজির শিক্ষার্থীদের জন্য সি প্রোগ্রামিংয়ের ভেরিয়েবল, কন্ডিশন, লুপ, অ্যারে, ফাংশন ও বিটিইবি বোর্ড প্রশ্ন সমাধান।</p>',
      thumbnailUrl: 'https://img.youtube.com/vi/3SP4A1qw2yw/hqdefault.jpg',
      categoryId: catCst.id,
      instructorName: 'Zihan Fakir',
      instructorTitle: 'Computer Engineering Faculty',
      instructorBio: 'সফটওয়্যার ইঞ্জিনিয়ার ও বিটিইবি কম্পিউটার টেকনোলজি ট্রেইনার।',
      price: 1800,
      discountPrice: 900,
      durationText: '২০ ঘণ্টা',
      level: 'BEGINNER',
      learningOutcomes: JSON.stringify([
        'সি প্রোগ্রামিংয়ের বেসিক ও সিনট্যাক্স মাস্টার করা',
        'লজিক বিল্ডিং ও বোর্ড প্রশ্ন সমাধান',
        'লুপ ও ডিসিশন মেকিং স্টেটমেন্টস আয়ত্ত করা'
      ]),
      requirements: JSON.stringify(['কম্পিউটার ও বেসিক অপারেটিং জ্ঞান']),
      isPublished: true,
      isFeatured: true,
      isPopular: true,
      certificateEnabled: true,
      ratingAvg: 4.8,
      ratingCount: 142,
      studentCount: 1100,
      modules: {
        create: [
          {
            title: 'মডিউল ০১: প্রোগ্রামিং পরিচিতি ও বেসিক ধারণা',
            order: 1,
            lessons: {
              create: [
                {
                  title: 'লেসন ০১: কম্পিউটার লজিক বিল্ডিং ও পরিচিতি',
                  videoId: '3SP4A1qw2yw',
                  videoUrl: 'https://www.youtube.com/watch?v=3SP4A1qw2yw',
                  durationText: '৪১ মিনিট',
                  isFreePreview: true,
                  isPublished: true,
                  order: 1
                },
                {
                  title: 'লেসন ০২: ভেরিয়েবল, ডাটা টাইপ ও ইনপুট-আউটপুট কনসেপ্ট',
                  videoId: 'Vf81-gCatzY',
                  videoUrl: 'https://www.youtube.com/watch?v=Vf81-gCatzY',
                  durationText: '৪৫ মিনিট',
                  isFreePreview: true,
                  isPublished: true,
                  order: 2
                }
              ]
            }
          },
          {
            title: 'মডিউল ০২: কন্ডিশন, লুপ ও বোর্ড সমাধান',
            order: 2,
            lessons: {
              create: [
                {
                  title: 'লেসন ০১: ইফ-এলস কন্ডিশনাল লজিক সমাধান',
                  videoId: '2-x_1v5UfRY',
                  videoUrl: 'https://www.youtube.com/watch?v=2-x_1v5UfRY',
                  durationText: '৩১ মিনিট',
                  isFreePreview: false,
                  isPublished: true,
                  order: 1
                },
                {
                  title: 'লেসন ০২: ফর ও হোয়াইল লুপ বাস্তব সমস্যা সমাধান',
                  videoId: 'mTxaCjNOAI0',
                  videoUrl: 'https://www.youtube.com/watch?v=mTxaCjNOAI0',
                  durationText: '৪৫ মিনিট',
                  isFreePreview: false,
                  isPublished: true,
                  order: 2
                }
              ]
            }
          }
        ]
      }
    }
  });

  // Course 6: Basic Electricity (Electrical Tech)
  const course6 = await prisma.course.create({
    data: {
      title: 'Basic Electricity (বেসিক ইলেকট্রিসিটি - ডিপ্লোমা ১ম পর্ব)',
      slug: 'basic-electricity',
      shortDescription: 'বিটিইবি ১ম পর্ব সকল বিভাগের জন্য বেসিক ইলেকট্রিসিটি ও ডিসি সার্কিটের বেসিক-টু-অ্যাডভান্সড কোর্স।',
      description: '<p>ইলেকট্রিক্যাল, ইলেকট্রনিক্স ও মেকানিক্যাল সহ সকল বিভাগের ১ম সেমিস্টারের বেসিক ইলেকট্রিসিটি, ওহমের সূত্র, কার্শফের সূত্র ও গাণিতিক সমস্যার সমাধান।</p>',
      thumbnailUrl: 'https://img.youtube.com/vi/DCsTZd7aCdg/hqdefault.jpg',
      categoryId: catEee.id,
      instructorName: 'Professor Y',
      instructorTitle: 'Electrical Engineering Dept.',
      instructorBio: 'ইলেকট্রিক্যাল সার্কিট ও নেটওয়ার্ক অ্যানালাইসিস বিশেষজ্ঞ।',
      price: 1500,
      discountPrice: 750,
      durationText: '১৬ ঘণ্টা',
      level: 'BEGINNER',
      learningOutcomes: JSON.stringify([
        'কারেন্ট, ভোল্টেজ ও পাওয়ারের বেসিক সূত্র',
        'ওহমের সূত্র ও সার্কিট গণনা',
        'সিরিজ ও প্যারালাল সার্কিট সমাধান'
      ]),
      requirements: JSON.stringify(['ডিপ্লোমা ১ম পর্বের শিক্ষার্থী']),
      isPublished: true,
      isFeatured: true,
      isPopular: true,
      certificateEnabled: true,
      ratingAvg: 4.9,
      ratingCount: 289,
      studentCount: 1950,
      modules: {
        create: [
          {
            title: 'মডিউল ০১: ফান্ডামেন্টালস ও ওহমের সূত্র',
            order: 1,
            lessons: {
              create: [
                {
                  title: 'লেসন ০১: কারেন্ট, ভোল্টেজ ও রেজিস্ট্যান্সের মূল ধারণা',
                  videoId: 'DCsTZd7aCdg',
                  videoUrl: 'https://www.youtube.com/watch?v=DCsTZd7aCdg',
                  durationText: '৩২ মিনিট',
                  isFreePreview: true,
                  isPublished: true,
                  order: 1
                },
                {
                  title: 'লেসন ০২: ওহমের সূত্র ও সার্কিট সিমুলেশন',
                  videoId: 'iqM-ZxHW2iI',
                  videoUrl: 'https://www.youtube.com/watch?v=iqM-ZxHW2iI',
                  durationText: '৪৪ মিনিট',
                  isFreePreview: false,
                  isPublished: true,
                  order: 2
                }
              ]
            }
          },
          {
            title: 'মডিউল ০২: ডিসি নেটওয়ার্ক ও সার্কিট এনালাইসিস',
            order: 2,
            lessons: {
              create: [
                {
                  title: 'লেসন ০১: সিরিজ ও প্যারালাল সার্কিট সমতুল্য রোধ',
                  videoId: 'qgWSbWTamSw',
                  videoUrl: 'https://www.youtube.com/watch?v=qgWSbWTamSw',
                  durationText: '৮ মিনিট',
                  isFreePreview: false,
                  isPublished: true,
                  order: 1
                },
                {
                  title: 'লেসন ০২: পাওয়ার, এনার্জি ও বোর্ড গাণিতিক প্রশ্ন সমাধান',
                  videoId: 'KYaQnmNfG20',
                  videoUrl: 'https://www.youtube.com/watch?v=KYaQnmNfG20',
                  durationText: '৩১ মিনিট',
                  isFreePreview: false,
                  isPublished: true,
                  order: 2
                }
              ]
            }
          }
        ]
      }
    }
  });

  // Fetch all lessons for Course 1
  const course1Lessons = await prisma.lesson.findMany({
    where: { module: { courseId: course1.id } }
  });

  // Enroll Student in Course 1 with 100% completion & valid certificate
  const enrollment = await prisma.enrollment.create({
    data: {
      userId: student.id,
      courseId: course1.id,
      completedAt: new Date(),
    }
  });

  // Mark all lessons completed for student in course 1
  for (const lesson of course1Lessons) {
    await prisma.lessonProgress.create({
      data: {
        userId: student.id,
        lessonId: lesson.id,
        courseId: course1.id,
        completed: true,
        completedAt: new Date(),
      }
    });
  }

  // Certificate DH-BGJ77EFD
  await prisma.certificate.create({
    data: {
      certificateNo: 'DH-BGJ77EFD',
      userId: student.id,
      courseId: course1.id,
      studentName: student.name,
      courseTitle: course1.title,
      status: 'VALID',
    }
  });

  // Completed Order for Course 1
  await prisma.order.create({
    data: {
      userId: student.id,
      courseId: course1.id,
      orderNumber: 'DH-261004-987654',
      originalPrice: course1.price,
      courseDiscount: course1.price - (course1.discountPrice || course1.price),
      finalAmount: course1.discountPrice || course1.price,
      status: 'APPROVED',
      payments: {
        create: {
          provider: 'bkash_manual',
          transactionId: 'BKASH998877',
          senderPhone: '01712345678',
          amount: course1.discountPrice || course1.price,
          status: 'APPROVED',
          verifiedAt: new Date(),
          verifiedById: admin.id,
        }
      }
    }
  });

  // Pending order for Course 2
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

  console.log('Seeding finished successfully with official Diploma Hunters content!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
