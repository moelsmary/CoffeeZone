"use client";

import { useState } from "react";
import { COFFEE_MACHINES, CoffeeMachine } from "@/data/coffeeData";
import { DRINKWARE_ITEMS, DrinkwareItem } from "@/data/drinkwareData";
import { 
  Sparkles, Coffee, X, Check, ArrowRight, ArrowLeft, 
  ShoppingCart, ShieldCheck, Flame, Heart, Award, Tag 
} from "lucide-react";

interface CoffeeQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenOrder: (machine: CoffeeMachine) => void;
}

export default function CoffeeQuizModal({
  isOpen,
  onClose,
  onOpenOrder,
}: CoffeeQuizModalProps) {
  const [step, setStep] = useState(1);
  const [drinkPreference, setDrinkPreference] = useState<string>("milk"); // milk, pure, quick, travel
  const [stylePreference, setStylePreference] = useState<string>("manual"); // manual, button, capsules
  const [budget, setBudget] = useState<string>("medium"); // budget, medium, luxury
  const [isCalculated, setIsCalculated] = useState(false);

  if (!isOpen) return null;

  // Determine recommendation
  const getRecommendation = () => {
    let machineId = "delonghi-dedica-ec685";
    let drinkwareId = "double-wall-latte-mugs";

    if (drinkPreference === "travel") {
      machineId = "wacaco-picopresso";
      drinkwareId = "smart-led-travel-tumbler";
    } else if (stylePreference === "button") {
      if (budget === "luxury") {
        machineId = "breville-barista-touch";
        drinkwareId = "loveramics-egg-barista-cup";
      } else {
        machineId = "philips-lattego-3200";
        drinkwareId = "double-wall-latte-mugs";
      }
    } else if (stylePreference === "capsules") {
      machineId = "nespresso-inissia";
      drinkwareId = "double-wall-espresso-set";
    } else {
      // Manual Barista
      if (budget === "budget") {
        machineId = "delonghi-dedica-ec685";
        drinkwareId = "double-wall-espresso-set";
      } else if (budget === "medium") {
        machineId = "breville-barista-express";
        drinkwareId = "loveramics-egg-barista-cup";
      } else {
        machineId = "rocket-appartamento";
        drinkwareId = "royal-vintage-espresso-set";
      }
    }

    const matchedMachine = COFFEE_MACHINES.find((m) => m.id === machineId) || COFFEE_MACHINES[0];
    const matchedDrinkware = DRINKWARE_ITEMS.find((d) => d.id === drinkwareId) || DRINKWARE_ITEMS[0];

    return { matchedMachine, matchedDrinkware };
  };

  const handleFinish = () => {
    setIsCalculated(true);
  };

  const handleReset = () => {
    setStep(1);
    setIsCalculated(false);
  };

  const { matchedMachine, matchedDrinkware } = getRecommendation();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative text-stone-900 dark:text-stone-100 p-6 sm:p-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-2 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-stone-500 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!isCalculated ? (
          <div>
            {/* Header */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4" />
                <span>مساعد باريستا الذكي (Coffee Matcher AI)</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-stone-900 dark:text-white">
                اكتشف ماكينة القهوة وكوبك المثالي في 3 أسئلة
              </h2>
              <p className="text-stone-500 text-xs sm:text-sm mt-1">
                الخطوة {step} من 3 • اختر ما يناسب ذوقك اليومي بالضبط
              </p>

              {/* Progress Bar */}
              <div className="w-full bg-stone-100 dark:bg-stone-800 h-1.5 rounded-full mt-4 overflow-hidden">
                <div
                  className="bg-amber-600 h-full transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </div>

            {/* Step 1: Drink Type */}
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="font-extrabold text-sm sm:text-base text-stone-900 dark:text-white text-center">
                  1. ما هو مشروب القهوة المفضل لك في أغلب الأوقات؟
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { id: "milk", title: "مشروبات الحليب والرغوة", desc: "كابتشينو، لاتيه، فلات وايت، سبانش لاتيه" },
                    { id: "pure", title: "الإسبريسو الإيطالي النقي", desc: "شوت مركز وكريمة ذهبية كثيفة بدون حليب" },
                    { id: "quick", title: "قهوة الصباح السريعة والأمريكانو", desc: "أكواب كبيرة سريعة تبدأ بها يومك" },
                    { id: "travel", title: "قهوة السفر والمغامرات", desc: "إسبريسو احترافي في السيارة والمكتب والرحلات" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setDrinkPreference(opt.id)}
                      className={`p-4 rounded-2xl border text-right transition-all flex flex-col justify-between ${
                        drinkPreference === opt.id
                          ? "border-amber-600 bg-amber-500/10 shadow-md ring-2 ring-amber-500/20"
                          : "border-stone-200 dark:border-stone-800 hover:border-stone-400 bg-stone-50 dark:bg-stone-800/40"
                      }`}
                    >
                      <div className="font-bold text-xs sm:text-sm text-stone-900 dark:text-white flex items-center justify-between mb-1">
                        <span>{opt.title}</span>
                        {drinkPreference === opt.id && <Check className="w-4 h-4 text-amber-600" />}
                      </div>
                      <p className="text-[11px] text-stone-500">{opt.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Brewing Style */}
            {step === 2 && (
              <div className="space-y-4">
                <h3 className="font-extrabold text-sm sm:text-base text-stone-900 dark:text-white text-center">
                  2. كيف تفضل طريقة تحضير القهوة؟
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: "manual", title: "باريستا يدوي (Manual)", desc: "أحب كبس القهوة وتبخير الحليب بنفسي كالمحترفين" },
                    { id: "button", title: "بضغطة زر واحدة (Auto)", desc: "من الحبة إلى الكوب بلمسة زر دون أي مجهود" },
                    { id: "capsules", title: "كبسولات سريعة ونظيفة", desc: "أقصى سرعة ونظافة تامة خلال 30 ثانية فقط" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setStylePreference(opt.id)}
                      className={`p-4 rounded-2xl border text-right transition-all flex flex-col justify-between ${
                        stylePreference === opt.id
                          ? "border-amber-600 bg-amber-500/10 shadow-md ring-2 ring-amber-500/20"
                          : "border-stone-200 dark:border-stone-800 hover:border-stone-400 bg-stone-50 dark:bg-stone-800/40"
                      }`}
                    >
                      <div className="font-bold text-xs text-stone-900 dark:text-white flex items-center justify-between mb-1">
                        <span>{opt.title}</span>
                        {stylePreference === opt.id && <Check className="w-4 h-4 text-amber-600" />}
                      </div>
                      <p className="text-[11px] text-stone-500">{opt.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Budget Range */}
            {step === 3 && (
              <div className="space-y-4">
                <h3 className="font-extrabold text-sm sm:text-base text-stone-900 dark:text-white text-center">
                  3. ما هي الميزانية التي ترغب في استثمارها لركن قهوتك؟
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: "budget", title: "اقتصادية وتوفير", desc: "أقل من 12,000 ج.م مع أداء ممتاز ومضمون" },
                    { id: "medium", title: "متوسطة إلى احترافية", desc: "12,000 - 35,000 ج.م بمعدات كافيهات فاخرة" },
                    { id: "luxury", title: "نخبة وفخامة مطلقة", desc: "+35,000 ج.م بأعلى تكنولوجيا وشاشة ذكية" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setBudget(opt.id)}
                      className={`p-4 rounded-2xl border text-right transition-all flex flex-col justify-between ${
                        budget === opt.id
                          ? "border-amber-600 bg-amber-500/10 shadow-md ring-2 ring-amber-500/20"
                          : "border-stone-200 dark:border-stone-800 hover:border-stone-400 bg-stone-50 dark:bg-stone-800/40"
                      }`}
                    >
                      <div className="font-bold text-xs text-stone-900 dark:text-white flex items-center justify-between mb-1">
                        <span>{opt.title}</span>
                        {budget === opt.id && <Check className="w-4 h-4 text-amber-600" />}
                      </div>
                      <p className="text-[11px] text-stone-500">{opt.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-6 mt-6 border-t border-stone-100 dark:border-stone-800">
              {step > 1 ? (
                <button
                  onClick={() => setStep(step - 1)}
                  className="px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-bold text-stone-600 dark:text-stone-300 hover:bg-stone-100 flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                  <span>السابق</span>
                </button>
              ) : <div />}

              {step < 3 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold shadow-md flex items-center gap-1.5"
                >
                  <span>التالي</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={handleFinish}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 text-white text-xs font-black shadow-lg flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>عرض النتيجة والماكينة المطابقة</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Results Screen */
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="text-center">
              <span className="inline-block bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 text-xs font-black px-3.5 py-1.5 rounded-full border border-emerald-500/30 mb-2">
                🎉 تم العثور على التطابق المثالي لذوقك!
              </span>
              <h2 className="text-2xl font-black text-stone-900 dark:text-white">
                هذه هي توليفة ركن قهوتك المفضلة
              </h2>
              <p className="text-xs text-stone-500 mt-1">
                بناءً على اختياراتك لمشروب القهوة، طريقة التحضير، وميزانيتك
              </p>
            </div>

            {/* Matched Machine Box */}
            <div className="p-4 sm:p-5 rounded-3xl bg-amber-50/50 dark:bg-amber-950/20 border-2 border-amber-500/30 flex flex-col sm:flex-row items-center gap-4">
              <img
                src={matchedMachine.image}
                alt={matchedMachine.arabicName}
                className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-2xl border border-amber-500/20 shrink-0"
              />
              <div className="flex-1 text-center sm:text-right">
                <span className="text-[10px] font-bold bg-amber-600 text-white px-2 py-0.5 rounded-md mb-1 inline-block">
                  الماكينة الموصى بها
                </span>
                <h3 className="text-base sm:text-lg font-black text-stone-900 dark:text-white">
                  {matchedMachine.arabicName}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-300 line-clamp-1 mt-0.5">
                  {matchedMachine.pumpPressure} • {matchedMachine.heatingSystem}
                </p>
                <div className="flex items-baseline gap-2 mt-1 justify-center sm:justify-start">
                  <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                    {matchedMachine.discountedPrice.toLocaleString()} ج.م
                  </span>
                  <span className="text-xs text-stone-400 line-through">
                    {matchedMachine.originalPrice.toLocaleString()} ج.م
                  </span>
                </div>
              </div>
            </div>

            {/* Matched Drinkware Box */}
            <div className="p-4 sm:p-5 rounded-3xl bg-stone-50 dark:bg-stone-800/40 border border-stone-200 dark:border-stone-700 flex flex-col sm:flex-row items-center gap-4">
              <img
                src={matchedDrinkware.image}
                alt={matchedDrinkware.arabicTitle}
                className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-2xl border border-stone-200 dark:border-stone-700 shrink-0"
              />
              <div className="flex-1 text-center sm:text-right">
                <span className="text-[10px] font-bold bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 px-2 py-0.5 rounded-md mb-1 inline-block">
                  الكوب / الفنجان المتناسق مع الماكينة
                </span>
                <h4 className="text-sm sm:text-base font-extrabold text-stone-900 dark:text-white">
                  {matchedDrinkware.arabicTitle}
                </h4>
                <p className="text-xs text-stone-500 line-clamp-1 mt-0.5">
                  {matchedDrinkware.capacityLabel} • {matchedDrinkware.material}
                </p>
                <div className="flex items-baseline gap-2 mt-1 justify-center sm:justify-start">
                  <span className="text-base font-bold text-emerald-600 dark:text-emerald-400">
                    {matchedDrinkware.discountedPrice.toLocaleString()} ج.م
                  </span>
                </div>
              </div>
            </div>

            {/* Exclusive Quiz Coupon Box */}
            <div className="bg-gradient-to-r from-amber-500/15 via-rose-500/10 to-amber-500/15 border border-amber-500/30 rounded-2xl p-4 text-center">
              <div className="text-xs font-bold text-amber-700 dark:text-amber-300 flex items-center justify-center gap-1.5 mb-1">
                <Tag className="w-4 h-4" />
                كود خصم التوليفة الحصري لنتيجتك:
              </div>
              <div className="font-mono text-lg font-black tracking-widest text-stone-900 dark:text-white">
                QUIZBARISTA
              </div>
              <p className="text-[11px] text-stone-500 mt-0.5">
                فعال عند طلب الماكينة وأطقم الأكواب لتوفير فوري
              </p>
            </div>

            {/* Actions */}
            <div className="space-y-2.5 pt-2">
              <button
                onClick={() => {
                  onClose();
                  onOpenOrder(matchedMachine);
                }}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 text-white font-extrabold py-3.5 px-4 rounded-2xl shadow-xl text-sm transition-all"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>طلب الماكينة المطابقة الآن بالسعر المخفض</span>
              </button>

              <button
                onClick={handleReset}
                className="w-full py-2.5 text-xs text-stone-500 hover:text-stone-800 dark:hover:text-stone-300 font-bold"
              >
                إعادة الاختبار وتغيير الاختيارات
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
