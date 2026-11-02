"use client";

import { CoffeeMachine } from "@/data/coffeeData";
import { X, Check, ShoppingCart, Gauge, Zap, Sparkles, Layers, ShieldCheck, Tag } from "lucide-react";

interface MachineCompareModalProps {
  machines: CoffeeMachine[];
  isOpen: boolean;
  onClose: () => void;
  onRemoveMachine: (id: string) => void;
  onOpenOrder: (machine: CoffeeMachine) => void;
}

export default function MachineCompareModal({
  machines,
  isOpen,
  onClose,
  onRemoveMachine,
  onOpenOrder,
}: MachineCompareModalProps) {
  if (!isOpen || machines.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative text-stone-900 dark:text-stone-100 p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-stone-200 dark:border-stone-800">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4" />
              مقارنة ذكية متقدمة
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-stone-900 dark:text-white">
              مقارنة ماكينات القهوة جنباً إلى جنب ({machines.length} ماكينات)
            </h2>
            <p className="text-xs text-stone-500 mt-1">
              قارن بين الفروقات الجوهرية في الضغط، نظام التسخين، ونوع المطحنة لاختيار الماكينة الأنسب لك
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto pb-4">
          <table className="w-full text-right border-collapse min-w-[650px]">
            <thead>
              <tr className="border-b border-stone-200 dark:border-stone-800">
                <th className="p-3 text-xs font-bold text-stone-500 w-1/4">وجه المقارنة</th>
                {machines.map((machine) => (
                  <th key={machine.id} className="p-3 text-center align-top relative">
                    <button
                      onClick={() => onRemoveMachine(machine.id)}
                      className="absolute top-2 left-2 p-1 rounded-full bg-stone-200 dark:bg-stone-800 text-stone-500 hover:text-rose-500 transition-colors"
                      title="إزالة من المقارنة"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    <div className="h-28 w-28 mx-auto rounded-2xl overflow-hidden mb-2 bg-stone-100 dark:bg-stone-800">
                      <img src={machine.image} alt={machine.arabicName} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                      {machine.brand}
                    </span>
                    <h3 className="text-sm font-extrabold mt-1 text-stone-900 dark:text-white line-clamp-2">
                      {machine.arabicName}
                    </h3>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800 text-xs">
              {/* السعر والخصم */}
              <tr className="bg-amber-50/50 dark:bg-amber-950/20">
                <td className="p-3 font-bold text-stone-700 dark:text-stone-300">السعر ونسبة الخصم</td>
                {machines.map((m) => (
                  <td key={m.id} className="p-3 text-center">
                    <div className="font-black text-emerald-600 dark:text-emerald-400 text-base">
                      {m.discountedPrice.toLocaleString()} ج.م
                    </div>
                    <div className="text-stone-400 line-through text-[11px]">
                      {m.originalPrice.toLocaleString()} ج.م
                    </div>
                    <span className="inline-block mt-1 bg-rose-600 text-white font-bold text-[10px] px-2 py-0.5 rounded-full">
                      وفر {m.discountPercentage}%
                    </span>
                  </td>
                ))}
              </tr>

              {/* نوع الماكينة */}
              <tr>
                <td className="p-3 font-bold text-stone-700 dark:text-stone-300">نوع الماكينة</td>
                {machines.map((m) => (
                  <td key={m.id} className="p-3 text-center font-semibold text-stone-800 dark:text-stone-200">
                    {m.type}
                  </td>
                ))}
              </tr>

              {/* قوة الضغط */}
              <tr>
                <td className="p-3 font-bold text-stone-700 dark:text-stone-300">قوة المضخة والضغط</td>
                {machines.map((m) => (
                  <td key={m.id} className="p-3 text-center font-medium text-stone-600 dark:text-stone-300">
                    {m.pumpPressure}
                  </td>
                ))}
              </tr>

              {/* نظام التسخين */}
              <tr>
                <td className="p-3 font-bold text-stone-700 dark:text-stone-300">نظام وسرعة التسخين</td>
                {machines.map((m) => (
                  <td key={m.id} className="p-3 text-center text-stone-600 dark:text-stone-300">
                    {m.heatingSystem}
                  </td>
                ))}
              </tr>

              {/* المطحنة المدمجة */}
              <tr>
                <td className="p-3 font-bold text-stone-700 dark:text-stone-300">مطحنة البن</td>
                {machines.map((m) => (
                  <td key={m.id} className="p-3 text-center font-medium text-stone-600 dark:text-stone-300">
                    {m.grinder}
                  </td>
                ))}
              </tr>

              {/* مقاس البورتافلتر */}
              <tr>
                <td className="p-3 font-bold text-stone-700 dark:text-stone-300">مقاس البورتافلتر</td>
                {machines.map((m) => (
                  <td key={m.id} className="p-3 text-center text-stone-600 dark:text-stone-300">
                    {m.portafilterSize}
                  </td>
                ))}
              </tr>

              {/* التبخير */}
              <tr>
                <td className="p-3 font-bold text-stone-700 dark:text-stone-300">عصا تبخير الحليب</td>
                {machines.map((m) => (
                  <td key={m.id} className="p-3 text-center text-stone-600 dark:text-stone-300">
                    {m.steamWand}
                  </td>
                ))}
              </tr>

              {/* سعة خزان المياه */}
              <tr>
                <td className="p-3 font-bold text-stone-700 dark:text-stone-300">سعة خزان المياه</td>
                {machines.map((m) => (
                  <td key={m.id} className="p-3 text-center text-stone-600 dark:text-stone-300">
                    {m.waterTankCapacity}
                  </td>
                ))}
              </tr>

              {/* الضمان المعتمد */}
              <tr>
                <td className="p-3 font-bold text-stone-700 dark:text-stone-300">الضمان والصيانة</td>
                {machines.map((m) => (
                  <td key={m.id} className="p-3 text-center font-semibold text-amber-700 dark:text-amber-400">
                    {m.warranty}
                  </td>
                ))}
              </tr>

              {/* الأنسب لمين */}
              <tr>
                <td className="p-3 font-bold text-stone-700 dark:text-stone-300">الأنسب لمن؟</td>
                {machines.map((m) => (
                  <td key={m.id} className="p-3 text-center text-stone-500 dark:text-stone-400 text-[11px]">
                    {m.bestFor}
                  </td>
                ))}
              </tr>

              {/* زر الحجز المباشر */}
              <tr className="bg-stone-50 dark:bg-stone-800/40">
                <td className="p-3 font-bold text-stone-700 dark:text-stone-300">اتخاذ القرار</td>
                {machines.map((m) => (
                  <td key={m.id} className="p-3 text-center">
                    <button
                      onClick={() => {
                        onClose();
                        onOpenOrder(m);
                      }}
                      className="w-full inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 text-white font-bold py-2.5 px-3 rounded-xl shadow-md text-xs transition-all"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>طلب الماكينة الآن</span>
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
