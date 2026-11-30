"use client";

import { useState } from "react";
import Link from "next/link";
import { CoffeeMachine } from "@/data/coffeeData";
import { 
  Star, Check, ShoppingCart, Tag, Eye, ArrowLeftRight, 
  ShieldCheck, Copy, Flame, Layers 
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
    <div className="bg-white dark:bg-stone-900 border border-stone-200/90 dark:border-stone-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
      <div>
        {/* Machine Image & Clean Minimal Badges */}
        <Link 
          href={`/machines/${machine.id}`}
          className="block relative h-60 overflow-hidden bg-stone-100 dark:bg-stone-800 cursor-pointer"
          title={`اضغط لدخول صفحة ${machine.arabicName} ومعاينة الصور والأسعار`}
        >
          <img
            src={machine.image}
            alt={machine.arabicName}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />

          {/* Hover overlay hint */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="bg-amber-600 text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-xl flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
              <Eye className="w-4 h-4" />
              <span>دخول صفحة الماكينة وعرض الصور</span>
            </span>
          </div>

          {/* Clean Badges */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
            {machine.badge && (
              <span className="bg-stone-900/90 backdrop-blur-md text-amber-400 border border-amber-500/20 text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-sm">
                {machine.badge}
              </span>
            )}
            <span className="bg-stone-900/90 backdrop-blur-md text-stone-200 border border-stone-700 text-[10px] font-bold px-2 py-1 rounded-lg">
              -{machine.discountPercentage}%
            </span>
          </div>

          {/* Brand Tag */}
          <div className="absolute top-3 left-3 z-10">
            <span className="bg-white/90 dark:bg-stone-900/90 backdrop-blur-md text-stone-900 dark:text-stone-200 text-xs font-bold px-2.5 py-1 rounded-lg border border-stone-200 dark:border-stone-800">
              {machine.brand}
            </span>
          </div>

          {/* Compare toggle button */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleCompare(machine);
            }}
            className={`absolute bottom-3 left-3 p-1.5 px-2.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all backdrop-blur-md z-10 ${
              isCompared
                ? "bg-amber-600 text-white"
                : "bg-stone-900/80 text-stone-300 hover:text-white hover:bg-stone-900"
            }`}
          >
            <ArrowLeftRight className="w-3 h-3" />
            <span className="text-[11px]">{isCompared ? "مضافة" : "مقارنة"}</span>
          </button>

          {/* Title on image */}
          <div className="absolute bottom-3 right-3 left-24 text-white z-10">
            <h3 className="text-sm sm:text-base font-extrabold line-clamp-1 drop-shadow-sm group-hover:text-amber-300 transition-colors">
              {machine.arabicName}
            </h3>
          </div>
        </Link>

        {/* Content Body */}
        <div className="p-5">
          {/* Rating and Type */}
          <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 mb-3 pb-2.5 border-b border-stone-100 dark:border-stone-800">
            <div className="flex items-center gap-1 text-amber-500 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>{machine.rating}</span>
              <span className="text-stone-400 font-normal text-[11px]">({machine.reviewsCount.toLocaleString()})</span>
            </div>
            <span className="text-stone-500 dark:text-stone-400 font-medium text-[11px]">
              {machine.type}
            </span>
          </div>

          {/* Price Section */}
          <div className="mb-4">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-stone-900 dark:text-white tracking-tight">
                {machine.discountedPrice.toLocaleString()} <span className="text-xs font-semibold text-stone-500">ج.م</span>
              </span>
              <span className="text-xs text-stone-400 line-through">
                {machine.originalPrice.toLocaleString()} ج.م
              </span>
            </div>
            <div className="flex items-center justify-between mt-1 text-[11px] text-stone-500">
              <span>توفير: {savings.toLocaleString()} ج.م</span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-stone-400" />
                {machine.warranty}
              </span>
            </div>
          </div>

          {/* Specs Pills */}
          <div className="grid grid-cols-2 gap-2 mb-4 text-[11px]">
            <div className="bg-stone-50 dark:bg-stone-800/60 p-2 rounded-xl flex items-center gap-1.5 truncate border border-stone-100 dark:border-stone-800">
              <Flame className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              <span className="truncate text-stone-600 dark:text-stone-300">{machine.pumpPressure}</span>
            </div>
            <div className="bg-stone-50 dark:bg-stone-800/60 p-2 rounded-xl flex items-center gap-1.5 truncate border border-stone-100 dark:border-stone-800">
              <Layers className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              <span className="truncate text-stone-600 dark:text-stone-300">{machine.portafilterSize}</span>
            </div>
          </div>

          {/* Coupon Code Row */}
          {machine.couponCode && (
            <div className="bg-stone-50 dark:bg-stone-800/40 border border-stone-200 dark:border-stone-800 rounded-xl p-2.5 flex items-center justify-between text-xs mb-4">
              <div className="flex items-center gap-1.5 text-stone-700 dark:text-stone-300">
                <Tag className="w-3.5 h-3.5 text-stone-400" />
                <span className="text-[11px]">كوبون المتجر:</span>
                <strong className="font-mono bg-white dark:bg-stone-900 px-1.5 py-0.5 rounded border border-stone-200 dark:border-stone-700 text-xs">
                  {machine.couponCode}
                </strong>
              </div>
              <button
                onClick={copyCoupon}
                className="text-[11px] text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 font-bold flex items-center gap-1"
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
        <button
          onClick={() => onOpenOrder(machine)}
          className="w-full flex items-center justify-center gap-2 bg-stone-900 hover:bg-black dark:bg-stone-100 dark:hover:bg-white text-white dark:text-stone-950 font-bold py-3 px-4 rounded-xl shadow-sm transition-all duration-200 text-xs cursor-pointer"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>حجز وشراء بالخصم</span>
        </button>

        <Link
          href={`/machines/${machine.id}`}
          className="w-full flex items-center justify-center gap-1.5 bg-amber-50 hover:bg-amber-100 dark:bg-stone-800 dark:hover:bg-stone-700/80 text-amber-900 dark:text-amber-300 font-bold py-2.5 px-3 rounded-xl transition-all text-xs border border-amber-200/80 dark:border-stone-700"
        >
          <Eye className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          <span>دخول صفحة الماكينة وعرض الصور</span>
        </Link>
      </div>
    </div>
  );
}
