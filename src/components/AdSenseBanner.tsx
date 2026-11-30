import React from "react";

interface AdSenseBannerProps {
  slotId?: string;
  format?: "auto" | "rectangle" | "horizontal" | "in-article";
  label?: string;
  className?: string;
}

export default function AdSenseBanner({
  slotId = "1029384756",
  format = "horizontal",
  label = "إعلان ممول / Google AdSense",
  className = ""
}: AdSenseBannerProps) {
  return (
    <div className={`my-8 rounded-2xl border border-dashed border-amber-500/30 bg-amber-500/5 dark:bg-stone-900/60 p-4 transition-all overflow-hidden ${className}`}>
      {/* Top Meta info */}
      <div className="flex items-center justify-between text-[11px] text-stone-400 dark:text-stone-500 mb-2 px-1 font-mono">
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500/70 animate-pulse" />
          ADSENSE REVENUE UNIT
        </span>
        <span>{label}</span>
      </div>

      {/* Actual Ad Container */}
      <div className="py-6 px-4 min-h-[100px] flex flex-col items-center justify-center rounded-xl bg-white/70 dark:bg-stone-950/60 border border-stone-200/60 dark:border-stone-800/80 text-center shadow-inner">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold mb-1">
          <span>Google AdSense Slot</span>
          <span className="font-mono text-[10px]">#{slotId}</span>
        </div>
        <p className="text-xs text-stone-500 dark:text-stone-400 max-w-md mt-1">
          مساحة إعلانية مهيأة لبرنامج شركاء Google AdSense - يتم تفعيل الإعلانات التلقائية والبانرات المتجاوبة فور إضافة معرف الناشر.
        </p>
      </div>
    </div>
  );
}
