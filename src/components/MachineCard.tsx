"use client";

import { useState } from "react";
import { CoffeeMachine } from "@/data/coffeeData";
import { 
  Star, Check, ShoppingCart, Tag, Eye, ArrowLeftRight, 
  ShieldCheck, Copy, Sparkles, Flame, Gauge, Layers 
} from "lucide-react";

interface MachineCardProps {
  machine: CoffeeMachine;
  onOpenDetails: (machine: CoffeeMachine) => void;
  onOpenOrder: (machine: CoffeeMachine) => void;
  onToggleCompare: (machine: CoffeeMachine) => void;
  isCompared: boolean;
}

export default function MachineCard({
  machine,
  onOpenDetails,
  onOpenOrder,
  onToggleCompare,
  isCompared,
}: MachineCardProps) {
  const [copied, setCopied] = useState(false);

  const copyCoupon = () => {
    if (machine.couponCode) {
      navigator.clipboard.writeText(machine.couponCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const savings = machine.originalPrice - machine.discountedPrice;

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
      <div>
        {/* Machine Image & Badges */}
        <div className="relative h-60 overflow-hidden bg-stone-100 dark:bg-stone-800">
          <img
            src={machine.image}
            alt={machine.arabicName}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />

          {/* Badges */}
          <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end">
            {machine.badge && (
              <span className="bg-amber-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-md backdrop-blur-md">
                {machine.badge}
              </span>
            )}
            <span className="bg-rose-600 text-white text-[11px] font-black px-2 py-0.5 rounded-lg shadow-md">
              خصم {machine.discountPercentage}%
            </span>
          </div>

          {/* Brand Tag */}
          <div className="absolute top-3 left-3">
            <span className="bg-stone-900/85 backdrop-blur-md text-amber-300 border border-amber-500/30 text-xs font-bold px-2.5 py-1 rounded-lg">
              {machine.brand}
            </span>
          </div>

          {/* Compare toggle button */}
          <button
            onClick={() => onToggleCompare(machine)}
            className={`absolute bottom-3 left-3 p-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md backdrop-blur-md ${
              isCompared
                ? "bg-amber-500 text-stone-950"
                : "bg-stone-900/80 text-white hover:bg-stone-900"
            }`}
            title="إضافة للمقارنة جنباً إلى جنب"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span className="text-[11px]">{isCompared ? "مضافة للمقارنة" : "قارن"}</span>
          </button>

          {/* Title on image */}
          <div className="absolute bottom-3 right-3 left-28 text-white">
            <h3 className="text-base font-extrabold line-clamp-1 drop-shadow-sm">
              {machine.arabicName}
            </h3>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5">
          {/* Rating and Type */}
          <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 mb-3 pb-2.5 border-b border-stone-100 dark:border-stone-800">
            <div className="flex items-center gap-1 text-amber-500 font-bold">
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span>{machine.rating}</span>
              <span className="text-stone-400 font-normal">({machine.reviewsCount.toLocaleString()})</span>
            </div>
            <span className="bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 px-2 py-0.5 rounded-md font-semibold text-[11px]">
              {machine.type}
            </span>
          </div>

          {/* Price Section */}
          <div className="mb-4">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                {machine.discountedPrice.toLocaleString()} ج.م
              </span>
              <span className="text-xs text-stone-400 line-through">
                {machine.originalPrice.toLocaleString()} ج.م
              </span>
            </div>
            <div className="flex items-center justify-between mt-1 text-[11px]">
              <span className="text-rose-600 dark:text-rose-400 font-bold">
                وفرت: {savings.toLocaleString()} ج.م
              </span>
              <span className="text-stone-500 dark:text-stone-400 flex items-center gap-1 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                {machine.warranty}
              </span>
            </div>
          </div>

          {/* Key Specs Pills */}
          <div className="grid grid-cols-2 gap-2 mb-4 text-[11px]">
            <div className="bg-stone-50 dark:bg-stone-800/50 p-2 rounded-xl flex items-center gap-1.5 truncate">
              <Flame className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span className="truncate text-stone-700 dark:text-stone-300">{machine.pumpPressure}</span>
            </div>
            <div className="bg-stone-50 dark:bg-stone-800/50 p-2 rounded-xl flex items-center gap-1.5 truncate">
              <Layers className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span className="truncate text-stone-700 dark:text-stone-300">{machine.portafilterSize}</span>
            </div>
          </div>

          {/* Coupon Code Row */}
          {machine.couponCode && (
            <div className="bg-amber-50 dark:bg-amber-950/40 border border-dashed border-amber-300 dark:border-amber-800 rounded-xl p-2.5 flex items-center justify-between text-xs mb-4">
              <div className="flex items-center gap-1.5 text-amber-900 dark:text-amber-200">
                <Tag className="w-3.5 h-3.5 text-amber-600" />
                <span className="text-[11px]">كوبون خصم:</span>
                <strong className="font-mono bg-white dark:bg-stone-900 px-1.5 py-0.5 rounded border border-amber-300 text-xs">
                  {machine.couponCode}
                </strong>
              </div>
              <button
                onClick={copyCoupon}
                className="text-[11px] text-amber-700 dark:text-amber-300 hover:text-amber-900 font-bold flex items-center gap-1"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? "تم النسخ" : "نسخ"}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-5 pt-0 space-y-2">
        {/* زر الطلب الفوري المباشر */}
        <button
          onClick={() => onOpenOrder(machine)}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold py-3 px-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 text-xs"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>طلب وشراء فوري بالسعر المخفض</span>
        </button>

        {/* زر المواصفات والتفاصيل الكاملة */}
        <button
          onClick={() => onOpenDetails(machine)}
          className="w-full flex items-center justify-center gap-1.5 bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 font-semibold py-2.5 px-3 rounded-xl transition-all text-xs"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>عرض المواصفات والمميزات بالتفصيل</span>
        </button>
      </div>
    </div>
  );
}
