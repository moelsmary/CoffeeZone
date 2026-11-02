import { Metadata } from "next";

export const siteConfig = {
  name: "موسوعة القهوة | CoffeeHub",
  description: "المرجع العربي الشامل لكل ما يخص القهوة المختصة، مراجعات أفضل ماكينات الإسبريسو، حبوب البن العالمية، وحاسبة نسب الاستخلاص.",
  url: "https://coffeehub.example.com",
  ogImage: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1200&auto=format&fit=crop&q=80",
};

// JSON-LD Structured Data لمحركات بحث جوجل لتحقيق أعلى ظهور مجاني (SEO Rich Snippets)
export const coffeeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://coffeehub.example.com/#website",
      "url": "https://coffeehub.example.com",
      "name": "موسوعة القهوة",
      "description": "دليل ماكينات وحبوب وطرق تحضير القهوة",
      "inLanguage": "ar"
    },
    {
      "@type": "ItemList",
      "name": "أفضل ماكينات القهوة المنزلية لعام 2026",
      "itemListElement": [
        {
          "@type": "Product",
          "name": "De'Longhi Dedica EC685",
          "description": "ماكينة ديلونجي ديديكا الأصلية للإسبريسو المنزلي 15 بار",
          "offers": {
            "@type": "Offer",
            "priceCurrency": "EGP",
            "price": "10499",
            "availability": "https://schema.org/InStock"
          }
        },
        {
          "@type": "Product",
          "name": "Breville Barista Express",
          "description": "ماكينة بريفيل باريستا إكسبريس الاحترافية مع مطحنة مدمجة",
          "offers": {
            "@type": "Offer",
            "priceCurrency": "EGP",
            "price": "35900",
            "availability": "https://schema.org/InStock"
          }
        }
      ]
    }
  ]
};
