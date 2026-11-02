import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  title: "CoffeeZone | كافي زون - استور ماكينات القهوة، أدوات الباريستا والأكواب الفاخرة",
  description: "المتجر والوجهة الأولى لعشاق القهوة في مصر والشرق الأوسط: أفضل ماكينات القهوة والإسبريسو، بكجات ركن القهوة المنزلي، أكواب ومجات فاخرة، ومطاحن بأقوى عروض وتخفيضات مع ضمان معتمد.",
  keywords: [
    "كافي زون",
    "CoffeeZone",
    "ماكينات قهوة",
    "ماكينة اسبريسو",
    "ديلونجي ديديكا",
    "بريفيل باريستا",
    "ركن القهوة المنزلي",
    "أدوات باريستا",
    "أكواب قهوة فاخرة",
    "فناجين اسبريسو",
    "مطحنة قهوة",
    "V60",
    "عروض ماكينات القهوة مصر",
    "اسعار ماكينات القهوة"
  ],
  openGraph: {
    title: "CoffeeZone | كافي زون - أفضل ماكينات القهوة وركن الباريستا",
    description: "عروض حصرية على ماكينات الإسبريسو، بكجات ركن القهوة، والأكواب الفاخرة بأسعار تنافسية وضمان رسمي.",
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
        {/* سكربت Google AdSense: قم باستبدال ca-pub-XXXXXXXXXXXXXXXX بالمعرف الخاص بك */}
        {/* <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossOrigin="anonymous"></script> */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "CoffeeZone | كافي زون",
              "url": "https://coffeezone.vercel.app",
              "description": "استور ماكينات القهوة وأدوات الباريستا والأكواب الفاخرة بأفضل الأسعار"
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased bg-stone-50 text-stone-900 selection:bg-amber-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
