"use client";

import { useState, useEffect } from "react";
import {
  Star,
  MessageSquare,
  ThumbsUp,
  CheckCircle,
  Send,
  User,
  Sparkles,
  Filter,
  Flame,
  Coffee,
  Shirt,
  BookOpen
} from "lucide-react";

interface Review {
  id: string;
  name: string;
  rating: number;
  category: string;
  comment: string;
  date: string;
  likes: number;
  isVerified?: boolean;
}

const INITIAL_REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "د. مريم السعيد",
    rating: 5,
    category: "العناية والبشرة",
    comment: "معلومات روتين البشرة الزجاجية والمكونات الفعالة مكتوبة بطريقة علمية وسهلة جداً. أول مرة ألاقي موقع عربي بيشرح الفرق بين الهيالورونيك والسيراميد بدقة وبدون تعقيد.",
    date: "منذ يومين",
    likes: 24,
    isVerified: true,
  },
  {
    id: "rev-2",
    name: "أحمد عبد الرحمن",
    rating: 5,
    category: "عالم القهوة",
    comment: "قسم القهوة ممتاز جداً! طبقت نسب تحضير الـ V60 بحرارة 92 درجة وكانت النتيجة مختلفة تماماً ومذاق الكوب صار أوضح وأنقى بكثير. شكراً على المحتوى القيم.",
    date: "منذ 3 أيام",
    likes: 19,
    isVerified: true,
  },
  {
    id: "rev-3",
    name: "م. كريم المنشاوي",
    rating: 5,
    category: "العطور الفاخرة",
    comment: "شرح الهرم العطري وقواعد ثبات عطور النيش والفرق بين القمة والقاعدة فادني جداً قبل شراء عطري الجديد. التنسيق فخم وراقي يليق باسم Mall.",
    date: "منذ 4 أيام",
    likes: 15,
    isVerified: true,
  },
  {
    id: "rev-4",
    name: "سارة المهدي",
    rating: 5,
    category: "الأزياء والموضة",
    comment: "عجبني جداً إن قسم الأزياء مش مقتصر على نوع واحد، التقسيم بين النسائي والرجالي والأطفالي مريح للعين وأفكار الألوان النود والكتان ممتازة.",
    date: "منذ 5 أيام",
    likes: 12,
    isVerified: true,
  },
  {
    id: "rev-5",
    name: "طارق الشريف",
    rating: 5,
    category: "مكتبة الكتب",
    comment: "ملخص كتاب العادات الذرية رائع وركز على جوهر التطبيق العملي. منتظر بفارغ الصبر تحديثات مجلد الكتب الجديد.",
    date: "منذ أسبوع",
    likes: 31,
    isVerified: true,
  },
];

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [filterCategory, setFilterCategory] = useState<string>("الكل");

  // Form State
  const [name, setName] = useState("");
  const [category, setCategory] = useState("المنصة بشكل عام");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Load reviews from localStorage if available
  useEffect(() => {
    try {
      const saved = localStorage.getItem("hotel_user_reviews");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setReviews([...parsed, ...INITIAL_REVIEWS]);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newRev: Review = {
      id: "user-" + Date.now(),
      name: name.trim(),
      rating: rating,
      category: category,
      comment: comment.trim(),
      date: "الآن",
      likes: 1,
      isVerified: true,
    };

    const updated = [newRev, ...reviews];
    setReviews(updated);

    try {
      const customOnly = updated.filter((r) => r.id.startsWith("user-"));
      localStorage.setItem("hotel_user_reviews", JSON.stringify(customOnly));
    } catch {
      // ignore
    }

    setName("");
    setComment("");
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleLike = (id: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, likes: r.likes + 1 } : r))
    );
  };

  const filteredReviews =
    filterCategory === "الكل"
      ? reviews
      : reviews.filter((r) => r.category === filterCategory);

  const categoriesList = [
    "الكل",
    "عالم القهوة",
    "العناية والبشرة",
    "الأزياء والموضة",
    "العطور الفاخرة",
    "مكتبة الكتب",
    "المنصة بشكل عام",
  ];

  return (
    <section id="reviews-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-stone-200 dark:border-stone-800">
      
      {/* رأس القسم */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>صوت القراء والزوار</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white">
            آراء وتقييمات زوار منصة Infinity Mall
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1">
            شاركنا تجربتك ورأيك في محتوى الأقسام لنسهم سوياً في تطوير المنصة
          </p>
        </div>

        {/* ملخص التقييم العام */}
        <div className="bg-white dark:bg-[#15171e] p-4 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm flex items-center gap-4 shrink-0">
          <div className="text-center">
            <div className="text-3xl font-black text-amber-500 font-serif">4.9</div>
            <div className="text-[10px] text-stone-400 font-bold">من 5 نجوم</div>
          </div>
          <div className="h-10 w-px bg-stone-200 dark:bg-stone-800" />
          <div>
            <div className="flex items-center gap-1 text-amber-400">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <div className="text-xs text-stone-500 font-medium mt-0.5">
              استناداً إلى أكثر من 1,420 تقييم
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* نموذج إضافة تقييم وتعليق جديد (عمود 1) */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-[#15171e] rounded-3xl p-6 border-2 border-amber-500/30 shadow-lg sticky top-24">
            <h3 className="text-lg font-black text-stone-900 dark:text-white flex items-center gap-2 mb-2">
              <MessageSquare className="w-5 h-5 text-amber-500" />
              <span>أضف تقييمك وتعليقك</span>
            </h3>
            <p className="text-xs text-stone-500 mb-5">
              رأيك يهمنا ويساعد آلاف الزوار على الاستفادة من المنصة
            </p>

            {isSubmitted && (
              <div className="mb-4 p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-2 animate-fade-in">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>شكراً لمشاركتك! تم إضافة تعليقك وتقييمك بنجاح.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* تحديد عدد النجوم */}
              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1.5">
                  تقييمك للمنصة:
                </label>
                <div className="flex items-center gap-1.5 p-2 bg-stone-50 dark:bg-stone-900/80 rounded-xl border border-stone-200 dark:border-stone-800">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="p-1 hover:scale-110 transition-transform cursor-pointer"
                      title={`${star} نجوم`}
                    >
                      <Star
                        className={`w-6 h-6 transition-colors ${
                          (hoverRating || rating) >= star
                            ? "fill-amber-400 text-amber-400"
                            : "text-stone-300 dark:text-stone-700"
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-black text-amber-500 mr-auto px-2">
                    {rating} من 5
                  </span>
                </div>
              </div>

              {/* الاسم */}
              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1">
                  الاسم أو اللقب:
                </label>
                <input
                  type="text"
                  required
                  placeholder="مثال: محمد علي أو قارئ مهتم"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100 text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              {/* تحديد القسم */}
              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1">
                  القسم محل التقييم:
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100 text-xs px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="المنصة بشكل عام">المنصة بشكل عام</option>
                  <option value="عالم القهوة">عالم القهوة</option>
                  <option value="العناية والبشرة">العناية والبشرة</option>
                  <option value="الأزياء والموضة">الأزياء والموضة</option>
                  <option value="العطور الفاخرة">العطور الفاخرة</option>
                  <option value="مكتبة الكتب">مكتبة الكتب</option>
                </select>
              </div>

              {/* نص التعليق */}
              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1">
                  تعليقك أو ملاحظتك:
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="اكتب رأيك، نصيحتك، أو معلومة إضافية تحب إضافتها في المنصة..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100 text-xs p-3.5 rounded-xl border border-stone-200 dark:border-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                />
              </div>

              {/* زر الإرسال */}
              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-600 text-stone-950 font-black text-xs py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-amber-500/20 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>نشر التقييم والتعليق</span>
              </button>
            </form>
          </div>
        </div>

        {/* عرض التعليقات والآراء الحالية (عمود 2 و 3) */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* شريط الفلترة حسب القسم */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-xs text-stone-400 font-bold ml-2 flex items-center gap-1 shrink-0">
              <Filter className="w-3.5 h-3.5" />
              تصفية:
            </span>
            {categoriesList.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`text-xs px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  filterCategory === cat
                    ? "bg-amber-500 text-stone-950 shadow-sm"
                    : "bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-800 border border-stone-200 dark:border-stone-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* قائمة كروت التعليقات */}
          <div className="space-y-3.5">
            {filteredReviews.length === 0 ? (
              <div className="text-center py-12 bg-white dark:bg-[#15171e] rounded-2xl border border-stone-200 dark:border-stone-800">
                <p className="text-stone-500 text-xs">لا توجد تعليقات حتى الآن في هذا القسم. كن أول من يكتب تقييماً!</p>
              </div>
            ) : (
              filteredReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white dark:bg-[#15171e] p-5 rounded-2xl border border-stone-200/80 dark:border-stone-800/80 shadow-sm hover:border-amber-500/30 transition-all"
                >
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30 text-amber-500 flex items-center justify-center font-bold text-xs shrink-0">
                        {rev.name.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-xs sm:text-sm text-stone-900 dark:text-white">
                            {rev.name}
                          </span>
                          {rev.isVerified && (
                            <span className="text-[10px] text-emerald-500 bg-emerald-500/10 px-1.5 py-0.2 rounded-full font-bold">
                              قارئ موثق
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-stone-400 flex items-center gap-2 mt-0.5">
                          <span>{rev.date}</span>
                          <span>•</span>
                          <span className="text-amber-500 font-medium">{rev.category}</span>
                        </div>
                      </div>
                    </div>

                    {/* النجوم */}
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`w-3.5 h-3.5 ${
                            rev.rating >= s
                              ? "fill-amber-400 text-amber-400"
                              : "text-stone-300 dark:text-stone-700"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed mb-3 pr-11">
                    {rev.comment}
                  </p>

                  <div className="flex items-center justify-between text-xs pt-2.5 border-t border-stone-100 dark:border-stone-800/60">
                    <button
                      onClick={() => handleLike(rev.id)}
                      className="inline-flex items-center gap-1.5 text-stone-500 hover:text-amber-500 transition-colors cursor-pointer"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span className="text-[11px]">مفيد ({rev.likes})</span>
                    </button>
                    <span className="text-[10px] text-stone-400">منصة Infinity Mall</span>
                  </div>
                </div>
              ))
            )}
          </div>

        </div>

      </div>

    </section>
  );
}
