"use client";

import { useState } from "react";
import { ProductItem, generateSmartProductAffiliateUrl } from "@/data/storeCatalog";
import { Star, Tag, ShoppingCart, ExternalLink, UserCheck, Copy, Check } from "lucide-react";

interface ProductCardProps {
  product: ProductItem;
  onOpenOrderModal: (product: ProductItem) => void;
}

export default function ProductCard({ product, onOpenOrderModal }: ProductCardProps) {
  const [copied, setCopied] = useState(false);
  const affiliateUrl = generateSmartProductAffiliateUrl(product);

  const copyCoupon = () => {
    if (product.couponCode) {
      navigator.clipboard.writeText(product.couponCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const platformBadge = {
    amazon: { name: "أمازون", color: "bg-amber-500/10 text-amber-600 border-amber-500/20" },
    noon: { name: "نون", color: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20" },
    shein: { name: "شي إن", color: "bg-rose-500/10 text-rose-600 border-rose-500/20" },
    btech: { name: "بي تك", color: "bg-blue-500/10 text-blue-600 border-blue-500/20" },
    raya: { name: "راية", color: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" },
    carrefour: { name: "كارفور", color: "bg-cyan-500/10 text-cyan-600 border-cyan-500/20" },
  }[product.platform] || { name: "متجر معتمد", color: "bg-stone-500/10 text-stone-600 border-stone-500/20" };

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
      <div>
        {/* Product Image */}
        <div 
          onClick={() => onOpenOrderModal(product)}
          className="relative h-60 overflow-hidden bg-stone-100 dark:bg-stone-800 cursor-pointer"
          title="اضغط لمعاينة وحجز المنتج"
        >
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />

          {/* Hover overlay hint */}
          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
            <span className="bg-stone-900/90 text-amber-400 text-xs font-bold px-3 py-1.5 rounded-xl shadow-lg border border-amber-500/30 flex items-center gap-1.5 backdrop-blur-md">
              <ShoppingCart className="w-4 h-4" />
              <span>اضغط للحجز والشراء</span>
            </span>
          </div>

          {/* Discount Percentage Badge */}
          <div className="absolute top-3 right-3 bg-rose-600 text-white text-xs font-black px-2.5 py-1 rounded-lg shadow-md z-10">
            خصم {product.discountPercentage}%
          </div>

          {/* Badge */}
          {product.badge && (
            <div className="absolute top-3 left-3 bg-amber-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-md z-10">
              {product.badge}
            </div>
          )}

          {/* Official Partner Tag */}
          <div className="absolute bottom-3 right-3 z-10">
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-md border backdrop-blur-md bg-stone-900/85 text-amber-300 border-amber-500/30">
              مستودع رسمي معتمد
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="p-5">
          <div className="flex items-center justify-between text-xs text-stone-500 mb-2">
            <span className="font-medium text-amber-600 dark:text-amber-400">{product.subCategory}</span>
            <div className="flex items-center gap-1 text-amber-500 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>{product.rating}</span>
              <span className="text-stone-400 font-normal">({product.reviewsCount})</span>
            </div>
          </div>

          <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100 line-clamp-2 mb-3 leading-snug">
            {product.title}
          </h3>

          {/* Pricing */}
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">
              {product.discountedPrice.toLocaleString()} ج.م
            </span>
            <span className="text-xs text-stone-400 line-through">
              {product.originalPrice.toLocaleString()} ج.م
            </span>
          </div>

          {/* Features */}
          <div className="space-y-1 mb-4 text-xs text-stone-600 dark:text-stone-300">
            {product.features.slice(0, 2).map((feat, idx) => (
              <div key={idx} className="flex items-center gap-1.5 truncate">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span className="truncate">{feat}</span>
              </div>
            ))}
          </div>

          {/* Coupon if exists */}
          {product.couponCode && (
            <div className="bg-amber-50 dark:bg-amber-950/40 border border-dashed border-amber-300 dark:border-amber-800 rounded-xl p-2.5 flex items-center justify-between text-xs mb-4">
              <div className="flex items-center gap-1.5 text-amber-900 dark:text-amber-200">
                <Tag className="w-3.5 h-3.5 text-amber-600" />
                <span>كوبون خصم إضافي:</span>
                <strong className="font-mono bg-white dark:bg-stone-900 px-1.5 py-0.5 rounded border border-amber-300">{product.couponCode}</strong>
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

      {/* Buttons */}
      <div className="p-5 pt-0 space-y-2">
        {/* الزر 1: تسجيل بيانات العميل أولاً ثم تحويله (Lead Capture) */}
        <button
          onClick={() => onOpenOrderModal(product)}
          className="w-full flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white text-white dark:text-stone-900 font-bold py-2.5 px-3 rounded-xl transition-all text-xs"
        >
          <UserCheck className="w-4 h-4" />
          <span>احجز بالخصم وسجل بياناتك (متابعة وتأكيد)</span>
        </button>

        {/* الزر 2: التحويل المباشر عبر مستودع الشحن بالخصم والضمان */}
        <a
          href={`/api/redirect/${product.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-1.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 text-white font-bold py-2.5 px-3 rounded-xl transition-all text-xs"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          <span>شراء فوري عبر مستودع الوكيل المعتمد بالضمان</span>
          <ExternalLink className="w-3 h-3 opacity-70" />
        </a>
      </div>
    </div>
  );
}
