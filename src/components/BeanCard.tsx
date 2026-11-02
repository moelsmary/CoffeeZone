import { CoffeeBean } from "@/data/coffeeData";
import { Globe, Flame, Droplet } from "lucide-react";

interface BeanCardProps {
  bean: CoffeeBean;
}

export default function BeanCard({ bean }: BeanCardProps) {
  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
      <div>
        <div className="relative h-48 overflow-hidden">
          <img
            src={bean.image}
            alt={bean.arabicName}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-3 right-3 left-3 text-white">
            <span className="flex items-center gap-1 text-xs text-amber-300 font-medium mb-1">
              <Globe className="w-3.5 h-3.5" />
              {bean.origin}
            </span>
            <h3 className="text-lg font-bold">{bean.arabicName}</h3>
            <p className="text-xs text-stone-300 font-mono">{bean.name}</p>
          </div>
        </div>

        <div className="p-5">
          <p className="text-stone-600 dark:text-stone-300 text-xs leading-relaxed mb-4">
            {bean.description}
          </p>

          <div className="space-y-2 mb-4 text-xs">
            <div className="flex items-center justify-between py-1.5 border-b border-stone-100 dark:border-stone-800">
              <span className="flex items-center gap-1.5 text-stone-500">
                <Flame className="w-3.5 h-3.5 text-amber-600" /> درجة التحميص:
              </span>
              <span className="font-semibold text-stone-800 dark:text-stone-200">{bean.roastLevel}</span>
            </div>

            <div className="flex items-center justify-between py-1.5 border-b border-stone-100 dark:border-stone-800">
              <span className="flex items-center gap-1.5 text-stone-500">
                <Droplet className="w-3.5 h-3.5 text-blue-500" /> الحموضة:
              </span>
              <span className="font-semibold text-stone-800 dark:text-stone-200">{bean.acidity}</span>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-stone-500 mb-2">إيحاءات النكهة (Flavor Notes):</p>
            <div className="flex flex-wrap gap-1.5">
              {bean.flavorNotes.map((note, index) => (
                <span
                  key={index}
                  className="bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-800/50 text-[11px] px-2.5 py-1 rounded-full font-medium"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="p-5 pt-0">
        <div className="bg-stone-50 dark:bg-stone-800/60 p-3 rounded-xl text-xs text-stone-700 dark:text-stone-300 flex items-center justify-between">
          <span>أفضل طريقة تحضير:</span>
          <span className="font-bold text-amber-600 dark:text-amber-400">{bean.bestBrewMethod}</span>
        </div>
      </div>
    </div>
  );
}
