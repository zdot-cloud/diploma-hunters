import { AlertTriangle, Ban, ShieldAlert, Smartphone } from "lucide-react";

export function SecurityWarnings({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "space-y-3" : "grid gap-4 lg:grid-cols-2"}>
      {/* User's exact warning */}
      <div className="rounded-2xl border border-amber-300/80 bg-amber-50/90 p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-amber-500 text-white">
            <AlertTriangle className="size-5" />
          </span>
          <div>
            <p className="font-display text-base font-bold text-amber-950">
              ⚠️ সতর্কবার্তা
            </p>
            <p className="mt-2 text-sm leading-relaxed text-amber-950/85">
              আপনার কেনা PDF-এ লগইন করার জন্য ব্যবহৃত ফোন নম্বর ও পাসওয়ার্ড অন্য কারো সঙ্গে, এমনকি
              বন্ধুর সঙ্গেও শেয়ার করবেন না। শেয়ার করলে আপনার অ্যাক্সেস স্বয়ংক্রিয়ভাবে বন্ধ হয়ে
              যাবে। তাই নিজের লগইন তথ্য গোপন রাখুন।
            </p>
          </div>
        </div>
      </div>

      {/* Detailed auto-ban & single-device security policy */}
      <div className="rounded-2xl border border-red-200 bg-red-50/85 p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-red-600 text-white">
            <ShieldAlert className="size-5" />
          </span>
          <div>
            <p className="font-display text-base font-bold text-red-950">
              🔒 কড়া সিকিউরিটি নীতিমালা (অটোমেটিক ব্যান সিস্টেম)
            </p>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-red-950/85 sm:text-[13px]">
              <li className="flex items-start gap-2">
                <Smartphone className="mt-0.5 size-4 shrink-0 text-red-600" />
                <span>
                  <strong>১টি ডিভাইসে ১টি অ্যাকাউন্ট:</strong> প্রথমবার যে ডিভাইস থেকে লগইন করবেন,
                  আপনার অ্যাকাউন্টটি সেই ডিভাইসের সাথে লক হয়ে যাবে।
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Ban className="mt-0.5 size-4 shrink-0 text-red-600" />
                <span>
                  <strong>অন্য ডিভাইসে লগইন করলেই অটো-ব্যান:</strong> একই অ্যাকাউন্ট দিয়ে অন্য কোনো
                  মোবাইল, কম্পিউটার বা ব্রাউজারে লগইন করলে সিস্টেম সাথে সাথে শনাক্ত করে অ্যাকাউন্ট{" "}
                  <strong>স্বয়ংক্রিয়ভাবে ব্যান</strong> করে দেবে এবং সব পিডিএফ অ্যাক্সেস বন্ধ হয়ে যাবে।
                </span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-red-600" />
                <span>
                  <strong>আনব্যান নিয়ম:</strong> একবার অটোমেটিক ব্যান হয়ে গেলে নিজে থেকে লগইন করা
                  যাবে না। পরবর্তীতে উপযুক্ত কারণ দেখিয়ে যোগাযোগ করলে শুধুমাত্র{" "}
                  <strong>অ্যাডমিন যাচাই করে আনব্যান</strong> করতে পারবেন।
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
