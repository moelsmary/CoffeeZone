export interface CoffeeBundle {
  id: string;
  title: string;
  arabicTitle: string;
  badge: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercentage: number;
  rating: number;
  reviewsCount: number;
  image: string;
  itemsIncluded: string[];
  features: string[];
  bestFor: string;
  couponCode: string;
  affiliateSearchQuery: string;
}

export const COFFEE_BUNDLES: CoffeeBundle[] = [
  {
    id: "home-barista-starter-bundle",
    title: "Home Barista Starter Kit (Dedica + Cups + Pitcher)",
    arabicTitle: "باقة ركن القهوة المنزلي المبتدئ الذكي المتكاملة",
    badge: "الأكثر مبيعاً وتوفيراً للمنازل",
    originalPrice: 15200,
    discountedPrice: 11800,
    discountPercentage: 22,
    rating: 4.9,
    reviewsCount: 1840,
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=800&auto=format&fit=crop&q=80",
    itemsIncluded: [
      "ماكينة ديلونجي ديديكا EC685 الأصلية (مضخة 15 بار إيطالية)",
      "طقم كاسات إسبريسو زجاج عازل مزدوج (قطعتين 80 مل)",
      "إبريق تبخير حليب ستانلس ستيل 350 مل مخصص لفن اللاتيه",
      "تامبر معدني ثقيل مقاس 51 ملم لكبس متساوٍ",
      "كيس بن ييرغاتشيفي إثيوبي مختص (250 جرام مجاناً)"
    ],
    features: [
      "توفر أكثر من 3,400 ج.م مقارنة بشراء كل قطعة منفردة",
      "كل ما تحتاجه لبدء تحضير الإسبريسو واللاتيه من أول دقيقة دون أي أدوات ناقصة",
      "ضمان رسمي سنتين للماكينة مع دعم فني لتشغيل الركن المنزلي"
    ],
    bestFor: "من يريد ركن قهوة متكامل وأنيق في منزله بأفضل سعر وضمان شامل",
    couponCode: "BUNDLE3400",
    affiliateSearchQuery: "Delonghi Dedica espresso starter bundle kit"
  },
  {
    id: "pro-barista-master-bundle",
    title: "Pro Specialty Barista Master Kit (Breville + Loveramics + Tools)",
    arabicTitle: "باقة الباريستا المحترف المتكاملة من الحبة إلى اللاتيه آرت",
    badge: "اختيار عشاق المقاهي المتخصصة",
    originalPrice: 46500,
    discountedPrice: 37500,
    discountPercentage: 19,
    rating: 5.0,
    reviewsCount: 960,
    image: "https://images.unsplash.com/photo-1534687941688-6a1ae159163f?w=800&auto=format&fit=crop&q=80",
    itemsIncluded: [
      "ماكينة بريفيل باريستا إكسبريس BES870 الترا (مع مطحنة مدمجة وPID)",
      "طقم فنجانين لوفرامكس معتمدين لبطولات اللاتيه آرت مع الصحون (200 مل)",
      "موزع قهوة دوار وتامبر دقيق مقاس 54 ملم",
      "ميزان باريستا رقمي ذكي مزود بمؤقت استخلاص دقيق بالملي ثانية",
      "إبريق حليب ستانلس ستيل مع شريط حرارة دقيق"
    ],
    features: [
      "وفر 9,000 ج.م كاملة مع باقة المعدات التجارية الشاملة",
      "تحضير فنجان إسبريسو يضاهي أفخم المقاهي المختصة العالمية",
      "أدوات توزيع متطورة تمنع أي تكتل للبن وتضمن استخلاصاً كريمياً مثالياً"
    ],
    bestFor: "عشاق القهوة المختصة الراغبين في تجهيز كافيه مصغر احترافي في المنزل",
    couponCode: "PROBARISTA",
    affiliateSearchQuery: "Breville Barista Express master barista bundle kit"
  },
  {
    id: "royal-italian-heritage-bundle",
    title: "Italian Royal Heritage Espresso Bundle (Gaggia + Royal Cups)",
    arabicTitle: "باقة الفخامة والضيافة الإيطالية الكلاسيكية الملكية",
    badge: "فخامة النخبة والمجالس الراقية",
    originalPrice: 34800,
    discountedPrice: 27900,
    discountPercentage: 20,
    rating: 4.9,
    reviewsCount: 620,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80",
    itemsIncluded: [
      "ماكينة جاجيا كلاسيك برو إيطالية الصنع RI9380 بهيكل ستانلس صلب",
      "طقم فناجين إسبريسو ملكية مذهبة مع صحون رخام طبيعي (6 قطع)",
      "بورتافلتر تجاري مقاس 58 ملم نحاسي مطلي بالكروم",
      "تامبر معاير سبرينج 58 ملم بضغط ثابت 30 رطل"
    ],
    features: [
      "وفر 6,900 ج.م على التشكيلة الكلاسيكية الإيطالية المتوارثة",
      "ضيافة استثنائية تبهر ضيوفك بأفخم فناجين الإسبريسو الرخامية المذهبة",
      "ماكينة تجارية قوية تدوم لعشرات السنين دون تنازل عن نقاء النكهة"
    ],
    bestFor: "أصحاب الذوق الرفيع وعشاق الضيافة الملكية في الفلل والمكاتب الفاخرة",
    couponCode: "ROYALBUNDLE",
    affiliateSearchQuery: "Gaggia Classic Pro espresso bundle with royal cups"
  },
  {
    id: "travel-office-adventure-bundle",
    title: "Travel & Office Espresso Kit (Picopresso + Smart Tumbler)",
    arabicTitle: "باقة الرحلات والمكاتب الذكية السريعة (إسبريسو في أي مكان)",
    badge: "الأكثر ذكاءً للسفر والمغامرات",
    originalPrice: 9200,
    discountedPrice: 6850,
    discountPercentage: 25,
    rating: 4.8,
    reviewsCount: 1420,
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800&auto=format&fit=crop&q=80",
    itemsIncluded: [
      "ماكينة واكاكو بيكوبريسو الاحترافية 18 بار (بورتافلتر مكشوف بدون كهرباء)",
      "مج حراري ذكي بشاشة ديجيتال LED عازل 12 ساعة (500 مل)",
      "حقيبة سفر صلبة EVA فاخرة مبطنة ومقاومة للماء والصدمات",
      "تامبر وموزع وفرشاة تنظيف خاصة بالرحلات"
    ],
    features: [
      "وفر 2,350 ج.م على باقة السفر المتكاملة",
      "إسبريسو كافيهات حقيقي في السيارة، المكتب، التخييم، أو على قمة الجبل",
      "لا تحتاج أي كهرباء، شحن، أو بطاريات نهائياً"
    ],
    bestFor: "المسافرين والموظفين الذين لا يتنازلون عن قهوتهم الممتازة في أي مكان",
    couponCode: "TRAVELKIT",
    affiliateSearchQuery: "Wacaco Picopresso travel kit with smart tumbler"
  }
];
