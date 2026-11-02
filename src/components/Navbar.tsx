import Link from "next/link";
import { Coffee, ShoppingBag, BookOpen, Sparkles, Gauge, Gift, GlassWater } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-stone-900/95 backdrop-blur-md border-b border-stone-800 text-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-amber-600 flex items-center justify-center text-white shadow-lg shadow-amber-900/30 group-hover:scale-105 transition-transform">
            <Coffee className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-lg tracking-tight text-white flex items-center gap-1.5">
              كافي زون <span className="text-amber-500 text-xs px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 font-black tracking-wider">CoffeeZone</span>
            </span>
            <span className="text-[10px] text-stone-400">الاستور الرسمي لماكينات القهوة، الأكواب وركن الباريستا</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-5 text-sm font-medium">
          <a href="#machines-store" className="hover:text-amber-400 transition-colors flex items-center gap-1.5 font-bold text-amber-300">
            <Gauge className="w-4 h-4 text-amber-400" /> استور الماكينات
          </a>
          <a href="#drinkware" className="hover:text-amber-400 transition-colors flex items-center gap-1.5 font-bold text-amber-200">
            <GlassWater className="w-4 h-4 text-amber-400" /> الفناجين والمجات
          </a>
          <a href="#bundles" className="hover:text-rose-400 transition-colors flex items-center gap-1.5 font-bold text-rose-300">
            <Gift className="w-4 h-4 text-rose-400" /> باقات ركن القهوة
          </a>
          <a href="#calculator" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-amber-500" /> حاسبة الباريستا
          </a>
          <a href="#beans" className="hover:text-amber-400 transition-colors flex items-center gap-1.5 text-stone-300">
            <Coffee className="w-4 h-4 text-amber-500" /> أنواع البن
          </a>
          <a href="#admin-crm" className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-emerald-400 text-xs bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-800">
            لوحة الطلبات (CRM)
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#bundles"
            className="text-xs bg-gradient-to-r from-amber-600 via-amber-600 to-rose-600 hover:from-amber-500 hover:to-rose-500 text-white font-black py-2.5 px-4 rounded-xl transition-all shadow-md shadow-amber-900/30 flex items-center gap-1.5"
          >
            <Gift className="w-3.5 h-3.5" />
            <span>باقات التوفير الشاملة</span>
          </a>
        </div>
      </div>
    </header>
  );
}
