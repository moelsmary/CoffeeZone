"use client";

import { useState } from "react";
import { Calculator, Scale, Droplets, Clock } from "lucide-react";

export default function BrewCalculator() {
  const [method, setMethod] = useState<"v60" | "frenchPress" | "espresso" | "aeropress">("v60");
  const [coffeeGrams, setCoffeeGrams] = useState<number>(18);

  const ratios: Record<string, { ratio: number; name: string; time: string; grind: string }> = {
    v60: { ratio: 15, name: "V60 / ترشيح", time: "2:30 - 3:00 دقيقة", grind: "متوسطة النعومة" },
    frenchPress: { ratio: 14, name: "فرينش برس", time: "4:00 دقائق", grind: "خشنة" },
    espresso: { ratio: 2, name: "إسبريسو", time: "25 - 30 ثانية", grind: "ناعمة جداً" },
    aeropress: { ratio: 12, name: "إيروبرس", time: "1:30 دقيقة", grind: "متوسطة" },
  };

  const currentMethod = ratios[method];
  const waterMl = Math.round(coffeeGrams * currentMethod.ratio);

  return (
    <div className="bg-gradient-to-br from-amber-950 via-stone-900 to-amber-900 text-amber-50 rounded-2xl p-6 md:p-8 shadow-xl border border-amber-800/40">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
          <Calculator className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-amber-100">حاسبة استخلاص القهوة الذكية (Brew Calculator)</h3>
          <p className="text-sm text-stone-300">احسب النسبة الدقيقة (Ratio) للماء والبن بحسابات الباريستا المحترف</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
        {(Object.keys(ratios) as Array<keyof typeof ratios>).map((m) => (
          <button
            key={m}
            onClick={() => setMethod(m as "v60" | "frenchPress" | "espresso" | "aeropress")}
            className={`py-2.5 px-3 rounded-xl text-sm font-medium transition-all ${
              method === m
                ? "bg-amber-600 text-white shadow-md shadow-amber-900/40 font-bold"
                : "bg-stone-800/60 hover:bg-stone-800 text-stone-300"
            }`}
          >
            {ratios[m].name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-stone-900/80 p-5 rounded-xl border border-stone-800">
        <div>
          <label className="flex items-center justify-between text-sm text-stone-300 mb-2 font-medium">
            <span className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-amber-400" /> كمية البن المطحون:
            </span>
            <span className="text-amber-400 font-bold text-lg">{coffeeGrams} جم</span>
          </label>
          <input
            type="range"
            min="10"
            max="60"
            step="1"
            value={coffeeGrams}
            onChange={(e) => setCoffeeGrams(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer h-2 bg-stone-700 rounded-lg appearance-none"
          />
          <div className="flex justify-between text-xs text-stone-400 mt-2">
            <span>10 جم (فنجان صغير)</span>
            <span>30 جم (كوبان)</span>
            <span>60 جم (إبريق)</span>
          </div>
        </div>

        <div className="flex items-center justify-between bg-amber-900/30 border border-amber-700/40 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <Droplets className="w-8 h-8 text-sky-400" />
            <div>
              <p className="text-xs text-stone-400">كمية الماء المطلوبة</p>
              <p className="text-2xl font-black text-white">{waterMl} <span className="text-sm font-normal text-amber-300">مل / جرام</span></p>
            </div>
          </div>
          <div className="text-right border-r border-stone-700 pr-4">
            <p className="text-xs text-stone-400">معادلة النسبة</p>
            <p className="text-lg font-bold text-amber-400">1 : {currentMethod.ratio}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-4 text-xs md:text-sm text-stone-300">
        <div className="flex items-center gap-2 bg-stone-900/40 p-3 rounded-lg border border-stone-800/80">
          <Clock className="w-4 h-4 text-amber-400 shrink-0" />
          <span>الوقت المقترح: <strong className="text-amber-200">{currentMethod.time}</strong></span>
        </div>
        <div className="flex items-center gap-2 bg-stone-900/40 p-3 rounded-lg border border-stone-800/80">
          <Scale className="w-4 h-4 text-amber-400 shrink-0" />
          <span>درجة الطحن: <strong className="text-amber-200">{currentMethod.grind}</strong></span>
        </div>
      </div>
    </div>
  );
}
