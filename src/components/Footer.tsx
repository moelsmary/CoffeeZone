import { Coffee, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-400 border-t border-stone-800/80 pt-12 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-amber-600 flex items-center justify-center text-white">
                <Coffee className="w-5 h-5" />
              </div>
              <span className="font-bold text-white text-lg">موسوعة القهوة (CoffeeHub)</span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed max-w-md">
              المرجع الشامل لكل محبي القهوة والمختصة في الوطن العربي. نقدم مراجعات دقيقة لأفضل ماكينات القهوة، دليلاً شاملاً لحبوب البن العالمية، وخطوات تحضير احترافية لمساعدتك في الاستمتاع بأفضل فنجان.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">روابط سريعة</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#beans" className="hover:text-amber-400 transition-colors">أنواع حبوب البن</a></li>
              <li><a href="#methods" className="hover:text-amber-400 transition-colors">طرق إعداد القهوة</a></li>
              <li><a href="#machines" className="hover:text-amber-400 transition-colors">مراجعات ماكينات القهوة</a></li>
              <li><a href="#calculator" className="hover:text-amber-400 transition-colors">حاسبة الاستخلاص</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">إفصاح قانوني (Affiliate)</h4>
            <p className="text-[11px] leading-relaxed text-stone-500">
              الموقع مشارك في برنامج أمازون للتسويق بالعمولة (Amazon Associates Program)، وهو برنامج تسويقي يتيح للمواقع كسب رسوم إعلانية وعمولات عند الشراء من خلال الروابط المدرجة دون أي تكلفة إضافية على المشتري.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-stone-900 flex flex-col md:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© 2026 CoffeeHub. جميع الحقوق محفوظة.</p>
          <p className="flex items-center gap-1">
            صنع بشغف لعشاق القهوة <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </p>
        </div>
      </div>
    </footer>
  );
}
