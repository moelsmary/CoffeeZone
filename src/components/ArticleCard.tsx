"use client";

import Link from "next/link";
import { ArticleItem } from "@/data/hotelCatalog";
import { Clock, ArrowUpLeft, Sparkles, BookOpen } from "lucide-react";

interface ArticleCardProps {
  article: ArticleItem;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link
      href={`/articles/${article.id}`}
      className="group bg-white dark:bg-[#15171e] rounded-3xl overflow-hidden border border-stone-200/80 dark:border-stone-800/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 block cursor-pointer"
    >
      <div>
        {/* Cover Image */}
        <div className="relative aspect-16/10 overflow-hidden bg-stone-950">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-80" />

          {/* Subcategory & Reading Time */}
          <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
            {article.subCategory && (
              <span className="bg-stone-900/90 backdrop-blur-md text-amber-400 text-[11px] font-bold px-3 py-1 rounded-xl border border-amber-500/20 shadow-sm">
                {article.subCategory}
              </span>
            )}
          </div>

          <div className="absolute bottom-3 right-3 text-stone-300 text-xs flex items-center gap-1.5 font-medium">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>{article.readTime}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-base sm:text-lg font-black text-stone-900 dark:text-stone-100 group-hover:text-amber-500 transition-colors leading-snug mb-2.5">
            {article.title}
          </h3>

          <p className="text-stone-600 dark:text-stone-400 text-xs sm:text-sm leading-relaxed line-clamp-3 mb-4">
            {article.summary}
          </p>

          {/* Tips Box if available */}
          {article.tips && article.tips.length > 0 && (
            <div className="p-3 rounded-2xl bg-amber-500/5 dark:bg-stone-800/60 border border-amber-500/15 mb-3 text-xs">
              <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-bold mb-1 text-[11px]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>نصيحة وخلاصة سريعة:</span>
              </div>
              <p className="text-stone-600 dark:text-stone-300 text-[11px] leading-normal line-clamp-2">
                {article.tips[0]}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Footer Tags & Read Action */}
      <div className="p-5 pt-0 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between gap-2 mt-auto">
        <div className="flex items-center gap-1.5 flex-wrap">
          {article.tags.slice(0, 2).map((tag, idx) => (
            <span
              key={idx}
              className="text-[10px] bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 px-2 py-0.5 rounded-lg"
            >
              #{tag}
            </span>
          ))}
        </div>

        <span className="text-xs font-black text-amber-600 dark:text-amber-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
          <span>قراءة الدليل بالكامل</span>
          <ArrowUpLeft className="w-4 h-4" />
        </span>
      </div>
    </Link>
  );
}
