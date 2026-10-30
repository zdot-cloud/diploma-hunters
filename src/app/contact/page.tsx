import { Phone, Mail, MapPin, MessageSquare, Sparkles, ArrowRight } from 'lucide-react';
import { ContactForm } from '@/components/contact/ContactForm';

export const metadata = {
  title: 'যোগাযোগ ও সাপোর্ট | Diploma Hunters',
  description: 'ডিপ্লোমা হান্টার্স হেল্পলাইন ও কাস্টমার সাপোর্ট। যেকোনো প্রশ্ন বা সহায়তায় আমাদের সাথে যোগাযোগ করুন।',
};

export default function ContactPage() {
  return (
    <div className="relative min-h-[80vh] bg-[#070707] text-white py-12 md:py-20 overflow-x-hidden">
      {/* Desktop celestial ambient lights */}
      <div 
        aria-hidden="true" 
        className="hidden md:block pointer-events-none absolute inset-0 -z-10" 
        style={{
          background: `radial-gradient(ellipse 60% 45% at 50% 0%, rgba(250,172,1,0.12), transparent 70%),
                       radial-gradient(ellipse 50% 35% at 10% 90%, rgba(255,255,255,0.03), transparent 60%)`
        }} 
      />

      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-10 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>হেল্পলাইন ও সাপোর্ট</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            আমাদের সাথে যোগাযোগ করুন
          </h1>

          <p className="text-white/60 max-w-lg mx-auto text-xs sm:text-sm md:text-base leading-relaxed px-2">
            কোর্সে ভর্তি, পেমেন্ট সংক্রান্ত তথ্য কিংবা পড়াশোনার যেকোনো গাইডলাইনে আমরা আছি আপনার পাশে।
          </p>
        </div>

        {/* 3 Quick Channels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-8 md:mb-10">
          {/* Direct Phone */}
          <div className="bg-[#0E0E14] p-5 sm:p-6 rounded-2xl md:rounded-3xl border border-white/[0.08] hover:border-amber-500/40 transition-all duration-300 shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-4">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-white mb-1">সরাসরি ফোন কল</h3>
            <p className="text-xs text-white/50 mb-4">সকাল ১০টা থেকে রাত ১০টা</p>
            <a 
              href="tel:+8801700000000" 
              className="min-h-[44px] w-full inline-flex items-center justify-center px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs sm:text-sm font-bold text-white transition-colors touch-manipulation font-mono"
            >
              +880 1700-000000
            </a>
          </div>

          {/* WhatsApp Support */}
          <div className="bg-[#0E0E14] p-5 sm:p-6 rounded-2xl md:rounded-3xl border border-white/[0.08] hover:border-emerald-500/40 transition-all duration-300 shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-white mb-1">হোয়াটসঅ্যাপ সাপোর্ট</h3>
            <p className="text-xs text-white/50 mb-4">দ্রুত উত্তরের জন্য মেসেজ দিন</p>
            <a 
              href="https://wa.me/8801700000000" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="min-h-[44px] w-full inline-flex items-center justify-center px-4 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-xs sm:text-sm font-bold text-emerald-300 transition-colors touch-manipulation"
            >
              <span className="flex items-center gap-1.5">
                <span>WhatsApp এ চ্যাট করুন</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </a>
          </div>

          {/* Email Helpdesk */}
          <div className="bg-[#0E0E14] p-5 sm:p-6 rounded-2xl md:rounded-3xl border border-white/[0.08] hover:border-blue-500/40 transition-all duration-300 shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-4">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-white mb-1">ইমেইল হেল্পডেস্ক</h3>
            <p className="text-xs text-white/50 mb-4">অফিশিয়াল যোগাযোগ</p>
            <a 
              href="mailto:support@diplomahunters.com" 
              className="min-h-[44px] w-full inline-flex items-center justify-center px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs sm:text-sm font-bold text-white transition-colors touch-manipulation truncate"
            >
              support@diplomahunters.com
            </a>
          </div>
        </div>

        {/* Interactive Student Inquiry Form */}
        <div className="mb-10">
          <ContactForm />
        </div>

        {/* Office Address Card */}
        <div className="bg-[#0E0E14] rounded-2xl md:rounded-3xl border border-white/[0.08] p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center gap-5 sm:gap-6 mb-8">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/5 border border-white/10 text-amber-400 flex items-center justify-center shrink-0">
            <MapPin className="w-7 h-7 sm:w-8 sm:h-8" />
          </div>
          <div className="text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-bold text-white mb-1">ডিপ্লোমা হান্টার্স অফিস ও ক্যাম্পাস</h3>
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
              মিরপুর, ঢাকা - ১২১৬, বাংলাদেশ। বাংলাদেশ কারিগরি শিক্ষা বোর্ডের আওতাধীন সকল পলিটেকনিক শিক্ষার্থীদের জন্য সার্বক্ষণিক অনলাইন লার্নিং সেবা।
            </p>
          </div>
        </div>

        {/* Social Community Channels */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <a
            href="https://www.facebook.com/engineering.education.byShad"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] w-full sm:w-auto px-6 py-3 rounded-xl sm:rounded-2xl bg-[#1877F2] hover:bg-[#1877F2]/90 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98] touch-manipulation"
          >
            ফেসবুক পেজে যুক্ত হোন
          </a>
          <a
            href="https://www.youtube.com/@Diplomahunters"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] w-full sm:w-auto px-6 py-3 rounded-xl sm:rounded-2xl bg-[#FF0000] hover:bg-[#FF0000]/90 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98] touch-manipulation"
          >
            ইউটিউব চ্যানেলে সাবস্ক্রাইব করুন
          </a>
        </div>
      </div>
    </div>
  );
}
