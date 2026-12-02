import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  title: "Infinity Mall | إنفينيتي مول - مجلة النخبة: القهوة، الموضة، العناية، العطور والمكتبة",
  description: "بوابة Infinity Mall الفاخرة لأسلوب الحياة والمعرفة: موسوعة القهوة المختصة وطرق التحضير، أسرار العناية بالبشرة، صيحات الأزياء الرجالية والنسائية، أفخم العطور العالمية ومكتبة الكتب والمراجع الرقمية.",
  keywords: [
    "Infinity Mall",
    "إنفينيتي مول",
    "مجلة مول",
    "القهوة المختصة",
    "طرق تحضير القهوة",
    "حبوب بن أرابيكا",
    "العناية بالبشرة",
    "مرطبات البشرة",
    "الروتين الكوري",
    "أزياء رجالي",
    "أزياء نسائية",
    "عطور نيش",
    "عطور شرقية وفخمة",
    "مكتبة كتب وتطوير ذات",
    "ملخصات كتب"
  ],
  openGraph: {
    title: "Infinity Mall | إنفينيتي مول - البوابة الفاخرة لأسلوب الحياة والمعرفة",
    description: "مقالات حصرية وأدلة احترافية في عالم القهوة، الجمال، الأزياء، العطور، ومكتبة الكتب القيمة.",
    type: "website",
    locale: "ar_AR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} h-full scroll-smooth`}>
      <head>
        {/* كود التحقق والمصادقة من Google AdSense */}
        <meta name="google-adsense-account" content="ca-pub-1184408169934502" />
        {/* سكربت Google AdSense المعتمد */}
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER || "ca-pub-1184408169934502"}`}
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Infinity Mall | إنفينيتي مول",
              "url": "https://infinity-mall.vercel.app",
              "description": "مجلة وبوابة أسلوب الحياة الفاخر والمعرفة الشاملة"
            })
          }}
        />
      </head>
      <body className="font-sans antialiased bg-stone-50 dark:bg-[#0a0908] text-stone-900 dark:text-stone-100 min-h-full flex flex-col selection:bg-amber-500 selection:text-stone-950">
        {children}
      </body>
    </html>
  );
}
