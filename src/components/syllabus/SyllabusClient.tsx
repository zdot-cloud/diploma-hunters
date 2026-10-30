'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Laptop, 
  Zap, 
  Building2, 
  Wrench, 
  Cpu, 
  Download, 
  BookOpen, 
  FileText, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

interface SubjectInfo {
  code: string;
  nameBn: string;
  nameEn: string;
  theory: string;
  practical: string;
  credits: number;
  courseSlug?: string;
}

interface DepartmentSyllabus {
  id: string;
  name: string;
  code: string;
  icon: any;
  accentColor: string;
  semesters: Record<number, SubjectInfo[]>;
}

const SYLLABUS_DATA: DepartmentSyllabus[] = [
  {
    id: 'computer',
    name: 'কম্পিউটার টেকনোলজি',
    code: '666',
    icon: Laptop,
    accentColor: 'text-cyan-400',
    semesters: {
      1: [
        { code: '66611', nameBn: 'কম্পিউটার অ্যাপ্লিকেশন', nameEn: 'Computer Application', theory: '২-০-২', practical: '০-৩-১', credits: 2 },
        { code: '66712', nameBn: 'ইলেকট্রিক্যাল ইঞ্জিনিয়ারিং ফান্ডামেন্টালস', nameEn: 'Electrical Eng. Fundamentals', theory: '৩-০-৩', practical: '০-৩-১', credits: 4 },
        { code: '65911', nameBn: 'ম্যাথমেটিক্স-১', nameEn: 'Mathematics-1', theory: '৩-৩-৪', practical: '০-০-০', credits: 4 },
        { code: '65913', nameBn: 'কেমিস্ট্রি', nameEn: 'Chemistry', theory: '৩-০-৩', practical: '০-৩-১', credits: 4 },
        { code: '65711', nameBn: 'বাংলা সাহিত্য', nameEn: 'Bangla', theory: '২-০-২', practical: '০-০-০', credits: 2 },
        { code: '65712', nameBn: 'ফিজিক্যাল এডুকেশন', nameEn: 'Physical Education', theory: '০-০-০', practical: '০-৩-১', credits: 1 },
      ],
      2: [
        { code: '66621', nameBn: 'ডাটাবেস অ্যাপ্লিকেশন', nameEn: 'Database Application', theory: '২-০-২', practical: '০-৩-১', credits: 3 },
        { code: '66622', nameBn: 'আইটি সাপোর্ট অ্যান্ড আইওটি বেসিকস', nameEn: 'IT Support & IoT Basics', theory: '২-০-২', practical: '০-৩-১', credits: 3 },
        { code: '66822', nameBn: 'ইলেকট্রনিক ইঞ্জিনিয়ারিং ফান্ডামেন্টালস', nameEn: 'Electronic Eng. Fundamentals', theory: '৩-০-৩', practical: '০-৩-১', credits: 4 },
        { code: '65921', nameBn: 'ম্যাথমেটিক্স-২', nameEn: 'Mathematics-2', theory: '৩-৩-৪', practical: '০-০-০', credits: 4 },
        { code: '65912', nameBn: 'ফিজিক্স-১', nameEn: 'Physics-1', theory: '৩-০-৩', practical: '০-৩-১', credits: 4 },
        { code: '65713', nameBn: 'ইংলিশ-১', nameEn: 'English-1', theory: '২-০-২', practical: '০-০-০', credits: 2 },
      ],
      3: [
        { code: '66631', nameBn: 'প্রোগ্রামিং এসেনশিয়ালস (সি)', nameEn: 'Programming Essentials (C)', theory: '২-০-২', practical: '০-৩-১', credits: 3, courseSlug: 'c-programming-mastery' },
        { code: '66632', nameBn: 'ওয়েব ডেভেলপমেন্ট বেসিকস', nameEn: 'Web Development Basics', theory: '২-০-২', practical: '০-৩-১', credits: 3 },
        { code: '66633', nameBn: 'গ্রাফিক্স ডিজাইন অ্যান্ড মাল্টিমিডিয়া', nameEn: 'Graphics Design & Multimedia', theory: '২-০-২', practical: '০-৩-১', credits: 3 },
        { code: '65931', nameBn: 'ম্যাথমেটিক্স-৩', nameEn: 'Mathematics-3', theory: '৩-৩-৪', practical: '০-০-০', credits: 4 },
        { code: '65922', nameBn: 'ফিজিক্স-২', nameEn: 'Physics-2', theory: '৩-০-৩', practical: '০-৩-১', credits: 4 },
        { code: '65811', nameBn: 'সোশ্যাল সায়েন্স', nameEn: 'Social Science', theory: '২-০-২', practical: '০-০-০', credits: 2 },
      ],
      4: [
        { code: '66641', nameBn: 'অবজেক্ট ওরিয়েন্টেড প্রোগ্রামিং (জাভা/সি++)', nameEn: 'Object Oriented Programming', theory: '২-০-২', practical: '০-৩-১', credits: 3 },
        { code: '66642', nameBn: 'ডাটা স্ট্রাকচার অ্যান্ড অ্যালগরিদম', nameEn: 'Data Structures & Algorithms', theory: '২-০-২', practical: '০-৩-১', credits: 3 },
        { code: '66643', nameBn: 'ডাটা কমিউনিকেশন সিস্টেম', nameEn: 'Data Communication Systems', theory: '২-০-২', practical: '০-০-০', credits: 2 },
        { code: '66644', nameBn: 'কম্পিউটার পেরিফেরালস', nameEn: 'Computer Peripherals', theory: '২-০-২', practical: '০-৩-১', credits: 3 },
        { code: '65841', nameBn: 'বিজনেস কমিউনিকেশন', nameEn: 'Business Communication', theory: '২-০-২', practical: '০-০-০', credits: 2 },
      ]
    }
  },
  {
    id: 'electrical',
    name: 'ইলেকট্রিক্যাল টেকনোলজি',
    code: '667',
    icon: Zap,
    accentColor: 'text-amber-400',
    semesters: {
      1: [
        { code: '66711', nameBn: 'বেসিক ইলেকট্রিসিটি', nameEn: 'Basic Electricity', theory: '৩-০-৩', practical: '০-৩-১', credits: 4, courseSlug: 'basic-electricity-and-circuits' },
        { code: '66712', nameBn: 'ইলেকট্রিক্যাল ইঞ্জিনিয়ারিং মেটেরিয়ালস', nameEn: 'Electrical Engineering Materials', theory: '২-০-২', practical: '০-০-০', credits: 2 },
        { code: '65911', nameBn: 'ম্যাথমেটিক্স-১', nameEn: 'Mathematics-1', theory: '৩-৩-৪', practical: '০-০-০', credits: 4 },
        { code: '65913', nameBn: 'কেমিস্ট্রি', nameEn: 'Chemistry', theory: '৩-০-৩', practical: '০-৩-১', credits: 4 },
        { code: '65711', nameBn: 'বাংলা সাহিত্য', nameEn: 'Bangla', theory: '২-০-২', practical: '০-০-০', credits: 2 },
      ],
      2: [
        { code: '66721', nameBn: 'ইলেকট্রিক্যাল সার্কিটস-১', nameEn: 'Electrical Circuits-1', theory: '৩-০-৩', practical: '০-৩-১', credits: 4 },
        { code: '66722', nameBn: 'ইলেকট্রিক্যাল অ্যাপ্লায়েন্স', nameEn: 'Electrical Appliances', theory: '২-০-২', practical: '০-৩-১', credits: 3 },
        { code: '65921', nameBn: 'ম্যাথমেটিক্স-২', nameEn: 'Mathematics-2', theory: '৩-৩-৪', practical: '০-০-০', credits: 4 },
        { code: '65912', nameBn: 'ফিজিক্স-১', nameEn: 'Physics-1', theory: '৩-০-৩', practical: '০-৩-১', credits: 4 },
      ],
      3: [
        { code: '66731', nameBn: 'ইলেকট্রিক্যাল সার্কিটস-২', nameEn: 'Electrical Circuits-2', theory: '৩-০-৩', practical: '০-৩-১', credits: 4 },
        { code: '66732', nameBn: 'ইলেকট্রিক্যাল ড্রয়িং উইথ ক্যাড', nameEn: 'Electrical Drawing with CAD', theory: '১-০-১', practical: '০-৩-১', credits: 2 },
        { code: '66831', nameBn: 'ইলেকট্রনিক্স ডিভাইস অ্যান্ড সার্কিটস', nameEn: 'Electronics Devices & Circuits', theory: '৩-০-৩', practical: '০-৩-১', credits: 4 },
        { code: '65931', nameBn: 'ম্যাথমেটিক্স-৩', nameEn: 'Mathematics-3', theory: '৩-৩-৪', practical: '০-০-০', credits: 4 },
      ]
    }
  },
  {
    id: 'civil',
    name: 'সিভিল টেকনোলজি',
    code: '664',
    icon: Building2,
    accentColor: 'text-emerald-400',
    semesters: {
      1: [
        { code: '66411', nameBn: 'সিভিল ইঞ্জিনিয়ারিং ড্রয়িং-১', nameEn: 'Civil Engineering Drawing-1', theory: '১-০-১', practical: '০-৬-২', credits: 3 },
        { code: '66412', nameBn: 'সার্ভেয়িং-১', nameEn: 'Surveying-1', theory: '২-০-২', practical: '০-৩-১', credits: 3 },
        { code: '65911', nameBn: 'ম্যাথমেটিক্স-১', nameEn: 'Mathematics-1', theory: '৩-৩-৪', practical: '০-০-০', credits: 4 },
        { code: '65913', nameBn: 'কেমিস্ট্রি', nameEn: 'Chemistry', theory: '৩-০-৩', practical: '০-৩-১', credits: 4 },
      ],
      2: [
        { code: '66421', nameBn: 'সিভিল ইঞ্জিনিয়ারিং মেটেরিয়ালস', nameEn: 'Civil Engineering Materials', theory: '২-০-২', practical: '০-৩-১', credits: 3 },
        { code: '66422', nameBn: 'সার্ভেয়িং-২', nameEn: 'Surveying-2', theory: '২-০-২', practical: '০-৩-১', credits: 3 },
        { code: '65921', nameBn: 'ম্যাথমেটিক্স-২', nameEn: 'Mathematics-2', theory: '৩-৩-৪', practical: '০-০-০', credits: 4 },
      ]
    }
  },
  {
    id: 'mechanical',
    name: 'মেকানিক্যাল টেকনোলজি',
    code: '670',
    icon: Wrench,
    accentColor: 'text-indigo-400',
    semesters: {
      1: [
        { code: '67011', nameBn: 'মেকানিক্যাল ড্রাফটিং-১', nameEn: 'Mechanical Drafting-1', theory: '১-০-১', practical: '০-৬-২', credits: 3 },
        { code: '67012', nameBn: 'মেশিন শপ প্র্যাকটিস-১', nameEn: 'Machine Shop Practice-1', theory: '১-০-১', practical: '০-৬-২', credits: 3 },
        { code: '65911', nameBn: 'ম্যাথমেটিক্স-১', nameEn: 'Mathematics-1', theory: '৩-৩-৪', practical: '০-০-০', credits: 4 },
      ]
    }
  }
];

export function SyllabusClient() {
  const [selectedDeptId, setSelectedDeptId] = useState<string>('computer');
  const [selectedSemester, setSelectedSemester] = useState<number>(1);

  const currentDept = SYLLABUS_DATA.find(d => d.id === selectedDeptId) || SYLLABUS_DATA[0];
  const subjects = currentDept.semesters[selectedSemester] || [];

  return (
    <div className="w-full flex flex-col gap-8">
      {/* Department Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {SYLLABUS_DATA.map(dept => {
          const Icon = dept.icon;
          const isSelected = dept.id === selectedDeptId;

          return (
            <button
              key={dept.id}
              type="button"
              onClick={() => {
                setSelectedDeptId(dept.id);
                setSelectedSemester(1);
              }}
              className={`p-4 rounded-2xl border text-center flex flex-col items-center gap-2.5 transition-all min-h-[50px] ${
                isSelected
                  ? 'bg-[#0E1828] border-amber-500/60 shadow-lg shadow-amber-500/10'
                  : 'bg-[#0A121E] border-white/10 hover:border-white/20'
              }`}
            >
              <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${dept.accentColor}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <span className={`text-xs sm:text-sm font-bold block ${isSelected ? 'text-amber-400' : 'text-white'}`}>
                  {dept.name}
                </span>
                <span className="text-[10px] text-white/40 font-mono">কোড: {dept.code}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Semester Selector Pill Bar */}
      <div className="bg-[#0A121E] border border-white/10 rounded-2xl p-3 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
        {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => {
          const isAvailable = !!currentDept.semesters[sem];
          const isSelected = selectedSemester === sem;

          return (
            <button
              key={sem}
              type="button"
              onClick={() => setSelectedSemester(sem)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all min-h-[40px] flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-amber-500 text-gray-950 shadow-md'
                  : 'bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              <span>{sem === 8 ? '৮ম (ইন্টার্ন)' : `${sem === 1 ? '১ম' : sem === 2 ? '২য়' : sem === 3 ? '৩য়' : sem + 'র্থ'} পর্ব`}</span>
            </button>
          );
        })}
      </div>

      {/* Subjects Table / Card List */}
      <div className="bg-[#0A121E] border border-white/10 rounded-3xl p-5 md:p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/10 mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
              <span>{currentDept.name}</span>
              <span className="text-amber-400">—</span>
              <span className="text-amber-400">{selectedSemester}ম পর্বের বিষয়সমূহ</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/50 mt-1">
              বিটিইবি প্রবিধান অনুযায়ী ক্রেডিট, তত্ত্বীয় (Theory) ও ব্যবহারিক (Practical) মার্ক ডিস্ট্রিবিউশন
            </p>
          </div>

          <a
            href="https://bteb.gov.bd/site/page/f49b1ff7-a0d0-4bf6-a36c-92264c8c7ae2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-amber-400 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>অফিশিয়াল বিটিইবি সিলেবাস PDF</span>
          </a>
        </div>

        {subjects.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm text-white/80">
              <thead>
                <tr className="border-b border-white/10 text-white font-bold bg-white/5">
                  <th className="py-3 px-3.5 rounded-l-xl">বিষয় কোড</th>
                  <th className="py-3 px-3.5">বিষয়ের নাম</th>
                  <th className="py-3 px-3.5">তত্ত্বীয় (T)</th>
                  <th className="py-3 px-3.5">ব্যবহারিক (P)</th>
                  <th className="py-3 px-3.5">ক্রেডিট (C)</th>
                  <th className="py-3 px-3.5 rounded-r-xl text-right">লার্নিং গাইড</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {subjects.map((sub) => (
                  <tr key={sub.code} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-3.5 font-mono font-bold text-amber-400">
                      {sub.code}
                    </td>
                    <td className="py-3.5 px-3.5">
                      <div className="font-bold text-white text-sm">{sub.nameBn}</div>
                      <div className="text-white/40 text-xs font-mono">{sub.nameEn}</div>
                    </td>
                    <td className="py-3.5 px-3.5 font-mono text-white/70">
                      {sub.theory}
                    </td>
                    <td className="py-3.5 px-3.5 font-mono text-white/70">
                      {sub.practical}
                    </td>
                    <td className="py-3.5 px-3.5 font-mono font-bold text-emerald-400">
                      {sub.credits}
                    </td>
                    <td className="py-3.5 px-3.5 text-right">
                      {sub.courseSlug ? (
                        <Link
                          href={`/courses/${sub.courseSlug}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 hover:text-amber-300 hover:underline"
                        >
                          <span>কোর্স ক্লাস দেখুন</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      ) : (
                        <Link
                          href="/courses"
                          className="text-xs text-white/50 hover:text-white"
                        >
                          ক্লাস দেখুন
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center bg-[#070D18] rounded-2xl border border-white/10 text-white/50 text-sm">
            এই পর্বের সিলেবাস বিস্তারিত তথ্য প্রস্তুত হচ্ছে। বিটিইবির অফিশিয়াল ওয়েবসাইট থেকে পিডিএফ ডাউনলোড করতে পারেন।
          </div>
        )}
      </div>
    </div>
  );
}
