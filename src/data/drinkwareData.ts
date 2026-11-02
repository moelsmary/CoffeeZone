export interface DrinkwareItem {
  id: string;
  title: string;
  arabicTitle: string;
  category: "double-wall" | "ceramic-artisanal" | "barista-porcelain" | "royal-vintage" | "travel-smart" | "gibraltar";
  categoryAr: string;
  material: string;
  capacityMl: number;
  capacityLabel: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercentage: number;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  image: string;
  features: string[];
  badge?: string;
  bestFor: string;
  boxIncludes: string;
  couponCode: string;
  affiliateSearchQuery: string;
}

export const DRINKWARE_ITEMS: DrinkwareItem[] = [
  {
    id: "double-wall-espresso-set",
    title: "Double-Walled Borosilicate Glass Espresso Cups (Set of 2)",
    arabicTitle: "طقم كاسات إسبريسو زجاج عازل مزدوج (قطعتين)",
    category: "double-wall",
    categoryAr: "زجاج مزدوج عازل",
    material: "زجاج بوروسيليكات نقي عازل للحرارة مزدوج الجدار",
    capacityMl: 80,
    capacityLabel: "80 مل (إسبريسو سينجل ودبل)",
    originalPrice: 650,
    discountedPrice: 480,
    discountPercentage: 26,
    rating: 4.9,
    reviewsCount: 3840,
    inStock: true,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80",
    badge: "الأكثر مبيعاً للإسبريسو",
    features: [
      "عزل حراري هوائي يحفظ سخونة الإسبريسو والكريمة الذهبية دون تسخين اليدين من الخارج",
      "إيحاء بصري ساحر يجعل القهوة تبدو عائمة في الهواء داخل الكوب",
      "زجاج بوروسيليكات طبي شديد النقاء ومقاوم للخدوش وصدمات الحرارة",
      "مناسب لغسالة الأطباق والميكروويف"
    ],
    bestFor: "عشاق جرعات الإسبريسو النقي والريستريتو اليومية",
    boxIncludes: "2x كاسات زجاج مزدوج عازل سعة 80 مل في علبة هدايا مبطنة",
    couponCode: "CUPS10",
    affiliateSearchQuery: "double wall espresso cups borosilicate glass set"
  },
  {
    id: "double-wall-latte-mugs",
    title: "Double-Walled Borosilicate Glass Latte Mugs with Handle (Set of 2)",
    arabicTitle: "طقم مجات لاتيه زجاج مزدوج عازل بمقبض أنيق (قطعتين)",
    category: "double-wall",
    categoryAr: "زجاج مزدوج عازل",
    material: "زجاج بوروسيليكات عالي النقاء بمقبض مريح",
    capacityMl: 350,
    capacityLabel: "350 مل (لاتيه، كابتشينو، أمريكانو)",
    originalPrice: 950,
    discountedPrice: 720,
    discountPercentage: 24,
    rating: 4.8,
    reviewsCount: 2910,
    inStock: true,
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800&auto=format&fit=crop&q=80",
    badge: "المفضل لمشروبات اللاتيه والمجات الكبيرة",
    features: [
      "تدرج طبقات اللاتيه ماكياتو يظهر بوضوح سينمائي رائع من الخارج",
      "مقبض زجاجي مريح ومتين ملحوم حرارياً بإتقان",
      "قاعدة عريضة تضمن ثباتاً مطلقاً على سطح المكتب والرخام",
      "يحافظ على برودة مشروبات الآيس لاتيه صيفاً وسخونة اللاتيه شتاءً"
    ],
    bestFor: "عشاق الكابتشينو الكبير والسبانش لاتيه والمشروبات الباردة والساخنة",
    boxIncludes: "2x مج زجاج مزدوج عازل بمقبض سعة 350 مل",
    couponCode: "LATTE10",
    affiliateSearchQuery: "double wall glass latte mugs with handle"
  },
  {
    id: "loveramics-egg-barista-cup",
    title: "Loveramics Egg Style Professional Barista Cup & Saucer (200ml)",
    arabicTitle: "فنجان لوفرامكس الاحترافي للاتيه آرت مع الصحن (200 مل)",
    category: "barista-porcelain",
    categoryAr: "بورسلين باريستا معتمد",
    material: "بورسلين تجاري عالي الكثافة معتمد لبطولات اللاتيه العالمية",
    capacityMl: 200,
    capacityLabel: "200 مل (المقاس الرسمي للكابتشينو والفلات وايت)",
    originalPrice: 850,
    discountedPrice: 620,
    discountPercentage: 27,
    rating: 5.0,
    reviewsCount: 1980,
    inStock: true,
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800&auto=format&fit=crop&q=80",
    badge: "المعتمد في بطولات العالم للباريستا",
    features: [
      "قاعدة داخلية بيضاوية مقوسة تساعد الحليب على الدوران بسلاسة وتسهل رسم اللاتيه آرت",
      "جدار بورسلين فائق السماكة يمتص الحرارة ويحافظ على دفء القهوة لأطول وقت",
      "ألوان مطفية فخمة (رمادي حجري، كحلي عميق، أو أبيض ناصع) وملمس ناعم كالحرير",
      "صحن سيراميك متين ومطابق بنفس اللون"
    ],
    bestFor: "من يمتلك ماكينة إسبريسو ويريد احتراف رسم الورود والقلوب باللاتيه آرت",
    boxIncludes: "1x فنجان باريستا Egg سعة 200 مل + 1x صحن بورسلين أصلي",
    couponCode: "BARISTAART",
    affiliateSearchQuery: "Loveramics Egg style cappuccino cup saucer 200ml"
  },
  {
    id: "wabi-sabi-rustic-ceramic-mug",
    title: "Handcrafted Wabi-Sabi Ceramic Coffee Mug with Wood Coaster",
    arabicTitle: "مج فخار وسيراميك يدوي عتيق بأسلوب الوابي سابي الياباني",
    category: "ceramic-artisanal",
    categoryAr: "سيراميك وفخار يدوي",
    material: "طين طبيعي محروق يدوياً في أفران تقليدية بملمس حجري خشن",
    capacityMl: 320,
    capacityLabel: "320 مل (القهوة المقطرة V60 والقهوة الصباحية)",
    originalPrice: 900,
    discountedPrice: 690,
    discountPercentage: 23,
    rating: 4.9,
    reviewsCount: 1450,
    inStock: true,
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&auto=format&fit=crop&q=80",
    badge: "قطعة فنية يدوية فريدة",
    features: [
      "صناعة يدوية دقيقة تجعل كل مج يحمل تموجات ونقوشاً ترابية فريدة لا تتكرر",
      "ملمس حجري دافئ يمنحك شعوراً بالهدوء والتأمل أثناء احتساء قهوتك",
      "مقبض خشبي أو حلقة حجرية متناسقة مع خطوط التصميم الإسكندنافي والياباني",
      "يأتي مع قاعدة كوستر خشبية من شجر الجوز الطبيعي"
    ],
    bestFor: "عشاق الفخامة الهادئة ومحبي تحضير القهوة المقطرة V60 على المكاتب",
    boxIncludes: "1x مج وابي سابي يدوي + 1x قاعدة خشب جوز طبيعي فاخرة",
    couponCode: "RUSTIC10",
    affiliateSearchQuery: "handmade wabi sabi ceramic coffee mug stone coaster"
  },
  {
    id: "royal-vintage-espresso-set",
    title: "Vintage Royal Ottoman & Italian Espresso Cups with Marble Saucers (Set of 6)",
    arabicTitle: "طقم فناجين إسبريسو ملكية مذهبة مع صحون رخامية فاخرة (6 قطع)",
    category: "royal-vintage",
    categoryAr: "أطقم كلاسيكية وملكية",
    material: "بورسلين ملكي إيطالي بحواف مطلية بماء الذهب عيار 18 وصحون رخام",
    capacityMl: 90,
    capacityLabel: "90 مل (إسبريسو إيطالي وقهوة تركية فاخرة)",
    originalPrice: 2200,
    discountedPrice: 1650,
    discountPercentage: 25,
    rating: 4.9,
    reviewsCount: 880,
    inStock: true,
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=800&auto=format&fit=crop&q=80",
    badge: "فخامة الضيافة والمجالس الراقية",
    features: [
      "تصميم كلاسيكي مستوحى من القصور الإيطالية ونقوش الباروك الراقية",
      "حواف وتفاصيل مطلية بماء الذهب عيار 18 المقاوم للبهتان",
      "صحون سداسية من الرخام الطبيعي الفاخر مع حفر مخصص لتثبيت الفنجان",
      "علبة هدايا جلدية فاخرة مخملية مبطنة من الداخل تصلح كأرقى هدية لعشاق القهوة"
    ],
    bestFor: "المناسبات والضيافة الفاخرة وركن القهوة الكلاسيكي الراقي",
    boxIncludes: "6x فناجين بورسلين مذهبة + 6x صحون رخامية في صندوق هدايا ملكي فاخر",
    couponCode: "ROYALCOFFEE",
    affiliateSearchQuery: "vintage royal espresso cups with marble saucers gold rim set"
  },
  {
    id: "gibraltar-cortado-glasses",
    title: "Libbey Style Gibraltar Heavy Fluted Cortado Glasses (Set of 2)",
    arabicTitle: "طقم كاسات كورتادو جبل طارق المضلعة الثقيلة (قطعتين)",
    category: "gibraltar",
    categoryAr: "كاسات كورتادو كلاسيكية",
    material: "زجاج مقوى فائق السماكة ومقاوم للصدمات بثمانية أضلاع كلاسيكية",
    capacityMl: 135,
    capacityLabel: "135 مل (المقاس الأيقوني للكورتادو والبيكولو لاتيه)",
    originalPrice: 550,
    discountedPrice: 390,
    discountPercentage: 29,
    rating: 4.8,
    reviewsCount: 4200,
    inStock: true,
    image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800&auto=format&fit=crop&q=80",
    badge: "كوب الكافيهات العالمية الأيقوني",
    features: [
      "الشكل الأيقوني المضلع بـ 8 أوجه الذي اشتهرت به أرقى المقاهي في سان فرانسيسكو وملبورن",
      "وزن ثقيل وملمس رجولي فاخر يعطي ثباتاً مثالياً في اليد",
      "يبرز توازن نصف الإسبريسو ونصف الحليب المتبخر بدقة في مشروب الكورتادو",
      "زجاج دورا تاف (DuraTuff) المعالج حرارياً ضد الكسر والخدوش"
    ],
    bestFor: "عشاق مشروب الكورتادو، البيكولو، والإسبريسو ماكياتو المكثف",
    boxIncludes: "2x كاسات كورتادو مضلعة سعة 135 مل في تغليف آمن ضد الكسر",
    couponCode: "CORTADO10",
    affiliateSearchQuery: "Gibraltar cortado glasses heavy fluted 4.5 oz set of 2"
  },
  {
    id: "smart-led-travel-tumbler",
    title: "Smart Digital Temperature LED Insulated Coffee Tumbler (500ml)",
    arabicTitle: "مج حراري ذكي للسفر والسيارة مع شاشة LED لعرض الحرارة (500 مل)",
    category: "travel-smart",
    categoryAr: "مجات ذكية للسفر والسيارة",
    material: "ستانلس ستيل طبي عازل 316 فائق المقاومة للأحماض والصدأ",
    capacityMl: 500,
    capacityLabel: "500 مل (سعة وفيرة تدوم طوال اليوم)",
    originalPrice: 850,
    discountedPrice: 590,
    discountPercentage: 30,
    rating: 4.9,
    reviewsCount: 5120,
    inStock: true,
    image: "https://images.unsplash.com/photo-1534687941688-6a1ae159163f?w=800&auto=format&fit=crop&q=80",
    badge: "الأكثر ذكاءً للموظفين والسيارة",
    features: [
      "شاشة لمس LED في الغطاء تعرض درجة حرارة القهوة بالدرجة المئوية فور لمسها دون الحاجة للشحن",
      "عزل حراري هوائي مفرغ مزدوج يحفظ القهوة ساخنة لأكثر من 12 ساعة ومثلجة حتى 24 ساعة",
      "طبقة داخلية من الستانلس ستيل 316 الطبي المقاوم للأحماض لا تغير نكهة البن إطلاقاً",
      "غطاء محكم الإغلاق 100% مانع للتسريب يناسب تماماً حاملات الأكواب في جميع السيارات"
    ],
    bestFor: "الموظفين، سائقي السيارات، والطلاب الذين يتنقلون بقهوتهم طوال اليوم",
    boxIncludes: "1x مج حراري ذكي سعة 500 مل بشاشة ديجيتال مدمجة",
    couponCode: "SMART500",
    affiliateSearchQuery: "smart coffee tumbler with LED temperature display 316 stainless steel"
  },
  {
    id: "minimalist-ceramic-flat-white",
    title: "Minimalist Scandinavian Handleless Ceramic Tumbler (180ml)",
    arabicTitle: "كوب فلات وايت سيراميك إسكندنافي ناعم بدون مقبض (180 مل)",
    category: "ceramic-artisanal",
    categoryAr: "سيراميك وفخار يدوي",
    material: "سيراميك مزدوج مطفي مريح الملمس عازل للحرارة",
    capacityMl: 180,
    capacityLabel: "180 مل (المقاس الذهبي للفلات وايت)",
    originalPrice: 480,
    discountedPrice: 350,
    discountPercentage: 27,
    rating: 4.7,
    reviewsCount: 1680,
    inStock: true,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&auto=format&fit=crop&q=80",
    badge: "بساطة وأناقة المودرن",
    features: [
      "تصميم إسكندنافي عصري بدون مقبض مع شريط سيليكون أو تضليع طبيعي لراحة الإمساك",
      "حافة دقيقة مصقولة تمنح إحساساً ممتعاً ولذيذاً عند ارتشاف القهوة",
      "لون رمادي داكن مطفي (Matte Charcoal) مقاوم للبقع وسهل التنظيف",
      "يتسع تماماً تحت بورتافلتر جميع ماكينات الإسبريسو المنزلية دون إزالة صينية التنقيط"
    ],
    bestFor: "عشاق الفلات وايت والقهوة المودرن في الصباح الهادئ",
    boxIncludes: "1x كوب فلات وايت سيراميك سعة 180 مل",
    couponCode: "MINIMALIST",
    affiliateSearchQuery: "scandinavian handleless ceramic coffee cup 180ml flat white"
  }
];
