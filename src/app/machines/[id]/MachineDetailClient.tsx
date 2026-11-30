"use client";

import { useState } from "react";
import Link from "next/link";
import { CoffeeMachine } from "@/data/coffeeData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OrderModal, { OrderableItem } from "@/components/OrderModal";
import {
  Star,
  ShieldCheck,
  Tag,
  ShoppingCart,
  MessageCircle,
  ArrowRight,
  Flame,
  Layers,
  Zap,
  Check,
  Copy,
  Sparkles,
  Package,
  Droplets,
  Truck,
  RotateCcw,
} from "lucide-react";

interface MachineDetailClientProps {
  machine: CoffeeMachine;
}

export default function MachineDetailClient({ machine }: MachineDetailClientProps) {
  const [activeImage, setActiveImage] = useState(machine.image);
  const [copied, setCopied] = useState(false);
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [orderItem, setOrderItem] = useState<OrderableItem | null>(null);

  const galleryImages = machine.gallery && machine.gallery.length > 0
    ? machine.gallery
    : [machine.image];

  const savings = machine.originalPrice - machine.discountedPrice;

  const copyCoupon = () => {
    if (machine.couponCode) {
      navigator.clipboard.writeText(machine.couponCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleOpenOrder = () => {
    setOrderItem({
      id: machine.id,
      title: `${machine.arabicName} (${machine.brand})`,
      originalPrice: machine.originalPrice,
      discountedPrice: machine.discountedPrice,
      image: machine.image,
      brand: machine.brand,
      warranty: machine.warranty,
      couponCode: machine.couponCode,
      platform: "متجر ماكينات القهوة الرسمي",
    });
    setIsOrderOpen(true);
  };

  const buildWhatsAppLink = () => {
    const text = encodeURIComponent(
      `مرحباً Coffee | القهوة ☕\nأرغب في الاستفسار وحجز ماكينة: *${machine.arabicName}* (${machine.brand})\nالسعر المعروض: ${machine.discountedPrice.toLocaleString()} ج.م\nالضمان: ${machine.warranty}`
    );
    return `https://wa.me/201093303340?text=${text}`;
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-[#0c0a09] text-stone-900 dark:text-stone-100 flex flex-col justify-between selection:bg-stone-800 selection:text-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-6 flex-wrap">
          <Link href="/" className="hover:text-amber-500 transition-colors">
            الرئيسية
          </Link>
          <span>/</span>
          <Link href="/#machines-store" className="hover:text-amber-500 transition-colors">
            ماكينات القهوة
          </Link>
          <span>/</span>
          <span className="text-stone-800 dark:text-stone-200 font-bold truncate">
            {machine.arabicName}
          </span>
        </div>

        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/#machines-store"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-600 dark:text-stone-300 hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة لجميع ماكينات القهوة</span>
          </Link>
        </div>

        {/* Product Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Image Gallery (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Main Stage Image */}
            <div className="relative aspect-4/3 w-full rounded-3xl overflow-hidden bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-xl group">
              <img
                src={activeImage}
                alt={machine.arabicName}
                className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40 pointer-events-none" />

              {/* Discount & Badge */}
              <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
                {machine.badge && (
                  <span className="bg-amber-600 text-white font-bold text-xs px-3 py-1.5 rounded-full shadow-lg">
                    {machine.badge}
                  </span>
                )}
                <span className="bg-rose-600 text-white font-black text-xs px-3 py-1.5 rounded-full shadow-lg">
                  خصم {machine.discountPercentage}%
                </span>
              </div>

              {/* Brand Tag */}
              <div className="absolute top-4 left-4 z-10">
                <span className="bg-stone-900/90 backdrop-blur-md text-amber-400 text-xs font-bold px-3 py-1.5 rounded-xl border border-stone-700 shadow-sm">
                  {machine.brand}
                </span>
              </div>
            </div>

            {/* Gallery Thumbnails */}
            {galleryImages.length > 1 && (
              <div className="bg-white dark:bg-stone-900/80 p-4 rounded-2xl border border-stone-200 dark:border-stone-800">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-stone-700 dark:text-stone-300 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    معرض صور الماكينة الحقيقية ({galleryImages.length} صور)
                  </span>
                  <span className="text-[11px] text-stone-400">اضغط على أي صورة لعرضها بالحجم الكامل</span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
                  {galleryImages.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(imgUrl)}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        activeImage === imgUrl
                          ? "border-amber-500 ring-2 ring-amber-500/40 scale-105 shadow-md"
                          : "border-stone-200 dark:border-stone-800 opacity-70 hover:opacity-100 hover:border-stone-400"
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`لقطة ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Trust Highlights */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3.5 rounded-2xl text-center">
                <ShieldCheck className="w-5 h-5 text-amber-500 mx-auto mb-1.5" />
                <p className="text-xs font-bold">{machine.warranty}</p>
                <p className="text-[10px] text-stone-400 mt-0.5">ضمان وكيل رسمي</p>
              </div>
              <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3.5 rounded-2xl text-center">
                <Truck className="w-5 h-5 text-amber-500 mx-auto mb-1.5" />
                <p className="text-xs font-bold">شحن سريع ومؤمّن</p>
                <p className="text-[10px] text-stone-400 mt-0.5">فحص المنتج عند الاستلام</p>
              </div>
              <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-3.5 rounded-2xl text-center">
                <RotateCcw className="w-5 h-5 text-amber-500 mx-auto mb-1.5" />
                <p className="text-xs font-bold">إرجاع واستبدال</p>
                <p className="text-[10px] text-stone-400 mt-0.5">خلال 14 يوماً وفق الشروط</p>
              </div>
            </div>
          </div>

          {/* Right Column: Pricing & Purchase (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              {/* Product Title */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg">
                    {machine.brand}
                  </span>
                  <span className="text-xs text-stone-400">الفئة: {machine.type}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white leading-tight">
                  {machine.arabicName}
                </h1>
                <p className="text-xs text-stone-400 mt-1 font-mono">{machine.name}</p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 pb-4 border-b border-stone-100 dark:border-stone-800">
                <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                  <span>{machine.rating}</span>
                </div>
                <span className="text-xs text-stone-400">
                  ({machine.reviewsCount.toLocaleString()} تقييم من مشترين موثقين)
                </span>
                <span className="mr-auto inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                  <Check className="w-3.5 h-3.5" /> متوفر بالمخزن
                </span>
              </div>

              {/* Price Box */}
              <div className="bg-stone-50 dark:bg-stone-950/80 p-5 rounded-2xl border border-stone-200 dark:border-stone-800 space-y-2">
                <div className="text-xs text-stone-500 dark:text-stone-400 font-semibold">
                  السعر الخاص التنافسي:
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl sm:text-4xl font-black text-emerald-600 dark:text-emerald-400 tracking-tight">
                    {machine.discountedPrice.toLocaleString()} <span className="text-sm font-bold">ج.م</span>
                  </span>
                  <span className="text-sm text-stone-400 line-through">
                    {machine.originalPrice.toLocaleString()} ج.م
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-rose-600 dark:text-rose-400 font-bold">
                    وفرت: {savings.toLocaleString()} ج.م ({machine.discountPercentage}%)
                  </span>
                  <span className="text-stone-400 font-medium">شامل ضريبة القيمة المضافة</span>
                </div>
              </div>

              {/* Coupon Row */}
              {machine.couponCode && (
                <div className="bg-amber-50 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-amber-700 dark:text-amber-400 font-bold flex items-center gap-1">
                      <Tag className="w-3.5 h-3.5" /> كود خصم حصري مطبق:
                    </div>
                    <strong className="font-mono text-base font-black text-amber-900 dark:text-amber-200">
                      {machine.couponCode}
                    </strong>
                  </div>
                  <button
                    onClick={copyCoupon}
                    className="text-xs bg-amber-600 hover:bg-amber-700 text-white font-bold py-1.5 px-3 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? "تم النسخ" : "نسخ الكوبون"}</span>
                  </button>
                </div>
              )}

              {/* CTA Buttons */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleOpenOrder}
                  className="w-full bg-stone-900 hover:bg-black dark:bg-white dark:hover:bg-stone-100 text-white dark:text-stone-950 font-black py-4 px-6 rounded-2xl shadow-xl transition-all duration-200 flex items-center justify-center gap-2.5 text-sm sm:text-base cursor-pointer"
                >
                  <ShoppingCart className="w-5 h-5 text-amber-400 dark:text-amber-600" />
                  <span>حجز وشراء الآن (دفع عند الاستلام أو Instapay)</span>
                </button>

                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 text-xs sm:text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>طلب مباشر عبر الواتساب (محادثة باريستا فوري)</span>
                </a>
              </div>

              {/* Quick Specs Highlights */}
              <div className="pt-4 border-t border-stone-100 dark:border-stone-800 space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-stone-400 flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-amber-500" /> قوة الضغط
                  </span>
                  <span className="font-bold text-stone-800 dark:text-stone-200">{machine.pumpPressure}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-stone-400 flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-amber-500" /> نظام التسخين
                  </span>
                  <span className="font-bold text-stone-800 dark:text-stone-200">{machine.heatingSystem}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-stone-400 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-amber-500" /> مقاس البورتافلتر
                  </span>
                  <span className="font-bold text-stone-800 dark:text-stone-200">{machine.portafilterSize}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-stone-400 flex items-center gap-1.5">
                    <Droplets className="w-4 h-4 text-amber-500" /> سعة خزان الماء
                  </span>
                  <span className="font-bold text-stone-800 dark:text-stone-200">{machine.waterTankCapacity}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Tabs / Full Specifications Section */}
        <div className="mt-12 space-y-8">
          {/* Features Grid */}
          <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl p-6 sm:p-10 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-black mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <span>أبرز مميزات {machine.arabicName}</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {machine.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="bg-stone-50 dark:bg-stone-950/60 p-4 rounded-2xl border border-stone-100 dark:border-stone-800 flex items-start gap-3"
                >
                  <div className="w-6 h-6 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Pros, Cons, and Box Contents */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Box Includes */}
            <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl p-6 sm:p-8 shadow-sm">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-stone-900 dark:text-white">
                <Package className="w-5 h-5 text-amber-500" />
                <span>محتويات العلبة الأصلية</span>
              </h3>
              <ul className="space-y-2.5">
                {machine.boxIncludes.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-stone-600 dark:text-stone-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pros & Cons */}
            <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <h3 className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mb-3 flex items-center gap-1.5">
                  <Check className="w-4 h-4" /> نقاط القوة (المميزات)
                </h3>
                <ul className="space-y-2 text-xs text-stone-600 dark:text-stone-300">
                  {machine.pros.map((pro, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-500 font-bold shrink-0">✓</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {machine.cons && machine.cons.length > 0 && (
                <div className="pt-4 border-t border-stone-100 dark:border-stone-800">
                  <h3 className="text-sm font-bold text-stone-400 mb-2">
                    أمور يجب مراعاتها قبل الشراء:
                  </h3>
                  <ul className="space-y-1.5 text-xs text-stone-500">
                    {machine.cons.map((con, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-amber-500 shrink-0">•</span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* Order Modal */}
      <OrderModal
        item={orderItem}
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
      />
    </div>
  );
}
