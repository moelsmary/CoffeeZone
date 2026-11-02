import React from "react";

interface AdBannerProps {
  slotId?: string;
  format?: "auto" | "rectangle" | "horizontal";
  label?: string;
  className?: string;
}

export default function AdBanner({
  slotId = "1234567890",
  format = "horizontal",
  label = "مساحة إعلانية",
  className = ""
}: AdBannerProps) {
  // عند تفعيل Google AdSense الحقيقي، يتم وضع كود <ins class="adsbygoogle" ...> هنا
  return (
    <div className={`my-8 p-4 rounded-xl border border-dashed border-amber-900/20 bg-amber-50/50 dark:bg-stone-900/50 text-center transition-all ${className}`}>
      <div className="flex items-center justify-between text-xs text-stone-400 mb-2 px-2">
        <span className="font-mono tracking-wider">SPONSORED / ADSENSE</span>
        <span>{label}</span>
      </div>
      <div className="py-6 px-4 flex flex-col items-center justify-center min-h-[90px] rounded-lg bg-stone-100/70 dark:bg-stone-800/60 text-stone-500">
        <p className="text-sm font-medium">مساحة إعلانات Google AdSense جاهزة للربط</p>
        <p className="text-xs text-stone-400 mt-1">كود الوحدة الإعلانية: ca-pub-XXXXXX / Slot: {slotId}</p>
      </div>
    </div>
  );
}
