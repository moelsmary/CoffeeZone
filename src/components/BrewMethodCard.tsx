import { BrewingMethod } from "@/data/coffeeData";
import { Clock, Thermometer, CheckCircle2 } from "lucide-react";

interface BrewMethodCardProps {
  method: BrewingMethod;
}

export default function BrewMethodCard({ method }: BrewMethodCardProps) {
  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-100 dark:border-stone-800">
        <div>
          <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100">{method.arabicName}</h3>
          <p className="text-xs text-stone-400 font-mono">{method.name}</p>
        </div>
      </div>

      {/* Quick Specs */}
      <div className="grid grid-cols-2 gap-3 mb-6 bg-stone-50 dark:bg-stone-800/40 p-3 rounded-xl text-xs">
        <div className="flex items-center gap-2 text-stone-600 dark:text-stone-300">
          <Clock className="w-4 h-4 text-amber-600" />
          <span>الوقت: <strong className="text-stone-900 dark:text-white">{method.brewTime}</strong></span>
        </div>
        <div className="flex items-center gap-2 text-stone-600 dark:text-stone-300">
          <Thermometer className="w-4 h-4 text-rose-500" />
          <span>الحرارة: <strong className="text-stone-900 dark:text-white">{method.temperature}</strong></span>
        </div>
        <div className="col-span-2 text-stone-600 dark:text-stone-300 pt-1 border-t border-stone-200 dark:border-stone-700/60">
          نسبة الماء للبن: <strong className="text-amber-600 dark:text-amber-400 font-mono">{method.waterRatio}</strong>
        </div>
        <div className="col-span-2 text-stone-600 dark:text-stone-300">
          درجة الطحن: <strong className="text-stone-900 dark:text-white">{method.grindSize}</strong>
        </div>
      </div>

      {/* Steps */}
      <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-3">خطوات التحضير بالتفصيل:</h4>
      <div className="space-y-2 mb-6">
        {method.steps.map((step, idx) => (
          <div key={idx} className="flex items-start gap-2.5 text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
            <span className="flex-shrink-0 w-5 h-5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 flex items-center justify-center font-bold text-[11px] mt-0.5">
              {idx + 1}
            </span>
            <span>{step}</span>
          </div>
        ))}
      </div>

      {/* Equipment */}
      <div className="pt-4 border-t border-stone-100 dark:border-stone-800">
        <p className="text-xs text-stone-400 mb-2">الأدوات المطلوبة:</p>
        <div className="flex flex-wrap gap-1.5">
          {method.equipmentNeeded.map((eq, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 text-[11px] px-2.5 py-1 rounded-md"
            >
              <CheckCircle2 className="w-3 h-3 text-emerald-500" />
              {eq}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
