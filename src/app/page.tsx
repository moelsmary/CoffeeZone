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
import AdBanner from "@/components/AdBanner";
import MultiStoreSection from "@/components/MultiStoreSection";
import AiStylistTool from "@/components/AiStylistTool";
import AdminOrdersView from "@/components/AdminOrdersView";
import { COFFEE_BEANS, BREWING_METHODS, CoffeeMachine } from "@/data/coffeeData";
import { Sparkles, ShoppingBag, Coffee, ArrowDown, Award, Gauge, ShieldCheck, Zap, Gift, GlassWater, HelpCircle } from "lucide-react";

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
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 selection:bg-amber-500 selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-24 bg-gradient-to-b from-stone-900 via-stone-900 to-stone-950 text-white">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:18px_18px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            الاستور الأول لماكينات وأكواب القهوة المتخصصة وباقات التوفير
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight max-w-4xl mx-auto mb-6">
            دليلك لشراء أفضل ماكينات القهوة <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-yellow-500">
              والفناجين الفاخرة بأعلى مواصفات وأقوى خصومات
            </span>
          </h1>

          <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
            مواصفات هندسية دقيقة لقوة الضغط، السخان، والمطحنة لأشهر الماركات العالمية، مع بوتيك الفناجين والكاسات الزجاجية العازلة وباقات ركن القهوة الشاملة وضمان الوكيل المعتمد.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#machines-store"
              className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-extrabold px-6 py-3.5 rounded-2xl shadow-xl shadow-amber-900/50 transition-all flex items-center gap-2 text-xs sm:text-sm"
            >
              <Gauge className="w-4 h-4" />
              تصفح استور ماكينات القهوة
            </a>

            <a
              href="#drinkware"
              className="bg-stone-800/90 hover:bg-stone-800 text-amber-300 font-bold px-5 py-3.5 rounded-2xl border border-amber-500/30 transition-all flex items-center gap-2 text-xs sm:text-sm"
            >
              <GlassWater className="w-4 h-4 text-amber-400" />
              فناجين ومجات فاخرة
            </a>

            <a
              href="#bundles"
              className="bg-gradient-to-r from-rose-700 to-rose-800 hover:from-rose-600 text-white font-bold px-5 py-3.5 rounded-2xl shadow-lg shadow-rose-950/40 transition-all flex items-center gap-2 text-xs sm:text-sm"
            >
              <Gift className="w-4 h-4" />
              باقات ركن القهوة الشاملة
            </a>

            <button
              onClick={() => setIsQuizOpen(true)}
              className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-extrabold px-5 py-3.5 rounded-2xl border border-amber-400/40 transition-all flex items-center gap-2 text-xs sm:text-sm backdrop-blur-md"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              🎯 اختبر ذوقك: ماكينتك وكوبك المثالي (كويز 30 ثانية)
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14 max-w-4xl mx-auto text-center border-t border-stone-800/80 pt-8 text-xs">
            <div className="p-3 rounded-2xl bg-stone-800/40 border border-stone-800">
              <p className="text-2xl font-black text-amber-400">100%</p>
              <p className="text-stone-300 font-semibold mt-1">ماركات عالمية أصلية</p>
              <p className="text-[10px] text-stone-500">ديلونجي، بريفيل، فيليبس، جاجيا</p>
            </div>
            <div className="p-3 rounded-2xl bg-stone-800/40 border border-stone-800">
              <p className="text-2xl font-black text-emerald-400">وفر حتى 30%</p>
              <p className="text-stone-300 font-semibold mt-1">أسعار تنافسية وكوبونات</p>
              <p className="text-[10px] text-stone-500">توفير مباشر مع كل طلب</p>
            </div>
            <div className="p-3 rounded-2xl bg-stone-800/40 border border-stone-800">
              <p className="text-2xl font-black text-amber-400">سنتان</p>
              <p className="text-stone-300 font-semibold mt-1">ضمان معتمد وصيانة</p>
              <p className="text-[10px] text-stone-500">من الوكيل الرسمي المباشر</p>
            </div>
            <div className="p-3 rounded-2xl bg-stone-800/40 border border-stone-800">
              <p className="text-2xl font-black text-emerald-400">توصيل للباب</p>
              <p className="text-stone-300 font-semibold mt-1">دفع عند الاستلام</p>
              <p className="text-[10px] text-stone-500">تغليف آمن ومقاوم للكسر</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Flagship Section 1: Coffee Machines Store */}
        <MachinesStoreSection />

        {/* Section 2: Luxury Drinkware Boutique (Cups & Mugs) */}
        <DrinkwareSection />

        {/* Section 3: All-In-One Coffee Corner Bundles */}
        <BundlesSection />

        {/* AdSense Unit #1 (Top Leaderboard) */}
        <AdBanner slotId="top-home-leaderboard" label="إعلان علوي رئيسي" />

        {/* Section 4: Interactive Brew Calculator */}
        <section id="calculator" className="my-16 scroll-mt-20">
          <BrewCalculator />
        </section>

        {/* Section 5: Coffee Beans & Origins */}
        <section id="beans" className="my-20 scroll-mt-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Coffee className="w-4 h-4" />
              المحاصيل والإيحاءات
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white">
              أشهر أنواع ومحاصيل حبوب البن المختص
            </h2>
            <p className="text-stone-500 text-sm mt-1">
              تعرف على الفروق الجوهرية في الطعم، نسبة الحموضة، ودرجة التحميص المناسبة لماكينتك وذوقك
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
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white">
              طرق تحضير القهوة الاحترافية خطوة بخطوة
            </h2>
            <p className="text-stone-500 text-sm mt-1">
              أسرار التحضير بالدرجات، الوقت، ونسب الماء المعتمدة لدى جمعية القهوة المختصة (SCA)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BREWING_METHODS.map((method) => (
              <BrewMethodCard key={method.id} method={method} />
            ))}
          </div>
        </section>

        {/* AdSense Unit #2 (Middle Banner) */}
        <AdBanner slotId="mid-content-rectangle" label="إعلان وسطي متجاوب" />

        {/* Section 7: Mega Multi Store for Coffee Accessories & Deals */}
        <MultiStoreSection />

        {/* Section 8: AI Stylist Tool */}
        <AiStylistTool />

        {/* Section 9: Admin CRM for Captured Orders */}
        <section id="admin-crm" className="my-20 scroll-mt-20">
          <AdminOrdersView />
        </section>

        {/* AdSense Unit #3 (Bottom Banner) */}
        <AdBanner slotId="bottom-content-footer" label="إعلان قبل نهاية الصفحة" />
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
