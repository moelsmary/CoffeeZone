"use client";

import { useState } from "react";
import { DRINKWARE_ITEMS, DrinkwareItem } from "@/data/drinkwareData";
import OrderModal, { OrderableItem } from "@/components/OrderModal";
import { 
  Sparkles, Coffee, Star, ShoppingCart, Tag, Copy, Check, 
  ExternalLink, ShieldCheck, Droplets, Layers, Heart 
} from "lucide-react";

export default function DrinkwareSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<OrderableItem | null>(null);
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    { id: "all", name: "جميع الأكواب والفناجين" },
    { id: "double-wall", name: "زجاج مزدوج عازل" },
    { id: "barista-porcelain", name: "بورسلين باريستا (لاتيه آرت)" },
    { id: "ceramic-artisanal", name: "فخار وسيراميك يدوي" },
    { id: "royal-vintage", name: "أطقم ملكية كلاسيكية" },
    { id: "gibraltar", name: "كاسات كورتادو مضلعة" },
    { id: "travel-smart", name: "مجات ذكية للسفر والسيارة" },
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
          <div className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400 text-xs font-black uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4" />
            <span>بوتيك الأكواب والفناجين والمجات الفاخرة (Luxury Drinkware Boutique)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white leading-tight">
            فناجين وكاسات القهوة الفاخرة وفنون التقديم الراقية
          </h2>
          <p className="text-stone-500 text-sm mt-1 max-w-3xl">
            أكمل ركن قهوتك بأرقى كاسات الزجاج المزدوج العازل، وفناجين البورسلين المعتمدة لبطولات اللاتيه آرت، ومجات الفخار اليدوية بتخفيضات وكوبونات حصرية.
          </p>
        </div>

        {/* Guarantee Pill */}
        <div className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 px-3.5 py-2 rounded-2xl text-xs font-bold self-start md:self-auto shrink-0">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>تغليف آمن ومقاوم للكسر 100% مع فحص قبل الاستلام</span>
        </div>
      </div>

      {/* Categories Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 scrollbar-none text-xs">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition-all ${
              activeCategory === cat.id
                ? "bg-amber-600 text-white shadow-md shadow-amber-900/20"
                : "bg-stone-100 dark:bg-stone-800/80 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Drinkware Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredItems.map((item) => {
          const savings = item.originalPrice - item.discountedPrice;
          return (
            <div
              key={item.id}
              className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                {/* Image */}
                <div className="relative h-56 overflow-hidden bg-stone-100 dark:bg-stone-800">
                  <img
                    src={item.image}
                    alt={item.arabicTitle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />

                  {/* Badges */}
                  <div className="absolute top-3 right-3 flex flex-col gap-1 items-end">
                    {item.badge && (
                      <span className="bg-amber-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-lg shadow-md backdrop-blur-md">
                        {item.badge}
                      </span>
                    )}
                    <span className="bg-rose-600 text-white text-[10px] font-black px-2 py-0.5 rounded-lg shadow-md">
                      خصم {item.discountPercentage}%
                    </span>
                  </div>

                  {/* Capacity Tag */}
                  <div className="absolute bottom-3 right-3">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg backdrop-blur-md bg-stone-900/85 text-amber-300 border border-amber-500/30">
                      {item.capacityLabel}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  {/* Category and Rating */}
                  <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 mb-2">
                    <span className="font-semibold text-amber-600 dark:text-amber-400 text-[11px]">
                      {item.categoryAr}
                    </span>
                    <div className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      <span>{item.rating}</span>
                      <span className="text-stone-400 font-normal">({item.reviewsCount})</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm font-extrabold text-stone-900 dark:text-stone-100 line-clamp-2 mb-2 leading-snug">
                    {item.arabicTitle}
                  </h3>

                  {/* Material Description */}
                  <p className="text-[11px] text-stone-500 dark:text-stone-400 line-clamp-1 mb-3">
                    {item.material}
                  </p>

                  {/* Pricing */}
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">
                      {item.discountedPrice.toLocaleString()} ج.م
                    </span>
                    <span className="text-xs text-stone-400 line-through">
                      {item.originalPrice.toLocaleString()} ج.م
                    </span>
                  </div>

                  {/* Coupon */}
                  {item.couponCode && (
                    <div className="bg-amber-50 dark:bg-amber-950/40 border border-dashed border-amber-300 dark:border-amber-800 rounded-xl p-2 flex items-center justify-between text-xs mb-3">
                      <div className="flex items-center gap-1 text-amber-900 dark:text-amber-200">
                        <Tag className="w-3 h-3 text-amber-600" />
                        <span className="text-[10px]">كود الخصم:</span>
                        <strong className="font-mono bg-white dark:bg-stone-900 px-1 py-0.5 rounded border border-amber-300 text-[11px]">
                          {item.couponCode}
                        </strong>
                      </div>
                      <button
                        onClick={() => handleCopy(item.id, item.couponCode)}
                        className="text-[10px] text-amber-700 dark:text-amber-300 font-bold flex items-center gap-1"
                      >
                        {copiedId === item.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedId === item.id ? "تم" : "نسخ"}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-4 pt-0 space-y-2">
                <button
                  onClick={() => handleOpenOrder(item)}
                  className="w-full flex items-center justify-center gap-1.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 text-white font-bold py-2.5 px-3 rounded-xl shadow-md text-xs transition-all"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>طلب فوري بالخصم (توصيل للباب)</span>
                </button>

                <a
                  href={`/api/redirect/${item.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-1 bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 font-semibold py-2 px-3 rounded-xl text-[11px] transition-all"
                >
                  <span>شراء فوري عبر مستودع الشحن بالضمان</span>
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
