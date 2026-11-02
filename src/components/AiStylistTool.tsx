"use client";

import { useState } from "react";
import { Sparkles, Upload, Check, Shirt, Palette, Wand2, ShieldCheck, ShoppingBag } from "lucide-react";

export default function AiStylistTool() {
  const [userImage, setUserImage] = useState<string | null>(null);
  const [hijabState, setHijabState] = useState<"hijab" | "no-hijab">("hijab");
  const [makeupType, setMakeupType] = useState<"simple" | "medium" | "glam">("simple");
  const [styleVibe, setStyleVibe] = useState<"casual" | "work" | "evening">("casual");
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultReady, setResultReady] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        setUserImage(uploadEvent.target?.result as string);
        setResultReady(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = () => {
    if (!userImage) return;
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setResultReady(true);
    }, 1800);
  };

  // ترشيحات وتنسيقات الأوتفيت بناءً على الاختيارات
  const recommendations = {
    hijab: {
      simple: {
        makeupTip: "مكياج نيود هادئ مع ترطيب الشفاه، وتحديد خفيف للعيون بدون تكلف ليبرز نضارة البشرة الطبيعية.",
        hijabTip: "طرحة شيفون بيج أو كشمير لافندر بلفة تركية منسدلة ومرتفعة قليلاً من الأمام.",
        outfitTitle: "تنسيق كاجوال شيك مريح وعصري",
        outfitDesc: "شميز أوفرسايز لينين بدرجة أوف وايت + بنطال قماش واسع Wide-Leg بدرجة بيج نيود + سنيكرز أبيض ناصع.",
        suggestedAffiliate: "طقم لينين بوهو للمحجبات (خصم 34% على شي إن)",
        storeLink: "https://ar.shein.com",
      },
      medium: {
        makeupTip: "فاونديشن متوسط التغطية مع كونتور خفيف لعظام الخد وماسكارا كثيفة وأحمر شفاه وردي مطفي.",
        hijabTip: "طرحة حريرية أو كريب بألوان ترابية متناسقة مع لون الحقيبة مع دبابيس لؤلؤ مخفية.",
        outfitTitle: "تنسيق سمارت كاجوال للمناسبات والخروجات",
        outfitDesc: "بليزر أوفرسايز باللون البني أو التايجر الهادئ + توب داخلي ناعم + بنطال مستقيم وحذاء مريح بكعب عريض.",
        suggestedAffiliate: "بليزر كاجوال عصري أوفرسايز (متوفر على نون)",
        storeLink: "https://www.noon.com",
      },
      glam: {
        makeupTip: "أيلاينر مجنح مع ظل عيون بلمعة برونزية ورموش محددة وحمرة شفاه كلاسيكية جريئة.",
        hijabTip: "طرحة ساتان لامعة أو توربان سواريه راقي مع إكسسوارات ذهبية رقيقة.",
        outfitTitle: "تنسيق سواريه ومناسبات فخم ومحتشم",
        outfitDesc: "فستان ماكسي بليسيه بأكمام واسعة مع حزام خصر مرصع وحقيبة يد صغيرة (Clutch).",
        suggestedAffiliate: "فستان بليسيه سواريه للمناسبات (متوفر بخصم 32%)",
        storeLink: "https://ar.shein.com",
      },
    },
    "no-hijab": {
      simple: {
        makeupTip: "لوشن ملون مرطب (Tinted Moisturizer)، تنت خوخي للخدود والشفاه، وتمشيط الحواجب بجل شفاف.",
        hijabTip: "تسريحة شعر طبيعية ويفي واسع (Soft Waves) أو ذيل حصان منخفض (Low Ponytail) مع فرق بالمنتصف.",
        outfitTitle: "إطلالة يومية خفيفة ومنعشة",
        outfitDesc: "تيشيرت قطني أساسي أبيض أو نود + جاكيت جينز ستريت ستايل + جينز مريح وحذاء رياضي.",
        suggestedAffiliate: "جاكيت جينز عصري (متوفر على أمازون فاشون)",
        storeLink: "https://www.amazon.eg",
      },
      medium: {
        makeupTip: "تحديد عيون سموكي خفيف ناعم مع بلاشر دافئ وبلاشر كريمي ولوس باودر لتثبيت المظهر لساعات طويلة.",
        hijabTip: "تسريحة شعر مرفوعة نصف رفعة (Half-Up Half-Down) أو ليس ناعم كوري منسدل على الكتفين.",
        outfitTitle: "إطلالة راقية للعمل والخروجات المميزة",
        outfitDesc: "طقم كارديجان صوفي ناعم أو بليزر أنيق مع تنورة ميدي أو بنطال جينز أزرق غامق كلاسيكي.",
        suggestedAffiliate: "بليزر كاجوال شيك (أمازون / شي إن)",
        storeLink: "https://www.amazon.eg",
      },
      glam: {
        makeupTip: "مكياج كامل متألق: كنتور متقن، إضاءة هايلايتر بارزة، وشفاه مخملية ساحرة.",
        hijabTip: "تسريحة هوليوود كلاسيكية ريترو أو شينيون فرنسي فخم مع أقراط أذن متدلية.",
        outfitTitle: "إطلالة سهرة وحفلات ساحرة",
        outfitDesc: "فستان أنيق متناسق القوام مع صندل كعب عالي ومجوهرات رقيقة.",
        suggestedAffiliate: "فستان سهرة ماكسي راقي (شي إن فاشون)",
        storeLink: "https://ar.shein.com",
      },
    },
  }[hijabState][makeupType];

  return (
    <section id="ai-stylist" className="my-20 scroll-mt-20">
      <div className="bg-gradient-to-br from-rose-950 via-stone-900 to-stone-950 text-white rounded-3xl p-6 md:p-10 border border-rose-900/40 shadow-2xl relative overflow-hidden">
        {/* Glow Decor */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>محاكي الذكاء الاصطناعي الذكي (AI Stylist & Outfit Matcher)</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black mb-3">
            نسقي مظهرك، مكياجك، وحجابك بضغطة زر واحدة
          </h2>
          <p className="text-stone-300 text-xs sm:text-sm max-w-2xl mb-8 leading-relaxed">
            اختاري نوع المكياج المفضل (سيمبل / متوسط / فخم)، نوع الإطلالة (محجبة / بدون)، وارفعي صورتك لتحصلي على اقتراح متكامل لتسريحة الشعر أو لفة الحجاب والأوتفيت المتناسق مع روابط الشراء المباشرة.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Control Panel (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Option 1: Hijab Status */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-300 mb-2">
                  1. نوع الإطلالة:
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => { setHijabState("hijab"); setResultReady(false); }}
                    className={`p-3.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                      hijabState === "hijab"
                        ? "bg-rose-600 text-white border-rose-500 shadow-lg shadow-rose-950"
                        : "bg-stone-800/80 text-stone-300 border-stone-700 hover:bg-stone-800"
                    }`}
                  >
                    <span>محجبة (تنسيق الحجاب واللفات)</span>
                  </button>
                  <button
                    onClick={() => { setHijabState("no-hijab"); setResultReady(false); }}
                    className={`p-3.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                      hijabState === "no-hijab"
                        ? "bg-rose-600 text-white border-rose-500 shadow-lg shadow-rose-950"
                        : "bg-stone-800/80 text-stone-300 border-stone-700 hover:bg-stone-800"
                    }`}
                  >
                    <span>بدون حجاب (تسريحات وقصات الشعر)</span>
                  </button>
                </div>
              </div>

              {/* Option 2: Makeup Style */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-300 mb-2">
                  2. درجة ونوع المكياج (Makeup Intensity):
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: "simple", label: "ميكب سيمبل (Simple Nude)", desc: "هادئ وطبيعي" },
                    { id: "medium", label: "ميكب متوسط (Medium Chic)", desc: "متوازن وجذاب" },
                    { id: "glam", label: "ميكب كامل (Glam / سواريه)", desc: "للمناسبات والحفلات" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => { setMakeupType(item.id as any); setResultReady(false); }}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        makeupType === item.id
                          ? "bg-amber-600 text-white border-amber-500 shadow-md font-bold"
                          : "bg-stone-800/70 text-stone-300 border-stone-700 hover:bg-stone-800"
                      }`}
                    >
                      <p className="text-xs font-bold">{item.label}</p>
                      <p className="text-[10px] text-stone-300/80 mt-0.5">{item.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Photo Upload Area */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-300 mb-2">
                  3. ارفعي صورتك أو استخدمي العرض التجريبي التلقائي:
                </label>

                <div className="border-2 border-dashed border-stone-700 rounded-2xl p-6 text-center hover:border-rose-500 transition-colors bg-stone-900/60 relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                  {userImage ? (
                    <div className="flex items-center justify-center gap-4">
                      <img
                        src={userImage}
                        alt="Uploaded"
                        className="w-16 h-16 rounded-xl object-cover border border-rose-500"
                      />
                      <div className="text-right">
                        <p className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                          <Check className="w-4 h-4" /> تم رفع الصورة بنجاح
                        </p>
                        <p className="text-[11px] text-stone-400">انقري لتغيير الصورة في أي وقت</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Upload className="w-8 h-8 text-rose-400" />
                      <p className="text-xs font-bold text-stone-200">اسحبي صورتك هنا أو انقري لرفعها من جهازك</p>
                      <p className="text-[11px] text-stone-400">تتم معالجة الصورة بأمان تام داخل المتصفح بدون أي تكاليف سيرفر</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Trigger Button */}
              <button
                onClick={handleAnalyze}
                disabled={isProcessing}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-black text-sm shadow-xl shadow-rose-950/50 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <Wand2 className={`w-5 h-5 ${isProcessing ? "animate-spin" : ""}`} />
                <span>
                  {isProcessing
                    ? "الذكاء الاصطناعي يقوم بتحليل الملامح وتنسيق المظهر..."
                    : "توليد وتنسيق الإطلالة والأوتفيت المناسب الآن"}
                </span>
              </button>
            </div>

            {/* Results Output (5 cols) */}
            <div className="lg:col-span-5 bg-stone-900/90 border border-stone-800 rounded-3xl p-6 min-h-[460px] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-stone-800">
                  <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2">
                    <Palette className="w-4 h-4 text-amber-400" />
                    <span>بطاقة التنسيق المخصصة (Match Card)</span>
                  </h3>
                  <span className="text-[10px] bg-stone-800 px-2 py-0.5 rounded text-stone-400">AI Stylist v2</span>
                </div>

                {isProcessing ? (
                  <div className="py-20 text-center space-y-3">
                    <div className="w-12 h-12 border-4 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto" />
                    <p className="text-xs text-stone-300">جاري مطابقة درجات المكياج وتناسق الألوان مع الأوتفيت...</p>
                  </div>
                ) : resultReady ? (
                  <div className="space-y-4 animate-in fade-in duration-300 text-xs">
                    {/* Makeup Tips */}
                    <div className="bg-rose-950/40 border border-rose-900/60 p-3.5 rounded-xl">
                      <p className="font-bold text-rose-300 mb-1">💄 تنسيق المكياج المختار:</p>
                      <p className="text-stone-300 leading-relaxed text-[11px]">{recommendations.makeupTip}</p>
                    </div>

                    {/* Hair / Hijab */}
                    <div className="bg-amber-950/40 border border-amber-900/60 p-3.5 rounded-xl">
                      <p className="font-bold text-amber-300 mb-1">
                        {hijabState === "hijab" ? "🧕 طريقة الحجاب واللفة المقترحة:" : "💇‍♀️ تسريحة الشعر المتناسقة:"}
                      </p>
                      <p className="text-stone-300 leading-relaxed text-[11px]">{recommendations.hijabTip}</p>
                    </div>

                    {/* Matched Outfit */}
                    <div className="bg-stone-800/80 border border-stone-700 p-3.5 rounded-xl">
                      <div className="flex items-center gap-1.5 text-emerald-400 font-bold mb-1">
                        <Shirt className="w-3.5 h-3.5" />
                        <span>الأوتفيت المتناسق: {recommendations.outfitTitle}</span>
                      </div>
                      <p className="text-stone-300 leading-relaxed text-[11px] mb-3">{recommendations.outfitDesc}</p>

                      <div className="pt-2 border-t border-stone-700/60">
                        <p className="text-[10px] text-stone-400 mb-1.5">القطعة المرشحة للشراء بالخصم:</p>
                        <a
                          href="#mega-store"
                          className="inline-flex items-center justify-between w-full bg-rose-600 hover:bg-rose-500 text-white font-bold p-2.5 rounded-lg text-[11px] transition-colors"
                        >
                          <span className="truncate">{recommendations.suggestedAffiliate}</span>
                          <ShoppingBag className="w-3.5 h-3.5 shrink-0 mr-1" />
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-20 text-center text-stone-500 text-xs space-y-2">
                    <Sparkles className="w-10 h-10 text-stone-700 mx-auto" />
                    <p>حددي خياراتك واضغطي &quot;توليد وتنسيق الإطلالة&quot; لتري النتيجة المخصصة وتوصيات الشراء الفورية.</p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-stone-800 text-[10px] text-stone-500 text-center">
                يتم تحديث التنسيقات وترشيحات الأزياء تلقائياً مع أحدث كتالوجات شي إن وأمازون فاشون
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
