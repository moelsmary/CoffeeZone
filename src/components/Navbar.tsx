import Link from "next/link";
import { Coffee, Gauge, Gift, GlassWater, BookOpen } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-stone-950/95 backdrop-blur-md border-b border-stone-800/80 text-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-stone-900 border border-stone-700/80 flex items-center justify-center text-amber-500 group-hover:border-amber-500/50 transition-colors">
            <Coffee className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-base sm:text-lg tracking-tight text-white flex items-center gap-2">
              CoffeeZone
              <span className="text-[10px] text-stone-400 font-medium border-r border-stone-700 pr-2">كافي زون</span>
            </span>
            <span className="text-[10px] text-stone-400 tracking-wide">بوتيك ماكينات وأدوات القهوة المختصة</span>
          </div>
        </Link>

        {/* Minimal Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-stone-300">
          <a href="#machines-store" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5 text-stone-400" />
            <span>ماكينات القهوة</span>
          </a>
          <a href="#drinkware" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
            <GlassWater className="w-3.5 h-3.5 text-stone-400" />
            <span>الفناجين والمجات</span>
          </a>
          <a href="#bundles" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
            <Gift className="w-3.5 h-3.5 text-stone-400" />
            <span>باقات ركن القهوة</span>
          </a>
          <a href="#calculator" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-stone-400" />
            <span>حاسبة الباريستا</span>
          </a>
          <a href="#admin-crm" className="hover:text-stone-200 transition-colors text-stone-400 text-[11px] bg-stone-900 px-2.5 py-1 rounded-lg border border-stone-800">
            لوحة الإدارة (CRM)
          </a>
        </nav>

        {/* Action Button */}
        <div className="flex items-center gap-3">
          <a
            href="#machines-store"
            className="text-xs bg-stone-100 hover:bg-white text-stone-950 font-bold py-2 px-4 rounded-xl transition-all shadow-sm flex items-center gap-1.5"
          >
            <span>تسوق الآن</span>
          </a>
        </div>
      </div>
    </header>
  );
}
