"use client";

import Link from "next/link";
import { useState } from "react";
import { 
  Building2, 
  Coffee, 
  Sparkles, 
  Shirt, 
  Flame, 
  BookOpen, 
  Search,
  MapPin,
  Cpu,
  Home,
  Watch,
  Menu,
  X
} from "lucide-react";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sections = [
    { id: "coffee-section", label: "عالم القهوة", icon: Coffee, desc: "أنواع البن وطرق التحضير" },
    { id: "skincare-section", label: "العناية والبشرة", icon: Sparkles, desc: "مرطبات ومستحضرات التجميل" },
    { id: "fashion-section", label: "الأزياء والموضة", icon: Shirt, desc: "رجالي، نسائي، وأطفالي" },
    { id: "perfumes-section", label: "العطور الفاخرة", icon: Flame, desc: "أفخم العطور العالمية والشرقية" },
    { id: "books-section", label: "مكتبة الكتب", icon: BookOpen, desc: "ملخصات ومراجع Mall" },
    { id: "tech-section", label: "التكنولوجيا الذكية", icon: Cpu, desc: "أجهزة وذكاء اصطناعي" },
    { id: "home-section", label: "المنزل والديكور", icon: Home, desc: "أفكار وتصاميم معاصرة" },
    { id: "watches-section", label: "الساعات والمقتنيات", icon: Watch, desc: "ساعات سويسرية ومجوهرات" },
  ];

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* 1. الشريط العلوي الأساسي (Dark Top Bar) */}
      <div className="bg-[#131921] text-white border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6">
          
          {/* الشعار: Infinity Mall */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif tracking-wider text-lg sm:text-xl font-black text-white group-hover:text-amber-400 transition-colors leading-none">
                Infinity Mall
              </span>
              <span className="text-[10px] text-amber-400 font-semibold tracking-wider">
                إنفينيتي مول • منصة المعرفة والتصفح الفاخر
              </span>
            </div>
          </Link>

          {/* محرك البحث في المنتصف */}
          <div className="flex-1 max-w-2xl hidden md:flex items-center">
            <div className="relative w-full flex">
              <span className="inline-flex items-center px-3.5 bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs font-bold rounded-r-xl border border-l-0 border-stone-300 dark:border-stone-700">
                الكل
              </span>
              <input
                type="text"
                placeholder="ابحث في القهوة، مستحضرات البشرة، الأزياء، العطور، الكتب، التكنولوجيا..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white text-stone-900 text-sm px-4 py-2 border-y border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button
                type="button"
                className="bg-amber-500 hover:bg-amber-600 text-stone-950 px-5 rounded-l-xl flex items-center justify-center transition-colors cursor-pointer"
                title="بحث"
              >
                <Search className="w-4 h-4 font-bold" />
              </button>
            </div>
          </div>

          {/* معلومات إضافية + تقييمات الزوار */}
          <div className="flex items-center gap-3 text-xs shrink-0">
            <a
              href="#reviews-section"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/40 text-amber-400 font-bold transition-colors"
            >
              <span className="text-amber-400">★</span>
              <span>تقييمات الزوار (4.9)</span>
            </a>

            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-900/90 border border-stone-700 text-stone-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[11px] font-bold">AdSense Verified</span>
            </div>

            {/* زر القائمة للشاشات الصغيرة */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-stone-200 hover:text-white cursor-pointer"
              aria-label="القائمة"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* 2. الشريط البرتقالي للأقسام بخط واضح وفخم مع إمكانية التمرير السلس لكل الأقسام */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 text-stone-950 font-bold border-b border-orange-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-2 sm:px-4">
          <nav className="flex items-center justify-between overflow-x-auto scrollbar-none divide-x divide-x-reverse divide-orange-400/40 py-1">
            {sections.map((sec) => {
              const Icon = sec.icon;
              return (
                <Link
                  key={sec.id}
                  href={`/#${sec.id}`}
                  className="group py-2.5 px-3 sm:px-4 flex items-center justify-center gap-1.5 shrink-0 hover:bg-orange-700 hover:text-white transition-all duration-200 rounded-lg whitespace-nowrap cursor-pointer"
                >
                  <Icon className="w-4 h-4 text-stone-950 group-hover:text-white transition-colors shrink-0" />
                  <span className="text-xs sm:text-sm font-black tracking-wide leading-tight group-hover:scale-105 transition-transform">
                    {sec.label}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* قائمة الجوال المنسدلة */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-stone-900 text-white border-b border-stone-800 p-4 space-y-3">
          <div className="relative w-full flex mb-3">
            <input
              type="text"
              placeholder="ابحث في أقسام Infinity Mall..."
              className="w-full bg-stone-800 text-stone-100 text-sm px-3 py-2 rounded-r-lg border border-stone-700"
            />
            <button className="bg-amber-500 text-stone-950 px-4 rounded-l-lg font-bold">
              <Search className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-stone-800">
            {sections.map((sec) => (
              <Link
                key={sec.id}
                href={`/#${sec.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 p-2 rounded-lg bg-stone-800/60 hover:bg-amber-500 hover:text-stone-950 transition-colors"
              >
                <sec.icon className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-bold text-xs truncate">{sec.label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
