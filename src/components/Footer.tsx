import Link from "next/link";
import { Building2, Heart, Shield, Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-stone-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-stone-800/60">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="font-serif tracking-wider text-xl font-black text-white">
                Infinity Mall
              </span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              مجلة وبوابة النخبة لأسلوب الحياة الفاخر والمعرفة الشاملة. نوثق أدق التفاصيل في عالم القهوة المختصة، العناية بالبشرة، الموضة الراقية، العطور العالمية، والمكتبة الثقافية.
            </p>
            <div className="text-[11px] text-amber-400 font-mono">
              ✦ Designed for High-Traffic Content & AdSense Revenue
            </div>
          </div>

          {/* Col 2: Sections */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider mb-2">أقسام المجلة</h4>
            <ul className="space-y-2 text-stone-400">
              <li><a href="#coffee-section" className="hover:text-amber-400 transition-colors">موسوعة عالم القهوة المختصة</a></li>
              <li><a href="#skincare-section" className="hover:text-amber-400 transition-colors">العناية بالبشرة والجمال</a></li>
              <li><a href="#fashion-section" className="hover:text-amber-400 transition-colors">أزياء النخبة (رجالي - نسائي - أطفالي)</a></li>
              <li><a href="#perfumes-section" className="hover:text-amber-400 transition-colors">دليل أفخم العطور العالمية</a></li>
              <li><a href="#books-section" className="hover:text-amber-400 transition-colors">مكتبة Infinity Mall وتطوير الذات</a></li>
            </ul>
          </div>

          {/* Col 3: Publishing & Ads */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider mb-2">سياسة النشر والإعلانات</h4>
            <p className="text-stone-400 leading-relaxed text-[11px]">
              تعتمد منصة Infinity Mall على برنامج شركاء Google AdSense والمساحات الإعلانية المعتمدة. المحتوى مكتوب ومراجع وفق أعلى معايير الجودة والمصداقية للقارئ العربي.
            </p>
            <div className="p-3 rounded-xl bg-stone-900 border border-stone-800 text-[11px] text-stone-300">
              📧 للإعلانات المباشرة والرعاية: <br />
              <span className="font-mono text-amber-400">ads@infinity-mall.com</span>
            </div>
          </div>

          {/* Col 4: Trust & Disclaimer */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider mb-2">الخصوصية والأمان</h4>
            <ul className="space-y-2 text-stone-400 text-[11px]">
              <li>✓ سياسة الخصوصية وملفات الكوكيز</li>
              <li>✓ الشروط والأحكام الاستخدام</li>
              <li>✓ متوافق مع إرشادات مشرفي المواقع من Google</li>
              <li>✓ حماية حقوق الملكية الفكرية</li>
            </ul>
          </div>

        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© 2026 Infinity Mall. جميع الحقوق محفوظة.</p>
          <p className="flex items-center gap-1.5">
            <span>صُنع بشغف لتقديم تجربة قراءة فريدة</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          </p>
        </div>
      </div>
    </footer>
  );
}
