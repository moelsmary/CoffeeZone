"use client";

import { useState } from "react";
import { COFFEE_BUNDLES, CoffeeBundle } from "@/data/bundlesData";
import { 
  Gift, CheckCircle2, ShoppingCart, Tag, ExternalLink, 
  ShieldCheck, Star 
} from "lucide-react";

interface BundlesSectionProps {
  onOpenOrderProp?: (bundle: any) => void;
}

export default function BundlesSection() {
  const [selectedBundle, setSelectedBundle] = useState<any | null>(null);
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
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 text-xs font-semibold uppercase tracking-wider mb-3">
          <Gift className="w-3.5 h-3.5 text-amber-500" />
          <span>باقات ركن القهوة الشاملة</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white leading-tight">
          كافيه منزلك المتكامل في باقة واحدة
        </h2>
        <p className="text-stone-500 text-xs sm:text-sm mt-1 leading-relaxed">
          ماكينة القهوة + طقم الأكواب الفاخرة + أدوات الباريستا الأساسية مع كود خصم إضافي وضمان معتمد.
        </p>
      </div>

      {/* Bundles Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {COFFEE_BUNDLES.map((bundle) => {
          const savings = bundle.originalPrice - bundle.discountedPrice;
          return (
            <div
              key={bundle.id}
              className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header Image */}
                <div className="relative h-60 overflow-hidden bg-stone-950">
                  <img
                    src={bundle.image}
                    alt={bundle.arabicTitle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />

                  {/* Clean Badges */}
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <span className="bg-stone-900/90 backdrop-blur-md text-amber-400 border border-amber-500/20 font-bold text-xs px-3 py-1 rounded-lg">
                      {bundle.badge}
                    </span>
                    <span className="bg-stone-900/90 backdrop-blur-md text-stone-200 border border-stone-700 font-bold text-xs px-2.5 py-1 rounded-lg">
                      توفير {savings.toLocaleString()} ج.م
                    </span>
                  </div>

                  {/* Title */}
                  <div className="absolute bottom-4 right-4 left-4 text-white">
                    <div className="flex items-center gap-1 text-amber-400 font-bold text-xs mb-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{bundle.rating}</span>
                      <span className="text-stone-400 font-normal">({bundle.reviewsCount} تقييم)</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      {bundle.arabicTitle}
                    </h3>
                  </div>
                </div>

                {/* Bundle Details Body */}
                <div className="p-6">
                  {/* Price & Savings */}
                  <div className="flex items-baseline justify-between pb-4 mb-4 border-b border-stone-100 dark:border-stone-800">
                    <div>
                      <span className="text-xs text-stone-400 block mb-0.5">سعر الباقة الشاملة:</span>
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-2xl font-black text-stone-900 dark:text-white">
                          {bundle.discountedPrice.toLocaleString()} <span className="text-xs font-semibold text-stone-500">ج.م</span>
                        </span>
                        <span className="text-xs text-stone-400 line-through">
                          {bundle.originalPrice.toLocaleString()} ج.م
                        </span>
                      </div>
                    </div>
                    <span className="bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs font-bold px-2.5 py-1 rounded-lg">
                      خصم {bundle.discountPercentage}%
                    </span>
                  </div>

                  {/* Checklist */}
                  <div className="mb-5">
                    <h4 className="font-bold text-stone-900 dark:text-white text-xs mb-2.5 flex items-center gap-1.5">
                      <Gift className="w-3.5 h-3.5 text-stone-400" />
                      محتويات الصندوق المرفقة:
                    </h4>
                    <div className="space-y-2 bg-stone-50 dark:bg-stone-800/40 p-3.5 rounded-2xl border border-stone-100 dark:border-stone-800">
                      {bundle.itemsIncluded.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-stone-700 dark:text-stone-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-stone-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-stone-500 italic mb-4">
                    💡 <strong>الأنسب لمن:</strong> {bundle.bestFor}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 space-y-2">
                <button
                  onClick={() => handleOpenOrder(bundle)}
                  className="w-full flex items-center justify-center gap-2 bg-stone-900 hover:bg-black dark:bg-stone-100 dark:hover:bg-white text-white dark:text-stone-950 font-bold py-3 px-4 rounded-xl text-xs transition-all cursor-pointer shadow-sm"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>طلب وحجز الباقة بالخصم</span>
                </button>

                <a
                  href={`/api/redirect/${bundle.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-1.5 bg-stone-100 hover:bg-stone-200 dark:bg-stone-800/80 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 font-semibold py-2.5 px-3 rounded-xl transition-all text-xs"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-stone-400" />
                  <span>تأكيد المواصفات والمخزون</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
