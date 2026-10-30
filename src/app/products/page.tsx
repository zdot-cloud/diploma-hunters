import { MessageCircle, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'প্রোডাক্ট ও লার্নিং কিট | Diploma Hunters',
  description: 'পলিটেকনিক শিক্ষার্থীদের ল্যাব প্রজেক্ট কিট, বিশেষ ফর্মুলা নোটবুক এবং অফিশিয়াল মার্চেন্ডাইজ।',
};

export default function ProductsPage() {
  const products = [
    {
      id: 1,
      title: 'ডিপ্লোমা হান্টার্স অফিসিয়াল ইঞ্জিনিয়ার টি-শার্ট',
      category: 'অফিশিয়াল মার্চেন্ডাইজ',
      price: '৳ ৩৫০',
      badge: 'জনপ্রিয়',
      desc: '১০০% কটন ফেব্রিক, আরামদায়ক ফিটিং এবং ডিপ্লোমা হান্টার্সের এমব্রয়ডারি লোগো।',
      thumbnail: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&q=80',
    },
    {
      id: 2,
      title: 'প্র্যাকটিক্যাল আর্দুইনো ও মাইক্রোকন্ট্রোলার ল্যাব কিট',
      category: 'ইলেকট্রনিক্স ও আইওটি ল্যাব',
      price: '৳ ১,৮৫০',
      badge: 'প্রজেক্ট স্পেশাল',
      desc: 'Arduino Uno, সেন্সর মডিউল, ব্রেডবোর্ড, জাম্পার ওয়্যার ও প্রজেক্ট গাইডবুক সহ পূর্ণাঙ্গ কিট।',
      thumbnail: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&q=80',
    },
    {
      id: 3,
      title: 'ডিপ্লোমা অল-ফর্মুলা ডেস্কটপ মাউসপ্যাড ও চার্ট',
      category: 'স্টাডি এক্সেসরিজ',
      price: '৳ ২৪০',
      badge: 'ফর্মুলা শিট',
      desc: 'ম্যাথ, ইলেকট্রিক্যাল ও সিভিল ইঞ্জিনিয়ারিংয়ের প্রয়োজনীয় সকল সূত্র প্রিন্ট করা ওয়াটারপ্রুফ প্যাড।',
      thumbnail: 'https://images.unsplash.com/photo-1616440347437-b1c73416efc2?w=800&q=80',
    },
  ];

  return (
    <div className="relative min-h-[75vh] bg-[#070707] text-white py-12 md:py-20 overflow-x-hidden">
      {/* Desktop celestial ambient lights */}
      <div 
        aria-hidden="true" 
        className="hidden md:block pointer-events-none absolute inset-0 -z-10" 
        style={{
          background: `radial-gradient(ellipse 60% 45% at 50% 0%, rgba(250,172,1,0.12), transparent 70%),
                       radial-gradient(ellipse 50% 35% at 90% 90%, rgba(255,255,255,0.03), transparent 60%)`
        }} 
      />

      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-10 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>ডিপ্লোমা স্টুডেন্ট স্টোর</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            লার্নিং কিট ও মার্চেন্ডাইজ
          </h1>

          <p className="text-white/60 max-w-md mx-auto text-xs sm:text-sm md:text-base leading-relaxed px-2">
            প্র্যাকটিক্যাল প্রজেক্ট কিট, বিশেষ ফর্মুলা নোটবুক এবং ডিপ্লোমা হান্টার্সের অফিশিয়াল পণ্যসামগ্রী সরাসরি অর্ডার করুন।
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {products.map((item) => (
            <div 
              key={item.id} 
              className="bg-[#0E0E14] rounded-2xl md:rounded-3xl border border-white/[0.08] overflow-hidden shadow-sm hover:border-amber-500/40 md:hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Product Thumbnail */}
              <div className="relative aspect-[16/10] w-full bg-[#161622] overflow-hidden">
                <img 
                  src={item.thumbnail} 
                  alt={item.title} 
                  className="w-full h-full object-cover md:group-hover:scale-105 transition-transform duration-500 opacity-85"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E14] via-[#0E0E14]/30 to-transparent" />
                
                <div className="absolute top-3 left-3">
                  <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-lg bg-amber-500 text-gray-950 shadow-xs">
                    {item.badge}
                  </span>
                </div>

                <div className="absolute bottom-2.5 left-3 text-xs text-white/90 font-medium">
                  <span className="bg-black/70 px-2 py-0.5 rounded border border-white/10 text-amber-300">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5 md:p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="font-bold text-base sm:text-lg text-white mb-2 leading-snug group-hover:text-amber-400 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3 mt-auto">
                  <div>
                    <span className="text-[10px] text-white/40 block">মূল্য</span>
                    <span className="font-black text-lg sm:text-xl text-amber-400 leading-none font-english">
                      {item.price}
                    </span>
                  </div>

                  <a
                    href={`https://wa.me/8801700000000?text=${encodeURIComponent(`আসসালামু আলাইকুম, আমি ডিপ্লোমা হান্টার্সের "${item.title}" পণ্যটি অর্ডার করতে আগ্রহী।`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-bold rounded-xl active:scale-95 transition-all touch-manipulation"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>অর্ডার করুন</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
