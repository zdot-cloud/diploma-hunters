import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';
import { CheckCircle2, XCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { PrintCertificateButton } from '@/components/certificate/PrintCertificateButton';

export const metadata = {
  title: 'সার্টিফিকেট ভেরিফিকেশন | Diploma Hunters',
  description: 'ডিপ্লোমা হান্টার্স প্ল্যাটফর্মের কোর্স সমাপ্তি সার্টিফিকেট ভেরিফিকেশন পোর্টাল।',
};

export const dynamic = 'force-dynamic';

export default async function CertificateVerifyPage({ params }: { params: { id: string } }) {
  const certificate = await prisma.certificate.findFirst({
    where: {
      OR: [
        { certificateNo: params.id },
        { id: params.id },
      ],
    },
    include: {
      user: { select: { name: true, email: true } },
      course: { select: { title: true, instructorName: true } },
    },
  });

  if (!certificate) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center bg-[#070707] text-white p-4">
        <div className="bg-[#0E0E14] max-w-md w-full p-8 rounded-3xl border border-white/[0.08] text-center shadow-lg">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 flex items-center justify-center mx-auto mb-4">
            <XCircle className="w-8 h-8" />
          </div>
          <h1 className="text-xl font-bold text-white mb-2">সার্টিফিকেট পাওয়া যায়নি</h1>
          <p className="text-xs text-white/60 mb-6">
            আইডি: <span className="font-mono font-bold text-white">{params.id}</span> এর সাথে কোনো বৈধ সার্টিফিকেট পাওয়া যায়নি।
          </p>
          <Link
            href="/"
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FAAC01] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#D97706] text-gray-950 text-xs font-extrabold transition-all shadow-md shadow-amber-500/20 active:scale-95 touch-manipulation cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            হোমপেজে ফিরে যান
          </Link>
        </div>
      </div>
    );
  }

  const isValid = certificate.status === 'VALID';

  return (
    <div className="min-h-screen bg-[#070707] text-white py-10 px-4 transition-colors">
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        
        {/* Verification Status Header */}
        <div className="bg-[#0E0E14] p-4 sm:p-6 rounded-2xl border border-white/[0.08] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              isValid ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border border-rose-500/20 text-rose-400'
            }`}>
              {isValid ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
            </div>
            <div>
              <h2 className="font-bold text-base text-white">
                {isValid ? 'অফিসিয়ালি ভেরিফাইড সার্টিফিকেট' : 'সার্টিফিকেটটি স্থগিত বা বাতিল করা হয়েছে'}
              </h2>
              <p className="text-xs text-white/50">
                সার্টিফিকেট নং: <span className="font-mono font-bold text-amber-400">{certificate.certificateNo}</span>
              </p>
            </div>
          </div>

          {isValid && <PrintCertificateButton />}
        </div>

        {/* Printable Certificate Canvas */}
        <div className="bg-white text-gray-900 p-8 sm:p-14 rounded-3xl border-8 border-double border-amber-600/40 shadow-xl relative overflow-hidden print:border-none print:shadow-none print:p-6">
          {/* Watermark Logo */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
            <img src="/logo.jpg" alt="" className="w-96 h-96 object-contain" decoding="async" />
          </div>

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Certificate Header */}
            <div className="w-16 h-16 rounded-2xl overflow-hidden border border-gray-200 shadow-md mb-4 bg-white">
              <img src="/logo.jpg" alt="Diploma Hunters" className="w-full h-full object-cover" decoding="async" />
            </div>

            <p className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-600 mb-1">
              DIPLOMA HUNTERS ACADEMY
            </p>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mb-2">
              CERTIFICATE OF COMPLETION
            </h1>
            <p className="text-xs text-gray-500 max-w-md mb-8">
              This is to officially certify that the following student has demonstrated excellence and successfully completed the course curriculum.
            </p>

            <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">This is presented to</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 font-sans tracking-wide mb-3 border-b-2 border-amber-500/50 pb-2 px-8 inline-block">
              {certificate.studentName}
            </h2>

            <p className="text-xs text-gray-600 max-w-lg mb-4">
              for successfully completing all lectures, practical problem sets and board exam requirements of
            </p>

            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-8 max-w-xl">
              &ldquo;{certificate.courseTitle}&rdquo;
            </h3>

            {/* Bottom Signatures & Seal */}
            <div className="w-full grid grid-cols-3 items-end pt-8 border-t border-gray-200 text-xs">
              <div className="text-center">
                <p className="font-bold text-gray-900 border-b border-gray-400 pb-1 mb-1 inline-block px-4">
                  {certificate.course.instructorName || 'Lead Instructor'}
                </p>
                <p className="text-[10px] text-gray-500">Course Instructor</p>
              </div>

              <div className="text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full border-2 border-amber-600 flex items-center justify-center text-amber-700 font-bold text-[10px] uppercase shadow-xs mb-1">
                  OFFICIAL SEAL
                </div>
                <p className="text-[10px] font-mono text-gray-500">{certificate.certificateNo}</p>
              </div>

              <div className="text-center">
                <p className="font-bold text-gray-900 border-b border-gray-400 pb-1 mb-1 inline-block px-4">
                  {new Date(certificate.issuedAt).toLocaleDateString('en-US', { dateStyle: 'long' })}
                </p>
                <p className="text-[10px] text-gray-500">Issue Date</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
