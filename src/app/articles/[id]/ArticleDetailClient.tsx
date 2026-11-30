"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdSenseBanner from "@/components/AdSenseBanner";
import ArticleCard from "@/components/ArticleCard";
import { ArticleItem } from "@/data/hotelCatalog";
import {
  Clock,
  Tag,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  BookOpen,
  Camera,
  Layers,
  ChevronLeft,
  ChevronRight,
  Eye,
  X,
  Maximize2,
  FileText,
  Download,
  ExternalLink
} from "lucide-react";

interface ArticleDetailClientProps {
  article: ArticleItem;
  related: ArticleItem[];
}

export default function ArticleDetailClient({
  article,
  related,
}: ArticleDetailClientProps) {
  // للتحكم في الصورة المكبرة (Lightbox)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categoryNames: Record<string, string> = {
    coffee: "عالم القهوة",
    skincare: "العناية والبشرة",
    fashion: "الأزياء والموضة",
    perfumes: "العطور الفاخرة",
    books: "مكتبة الكتب",
    tech: "التكنولوجيا الذكية",
    home: "المنزل والديكور",
    watches: "الساعات والمقتنيات",
  };

  const galleryItems = article.gallery && article.gallery.length > 0
    ? article.gallery
    : [{ url: article.image, title: article.title, desc: article.summary }];

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-[#0c0d11] text-stone-900 dark:text-stone-100 selection:bg-amber-500 selection:text-stone-950 flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        {/* مسار التنقل (Breadcrumbs) */}
        <nav className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mb-6 flex-wrap">
          <Link href="/" className="hover:text-amber-500 transition-colors flex items-center gap-1 font-bold">
            <span>الرئيسية</span>
          </Link>
          <span>/</span>
          <Link href={`/#${article.category}-tile`} className="hover:text-amber-500 transition-colors font-medium">
            {categoryNames[article.category] || "الأقسام"}
          </Link>
          <span>/</span>
          <span className="text-stone-800 dark:text-stone-200 font-bold truncate max-w-xs">
            {article.title}
          </span>
        </nav>

        {/* رأس المقال */}
        <header className="mb-6">
          <div className="flex items-center gap-2.5 mb-3 flex-wrap">
            <span className="bg-orange-500/10 border border-orange-500/30 text-orange-600 dark:text-orange-400 text-xs font-bold px-3 py-1 rounded-full">
              {article.subCategory || categoryNames[article.category]}
            </span>
            <div className="flex items-center gap-1 text-xs text-stone-500">
              <Clock className="w-3.5 h-3.5 text-orange-500" />
              <span>{article.readTime}</span>
            </div>
            {galleryItems.length > 1 && (
              <span className="bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <Camera className="w-3.5 h-3.5" />
                <span>كتالوج مصور يضم {galleryItems.length} إطلالات كاملة</span>
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-stone-900 dark:text-stone-100 leading-tight mb-4 font-serif">
            {article.title}
          </h1>

          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed font-light">
            {article.summary}
          </p>
        </header>

        {/* ======================================================== */}
        {/* كتالوج الصور المفتوح بالكامل (Full Visual Lookbook Grid) */}
        {/* جميع الصور تظهر بحجم كبير وواضح مع الشرح بدون إخفاء */}
        {/* ======================================================== */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-stone-200 dark:border-stone-800">
            <div className="flex items-center gap-2">
              <Camera className="w-5 h-5 text-orange-500" />
              <h2 className="font-black text-lg sm:text-xl text-stone-900 dark:text-white">
                كتالوج الإطلالات والتنسيقات المصور ({galleryItems.length} صور كاملة)
              </h2>
            </div>
            <span className="text-xs text-stone-500 hidden sm:inline">
              انقر على أي صورة لتكبيرها بحجم الشاشة الكامل
            </span>
          </div>

          {/* شبكة الصور الكبيرة المفتوحة للجميع */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {galleryItems.map((item, idx) => (
              <div
                key={idx}
                className="group bg-white dark:bg-[#15171e] rounded-3xl overflow-hidden border border-stone-200/80 dark:border-stone-800/80 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* رابط مباشر يفتح الصورة الأصلية بالحجم الكامل بدون أي جافاسكريبت */}
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-4/3 overflow-hidden bg-stone-950 cursor-pointer block"
                  title="انقر لفتح الصورة بالحجم الكامل الأصلي"
                >
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                  {/* رقم الصورة */}
                  <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
                    <span className="bg-black/75 backdrop-blur-md text-amber-300 text-xs font-black px-3 py-1 rounded-xl border border-amber-500/30 shadow-md">
                      صورة #{idx + 1}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 bg-amber-500 text-stone-950 px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-xs font-black shadow-lg">
                    <Maximize2 className="w-4 h-4" />
                    <span>افتح الصورة بحجم الشاشة الكامل ↗</span>
                  </div>
                </a>

                {/* شرح التنسيق أسفل الصورة مباشرة */}
                <div className="p-5">
                  <h3 className="text-base font-black text-stone-900 dark:text-stone-100 group-hover:text-orange-500 transition-colors leading-snug mb-2">
                    {item.title}
                  </h3>
                  {item.desc && (
                    <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed font-light">
                      {item.desc}
                    </p>
                  )}
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-amber-500 hover:text-amber-400 mt-3"
                  >
                    <span>معاينة الصورة الأصلية بملء الشاشة</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ======================================================== */}
        {/* نافذة التكبير بالحجم الكامل (Lightbox Modal) */}
        {/* ======================================================== */}
        {lightboxIndex !== null && (
          <div
            className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 animate-fade-in select-none"
            onClick={() => setLightboxIndex(null)}
          >
            {/* زر الإغلاق */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(null);
              }}
              className="absolute top-4 right-4 px-4 py-2 rounded-full bg-stone-800 text-white hover:bg-stone-700 transition-colors z-[10000] cursor-pointer flex items-center gap-2 border border-white/20 font-bold"
              title="إغلاق"
            >
              <X className="w-5 h-5 text-amber-400" />
              <span>إغلاق (Esc)</span>
            </button>

            {/* أزرار السابق والتالي */}
            {galleryItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : galleryItems.length - 1));
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-full bg-stone-900/90 text-white hover:bg-amber-500 hover:text-stone-950 transition-colors z-[10000] cursor-pointer shadow-2xl border border-white/20"
                  title="السابق"
                >
                  <ChevronRight className="w-7 h-7 font-black" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev !== null && prev < galleryItems.length - 1 ? prev + 1 : 0));
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-full bg-stone-900/90 text-white hover:bg-amber-500 hover:text-stone-950 transition-colors z-[10000] cursor-pointer shadow-2xl border border-white/20"
                  title="التالي"
                >
                  <ChevronLeft className="w-7 h-7 font-black" />
                </button>
              </>
            )}

            <div
              className="max-w-[96vw] max-h-[96vh] flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryItems[lightboxIndex].url}
                alt={galleryItems[lightboxIndex].title}
                className="max-w-[92vw] max-h-[75vh] object-contain rounded-2xl shadow-2xl mb-4 border border-stone-800"
              />
              <div className="text-center text-white px-4 max-w-3xl">
                <h4 className="font-black text-lg sm:text-xl text-amber-300 mb-2">
                  {galleryItems[lightboxIndex].title}
                </h4>
                {galleryItems[lightboxIndex].desc && (
                  <p className="text-xs sm:text-sm text-stone-200 font-normal leading-relaxed">
                    {galleryItems[lightboxIndex].desc}
                  </p>
                )}
                <span className="text-[11px] text-amber-400 font-bold mt-2.5 inline-block bg-black/60 px-3 py-1 rounded-full border border-amber-500/30">
                  صورة رقم {lightboxIndex + 1} من أصل {galleryItems.length}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* قارئ ملفات الكتب PDF المدمج + أزرار الفتح والتحميل */}
        {/* ======================================================== */}
        {article.pdfUrl && (
          <section className="mb-10 bg-white dark:bg-[#15171e] rounded-3xl p-5 sm:p-6 border-2 border-emerald-500/30 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 pb-4 border-b border-stone-200 dark:border-stone-800">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-black text-lg sm:text-xl text-stone-900 dark:text-white">
                    قارئ الكتاب الإلكتروني (PDF)
                  </h2>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    اقرأ الكتاب مباشرة داخل المنصة أو افتحه في نافذة مستقلة بحجم الشاشة الكامل
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                <a
                  href={article.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-black px-4 py-2.5 rounded-xl transition-colors shadow-md"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>فتح الكتاب للقراءة بملء الشاشة ↗</span>
                </a>
                <a
                  href={article.pdfUrl}
                  download
                  className="inline-flex items-center gap-2 bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-colors border border-stone-300 dark:border-stone-700"
                >
                  <Download className="w-4 h-4 text-emerald-500" />
                  <span>تحميل PDF</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-950">
              <iframe
                src={`${article.pdfUrl}#view=FitH`}
                className="w-full h-[75vh] min-h-[500px]"
                title={`قارئ كتاب ${article.title}`}
              />
            </div>
          </section>
        )}

        {/* صندوق النصيحة السريعة */}
        {article.tips && article.tips.length > 0 && (
          <div className="p-5 rounded-3xl bg-amber-500/10 border-2 border-amber-500/30 mb-8">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-sm mb-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <span>أهم خلاصة وقواعد التنسيق العملية:</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
              {article.tips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ======================================================== */}
        {/* بانر إعلاني AdSense داخل المقال */}
        {/* ======================================================== */}
        <div className="my-8">
          <AdSenseBanner
            slotId={`ARTICLE-INLINE-TOP-${article.id}`}
            format="horizontal"
            label="مساحة إعلانية مدمجة - داخل المقال"
          />
        </div>

        {/* محتوى المقال وفقراته التفصيلية */}
        <article className="prose prose-stone dark:prose-invert max-w-none space-y-6 text-stone-800 dark:text-stone-200 text-sm sm:text-base leading-relaxed">
          {article.sections && article.sections.length > 0 ? (
            article.sections.map((sec, idx) => (
              <div key={idx} className="p-6 rounded-3xl bg-white dark:bg-[#15171e] border border-stone-200 dark:border-stone-800 shadow-sm space-y-3">
                <h2 className="text-lg sm:text-xl font-black text-stone-900 dark:text-white flex items-center gap-2">
                  <span className="w-2 h-5 rounded-full bg-orange-500 inline-block" />
                  {sec.heading}
                </h2>
                <p className="text-stone-600 dark:text-stone-300 leading-relaxed font-light whitespace-pre-line">
                  {sec.body}
                </p>
                {sec.bulletPoints && sec.bulletPoints.length > 0 && (
                  <ul className="space-y-1.5 pt-2 text-stone-600 dark:text-stone-300 text-sm">
                    {sec.bulletPoints.map((bp, bpIdx) => (
                      <li key={bpIdx} className="flex items-start gap-2">
                        <span className="text-orange-500 mt-1">•</span>
                        <span>{bp}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))
          ) : (
            <div className="p-6 rounded-3xl bg-white dark:bg-[#15171e] border border-stone-200 dark:border-stone-800 shadow-sm space-y-4">
              <h2 className="text-lg sm:text-xl font-black text-stone-900 dark:text-white">
                تفاصيل ودليل الموضوع الكامل
              </h2>
              <p className="text-stone-600 dark:text-stone-300 leading-relaxed font-light whitespace-pre-line">
                {article.summary}
              </p>
            </div>
          )}
        </article>

        {/* الأسئلة الشائعة (FAQs) إن وجدت */}
        {article.faqs && article.faqs.length > 0 && (
          <section className="my-8 p-6 rounded-3xl bg-stone-100/80 dark:bg-[#15171e] border border-stone-200 dark:border-stone-800 space-y-4">
            <h2 className="text-lg sm:text-xl font-black text-stone-900 dark:text-white flex items-center gap-2">
              <span className="w-2 h-5 rounded-full bg-amber-500 inline-block" />
              الأسئلة الشائعة حول هذا الدليل
            </h2>
            <div className="space-y-3">
              {article.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white dark:bg-stone-900/70 border border-stone-200/80 dark:border-stone-800 space-y-1.5"
                >
                  <h3 className="font-bold text-sm sm:text-base text-stone-900 dark:text-amber-300">
                    {faq.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed whitespace-pre-line">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* الكلمات المفتاحية (Tags) */}
        <div className="flex items-center gap-2 flex-wrap my-8 pt-6 border-t border-stone-200 dark:border-stone-800">
          <span className="text-xs text-stone-400 font-bold flex items-center gap-1">
            <Tag className="w-3.5 h-3.5" />
            الوسوم:
          </span>
          {article.tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-xs bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 px-3 py-1 rounded-xl font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* ======================================================== */}
        {/* بانر إعلاني AdSense أسفل المقال */}
        {/* ======================================================== */}
        <div className="my-8">
          <AdSenseBanner
            slotId={`ARTICLE-INLINE-BOTTOM-${article.id}`}
            format="horizontal"
            label="مساحة إعلانية - نهاية المقال"
          />
        </div>

        {/* أزرار الرجوع والمشاركة */}
        <div className="flex items-center justify-between gap-4 p-5 rounded-2xl bg-white dark:bg-[#15171e] border border-stone-200 dark:border-stone-800 shadow-sm mb-12">
          <Link
            href="/"
            className="text-xs sm:text-sm font-bold text-orange-600 dark:text-orange-400 hover:underline flex items-center gap-1.5"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة للصفحة الرئيسية والأقسام</span>
          </Link>

          <Link
            href="/#reviews-section"
            className="text-xs bg-amber-500 hover:bg-amber-600 text-stone-950 font-black px-4 py-2 rounded-xl transition-colors shadow-sm"
          >
            اترك رأيك في المقال
          </Link>
        </div>

        {/* مقالات ذات صلة */}
        {related.length > 0 && (
          <section className="pt-8 border-t border-stone-200 dark:border-stone-800">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-black text-stone-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-orange-500" />
                <span>مقالات وأدلة ذات صلة قد تهمك</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <ArticleCard key={rel.id} article={rel} />
              ))}
            </div>
          </section>
        )}

      </main>

      <Footer />
    </div>
  );
}
