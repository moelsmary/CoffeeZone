export interface CoffeeBean {
  id: string;
  name: string;
  arabicName: string;
  origin: string;
  flavorNotes: string[];
  roastLevel: "فاتح (Light)" | "متوسط (Medium)" | "غامق (Dark)";
  acidity: "منخفضة" | "متوسطة" | "عالية";
  description: string;
  bestBrewMethod: string;
  image: string;
}

export interface BrewingMethod {
  id: string;
  name: string;
  arabicName: string;
  grindSize: string;
  waterRatio: string;
  brewTime: string;
  temperature: string;
  steps: string[];
  equipmentNeeded: string[];
  icon: string;
}

export interface CoffeeMachine {
  id: string;
  name: string;
  arabicName: string;
  brand: string;
  type: "يدوية (Manual)" | "نصف أوتوماتيك" | "أوتوماتيك بالكامل" | "كبسولات";
  priceCategory: "اقتصادي" | "متوسط" | "احترافي" | "فاخر";
  originalPrice: number;
  discountedPrice: number;
  discountPercentage: number;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  warranty: string;
  pumpPressure: string;
  heatingSystem: string;
  portafilterSize: string;
  grinder: string;
  steamWand: string;
  waterTankCapacity: string;
  powerWatt: string;
  features: string[];
  pros: string[];
  cons: string[];
  boxIncludes: string[];
  couponCode: string;
  affiliateSearchQuery: string;
  amazonAffiliateTag?: string;
  image: string;
  gallery?: string[];
  badge?: string;
  bestFor: string;
}

export const COFFEE_BEANS: CoffeeBean[] = [
  {
    id: "ethiopian-yirgacheffe",
    name: "Ethiopian Yirgacheffe",
    arabicName: "بن ييرغاتشيفي إثيوبي",
    origin: "إثيوبيا (أفريقيا)",
    flavorNotes: ["زهور الياسمين", "ليمون وحمضيات", "شاي البابونج"],
    roastLevel: "فاتح (Light)",
    acidity: "عالية",
    description: "تعتبر إثيوبيا مهد القهوة في العالم. يتميز هذا النوع بنكهة فاكهية وزهرية خفيفة ومنعشة جداً لعشاق الترشيح والـ V60.",
    bestBrewMethod: "V60 / كيمكس (Chemex)",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&auto=format&fit=crop&q=60"
  },
  {
    id: "colombian-supremo",
    name: "Colombian Supremo",
    arabicName: "بن كولومبي سوبريمو",
    origin: "كولومبيا (أمريكا الجنوبية)",
    flavorNotes: ["شوكولاتة بالحليب", "كراميل", "مكسرات محمصة"],
    roastLevel: "متوسط (Medium)",
    acidity: "متوسطة",
    description: "البن الكولومبي الكلاسيكي المتوازن والقوام الغني، ممتاز للإسبريسو والمشروبات التي تضاف إليها الحليب.",
    bestBrewMethod: "إسبريسو / فرينش برس (French Press)",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=60"
  },
  {
    id: "brazilian-santos",
    name: "Brazilian Santos",
    arabicName: "بن برازيلي سانتوس",
    origin: "البرازيل (أمريكا الجنوبية)",
    flavorNotes: ["كاكاو داكن", "فول سوداني", "حلاوة السكر البني"],
    roastLevel: "متوسط (Medium)",
    acidity: "منخفضة",
    description: "أكبر منتج للبن في العالم. يتميز بمرارة متزنة وحموضة تكاد تنعدم مع كريمة ذهبية كثيفة، وهو خيار المقاهي المفضل في خلطات الإسبريسو.",
    bestBrewMethod: "ماكينات الإسبريسو / موكا بوت",
    image: "https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=800&auto=format&fit=crop&q=60"
  },
  {
    id: "guatemala-antigua",
    name: "Guatemala Antigua",
    arabicName: "بن جواتيمالا أنتيجوا",
    origin: "جواتيمالا (أمريكا الوسطى)",
    flavorNotes: ["شوكولاتة داكنة", "توابل خفيفة", "تفاح مطبوخ"],
    roastLevel: "متوسط (Medium)",
    acidity: "متوسطة",
    description: "يزرع على سفوح براكين غواتيمالا الغنية بالمعادن، مما يعطيه نكهة مدخنة وحلوة مع تعقيد فاخر في كل رشفة.",
    bestBrewMethod: "تقطير V60 / أمريكانو",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&auto=format&fit=crop&q=60"
  },
  {
    id: "yemeni-mokha",
    name: "Yemeni Mokha",
    arabicName: "بن موكا يمني أصيل",
    origin: "اليمن (الشرق الأوسط)",
    flavorNotes: ["هيل وتوابل شرقية", "تمر مجفف", "شوكولاتة خشنة"],
    roastLevel: "غامق (Dark)",
    acidity: "منخفضة",
    description: "واحد من أقدم وأعرق حبوب البن وأغلاها تاريخياً. معالج بطرق التجفيف الطبيعية التقليدية على أسطح الجبال الوعرة.",
    bestBrewMethod: "القهوة العربية / القهوة التركية",
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&auto=format&fit=crop&q=60"
  }
];

export const BREWING_METHODS: BrewingMethod[] = [
  {
    id: "v60",
    name: "Hario V60 Drip",
    arabicName: "التقطير بقمع V60",
    grindSize: "متوسطة النعومة (مثل ملح الطعام البحري)",
    waterRatio: "1 : 15 (لكل 15 جرام بن : 225 مل ماء)",
    brewTime: "2:30 - 3:00 دقيقة",
    temperature: "90°C - 93°C",
    steps: [
      "ضع فلتر الورق داخل القمع واغسله بماء ساخن للتخلص من طعم الورق وتسخين السيرفر.",
      "ضع 15 جم من البن المطحون طحنة متوسطة، وقم بتسوية السطح.",
      "الصبة الأولى (الترطيب / Bloom): صب 45 مل ماء وانتظر 30-40 ثانية لتخرج الغازات.",
      "الصبة الثانية: صب بحركات دائرية هادئة حتى 150 مل.",
      "الصبة الأخيرة: استكمل الصب حتى 225 مل واترك القهوة تنزل بالكامل واستمتع بنكهة نقية."
    ],
    equipmentNeeded: ["قمع V60", "فلاتر ورقية V60", "إبريق ترشيح بعنق الإوزة", "ميزان رقمي ومؤقت"],
    icon: "Filter"
  },
  {
    id: "espresso",
    name: "Espresso Extraction",
    arabicName: "استخلاص الإسبريسو",
    grindSize: "ناعمة جداً (مثل بودرة السكر الخشنة)",
    waterRatio: "1 : 2 (لكل 18 جرام بن : 36 مل إسبريسو)",
    brewTime: "25 - 30 ثانية",
    temperature: "92°C - 95°C",
    steps: [
      "اطحن 18 جم من حبوب الإسبريسو في البورتافلتر مباشرة.",
      "استخدم موزع القهوة (Distributor) ثم اضغط بالمكبس (Tamper) ضغطة مستوية ومحكمة.",
      "اشطف رأس الماكينة (Flush) لمدة ثانيتين ثم ركّب البورتافلتر.",
      "ابدأ الاستخلاص فوراً وضع الميزان تحت الكوب؛ يجب أن تحصل على 36 جم في 25-28 ثانية.",
      "استمتع بكريمة ذهبية وقوام مركز أو اصنع منه كابتشينو ولاتيه."
    ],
    equipmentNeeded: ["ماكينة إسبريسو 15-9 بار", "مطحنة حبوب مخصصة للإسبريسو", "مكبس (Tamper)", "بورتافلتر"],
    icon: "Zap"
  },
  {
    id: "french-press",
    name: "French Press",
    arabicName: "المكبس الفرنسي (فرينش برس)",
    grindSize: "خشنة (مثل فتات الخبز)",
    waterRatio: "1 : 14 (لكل 20 جرام بن : 280 مل ماء)",
    brewTime: "4:00 دقائق",
    temperature: "94°C",
    steps: [
      "سخن وعاء الفرينش برس بالماء الساخن وتخلص منه.",
      "أضف 20 جم من القهوة الخشنة وضع الماء الساخن كاملاً.",
      "قلّب برفق بواسطة ملعقة خشبية لترطيب كل الحبيبات.",
      "ضع الغطاء دون ضغط المكبس للأسفل، ودع المشروب ينقع لمدة 4 دقائق.",
      "اضغط المكبس ببطء وهدوء للأسفل ثم اسكب القهوة فوراً ولا تتركها بالوعاء حتى لا تصبح مرة."
    ],
    equipmentNeeded: ["إبريق فرينش برس", "ميزان ومؤقت", "مطحنة قهوة"],
    icon: "Coffee"
  },
  {
    id: "moka-pot",
    name: "Moka Pot (Bialetti)",
    arabicName: "الموكا بوت الإيطالية",
    grindSize: "متوسطة النعومة (أنعم من التقطير وأخشن من الإسبريسو)",
    waterRatio: "ملء الحجرة السفلية حتى صمام الأمان",
    brewTime: "4 - 5 دقائق على نار هادئة",
    temperature: "ماء مغلي مسبقاً قبل التجميع",
    steps: [
      "املأ الجزء السفلي بماء مغلي حتى ما تحت صمام الأمان مباشرة.",
      "ضع سلة القهوة واملأها بالبن دون كبس، فقط سوِّ السطح بأصبعك.",
      "ركّب الجزء العلوي بإحكام مستخدماً منشفة لتجنب حرارة الجزء السفلي.",
      "ضعها على نار هادئة جداً واترك الغطاء مفتوحاً لمراقبة خروج القهوة.",
      "عندما يبدأ تدفق القهوة الذهبي ويصدر صوت فقعات، ارفعها فوراً وبرّد القاع تحت صنبور ماء بارد."
    ],
    equipmentNeeded: ["إبريق موكا بوت", "موقد غاز أو كهربائي"],
    icon: "Flame"
  }
];

export const COFFEE_MACHINES: CoffeeMachine[] = [
  {
    id: "delonghi-dedica-ec685",
    name: "De'Longhi Dedica EC685",
    arabicName: "ديلونجي ديديكا EC685 الأصلية",
    brand: "De'Longhi",
    type: "نصف أوتوماتيك",
    priceCategory: "متوسط",
    originalPrice: 11999,
    discountedPrice: 8199,
    discountPercentage: 32,
    rating: 4.7,
    reviewsCount: 14200,
    inStock: true,
    warranty: "ضمان رسمي سنتين من الوكيل المعتمد",
    pumpPressure: "15 بار (مضخة Ulka إيطالية احترافية)",
    heatingSystem: "ثيرموبلوك تسخين فائق السرعة (35 ثانية)",
    portafilterSize: "51 ملم ستانلس ستيل مع باسكت مزدوج",
    grinder: "غير مدمجة (يُنصح بمطحنة خارجية)",
    steamWand: "عصا تبخير معدنية باناريلو قابلة للتعديل للرغوة",
    waterTankCapacity: "1.1 لتر شفاف قابل للإزالة",
    powerWatt: "1300 واط",
    features: [
      "تصميم إيطالي نحيف جداً بعرض 15 سم فقط يناسب أي مطبخ",
      "صينية تنقيط مزدوجة تتسع للأكواب الطويلة والمجات",
      "خاصية إيقاف التدفق الأوتوماتيكي وتحديد كمية الإسبريسو",
      "تسخين سريع وجاهزية تامة خلال نصف دقيقة فقط"
    ],
    pros: [
      "أفضل ماكينة منزلية لبداية احتراف الإسبريسو واللاتيه",
      "تنوع هائل في قطع التعديل (بورتافلتر مكشوف وباسكت غير مضغوط)",
      "استهلاك كهرباء منخفض وسهلة التنظيف والصيانة"
    ],
    cons: [
      "تحتاج مطحنة قهوة خارجية دقيقة للحصول على كريمة احترافية",
      "خفيفة الوزن نسبياً أثناء تركيب البورتافلتر"
    ],
    boxIncludes: ["ماكينة ديديكا", "بورتافلتر معدني", "باسكت فردي ومزدوج وباسكت كبسولات E.S.E", "مكياس وتامبر بلاستيكي", "سائل إزالة الترسبات"],
    couponCode: "DEDICA10",
    affiliateSearchQuery: "Delonghi Dedica EC685 espresso machine",
    image: "/images/machines/delonghi-1.jpg",
    gallery: [
      "/images/machines/delonghi-1.jpg",
      "/images/machines/delonghi-2.jpg",
      "/images/machines/delonghi-3.jpg",
      "/images/machines/delonghi-4.jpg",
      "/images/machines/delonghi-5.jpg",
      "/images/machines/delonghi-6.jpg",
      "/images/machines/delonghi-7.jpg",
      "/images/machines/delonghi-8.jpg"
    ],
    badge: "أقل سعر تنافسي في مصر - خصم 32%",
    bestFor: "المبتدئ وعاشق الإسبريسو واللاتيه في المساحات المدمجة"
  },
  {
    id: "breville-barista-express",
    name: "Breville Barista Express (BES870)",
    arabicName: "بريفيل باريستا إكسبريس BES870 الترا",
    brand: "Breville / Sage",
    type: "نصف أوتوماتيك",
    priceCategory: "احترافي",
    originalPrice: 42000,
    discountedPrice: 34900,
    discountPercentage: 17,
    rating: 4.9,
    reviewsCount: 22800,
    inStock: true,
    warranty: "ضمان سنتين شامل مع صيانة الوكيل",
    pumpPressure: "15 بار مضخة إيطالية مع استخلاص مسبق بضغط منخفض",
    heatingSystem: "ثيرموكويل بنظام تحكم رقمي بدرجة الحرارة (PID)",
    portafilterSize: "54 ملم ستانلس ستيل تجاري مع موجه مزدوج",
    grinder: "مطحنة حبوب مدمجة بتروس مخروطية صلبة و 16 درجة طحن",
    steamWand: "عصا تبخير يدوية احترافية 360 درجة لإنتاج Microfoam للرسم",
    waterTankCapacity: "2.0 لتر مع فلتر مياه مدمج",
    powerWatt: "1850 واط",
    features: [
      "محطة باريستا كاملة من الحبة إلى الفنجان في جهاز واحد",
      "مقياس ضغط تناظري حقيقي (Espresso Pressure Gauge) لضبط الاستخلاص",
      "طحن وتوزيع فوري بجرعة محسوبة داخل البورتافلتر تلقائياً",
      "مخرج ماء ساخن مستقل للشاي ومشروبات الأمريكانو"
    ],
    pros: [
      "جودة إسبريسو تضاهي أرقى الكافيهات المتخصصة",
      "جودة تصنيع فاخرة من الستانلس ستيل المصقول الثقيل",
      "تبخير حليب احترافي ناعم جداً مثالي لفنون اللاتيه آرت"
    ],
    cons: [
      "تحتاج بعض الوقت والتعلم لضبط درجة الطحن في البداية",
      "حجم ووزن كبير على طاولة القهوة (10 كجم)"
    ],
    boxIncludes: ["ماكينة بريفيل باريستا إكسبريس", "بورتافلتر ستانلس 54 ملم", "4 سلات باسكت (مضغوط وغير مضغوط)", "تامبر معدني مغناطيسي مدمج", "إبريق حليب ستانلس ستيل مع مؤشر حرارة", "أدوات تنظيف وفلتر ماء"],
    couponCode: "BARISTA15",
    affiliateSearchQuery: "Breville Barista Express BES870",
    image: "https://images.unsplash.com/photo-1565879381467-a5db3d97b757?w=800&auto=format&fit=crop&q=80",
    badge: "اختيار عشاق القهوة المختصة",
    bestFor: "عشاق القهوة المنزلية الراغبين في تجربة باريستا حقيقية متكاملة"
  },
  {
    id: "philips-lattego-3200",
    name: "Philips 3200 Series LatteGo (EP3246)",
    arabicName: "فيليبس 3200 أوتوماتيك مع نظام لاتيه جو",
    brand: "Philips",
    type: "أوتوماتيك بالكامل",
    priceCategory: "احترافي",
    originalPrice: 32000,
    discountedPrice: 26800,
    discountPercentage: 16,
    rating: 4.8,
    reviewsCount: 19400,
    inStock: true,
    warranty: "ضمان دولي سنتين من فيليبس",
    pumpPressure: "15 بار مضخة إيطالية عالية الدقة",
    heatingSystem: "سخان سريع من الألومنيوم والستانلس ستيل",
    portafilterSize: "مكبس ومستخلص داخلي أوتوماتيكي بالكامل",
    grinder: "مطحنة سيراميك 100% فائقة المتانة بـ 12 مستوى طحن",
    steamWand: "نظام LatteGo الأسرع عالمياً في التنظيف (بدون أنابيب)",
    waterTankCapacity: "1.8 لتر بنظام فلتر AquaClean",
    powerWatt: "1500 واط",
    features: [
      "شاشة لمس ذكية لتحضير 5 مشروبات بلمسة زر واحدة (إسبريسو، كابتشينو، لاتيه ماكياتو، أمريكانو)",
      "نظام حليب LatteGo الثوري يخلط الحليب والهواء بسرعة فائقة وينظف في 15 ثانية تحت الصنبور",
      "فلتر AquaClean يتيح تحضير حتى 5000 كوب دون الحاجة لإزالة الترسبات",
      "إمكانية تعديل كثافة القهوة وحجم المشروب وحرارته بـ 3 درجات"
    ],
    pros: [
      "أسهل ماكينة حليب في التنظيف في العالم على الإطلاق",
      "تطحن الحبوب طازجة لكل فنجان دون أي مجهود يدوي",
      "مطحنة السيراميك لا تسخن البن وتحافظ على أصل النكهة"
    ],
    cons: [
      "صوت المضخة أثناء خفق الحليب مسموع نسبياً",
      "هيكل خارجي من البلاستيك المقوى المتين وليس معدناً كاملاً"
    ],
    boxIncludes: ["ماكينة فيليبس 3200", "نظام حليب LatteGo", "شريط فحص عسر الماء", "فلتر مياه AquaClean", "مكياس مسحوق القهوة", "أنبوب تشحيم للمجموعة"],
    couponCode: "PHILIPS10",
    affiliateSearchQuery: "Philips LatteGo 3200 EP3246",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800&auto=format&fit=crop&q=80",
    badge: "الأسهل والأسرع في الكابتشينو واللاتيه",
    bestFor: "العائلات ومحبي المشروبات بالحليب الذين يبحثون عن أقصى سرعة وتنظيف بدون تعقيد"
  },
  {
    id: "gaggia-classic-pro",
    name: "Gaggia Classic Pro (RI9380)",
    arabicName: "جاجيا كلاسيك برو إيطالية الصنع",
    brand: "Gaggia",
    type: "نصف أوتوماتيك",
    priceCategory: "احترافي",
    originalPrice: 28000,
    discountedPrice: 23500,
    discountPercentage: 16,
    rating: 4.8,
    reviewsCount: 11200,
    inStock: true,
    warranty: "ضمان سنتين إيطالي أصلي",
    pumpPressure: "15 بار مضخة إيطالية مع صمام تفريغ ثلاثي Solenoid Valve",
    heatingSystem: "غلاية ألومنيوم تقليدية سريعة الاستجابة",
    portafilterSize: "58 ملم نحاسي مطلي بالكروم (مقاس الكافيهات التجارية القياسي)",
    grinder: "غير مدمجة (تتطلب مطحنة إسبريسو احترافية)",
    steamWand: "عصا تبخير تجارية بفتحتين للتحكم في المايكروفوم مثل المحترفين",
    waterTankCapacity: "2.1 لتر يمكن تعبئته من الأعلى مباشرة",
    powerWatt: "1425 واط",
    features: [
      "صُنعت يدوياً بالكامل في إيطاليا بهيكل ستانلس ستيل صلب لا يصدأ",
      "بورتافلتر تجاري مقاس 58 ملم يمنح استخلاص متساوي وحرارة ثابتة",
      "صمام تفريغ ثلاثي يمتص الماء الزائد ليترك قرص القهوة جافاً تماماً",
      "أزرار تحكم متأرجحة كلاسيكية متينة وسريعة الاستجابة"
    ],
    pros: [
      "أسطورة الإسبريسو المنزلي لعقود وتعيش لسنوات طويلة",
      "معدات تجارية مطابقة تماماً لمكائن المقاهي المتخصصة",
      "إمكانيات تعديل غير محدودة (PID و OPV 9-bar mod)"
    ],
    cons: [
      "تتطلب مطحنة ممتازة وخبرة للوصول إلى النتيجة المبهرة",
      "لا تحتوي على مقياس ضغط مرئي على الواجهة"
    ],
    boxIncludes: ["ماكينة جاجيا كلاسيك برو", "بورتافلتر تجاري نحاسي 58 ملم", "سلة سينجل ودبل وسلة مضغوطة", "تامبر بلاستيكي ومكياس", "دليل التشغيل والصيانة"],
    couponCode: "GAGGIA10",
    affiliateSearchQuery: "Gaggia Classic Pro espresso machine",
    image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=800&auto=format&fit=crop&q=80",
    badge: "أسطورة الإسبريسو الإيطالي الأصيل",
    bestFor: "عشاق ومحبي الإسبريسو النقي الذين يريدون ماكينة قوية ومعدات كافيهات تجارية"
  },
  {
    id: "delonghi-magnifica-s",
    name: "De'Longhi Magnifica S (ECAM22.110.B)",
    arabicName: "ديلونجي ماجنيفيكا S سمارت أوتوماتيك",
    brand: "De'Longhi",
    type: "أوتوماتيك بالكامل",
    priceCategory: "احترافي",
    originalPrice: 29000,
    discountedPrice: 24500,
    discountPercentage: 15,
    rating: 4.7,
    reviewsCount: 18500,
    inStock: true,
    warranty: "ضمان سنتين من ديلونجي مصر والشرق الأوسط",
    pumpPressure: "15 بار بنظام تحكم ذكي في الضغط",
    heatingSystem: "ثيرموبلوك ثنائي مع تحكم إلكتروني بالحرارة",
    portafilterSize: "مجموعة استخلاص مدمجة أوتوماتيكية قابلة للغسل",
    grinder: "مطحنة معدنية مدمجة صامتة بتروس فولاذية و 13 درجة طحن",
    steamWand: "عصا كابتشينو يدوية بنظام المزج المزدوج للهواء والحليب",
    waterTankCapacity: "1.8 لتر يُسحب من الأمام لسهولة الاستخدام",
    powerWatt: "1450 واط",
    features: [
      "نظام Tubeless من ديلونجي يقلل بقايا القهوة داخل الماكينة لأقل حد",
      "قرص دوار للتحكم الدقيق في تركيز البن وكمية الفنجان (من رشفة قصيرة لماج طويل)",
      "إمكانية استخدام حبوب البن الكاملة أو مسحوق القهوة المطحون مسبقاً",
      "برامج غسيل وإزالة ترسبات كلسية أوتوماتيكية مبرمجة مسبقاً"
    ],
    pros: [
      "أكثر ماكينة بضغطة زر مبيعاً واعتمادية في العالم",
      "مطحنة مدمجة ممتازة توفر ثمن شراء مطحنة مستقلة",
      "مجموعة التخمير بالكامل تخرج وتغسل تحت الماء بسهولة تامة"
    ],
    cons: [
      "التبخير يحتاج تحريك يدوي للإبريق بخلاف ماكينات الحليب الأوتوماتيكية",
      "واجهة أزرار وأيقونات وليست شاشة لمس ملونة"
    ],
    boxIncludes: ["ماكينة ماجنيفيكا S", "مكياس بن مطحون", "سائل إزالة ترسبات من ديلونجي", "فرشاة تنظيف", "كتيب التعليمات"],
    couponCode: "MAGNIFICA10",
    affiliateSearchQuery: "Delonghi Magnifica S espresso machine",
    image: "/images/machines/delonghi-2.jpg",
    gallery: [
      "/images/machines/delonghi-2.jpg",
      "/images/machines/delonghi-3.jpg",
      "/images/machines/delonghi-4.jpg",
      "/images/machines/delonghi-5.jpg"
    ],
    badge: "الأكثر اعتمادية وعمراً طويلاً",
    bestFor: "من يريد فنجان إسبريسو وكابتشينو طازج مطحون فوراً كل صباح دون أي خطوات يدوية"
  },
  {
    id: "breville-barista-touch",
    name: "Breville Barista Touch (BES880)",
    arabicName: "بريفيل باريستا تاتش شاشة ذكية BES880",
    brand: "Breville / Sage",
    type: "نصف أوتوماتيك",
    priceCategory: "فاخر",
    originalPrice: 58000,
    discountedPrice: 48900,
    discountPercentage: 15,
    rating: 4.9,
    reviewsCount: 8900,
    inStock: true,
    warranty: "ضمان شامل سنتين من الوكيل المعتمد",
    pumpPressure: "15 بار بنظام ThermoJet إيطالي ثوري",
    heatingSystem: "ثيرموجيت ThermoJet جاهز للعمل خلال 3 ثوانٍ فقط!",
    portafilterSize: "54 ملم ستانلس ستيل تجاري مع موزع دقيق",
    grinder: "مطحنة مخروطية متطورة بجرعة رقمية محسوبة بدقة الميكروثانية",
    steamWand: "عصا تبخير أوتوماتيكية بالكامل مع حساس حرارة رقمي لـ 8 درجات رغوة",
    waterTankCapacity: "2.0 لتر مع إضاءة خزان مدمجة",
    powerWatt: "1680 واط",
    features: [
      "شاشة لمس ملونة تفاعلية تعرض قائمة المشروبات وتوجهك خطوة بخطوة",
      "تسخين فوري فائق السرعة خلال 3 ثوانٍ دون أي انتظار",
      "تبخير أوتوماتيكي بالكامل: ضع الإبريق والماكينة ترسم لك المايكروفوم وتحدد الحرارة",
      "إمكانية حفظ حتى 8 مشروبات مخصصة بأسمائك وأيقوناتك المفضلة"
    ],
    pros: [
      "قمة التكنولوجيا والرفاهية والتحكم المنزلي بدون أي مجهود",
      "جودة إسبريسو ورغوة تماثل أفضل ماكينات المقاهي المتخصصة العالمية",
      "سرعة استجابة مذهلة وتبديل فوري بين الاستخلاص والتبخير"
    ],
    cons: [
      "استثمار عالي الفئة",
      "تتطلب الحفاظ على نظافة حساس التبخير الحراري"
    ],
    boxIncludes: ["ماكينة باريستا تاتش", "بورتافلتر 54 ملم", "أداة Razor لضبط مستوى القهوة", "إبريق حليب ستانلس ستيل", "أقراص تنظيف وفلتر ماء"],
    couponCode: "TOUCH20",
    affiliateSearchQuery: "Breville Barista Touch BES880",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=80",
    badge: "فخامة التكنولوجيا والشاشة الذكية",
    bestFor: "عشاق الرفاهية الذين يريدون أعلى جودة قهوة كافيهات بلمسة شاشة ملونة"
  },
  {
    id: "rocket-appartamento",
    name: "Rocket Appartamento Espresso Machine",
    arabicName: "روكيت أبارتمنتو الإيطالية الفاخرة",
    brand: "Rocket Espresso",
    type: "نصف أوتوماتيك",
    priceCategory: "فاخر",
    originalPrice: 85000,
    discountedPrice: 72000,
    discountPercentage: 15,
    rating: 5.0,
    reviewsCount: 3200,
    inStock: true,
    warranty: "ضمان 3 سنوات من روكيت ميلانو",
    pumpPressure: "مضخة اهتزازية احترافية مع رأس مجموعة E61 أسطوري",
    heatingSystem: "غلاية نحاسية عازلة للحرارة سعة 1.8 لتر بنظام Heat Exchanger",
    portafilterSize: "58 ملم تجاري ثقيل مطلي بالكروم المقاوم للتآكل",
    grinder: "غير مدمجة (ماكينة تجارية احترافية)",
    steamWand: "عصا تبخير بقوة تجارية كاملة لا تنتهي مع خاصية اللمس البارد Cool Touch",
    waterTankCapacity: "2.5 لتر مع حساس استشعار انخفاض الماء",
    powerWatt: "1200 واط",
    features: [
      "تصميم ميلانو الأيقوني مع دوائر جانبية أنيقة ومعدن مصقول بالكامل",
      "رأس مجموعة E61 الشهير يحافظ على ثبات حراري مطلق في كل رشفة",
      "نظام المبادلات الحرارية (HX) يسمح بالاستخلاص وتبخير الحليب معاً في نفس اللحظة",
      "مصنوعة يدوياً في إيطاليا بأعلى معايير ماكينات الكافيهات العالمية"
    ],
    pros: [
      "أداء استخلاص وتبخير تجاري حقيقي يدوم لعشرات السنين",
      "قطعة فنية فاخرة تزين أي ركن قهوة منزلي راقٍ",
      "قوة تبخير خارقة تجهز إبريق الحليب في ثوانٍ معدودة"
    ],
    cons: [
      "فئة سعرية عليا للمحترفين فقط",
      "تحتاج وقت تسخين مبدئي حوالي 15-20 دقيقة لوصول رأس E61 للحرارة المثلى"
    ],
    boxIncludes: ["ماكينة روكيت أبارتمنتو", "بورتافلتر أحادي المخرج", "بورتافلتر ثنائي المخرج", "باسكت كفيف للتنظيف العكسي", "تامبر معدني أصلي من روكيت", "فرشاة تنظيف ودليل التشغيل"],
    couponCode: "ROCKETVIP",
    affiliateSearchQuery: "Rocket Appartamento espresso machine",
    image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=800&auto=format&fit=crop&q=80",
    badge: "النخبة والمقاهي المتخصصة",
    bestFor: "المحترف وخبير القهوة الذي يبحث عن تحفة إيطالية تدوم مدى الحياة"
  },
  {
    id: "nespresso-inissia",
    name: "Nespresso Inissia Krups / De'Longhi",
    arabicName: "نسبريسو إنيسيا الأصلية كبسولات",
    brand: "Nespresso",
    type: "كبسولات",
    priceCategory: "اقتصادي",
    originalPrice: 6500,
    discountedPrice: 4850,
    discountPercentage: 25,
    rating: 4.6,
    reviewsCount: 31000,
    inStock: true,
    warranty: "ضمان سنتين معتمد من نسبريسو",
    pumpPressure: "19 بار ضغط فائق لاستخلاص الكريمة الكثيفة",
    heatingSystem: "تسخين فائق السرعة خلال 25 ثانية فقط",
    portafilterSize: "غرفة كبسولات نسبريسو الأصلية",
    grinder: "تستخدم كبسولات مسبقة الإحكام والتحضير",
    steamWand: "غير متضمنة (يمكن إضافة جهاز Aeroccino لخفق الحليب)",
    waterTankCapacity: "0.7 لتر شفاف وسهل النقل",
    powerWatt: "1260 واط",
    features: [
      "حجم مدمج خفيف الوزن جداً وسهل النقل إلى المكتب أو الرحلات",
      "زران للتحكم المبرمج: زر للإسبريسو (40 مل) وزر للونجو (110 مل)",
      "نظام إيقاف تلقائي موفر للطاقة بعد 9 دقائق من عدم الاستخدام",
      "حاوية داخلية تتسع لـ 11 كبسولة مستعملة"
    ],
    pros: [
      "أسرع وأرخص طريقة للحصول على قهوة بدون أي فوضى أو تنظيف",
      "توافق تام مع مئات نكهات الكبسولات المتوفرة بكل السوبرماركتات",
      "جودة تصنيع سويسرية معتمدة ومضمونة"
    ],
    cons: [
      "تكلفة الكبسولات على المدى الطويل أعلى من بن القهوة",
      "لا تتيح التحكم اليدوي في الطحن أو الضغط"
    ],
    boxIncludes: ["ماكينة نسبريسو إنيسيا", "مجموعة كبسولات ترحيبية 14 كبسولة متنوعة مجاناً", "كتيب الإرشادات والضمان"],
    couponCode: "PODS10",
    affiliateSearchQuery: "Nespresso Inissia coffee machine",
    image: "https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=800&auto=format&fit=crop&q=80",
    badge: "الأكثر سرعة ومناسبة للمكاتب",
    bestFor: "المكاتب والموظفين ومن يريد قهوة سريعة بنكهة مضمونة في 30 ثانية"
  },
  {
    id: "wacaco-picopresso",
    name: "Wacaco Picopresso Portable",
    arabicName: "واكاكو بيكوبريسو الاحترافية للسفر",
    brand: "Wacaco",
    type: "يدوية (Manual)",
    priceCategory: "اقتصادي",
    originalPrice: 7200,
    discountedPrice: 5600,
    discountPercentage: 22,
    rating: 4.8,
    reviewsCount: 4300,
    inStock: true,
    warranty: "ضمان دولي سنتين من واكاكو",
    pumpPressure: "18 بار مكبس ضغط يدوي احترافي حقيقي",
    heatingSystem: "تعتمد على إضافة الماء الساخن (بدون بطارية أو كهرباء)",
    portafilterSize: "52 ملم باسكت ستانلس ستيل مكشوف (Naked Bottomless)",
    grinder: "غير مدمجة (تحتاج مطحنة يدوية أو كهربائية دقيقة)",
    steamWand: "غير متوفرة (متخصصة في الإسبريسو فقط)",
    waterTankCapacity: "80 مل (جرعة إسبريسو دبل كاملة)",
    powerWatt: "تعمل بدون كهرباء (ميكانيكية يدوية بالكامل)",
    features: [
      "أصغر ماكينة إسبريسو حقيقية احترافية في العالم توضع في راحة اليد",
      "بورتافلتر مكشوف يسمح برؤية تدفق الكريمة الذهبية اللذيذة",
      "مكبس مضخة هيدروليكية يدوية مبتكرة تعطي ضغطاً يصل لـ 18 بار",
      "هيكل صلب متين ومقاوم للصدمات مخصص للسفر والتخييم والرحلات"
    ],
    pros: [
      "إسبريسو احترافي حقيقي بكريمة غنية تضاهي الماكينات الكبيرة",
      "لا تحتاج أي مصدر كهرباء أو شحن إطلاقاً",
      "وزن خفيف جداً يسهل حملها داخل أي حقيبة ظهر"
    ],
    cons: [
      "تتطلب مطحنة قهوة دقيقة جداً للاستخلاص الصحيح",
      "تحضير كوب واحد فقط في كل مرة"
    ],
    boxIncludes: ["بيكوبريسو", "بورتافلتر مكشوف 52 ملم", "تامبر معدني مخصص", "حلقة توزيع القهوة Funnel", "فرشاة تنظيف وحافظة صلبة فاخرة للسفر"],
    couponCode: "TRAVEL10",
    affiliateSearchQuery: "Wacaco Picopresso portable espresso",
    image: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=800&auto=format&fit=crop&q=80",
    badge: "الأفضل للسفر والمغامرات",
    bestFor: "عشاق التخييم والسفر والرحلات الذين لا يتنازلون عن إسبريسو كافيهات في أي مكان"
  },
  {
    id: "bialetti-moka-induction",
    name: "Bialetti Moka Induction / Brikka",
    arabicName: "بياليتي موكا بوت الأصلية الإيطالية",
    brand: "Bialetti",
    type: "يدوية (Manual)",
    priceCategory: "اقتصادي",
    originalPrice: 3500,
    discountedPrice: 2450,
    discountPercentage: 30,
    rating: 4.8,
    reviewsCount: 26000,
    inStock: true,
    warranty: "ضمان الجودة الإيطالية من بياليتي",
    pumpPressure: "ضغط بخار طبيعي يصل لـ 2 - 3 بار",
    heatingSystem: "موقد غاز، كهرباء، أو موقد حث كهرومغناطيسي (Induction)",
    portafilterSize: "سلة ألومنيوم غذائي إيطالي قياسي",
    grinder: "تستخدم بن بدرجة طحن متوسطة النعومة",
    steamWand: "غير متوفرة",
    waterTankCapacity: "سعة 4 إلى 6 أكواب إسبريسو غني",
    powerWatt: "حرارة الموقد المباشرة",
    features: [
      "صُنعت في إيطاليا بواسطة بياليتي مخترع الموكا بوت منذ 1933",
      "قاعدة مزدوجة من الستانلس ستيل متوافقة مع كل أنواع المواقد الحديثة",
      "صمام أمان بياليتي الإيطالي الحاصل على براءة اختراع وقابل للفحص والتنظيف",
      "طعم قهوة إيطالية تقليدي كثيف وغني مع نكهة لا تُنسى"
    ],
    pros: [
      "سعر اقتصادي جداً ويعيش لعشرات السنين دون أعطال",
      "سهلة الاستخدام وسريعة التحضير في 4 دقائق",
      "لا تحتوي على أي بوردات إلكترونية أو مضخات معرضة للتلف"
    ],
    cons: [
      "لا تعطي كريمة إسبريسو 9 بار المضغوطة مثل الماكينات الكهربائية",
      "لا تغسل في غسالة الصحون للحفاظ على معدن الألومنيوم"
    ],
    boxIncludes: ["إبريق موكا بوت بياليتي إندكشن", "سلة البن", "جوان سيليكون احتياطي", "كتيب الاستخدام"],
    couponCode: "MOKA10",
    affiliateSearchQuery: "Bialetti Moka Induction espresso maker",
    image: "https://images.unsplash.com/photo-1507914372368-b2b085b925a1?w=800&auto=format&fit=crop&q=80",
    badge: "الأصالة الإيطالية بأقل تكلفة",
    bestFor: "عشاق القهوة الإيطالية التقليدية الكثيفة بدون مصاريف وصيانة"
  }
];
