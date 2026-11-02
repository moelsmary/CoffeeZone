"use client";

import { useState } from "react";
import { COFFEE_BUNDLES, CoffeeBundle } from "@/data/bundlesData";
import OrderModal, { OrderableItem } from "@/components/OrderModal";
import { 
  Gift, CheckCircle2, ShoppingCart, Tag, ExternalLink, 
  Sparkles, ShieldCheck, Star, ArrowDown 
} from "lucide-react";

export default function BundlesSection() {
  const [selectedBundle, setSelectedBundle] = useState<OrderableItem | null>(null);
  const [isOrderOpen, setIsOrderOpen] = useState(false);

  const handleOpenOrder = (bundle: CoffeeBundle) => {
    setSelectedBundle({
      id: bundle.id,
      title: bundle.arabicTitle,
      originalPrice: bundle.originalPrice,
      discountedPrice: bundle.discountedPrice,
      image: bundle.image,
      brand: "باقة ركن القهوة المتكاملة",
      warranty: "ضمان شامل سنتين لجميع محتويات الباقة",
      couponCode: bundle.couponCode,
      platform: "باقات التوفير الحصرية",
    });
    setIsOrderOpen(true);
  };

  return (
    <section id="bundles" className="my-20 scroll-mt-20">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-500 dark:text-amber-400 text-xs font-black uppercase tracking-wider mb-3">
          <Gift className="w-4 h-4" />
          <span>باقات ركن القهوة الشاملة (All-In-One Coffee Corner Bundles)</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-stone-900 dark:text-white leading-tight">
          جهّز كافيه منزلك بالكامل في باقة واحدة بأكبر توفير
        </h2>
        <p className="text-stone-500 text-sm mt-2 leading-relaxed">
          وفّر آلاف الجنيهات مقارنة بشراء كل قطعة منفردة. ماكينة القهوة + طقم الأكواب الفاخرة + أدوات الباريستا الأساسية في صندوق واحد مع كود خصم إضافي.
        </p>
      </div>

      {/* Bundles Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {COFFEE_BUNDLES.map((bundle) => {
          const savings = bundle.originalPrice - bundle.discountedPrice;
          return (
            <div
              key={bundle.id}
              className="bg-white dark:bg-stone-900 border-2 border-stone-200 dark:border-stone-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group hover:border-amber-500/50"
            >
              <div>
                {/* Header Image with Overlays */}
                <div className="relative h-64 overflow-hidden bg-stone-950">
                  <img
                    src={bundle.image}
                    alt={bundle.arabicTitle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-4 right-4 flex flex-wrap gap-2">
                    <span className="bg-amber-600 text-white font-bold text-xs px-3.5 py-1.5 rounded-full shadow-lg">
                      {bundle.badge}
                    </span>
                    <span className="bg-rose-600 text-white font-black text-xs px-3 py-1.5 rounded-full shadow-lg">
                      وفرت {savings.toLocaleString()} ج.م
                    </span>
                  </div>

                  {/* Title */}
                  <div className="absolute bottom-4 right-4 left-4 text-white">
                    <div className="flex items-center gap-1 text-amber-400 font-bold text-xs mb-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{bundle.rating}</span>
                      <span className="text-stone-300 font-normal">({bundle.reviewsCount} تقييم)</span>
                    </div>
                    <h3 className="text-xl font-black text-white leading-snug">
                      {bundle.arabicTitle}
                    </h3>
                  </div>
                </div>

                {/* Bundle Details Body */}
                <div className="p-6">
                  {/* Price & Savings */}
                  <div className="flex items-baseline justify-between pb-4 mb-5 border-b border-stone-100 dark:border-stone-800">
                    <div>
                      <span className="text-xs text-stone-500 dark:text-stone-400 block mb-0.5">سعر الباقة المتكاملة:</span>
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400">
                          {bundle.discountedPrice.toLocaleString()} ج.م
                        </span>
                        <span className="text-sm text-stone-400 line-through">
                          {bundle.originalPrice.toLocaleString()} ج.م
                        </span>
                      </div>
                    </div>
                    <span className="bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-xs font-bold px-3 py-1.5 rounded-xl">
                      خصم {bundle.discountPercentage}%
                    </span>
                  </div>

                  {/* What is Included Checklist */}
                  <div className="mb-6">
                    <h4 className="font-extrabold text-stone-900 dark:text-white text-xs mb-3 flex items-center gap-1.5">
                      <Gift className="w-4 h-4 text-amber-600" />
                      محتويات الصندوق المرفقة بالكامل:
                    </h4>
                    <div className="space-y-2 bg-stone-50 dark:bg-stone-800/40 p-4 rounded-2xl border border-stone-100 dark:border-stone-800">
                      {bundle.itemsIncluded.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-stone-700 dark:text-stone-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Best For Tag */}
                  <p className="text-xs text-stone-500 dark:text-stone-400 italic mb-4">
                    💡 <strong>الأنسب لمن:</strong> {bundle.bestFor}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 space-y-2.5">
                <button
                  onClick={() => handleOpenOrder(bundle)}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 via-amber-600 to-amber-700 hover:from-amber-500 text-white font-extrabold py-3.5 px-4 rounded-2xl shadow-xl shadow-amber-900/20 text-sm transition-all"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>طلب وحجز الباقة الشاملة بالسعر المخفض</span>
                </button>

                <a
                  href={`/api/redirect/${bundle.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-1.5 bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 font-semibold py-2.5 px-4 rounded-2xl text-xs transition-all"
                >
                  <span>شحن وتوصيل فوري للباقة عبر المستودع الرسمي بالضمان</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Order Modal */}
      <OrderModal
        item={selectedBundle}
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
      />
    </section>
  );
}
