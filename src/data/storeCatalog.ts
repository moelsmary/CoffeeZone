// إعدادات شبكات العمولة والأفلييت
export interface AffiliateNetwork {
  id: string;
  name: string;
  nameAr: string;
  defaultCommission: string;
  cookieDuration: string;
  supportedCategories: string[];
}

export const AFFILIATE_NETWORKS: AffiliateNetwork[] = [
  {
    id: "amazon",
    name: "Amazon Associates",
    nameAr: "برنامج أمازون أفلييت (مصر / الخليج)",
    defaultCommission: "4% - 9%",
    cookieDuration: "24 ساعة (مع أي عملية شراء سلة كاملة)",
    supportedCategories: ["قهوة وماكينات", "أجهزة منزلية", "أزياء وملابس"]
  },
  {
    id: "noon",
    name: "Noon Partners",
    nameAr: "برنامج شركاء نون وكوبونات الخصم",
    defaultCommission: "5% - 10% + كاش باك",
    cookieDuration: "كوبون خصم مباشر دائم للعميل",
    supportedCategories: ["أزياء وموضة", "معدات ومشروبات"]
  },
  {
    id: "shein",
    name: "SHEIN VIP Affiliate",
    nameAr: "أفلييت شي إن (ArabClicks / Admitad)",
    defaultCommission: "10% - 20%",
    cookieDuration: "30 يوماً من خلال الروابط والكوبونات",
    supportedCategories: ["أزياء نسائية", "ملابس محجبات", "اوتفيت كاجوال ورسمي"]
  }
];

// أكواد الخصم والـ Tags الخاصة بك
export const STORE_SETTINGS = {
  amazonTag: "smartdeals-21",
  noonCoupon: "COFFEE10",
  sheinCoupon: "STYLE20",
  whatsappNumber: "201093303340", // لتلقي طلبات العملاء المباشرة
};

export interface ProductItem {
  id: string;
  title: string;
  titleEn: string;
  category: "coffee" | "fashion";
  subCategory: string; // espresso, grinder, drip, hijab, casual, dresses
  brand: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercentage: number;
  rating: number;
  reviewsCount: number;
  platform: "amazon" | "noon" | "shein";
  couponCode?: string;
  features: string[];
  image: string;
  badge?: string;
  searchQuery: string;
  inStock: boolean;
}

export const STORE_PRODUCTS: ProductItem[] = [
  // ===================== منتجات القهوة =====================
  {
    id: "delonghi-dedica-ec685",
    title: "ماكينة ديلونجي ديديكا الأصلية EC685 للإسبريسو واللاتيه",
    titleEn: "De'Longhi Dedica EC685 Espresso Machine",
    category: "coffee",
    subCategory: "ماكينات إسبريسو",
    brand: "De'Longhi",
    originalPrice: 13500,
    discountedPrice: 10499,
    discountPercentage: 22,
    rating: 4.8,
    reviewsCount: 1420,
    platform: "amazon",
    couponCode: "SAVE10",
    features: ["مضخة ضغط 15 بار إيطالية", "تسخين في 40 ثانية", "عصا تبخير لكابتشينو احترافي"],
    image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=800&auto=format&fit=crop&q=60",
    badge: "الأكثر طلباً",
    searchQuery: "Delonghi Dedica EC685",
    inStock: true
  },
  {
    id: "timemore-c3-grinder",
    title: "مطحنة تايمور C3 اليدوية بتروس فولاذية (نسخة 2026)",
    titleEn: "Timemore Chestnut C3 Manual Coffee Grinder",
    category: "coffee",
    subCategory: "مطاحن قهوة",
    brand: "Timemore",
    originalPrice: 4200,
    discountedPrice: 3150,
    discountPercentage: 25,
    rating: 4.9,
    reviewsCount: 890,
    platform: "amazon",
    features: ["تروس فولاذية S2C حادة", "طحن فائق الدقة للإسبريسو والتقطير", "هيكل ألومنيوم غير قابل للانزلاق"],
    image: "https://images.unsplash.com/photo-1589396575653-c09c794ff6a6?w=800&auto=format&fit=crop&q=60",
    badge: "توصية الباريستا",
    searchQuery: "Timemore C3 coffee grinder",
    inStock: true
  },
  {
    id: "v60-complete-barista-kit",
    title: "مجموعة تقطير القهوة V60 المتكاملة (قمع سيراميك + سيرفر + فلاتر + إبريق ترشيح)",
    titleEn: "Complete V60 Pour Over Coffee Dripper Set",
    category: "coffee",
    subCategory: "أدوات التقطير",
    brand: "Barista Pro",
    originalPrice: 2200,
    discountedPrice: 1599,
    discountPercentage: 27,
    rating: 4.7,
    reviewsCount: 650,
    platform: "amazon",
    features: ["سيرفر زجاجي مقاوم للحرارة 600 مل", "إبريق ترشيح بعنق الإوزة مع غطاء", "100 فلتر ورقي طبيعي"],
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=60",
    badge: "عرض التوفير",
    searchQuery: "V60 coffee dripper set kettle server",
    inStock: true
  },
  {
    id: "breville-barista-bes870",
    title: "ماكينة بريفيل باريستا إكسبريس الاحترافية مع مطحنة مدمجة",
    titleEn: "Breville Barista Express BES870",
    category: "coffee",
    subCategory: "ماكينات إسبريسو",
    brand: "Breville / Sage",
    originalPrice: 42000,
    discountedPrice: 35900,
    discountPercentage: 15,
    rating: 4.9,
    reviewsCount: 2280,
    platform: "amazon",
    features: ["مطحنة حبوب مخروطية مدمجة", "تحكم رقمي PID في الحرارة", "مقياس ضغط دقيق لاستخلاص الكافيهات"],
    image: "https://images.unsplash.com/photo-1534687941688-6a1ae159163f?w=800&auto=format&fit=crop&q=60",
    badge: "اختيار المحترفين",
    searchQuery: "Breville Barista Express BES870",
    inStock: true
  },
  {
    id: "nespresso-inissia-capsule",
    title: "ماكينة كبسولات نسبريسو إنيسيا مع هدية باقة تذوق كبسولات",
    titleEn: "Nespresso Inissia Espresso Capsule Machine",
    category: "coffee",
    subCategory: "ماكينات كبسولات",
    brand: "Nespresso",
    originalPrice: 7200,
    discountedPrice: 5699,
    discountPercentage: 21,
    rating: 4.6,
    reviewsCount: 4200,
    platform: "noon",
    couponCode: STORE_SETTINGS.noonCoupon,
    features: ["ضغط مضخة 19 بار", "تسخين سريع في 25 ثانية", "حجم فائق الصغر موفر للمساحة"],
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800&auto=format&fit=crop&q=60",
    badge: "خصم نون إضافي",
    searchQuery: "Nespresso Inissia machine",
    inStock: true
  },

  // ===================== منتجات الملابس والأزياء =====================
  {
    id: "hijab-modest-linen-abaya",
    title: "عباية وطقم صيفي مودرن لينين فاخر للمحجبات (تصميم بوهو راقي)",
    titleEn: "Modest Linen Maxi Outfit for Hijabis",
    category: "fashion",
    subCategory: "أزياء محجبات",
    brand: "SHEIN Modely",
    originalPrice: 1950,
    discountedPrice: 1290,
    discountPercentage: 34,
    rating: 4.9,
    reviewsCount: 3800,
    platform: "shein",
    couponCode: STORE_SETTINGS.sheinCoupon,
    features: ["قماش كتان معالج عالي النعومة", "قصة فضفاضة مريحة وعصرية", "متوفرة بمقاسات متعددة وألوان نود هادئة"],
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=60",
    badge: "الأكثر مبيعاً بالموسم",
    searchQuery: "modest women fashion dress abaya linen",
    inStock: true
  },
  {
    id: "casual-chic-blazer-set",
    title: "بليزر كاجوال أوفرسايز أنيق مناسب للعمل والجامعة والإطلالات اليومية",
    titleEn: "Oversized Casual Chic Blazer Set",
    category: "fashion",
    subCategory: "كاجوال & رسمي",
    brand: "Trendyol / SHEIN",
    originalPrice: 1600,
    discountedPrice: 999,
    discountPercentage: 37,
    rating: 4.7,
    reviewsCount: 1950,
    platform: "shein",
    couponCode: STORE_SETTINGS.sheinCoupon,
    features: ["قصة كورية تريندي واسعة", "جيوب عملية وبطانة داخلية ناعمة", "سهل التنسيق مع بنطال قماش أو جينز"],
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=60",
    badge: "خصم 37% + كود",
    searchQuery: "oversized blazer women outfit",
    inStock: true
  },
  {
    id: "hijab-chiffon-scarf-bundle",
    title: "طقم حجاب شيفون حريري فاخر متدرج الألوان (بكج 5 ألوان أساسية)",
    titleEn: "Luxury Silk Chiffon Hijab Bundle 5-Pack",
    category: "fashion",
    subCategory: "حجاب واكسسوارات",
    brand: "Noon Fashion",
    originalPrice: 850,
    discountedPrice: 520,
    discountPercentage: 39,
    rating: 4.8,
    reviewsCount: 4210,
    platform: "noon",
    couponCode: STORE_SETTINGS.noonCoupon,
    features: ["مقاومة للتجعد وثابتة طوال اليوم", "ألوان محايدة (بيج، كشمير، أوف وايت، أسود، موكا)", "خامة باردة مسامية"],
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=60",
    badge: "بكج التوفير",
    searchQuery: "chiffon hijab scarf bundle 5 pack",
    inStock: true
  },
  {
    id: "streetwear-denim-jacket-outfit",
    title: "جاكيت جينز ستريت ستايل كاجوال مع تفاصيل تطريز عصرية",
    titleEn: "Trendy Denim Streetwear Outfit Jacket",
    category: "fashion",
    subCategory: "كاجوال & رسمي",
    brand: "Amazon Fashion",
    originalPrice: 1450,
    discountedPrice: 1050,
    discountPercentage: 28,
    rating: 4.6,
    reviewsCount: 1120,
    platform: "amazon",
    couponCode: "AMZCLOTHES",
    features: ["جينز قطني ثقيل يدوم طويلاً", "تصميم شبابي عصري للجنسين", "أزرار معدنية متينة ومقاومة للصدأ"],
    image: "https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=800&auto=format&fit=crop&q=60",
    badge: "شحن مجاني",
    searchQuery: "trendy denim jacket streetwear",
    inStock: true
  },
  {
    id: "elegant-evening-pleated-dress",
    title: "فستان سواريه بليسيه ماكسي محتشم للمناسبات والأفراح",
    titleEn: "Elegant Pleated Maxi Evening Dress",
    category: "fashion",
    subCategory: "فساتين وسواريه",
    brand: "SHEIN Privé",
    originalPrice: 2800,
    discountedPrice: 1890,
    discountPercentage: 32,
    rating: 4.9,
    reviewsCount: 2400,
    platform: "shein",
    couponCode: STORE_SETTINGS.sheinCoupon,
    features: ["خامة ساتان ناعمة مع ثنيات بليسيه أنيقة", "أكمام كاملة وتغطية محتشمة", "حزام خصر يبرز القوام بتناسق راقي"],
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=60",
    badge: "تريند المناسبات",
    searchQuery: "modest pleated evening maxi dress",
    inStock: true
  }
];

// توليد رابط الأفلييت الذكي للمنتج بناءً على منصته
export function generateSmartProductAffiliateUrl(product: ProductItem): string {
  const query = encodeURIComponent(product.searchQuery);
  switch (product.platform) {
    case "amazon":
      return `https://www.amazon.eg/s?k=${query}&tag=${STORE_SETTINGS.amazonTag}`;
    case "noon":
      // في نون يدخل بالبحث ويتم تطبيق الكوبون
      return `https://www.noon.com/egypt-ar/search/?q=${query}&utm_source=affiliate&coupon=${STORE_SETTINGS.noonCoupon}`;
    case "shein":
      return `https://ar.shein.com/pdsearch/${query}?aff_id=smartdeals&coupon=${STORE_SETTINGS.sheinCoupon}`;
    default:
      return `https://www.amazon.eg/s?k=${query}&tag=${STORE_SETTINGS.amazonTag}`;
  }
}
