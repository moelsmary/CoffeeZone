"use client";

import { useState } from "react";
import { DRINKWARE_ITEMS, DrinkwareItem } from "@/data/drinkwareData";
import OrderModal, { OrderableItem } from "@/components/OrderModal";
import { 
  Sparkles, Coffee, Star, ShoppingCart, Tag, Copy, Check, 
  ExternalLink, ShieldCheck 
} from "lucide-react";

export default function DrinkwareSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<OrderableItem | null>(null);
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    { id: "all", name: "الكل" },
    { id: "double-wall", name: "زجاج مزدوج عازل" },
    { id: "barista-porcelain", name: "بورسلين باريستا" },
    { id: "ceramic-artisanal", name: "فخار وسيراميك يدوي" },
    { id: "royal-vintage", name: "أطقم ملكية" },
    { id: "gibraltar", name: "كاسات كورتادو" },
    { id: "travel-smart", name: "مجات ذكية وسفر" },
  ];

  const handleCopy = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleOpenOrder = (item: DrinkwareItem) => {
    setSelectedItem({
      id: item.id,
      title: item.arabicTitle,
      originalPrice: item.originalPrice,
      discountedPrice: item.discountedPrice,
      image: item.image,
      brand: item.categoryAr,
      warranty: "ضمان وصول سليم 100% واستبدال فوري ضد الكسر",
      couponCode: item.couponCode,
      platform: "بوتيك الأكواب الفاخرة",
    });
    setIsOrderOpen(true);
  };

  const filteredItems = DRINKWARE_ITEMS.filter((item) => {
    if (activeCategory === "all") return true;
    return item.category === activeCategory;
  });

  return (
    <section id="drinkware" className="my-20 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-stone-500 dark:text-stone-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>بوتيك الفناجين والكاسات الفاخرة</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white">
            فناجين ومجات لعشاق تفاصيل القهوة
          </h2>
          <p className="text-stone-500 text-xs sm:text-sm mt-1">
            كاسات زجاجية مزدوجة عازلة للحرارة، بورسلين معتمد للاتيه آرت، وخزف يدوي فاخر.
          </p>
        </div>

        {/* Minimal Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900"
                  : "bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 text-stone-600 dark:text-stone-400"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Drinkware Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredItems.map((item) => {
          return (
            <div
              key={item.id}
              className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-stone-100 dark:bg-stone-800">
                  <img
                    src={item.image}
                    alt={item.arabicTitle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />

                  {/* Clean Badges */}
                  <div className="absolute top-2.5 right-2.5 flex items-center gap-1">
                    {item.badge && (
                      <span className="bg-stone-900/90 backdrop-blur-md text-amber-400 border border-amber-500/20 text-[10px] font-bold px-2 py-0.5 rounded-md">
                        {item.badge}
                      </span>
                    )}
                    <span className="bg-stone-900/90 backdrop-blur-md text-stone-200 border border-stone-700 text-[10px] font-bold px-1.5 py-0.5 rounded-md">
                      -{item.discountPercentage}%
                    </span>
                  </div>

                  {/* Capacity Tag */}
                  <div className="absolute bottom-2.5 right-2.5">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md backdrop-blur-md bg-stone-900/80 text-stone-300 border border-stone-700">
                      {item.capacityLabel}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  {/* Category and Rating */}
                  <div className="flex items-center justify-between text-xs text-stone-400 mb-1.5">
                    <span className="font-medium text-[11px] text-stone-500">
                      {item.categoryAr}
                    </span>
                    <div className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      <span>{item.rating}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 line-clamp-2 mb-1 leading-snug">
                    {item.arabicTitle}
                  </h3>

                  {/* Material */}
                  <p className="text-[11px] text-stone-400 line-clamp-1 mb-3">
                    {item.material}
                  </p>

                  {/* Pricing */}
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-lg font-black text-stone-900 dark:text-white">
                      {item.discountedPrice.toLocaleString()} <span className="text-xs font-normal text-stone-400">ج.م</span>
                    </span>
                    <span className="text-xs text-stone-400 line-through">
                      {item.originalPrice.toLocaleString()} ج.م
                    </span>
                  </div>

                  {/* Coupon */}
                  {item.couponCode && (
                    <div className="bg-stone-50 dark:bg-stone-800/40 border border-stone-200 dark:border-stone-800 rounded-lg p-2 flex items-center justify-between text-xs mb-3">
                      <div className="flex items-center gap-1 text-stone-600 dark:text-stone-300 text-[10px]">
                        <Tag className="w-3 h-3 text-stone-400" />
                        <span>كود:</span>
                        <strong className="font-mono bg-white dark:bg-stone-900 px-1 py-0.5 rounded border border-stone-200 dark:border-stone-700">
                          {item.couponCode}
                        </strong>
                      </div>
                      <button
                        onClick={() => handleCopy(item.id, item.couponCode)}
                        className="text-[10px] text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 font-bold flex items-center gap-1"
                      >
                        {copiedId === item.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedId === item.id ? "تم" : "نسخ"}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-4 pt-0 space-y-1.5">
                <button
                  onClick={() => handleOpenOrder(item)}
                  className="w-full flex items-center justify-center gap-1.5 bg-stone-900 hover:bg-black dark:bg-stone-100 dark:hover:bg-white text-white dark:text-stone-950 font-bold py-2.5 px-3 rounded-xl shadow-sm text-xs transition-all cursor-pointer"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>طلب وحجز بالخصم</span>
                </button>

                <a
                  href={`/api/redirect/${item.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-1 bg-stone-100 hover:bg-stone-200 dark:bg-stone-800/80 text-stone-600 dark:text-stone-300 font-medium py-1.5 px-3 rounded-xl text-[11px] transition-all"
                >
                  <span>شراء عبر المستودع المعتمد</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Order Modal */}
      <OrderModal
        item={selectedItem}
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
      />
    </section>
  );
}
