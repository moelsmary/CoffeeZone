"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdSenseBanner from "@/components/AdSenseBanner";
import ArticleCard from "@/components/ArticleCard";
import ReviewsSection from "@/components/ReviewsSection";
import {
  AMAZON_STYLE_TILES,
  COFFEE_ARTICLES,
  SKINCARE_ARTICLES,
  FASHION_ARTICLES,
  PERFUME_ARTICLES,
  BOOK_ITEMS,
  TECH_ARTICLES,
  HOME_ARTICLES,
  WATCH_ARTICLES,
  ArticleItem,
} from "@/data/hotelCatalog";
import {
  Coffee,
  Sparkles,
  Shirt,
  Flame,
  BookOpen,
  ArrowLeft,
  ChevronLeft,
  TrendingUp,
  Bookmark,
  Share2,
  CheckCircle2,
  HelpCircle,
  Eye,
  Clock,
  Compass,
  Cpu,
  Home as HomeIcon,
  Watch,
  Grid
} from "lucide-react";

export default function Home() {
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

  // قائمة المقالات الأكثر قراءة وتفاعلاً
  const trendingArticles = [
    COFFEE_ARTICLES[0],
    SKINCARE_ARTICLES[0],
    PERFUME_ARTICLES[0],
    FASHION_ARTICLES[0],
    BOOK_ITEMS[0],
    COFFEE_ARTICLES[1],
    SKINCARE_ARTICLES[1],
  ];

  return (
    <div className="min-h-screen bg-[#eaeded] dark:bg-[#0c0d11] text-stone-900 dark:text-stone-100 selection:bg-amber-500 selection:text-stone-950 flex flex-col justify-between">
      {/* 1. الشريط العلوي + الشريط البرتقالي للأقسام الموسعة */}
      <Navbar />

      <main className="flex-1 pb-16">
        
        {/* ======================================================== */}
        {/* 2. الخانات الرئيسية الملونة في واجهة المنصة (زي الأول وبأقسام موسعة مثل أمازون) */}
        {/* ======================================================== */}
        <section className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 pt-5 pb-6">
          
          <div className="flex items-center justify-between mb-4 px-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-6 rounded-full bg-gradient-to-b from-orange-500 to-amber-600 inline-block" />
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-stone-900 dark:text-white flex items-center gap-2">
                  بوابة أقسام Infinity Mall الكبرى
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
                  موسوعة معرفية مصورة بخلفيات ملونة وأقسام موسعة — للتصفح والاكتشاف فقط
                </p>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-orange-600 dark:text-orange-400 bg-orange-500/10 px-3 py-1.5 rounded-xl border border-orange-500/20">
              <Grid className="w-4 h-4" />
              <span>8 أقسام رئيسية غنية بالصور</span>
            </div>
          </div>

          {/* شبكة الخانات الملونة (شبكة 4 أعمدة للشاشات الكبيرة و 2 للمتوسطة) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {AMAZON_STYLE_TILES.map((tile) => (
              <div
                key={tile.id}
                id={tile.id}
                className={`group bg-white dark:bg-[#15171e] rounded-2xl overflow-hidden border-2 ${tile.cardBorder} shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between`}
              >
                <div>
                  {/* رأس الخانة الملون مثل النسخة الأولى تماماً */}
                  <div className={`bg-gradient-to-r ${tile.headerGradient} text-white p-3.5 flex items-center justify-between`}>
                    <h3 className="font-black text-sm sm:text-base tracking-wide leading-tight">
                      {tile.title}
                    </h3>
                    <span className="text-[10px] bg-black/30 text-white/95 px-2 py-0.5 rounded-full font-bold shrink-0">
                      {tile.badge}
                    </span>
                  </div>

                  {/* الشبكة الرباعية للصور المصغرة على السطح الخارجي */}
                  <div className="p-3">
                    <div className="grid grid-cols-2 gap-2 mb-2">
                      {tile.items.map((item, idx) => (
                        <a
                          key={idx}
                          href={`/articles/${item.linkId}`}
                          className="group/item flex flex-col bg-stone-50 dark:bg-stone-900/80 rounded-xl overflow-hidden p-1.5 border border-stone-200 dark:border-stone-800 hover:border-amber-500/50 transition-colors cursor-pointer"
                        >
                          <div className="relative aspect-square rounded-lg overflow-hidden bg-stone-200 dark:bg-stone-800 mb-1.5">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-300"
                              loading="lazy"
                            />
                          </div>
                          <span className="text-[11px] font-bold text-stone-900 dark:text-stone-100 group-hover/item:text-orange-600 dark:group-hover/item:text-orange-400 line-clamp-1 leading-tight">
                            {item.title}
                          </span>
                          <span className="text-[10px] text-stone-500 dark:text-stone-400 line-clamp-1 font-light">
                            {item.subText}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* رابط تصفح القسم بالأسفل */}
                <div className="p-3 pt-0">
                  <a
                    href={tile.footerLink}
                    className="w-full py-2 bg-stone-100 dark:bg-stone-800/80 hover:bg-orange-500 hover:text-white dark:hover:bg-orange-500 dark:hover:text-white text-stone-800 dark:text-stone-200 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors border border-stone-200 dark:border-stone-700/60"
                  >
                    <span>{tile.footerText}</span>
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

        </section>

        {/* ======================================================== */}
        {/* بانر إعلاني AdSense رقم 1 */}
        {/* ======================================================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-4">
          <AdSenseBanner
            slotId="1001-HOTEL-MAIN-LEADERBOARD"
            format="horizontal"
            label="مساحة إعلانية - أسفل الخانات الملونة الرئيسية"
          />
        </section>

        {/* ======================================================== */}
        {/* 3. شريط أفقي: المواضيع الأكثر قراءة وتفاعلاً اليوم 🔥 */}
        {/* ======================================================== */}
        <section className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 my-6">
          <div className="bg-white dark:bg-[#1a1d24] rounded-2xl p-4 sm:p-5 border border-stone-300/80 dark:border-stone-800 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-xl">🔥</span>
                <h3 className="text-lg sm:text-xl font-black text-stone-900 dark:text-white">
                  المقالات والأدلة الأكثر قراءة وتفاعلاً اليوم
                </h3>
              </div>
              <span className="text-xs text-stone-500 hidden sm:inline">مرر أفقياً لتصفح المزيد ⟵</span>
            </div>

            {/* سلايدر أفقي قابل للتمرير */}
            <div className="flex items-stretch gap-4 overflow-x-auto pb-3 scrollbar-thin">
              {trendingArticles.map((art) => (
                <div
                  key={art.id}
                  className="w-64 sm:w-72 shrink-0 bg-stone-50 dark:bg-stone-900 rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 flex flex-col justify-between hover:border-orange-500/40 transition-colors"
                >
                  <div>
                    <div className="relative aspect-16/10 overflow-hidden">
                      <img
                        src={art.image}
                        alt={art.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                      <span className="absolute top-2 right-2 text-[10px] bg-black/75 text-orange-300 font-bold px-2 py-0.5 rounded">
                        {art.subCategory}
                      </span>
                    </div>
                    <div className="p-3">
                      <h4 className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 line-clamp-2 mb-1.5">
                        {art.title}
                      </h4>
                      <p className="text-[11px] text-stone-500 dark:text-stone-400 line-clamp-2 leading-relaxed">
                        {art.summary}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 pt-0 flex items-center justify-between text-[11px] text-stone-400 border-t border-stone-200/50 dark:border-stone-800">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-orange-500" />
                      {art.readTime}
                    </span>
                    <a
                      href={`/articles/${art.id}`}
                      className="text-orange-600 dark:text-orange-400 font-bold hover:underline"
                    >
                      قراءة
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* كويز تفاعلي سريع (زيادة وقت البقاء ومعدل النقرات) */}
        {/* ======================================================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-6">
          <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 text-white rounded-3xl p-6 sm:p-8 shadow-md">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/20 text-orange-200 text-xs font-bold mb-3">
                <HelpCircle className="w-4 h-4" />
                <span>سؤال اليوم السريع للزوار</span>
              </div>
              <h3 className="text-lg sm:text-2xl font-black mb-2">
                هل تعلم ما هي درجة حرارة الماء المثالية لاستخلاص قهوة الـ V60 بدون مرارة؟
              </h3>
              <p className="text-xs sm:text-sm text-orange-100 mb-5">
                اختر إجابتك لتكتشف السر العلمي لاستخلاص أجمل إيحاءات البن المختص:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { text: "أ) 100° مئوية (ماء مغلي تماماً)", correct: false, note: "خطأ: الغليان يحرق البن ويستخلص مرارة زائدة." },
                  { text: "ب) 90° إلى 93° مئوية (الدرجة الذهبية)", correct: true, note: "صحيح 100%! هذه الحرارة تستخلص النكهات والزيوت العطرية بتوازن." },
                  { text: "ج) 75° مئوية (ماء دافئ فقط)", correct: false, note: "خطأ: الحرارة المنخفضة جداً تجعل الاستخلاص ضعيفاً وحامضياً." },
                ].map((option, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setQuizAnswer(idx)}
                    className={`p-3.5 rounded-2xl text-right text-xs font-bold transition-all cursor-pointer ${
                      quizAnswer === idx
                        ? option.correct
                          ? "bg-emerald-700 text-white shadow-lg ring-2 ring-white"
                          : "bg-red-800 text-white"
                        : "bg-white/15 hover:bg-white/25 text-white"
                    }`}
                  >
                    <div>{option.text}</div>
                    {quizAnswer === idx && (
                      <div className="mt-2 text-[11px] font-normal pt-2 border-t border-white/20">
                        {option.note}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* بانر إعلاني AdSense رقم 2 */}
        {/* ======================================================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-6">
          <AdSenseBanner
            slotId="1002-HOTEL-MID-BANNER"
            format="horizontal"
            label="مساحة إعلانية مميزة - بين الكويز وأقسام المقالات"
          />
        </section>

        {/* ======================================================== */}
        {/* 4. الأقسام التفصيلية الكاملة لكل قسم (موسوعة القراءة) */}
        {/* ======================================================== */}

        {/* 1. قسم القهوة */}
        <section id="coffee-section" className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 py-8">
          <div className="bg-white dark:bg-[#1a1d24] rounded-2xl p-5 border border-stone-300/80 dark:border-stone-800 shadow-sm">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-stone-200 dark:border-stone-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-600">
                  <Coffee className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black">أدلة ومقالات عالم القهوة</h3>
                  <p className="text-xs text-stone-500">طرق الاستخلاص، التحميص، ونكهات المحاصيل العالمية</p>
                </div>
              </div>
              <a href="#coffee-tile" className="text-xs text-orange-600 dark:text-orange-400 font-bold hover:underline flex items-center gap-1">
                <span>أعلى الخانة</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {COFFEE_ARTICLES.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>

        {/* 2. قسم العناية والبشرة */}
        <section id="skincare-section" className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 py-4">
          <div className="bg-white dark:bg-[#1a1d24] rounded-2xl p-5 border border-stone-300/80 dark:border-stone-800 shadow-sm">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-stone-200 dark:border-stone-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-600">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black">العناية بالبشرة والجمال</h3>
                  <p className="text-xs text-stone-500">أسرار البشرة الزجاجية، المكونات الطبية الفعالة، وبروتوكولات الليل والنهار</p>
                </div>
              </div>
              <a href="#skincare-tile" className="text-xs text-pink-600 dark:text-pink-400 font-bold hover:underline flex items-center gap-1">
                <span>أعلى الخانة</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {SKINCARE_ARTICLES.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>

        {/* بانر إعلاني AdSense رقم 3 */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-6">
          <AdSenseBanner
            slotId="1003-HOTEL-INLINE-SECTION-BANNER"
            format="horizontal"
            label="مساحة إعلانية - بين العناية والأزياء"
          />
        </section>

        {/* 3. قسم الأزياء والموضة */}
        <section id="fashion-section" className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 py-4">
          <div className="bg-white dark:bg-[#1a1d24] rounded-2xl p-5 border border-stone-300/80 dark:border-stone-800 shadow-sm">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-stone-200 dark:border-stone-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-600">
                  <Shirt className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black">أحدث اتجاهات الأزياء والموضة</h3>
                  <p className="text-xs text-stone-500">أناقة رجالي • موضة نسائية وعبايات • أزياء أطفالي قطنية مريحة</p>
                </div>
              </div>
              <a href="#fashion-tile" className="text-xs text-sky-600 dark:text-sky-400 font-bold hover:underline flex items-center gap-1">
                <span>أعلى الخانة</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {FASHION_ARTICLES.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>

        {/* 4. قسم العطور الفاخرة */}
        <section id="perfumes-section" className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 py-4">
          <div className="bg-white dark:bg-[#1a1d24] rounded-2xl p-5 border border-stone-300/80 dark:border-stone-800 shadow-sm">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-stone-200 dark:border-stone-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-600">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black">موسوعة العطور الفاخرة</h3>
                  <p className="text-xs text-stone-500">عطور النيش العالمية، دهن العود، الصندل، وأسرار الفوحان الدائم</p>
                </div>
              </div>
              <a href="#perfumes-tile" className="text-xs text-purple-600 dark:text-purple-400 font-bold hover:underline flex items-center gap-1">
                <span>أعلى الخانة</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {PERFUME_ARTICLES.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>

        {/* 5. قسم مكتبة الكتب */}
        <section id="books-section" className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 py-4">
          <div className="bg-white dark:bg-[#1a1d24] rounded-2xl p-5 border border-stone-300/80 dark:border-stone-800 shadow-sm">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-stone-200 dark:border-stone-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black">مكتبة ومراجع Infinity Mall</h3>
                  <p className="text-xs text-stone-500">ملخصات الكتب الأكثر تأثيراً في المال والنجاح وعلم النفس + مجلد D:\كتب</p>
                </div>
              </div>
              <a href="#books-tile" className="text-xs text-emerald-600 dark:text-emerald-400 font-bold hover:underline flex items-center gap-1">
                <span>أعلى الخانة</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {BOOK_ITEMS.map((book) => (
                <ArticleCard key={book.id} article={book} />
              ))}
            </div>
          </div>
        </section>

        {/* 6. قسم التكنولوجيا والأجهزة الذكية */}
        <section id="tech-section" className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 py-4">
          <div className="bg-white dark:bg-[#1a1d24] rounded-2xl p-5 border border-stone-300/80 dark:border-stone-800 shadow-sm">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-stone-200 dark:border-stone-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-600">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black">التكنولوجيا والأجهزة الذكية</h3>
                  <p className="text-xs text-stone-500">خواتم التسبيح الذكية، شواحن Anker وUgreen، المتتبعات، وتجهيزات السيارة</p>
                </div>
              </div>
              <a href="#tech-tile" className="text-xs text-cyan-600 dark:text-cyan-400 font-bold hover:underline flex items-center gap-1">
                <span>أعلى الخانة</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {TECH_ARTICLES.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>

        {/* 7. قسم المنزل والديكور العصري */}
        <section id="home-section" className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 py-4">
          <div className="bg-white dark:bg-[#1a1d24] rounded-2xl p-5 border border-stone-300/80 dark:border-stone-800 shadow-sm">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-stone-200 dark:border-stone-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-600">
                  <HomeIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black">المنزل والديكور المعاصر</h3>
                  <p className="text-xs text-stone-500">مزهريات البوهو، نافورة الفنغ شوي، ساعات 3D، وكراسي الاسترخاء والراتان</p>
                </div>
              </div>
              <a href="#home-tile" className="text-xs text-amber-600 dark:text-amber-400 font-bold hover:underline flex items-center gap-1">
                <span>أعلى الخانة</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {HOME_ARTICLES.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>

        {/* 8. قسم الساعات والمقتنيات */}
        <section id="watches-section" className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 py-4">
          <div className="bg-white dark:bg-[#1a1d24] rounded-2xl p-5 border border-stone-300/80 dark:border-stone-800 shadow-sm">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-stone-200 dark:border-stone-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-600">
                  <Watch className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black">الساعات والمقتنيات الثمينة</h3>
                  <p className="text-xs text-stone-500">ساعات ديزل وكاسيو وميني فوكس وسكماي العسكرية وأطقم الإكسسوارات</p>
                </div>
              </div>
              <a href="#watches-tile" className="text-xs text-yellow-600 dark:text-yellow-400 font-bold hover:underline flex items-center gap-1">
                <span>أعلى الخانة</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {WATCH_ARTICLES.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* قسم تقييمات وآراء الزوار والتعليقات */}
        {/* ======================================================== */}
        <ReviewsSection />

        {/* بانر إعلاني AdSense رقم 4 (أسفل الصفحة) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8">
          <AdSenseBanner
            slotId="1004-HOTEL-BOTTOM-FOOTER"
            format="horizontal"
            label="مساحة إعلانية - أسفل الصفحة الرئيسية"
          />
        </section>

      </main>

      <Footer />
    </div>
  );
}
