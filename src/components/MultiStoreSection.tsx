"use client";

import { useState } from "react";
import { STORE_PRODUCTS, ProductItem } from "@/data/storeCatalog";
import ProductCard from "@/components/ProductCard";
import OrderModal from "@/components/OrderModal";
import { Coffee, Sparkles, Shirt, Search, Filter } from "lucide-react";

export default function MultiStoreSection() {
  const [activeTab, setActiveTab] = useState<"all" | "coffee" | "fashion">("all");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleOpenOrder = (prod: ProductItem) => {
    setSelectedProduct(prod);
    setIsOrderModalOpen(true);
  };

  const filteredProducts = STORE_PRODUCTS.filter((item) => {
    const matchesTab = activeTab === "all" || item.category === activeTab;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.subCategory.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <section id="mega-store" className="my-20 scroll-mt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4" />
            <span>متجر الصفقات والخصومات المجمعة (Smart Store Hub)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white">
            مستلزمات القهوة & أحدث تنسيقات الموضة والأزياء
          </h2>
          <p className="text-stone-500 text-sm mt-1">
            أكبر نسب خصم وكوبونات توفير من (أمازون، نون، وشي إن) مع إمكانية الحجز المباشر بالخصم
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1.5 bg-stone-100 dark:bg-stone-800/80 p-1 rounded-2xl border border-stone-200 dark:border-stone-700/60 self-start md:self-auto">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === "all"
                ? "bg-stone-900 text-white dark:bg-amber-600 shadow-md"
                : "text-stone-600 dark:text-stone-400 hover:text-stone-900"
            }`}
          >
            جميع الصفقات
          </button>
          <button
            onClick={() => setActiveTab("coffee")}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === "coffee"
                ? "bg-amber-700 text-white shadow-md"
                : "text-stone-600 dark:text-stone-400 hover:text-stone-900"
            }`}
          >
            <Coffee className="w-3.5 h-3.5" />
            <span>متجر القهوة ومعداتها</span>
          </button>
          <button
            onClick={() => setActiveTab("fashion")}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === "fashion"
                ? "bg-rose-700 text-white shadow-md"
                : "text-stone-600 dark:text-stone-400 hover:text-stone-900"
            }`}
          >
            <Shirt className="w-3.5 h-3.5" />
            <span>متجر الملابس والأوتفيت</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-stone-100/70 dark:bg-stone-800/40 p-3 rounded-2xl border border-stone-200/80 dark:border-stone-800 mb-8 flex items-center gap-3">
        <Search className="w-4 h-4 text-stone-400 shrink-0 mr-1" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="ابحث عن ماكينة، مطحنة، عباية، بليزر، فستان، أو ماركة محددة..."
          className="w-full bg-transparent text-xs text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="text-xs text-stone-400 hover:text-stone-600 px-2"
          >
            مسح
          </button>
        )}
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800">
          <p className="text-sm font-semibold text-stone-600 dark:text-stone-400">لا توجد منتجات مطابقة لبحثك</p>
          <p className="text-xs text-stone-400 mt-1">جرب كلمات بحث أخرى أو اختر تبويباً مختلفاً</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenOrderModal={handleOpenOrder}
            />
          ))}
        </div>
      )}

      {/* Order & Lead Modal */}
      <OrderModal
        product={selectedProduct}
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
      />
    </section>
  );
}
