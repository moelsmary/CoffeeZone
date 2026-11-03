"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MachinesStoreSection from "@/components/MachinesStoreSection";
import DrinkwareSection from "@/components/DrinkwareSection";
import BundlesSection from "@/components/BundlesSection";
import CoffeeQuizModal from "@/components/CoffeeQuizModal";
import BaristaChatWidget from "@/components/BaristaChatWidget";
import OrderModal, { OrderableItem } from "@/components/OrderModal";
import BrewCalculator from "@/components/BrewCalculator";
import BeanCard from "@/components/BeanCard";
import BrewMethodCard from "@/components/BrewMethodCard";
import AdminOrdersView from "@/components/AdminOrdersView";
import { COFFEE_BEANS, BREWING_METHODS, CoffeeMachine } from "@/data/coffeeData";
import { Gauge, ShieldCheck, GlassWater, Gift, Coffee, ArrowDown } from "lucide-react";

export default function Home() {
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [orderItem, setOrderItem] = useState<OrderableItem | null>(null);
  const [isOrderOpen, setIsOrderOpen] = useState(false);

  const handleOpenOrderFromQuiz = (machine: CoffeeMachine) => {
    setOrderItem({
      id: machine.id,
      title: `${machine.arabicName} (${machine.brand})`,
      originalPrice: machine.originalPrice,
      discountedPrice: machine.discountedPrice,
      image: machine.image,
      brand: machine.brand,
      warranty: machine.warranty,
      couponCode: "QUIZBARISTA",
      platform: "ترشيح كويز باريستا الذكي",
    });
    setIsOrderOpen(true);
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-[#0c0a09] text-stone-900 dark:text-stone-100 selection:bg-stone-800 selection:text-white">
      <Navbar />

      {/* Hero Section: Luxury Minimalist Coffee Boutique */}
      <section className="relative overflow-hidden py-16 md:py-24 bg-stone-950 text-white border-b border-stone-800/60">
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-stone-900 border border-stone-800 text-stone-400 text-xs font-semibold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <span>بوتيك ماكينات وأدوات القهوة المختصة</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight max-w-4xl mx-auto mb-6 text-stone-100">
            أفضل ماكينات القهوة، <br />
            <span className="text-stone-300 font-serif italic">والفناجين الفاخرة بأعلى معايير الجودة</span>
          </h1>

          <p className="text-stone-400 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed font-light">
            مواصفات دقيقة لقوة الضغط والسخانات والمطاحن لأشهر الماركات العالمية، مع تشكيلة من أرقى الفناجين الزجاجية والخزف وباقات ركن القهوة الشاملة بضمان معتمد.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#machines-store"
              className="bg-white hover:bg-stone-100 text-stone-950 font-bold px-6 py-3 rounded-xl transition-all shadow-sm flex items-center gap-2 text-xs sm:text-sm"
            >
              <Gauge className="w-4 h-4 text-stone-700" />
              <span>تصفح الماكينات</span>
            </a>

            <a
              href="#drinkware"
              className="bg-stone-900 hover:bg-stone-800 text-stone-200 font-semibold px-5 py-3 rounded-xl border border-stone-800 transition-all flex items-center gap-2 text-xs sm:text-sm"
            >
              <GlassWater className="w-4 h-4 text-stone-400" />
              <span>الأكواب والفناجين</span>
            </a>

            <a
              href="#bundles"
              className="bg-stone-900 hover:bg-stone-800 text-stone-200 font-semibold px-5 py-3 rounded-xl border border-stone-800 transition-all flex items-center gap-2 text-xs sm:text-sm"
            >
              <Gift className="w-4 h-4 text-stone-400" />
              <span>باقات ركن القهوة</span>
            </a>

            <button
              onClick={() => setIsQuizOpen(true)}
              className="bg-transparent hover:bg-stone-900 text-amber-400 font-semibold px-4 py-3 rounded-xl border border-amber-500/30 transition-all text-xs sm:text-sm cursor-pointer"
            >
              <span>🎯 اختبار اختيار الماكينة (كويز)</span>
            </button>
          </div>

          {/* Minimalist Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-12 max-w-3xl mx-auto text-center border-t border-stone-900 pt-8 text-xs">
            <div className="p-3 rounded-xl bg-stone-900/60 border border-stone-800/80">
              <p className="text-xl font-bold text-stone-200">100%</p>
              <p className="text-stone-400 font-medium mt-0.5">ماركات أصلية معتمدة</p>
            </div>
            <div className="p-3 rounded-xl bg-stone-900/60 border border-stone-800/80">
              <p className="text-xl font-bold text-stone-200">سنتان</p>
              <p className="text-stone-400 font-medium mt-0.5">ضمان رسمي معتمد</p>
            </div>
            <div className="p-3 rounded-xl bg-stone-900/60 border border-stone-800/80">
              <p className="text-xl font-bold text-stone-200">توفير حقيقي</p>
              <p className="text-stone-400 font-medium mt-0.5">أسعار تنافسية وكوبونات</p>
            </div>
            <div className="p-3 rounded-xl bg-stone-900/60 border border-stone-800/80">
              <p className="text-xl font-bold text-stone-200">شحن آمن</p>
              <p className="text-stone-400 font-medium mt-0.5">دفع عند الاستلام</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Store Sections */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Section 1: Coffee Machines Store */}
        <MachinesStoreSection />

        {/* Section 2: Luxury Drinkware Boutique (Cups & Mugs) */}
        <DrinkwareSection />

        {/* Section 3: All-In-One Coffee Corner Bundles */}
        <BundlesSection />

        {/* Section 4: Interactive Brew Calculator */}
        <section id="calculator" className="my-20 scroll-mt-20">
          <BrewCalculator />
        </section>

        {/* Section 5: Coffee Beans & Origins */}
        <section id="beans" className="my-20 scroll-mt-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 text-stone-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Coffee className="w-3.5 h-3.5 text-amber-500" />
              <span>المحاصيل والإيحاءات</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white">
              أنواع ومحاصيل حبوب البن المختص
            </h2>
            <p className="text-stone-500 text-xs sm:text-sm mt-1">
              الفروق في الطعم ونسب الاستخلاص ودرجة التحميص المناسبة لكل أداة
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COFFEE_BEANS.map((bean) => (
              <BeanCard key={bean.id} bean={bean} />
            ))}
          </div>
        </section>

        {/* Section 6: Brewing Methods Guides */}
        <section id="methods" className="my-20 scroll-mt-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white">
              طرق تحضير القهوة الاحترافية
            </h2>
            <p className="text-stone-500 text-xs sm:text-sm mt-1">
              أسرار التحضير بالنسب والوقت المعتمد لدى جمعية القهوة المختصة
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BREWING_METHODS.map((method) => (
              <BrewMethodCard key={method.id} method={method} />
            ))}
          </div>
        </section>

        {/* Section 7: Admin CRM for Captured Orders */}
        <section id="admin-crm" className="my-20 scroll-mt-20">
          <AdminOrdersView />
        </section>
      </main>

      {/* Floating Smart Barista Chatbot */}
      <BaristaChatWidget />

      {/* Interactive Coffee Finder Quiz Modal */}
      <CoffeeQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onOpenOrder={handleOpenOrderFromQuiz}
      />

      {/* Order Modal */}
      <OrderModal
        item={orderItem}
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
      />

      <Footer />
    </div>
  );
}
