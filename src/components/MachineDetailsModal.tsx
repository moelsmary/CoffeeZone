"use client";

import { useState } from "react";
import { CoffeeMachine } from "@/data/coffeeData";
import { 
  X, Check, AlertCircle, ShieldCheck, Tag, ShoppingCart, 
  ExternalLink, Copy, Gauge, Zap, Flame, Award, Package, 
  Droplets, Layers, Sparkles 
} from "lucide-react";

interface MachineDetailsModalProps {
  machine: CoffeeMachine | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenOrder: (machine: CoffeeMachine) => void;
}

export default function MachineDetailsModal({
  machine,
  isOpen,
  onClose,
  onOpenOrder,
}: MachineDetailsModalProps) {
  const [copied, setCopied] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  if (!isOpen || !machine) return null;

  const activeImage = selectedImage || machine.image;

  const handleCopyCoupon = () => {
    if (machine.couponCode) {
      navigator.clipboard.writeText(machine.couponCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const savings = machine.originalPrice - machine.discountedPrice;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative text-stone-900 dark:text-stone-100">
        {/* Close Button */}
        <button
          onClick={() => {
            setSelectedImage(null);
            onClose();
          }}
          className="absolute top-4 left-4 z-20 p-2.5 rounded-full bg-stone-900/60 hover:bg-stone-900 text-white transition-colors backdrop-blur-sm"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Header with Product Image */}
        <div className="relative h-64 sm:h-80 overflow-hidden bg-stone-950">
          <img
            src={activeImage}
            alt={machine.arabicName}
            className="w-full h-full object-cover opacity-90 transition-all duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />

          {/* Badges */}
          <div className="absolute top-4 right-4 flex flex-wrap gap-2 z-10">
            <span className="bg-amber-600 text-white font-bold text-xs px-3.5 py-1.5 rounded-full shadow-lg">
              {machine.badge || "ماكينة ممتازة"}
            </span>
            <span className="bg-rose-600 text-white font-black text-xs px-3 py-1.5 rounded-full shadow-lg">
              وفر {savings.toLocaleString()} ج.م ({machine.discountPercentage}%)
            </span>
          </div>

          {/* Title & Brand Over Image */}
          <div className="absolute bottom-5 right-5 left-5 text-white z-10">
            <div className="inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold text-amber-300 mb-2">
              براند معتمد: {machine.brand}
            </div>
            <h2 className="text-xl sm:text-3xl font-black text-white leading-tight">
              {machine.arabicName}
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 mt-1 line-clamp-1">
              {machine.name} • الفئة: {machine.type}
            </p>
          </div>
        </div>

        {/* Gallery Thumbnails if available */}
        {machine.gallery && machine.gallery.length > 0 && (
          <div className="bg-stone-950 px-5 py-3 border-b border-stone-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-stone-300 font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                معرض صور الماكينة الحقيقية ({machine.gallery.length} صور متوفرة)
              </span>
              <span className="text-[10px] text-stone-400">اضغط على أي صورة لتكبيرها وعرضها</span>
            </div>
            <div className="flex items-center gap-2.5 overflow-x-auto pb-1.5 scrollbar-thin">
              {machine.gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    activeImage === imgUrl ? "border-amber-500 scale-105 shadow-lg ring-2 ring-amber-500/30" : "border-stone-800 opacity-60 hover:opacity-100 hover:border-stone-600"
                  }`}
                >
                  <img src={imgUrl} alt={`صورة ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Modal Body Content */}
        <div className="p-5 sm:p-8 space-y-6">
          {/* Price & Coupon Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/60">
            <div>
              <div className="text-xs text-stone-500 dark:text-stone-400 font-medium">سعر المتجر التنافسي:</div>
              <div className="flex items-baseline gap-2.5 mt-0.5">
                <span className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400">
                  {machine.discountedPrice.toLocaleString()} ج.م
                </span>
                <span className="text-sm text-stone-400 line-through">
                  {machine.originalPrice.toLocaleString()} ج.م
                </span>
              </div>
              <p className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold mt-0.5 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                {machine.warranty}
              </p>
            </div>

            {/* Coupon Box */}
            {machine.couponCode && (
              <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-xl px-4 py-2.5 self-start sm:self-auto">
                <Tag className="w-4 h-4 text-amber-500" />
                <div>
                  <div className="text-[10px] text-stone-500 dark:text-stone-400">كوبون خصم إضافي:</div>
                  <div className="font-mono font-bold text-amber-700 dark:text-amber-300 text-sm">
                    {machine.couponCode}
                  </div>
                </div>
                <button
                  onClick={handleCopyCoupon}
                  className="mr-2 text-xs bg-amber-600 hover:bg-amber-500 text-white font-bold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "تم النسخ" : "نسخ"}</span>
                </button>
              </div>
            )}
          </div>

          {/* Technical Specs Grid */}
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-stone-900 dark:text-white mb-3 flex items-center gap-2">
              <Gauge className="w-4 h-4 text-amber-600" />
              المواصفات الفنية والهندسية الكاملة
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-800/40 border border-stone-100 dark:border-stone-800 flex items-start gap-2.5">
                <Flame className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-stone-700 dark:text-stone-300">قوة الضغط والمضخة:</span>
                  <span className="text-stone-600 dark:text-stone-400">{machine.pumpPressure}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-800/40 border border-stone-100 dark:border-stone-800 flex items-start gap-2.5">
                <Zap className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-stone-700 dark:text-stone-300">نظام التسخين:</span>
                  <span className="text-stone-600 dark:text-stone-400">{machine.heatingSystem}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-800/40 border border-stone-100 dark:border-stone-800 flex items-start gap-2.5">
                <Layers className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-stone-700 dark:text-stone-300">مقاس البورتافلتر:</span>
                  <span className="text-stone-600 dark:text-stone-400">{machine.portafilterSize}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-800/40 border border-stone-100 dark:border-stone-800 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-stone-700 dark:text-stone-300">مطحنة البن:</span>
                  <span className="text-stone-600 dark:text-stone-400">{machine.grinder}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-800/40 border border-stone-100 dark:border-stone-800 flex items-start gap-2.5">
                <Droplets className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-stone-700 dark:text-stone-300">سعة خزان الماء:</span>
                  <span className="text-stone-600 dark:text-stone-400">{machine.waterTankCapacity}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-800/40 border border-stone-100 dark:border-stone-800 flex items-start gap-2.5">
                <Award className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-stone-700 dark:text-stone-300">القدرة الكهربائية:</span>
                  <span className="text-stone-600 dark:text-stone-400">{machine.powerWatt}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pros & Cons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/40 space-y-2">
              <h4 className="font-bold text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600" />
                أبرز المميزات ونقاط القوة:
              </h4>
              <ul className="space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
                {machine.pros.map((pro, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/40 space-y-2">
              <h4 className="font-bold text-amber-800 dark:text-amber-300 text-xs flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                نقاط يجب الانتباه لها:
              </h4>
              <ul className="space-y-1.5 text-xs text-stone-700 dark:text-stone-300">
                {machine.cons.map((con, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-amber-600 font-bold">•</span>
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Box Contents */}
          <div className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-800/30 border border-stone-200 dark:border-stone-800">
            <h4 className="font-bold text-stone-800 dark:text-stone-200 text-xs flex items-center gap-1.5 mb-2">
              <Package className="w-4 h-4 text-amber-600" />
              محتويات الكرتونة والملحقات المرفقة:
            </h4>
            <div className="flex flex-wrap gap-2">
              {machine.boxIncludes.map((item, idx) => (
                <span
                  key={idx}
                  className="bg-white dark:bg-stone-800 px-3 py-1 rounded-lg border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 text-xs"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            <button
              onClick={() => {
                onClose();
                onOpenOrder(machine);
              }}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 via-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-extrabold py-4 px-6 rounded-2xl shadow-xl shadow-amber-900/30 text-sm sm:text-base transition-all"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>طلب فوري بالسعر المخفض (تسجيل وتوصيل للباب)</span>
            </button>

            <a
              href={`/api/redirect/${machine.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 font-bold py-3 px-6 rounded-2xl transition-all text-xs"
            >
              <span>طلب مباشر وفوري عبر مستودع الشحن المعتمد مع تفعيل كود الخصم</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
