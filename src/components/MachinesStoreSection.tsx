"use client";

import { useState } from "react";
import { COFFEE_MACHINES, CoffeeMachine } from "@/data/coffeeData";
import MachineCard from "@/components/MachineCard";
import MachineDetailsModal from "@/components/MachineDetailsModal";
import MachineCompareModal from "@/components/MachineCompareModal";
import OrderModal, { OrderableItem } from "@/components/OrderModal";
import { 
  Sparkles, Search, Filter, ArrowLeftRight, Check, 
  Flame, Award, ShieldCheck, Zap, X 
} from "lucide-react";

export default function MachinesStoreSection() {
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Modals state
  const [detailsMachine, setDetailsMachine] = useState<CoffeeMachine | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const [orderItem, setOrderItem] = useState<OrderableItem | null>(null);
  const [isOrderOpen, setIsOrderOpen] = useState(false);

  // Compare state
  const [comparedMachines, setComparedMachines] = useState<CoffeeMachine[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  // Brands list
  const brands = [
    { id: "all", name: "كل الماركات" },
    { id: "De'Longhi", name: "ديلونجي (De'Longhi)" },
    { id: "Breville / Sage", name: "بريفيل (Breville)" },
    { id: "Philips", name: "فيليبس (Philips)" },
    { id: "Gaggia", name: "جاجيا (Gaggia)" },
    { id: "Rocket Espresso", name: "روكيت (Rocket)" },
    { id: "Nespresso", name: "نسبريسو (Nespresso)" },
    { id: "Wacaco", name: "واكاكو (Wacaco)" },
    { id: "Bialetti", name: "بياليتي (Bialetti)" },
  ];

  // Types list
  const types = [
    { id: "all", name: "كل الأنواع" },
    { id: "نصف أوتوماتيك", name: "نصف أوتوماتيك (Manual Barista)" },
    { id: "أوتوماتيك بالكامل", name: "أوتوماتيك بالكامل (بضغطة زر)" },
    { id: "كبسولات", name: "كبسولات سريعة" },
    { id: "يدوية (Manual)", name: "يدوية / ميكانيكية" },
  ];

  const handleOpenDetails = (machine: CoffeeMachine) => {
    setDetailsMachine(machine);
    setIsDetailsOpen(true);
  };

  const handleOpenOrder = (machine: CoffeeMachine) => {
    setOrderItem({
      id: machine.id,
      title: `${machine.arabicName} (${machine.brand})`,
      originalPrice: machine.originalPrice,
      discountedPrice: machine.discountedPrice,
      image: machine.image,
      brand: machine.brand,
      warranty: machine.warranty,
      couponCode: machine.couponCode,
      platform: "متجر ماكينات القهوة الرسمي",
    });
    setIsOrderOpen(true);
  };

  const handleToggleCompare = (machine: CoffeeMachine) => {
    if (comparedMachines.some((m) => m.id === machine.id)) {
      setComparedMachines(comparedMachines.filter((m) => m.id !== machine.id));
    } else {
      if (comparedMachines.length >= 3) {
        alert("يمكنك مقارنة 3 ماكينات بحد أقصى في المرة الواحدة");
        return;
      }
      setComparedMachines([...comparedMachines, machine]);
    }
  };

  const handleRemoveCompare = (id: string) => {
    setComparedMachines(comparedMachines.filter((m) => m.id !== id));
  };

  // Filtered Machines
  const filteredMachines = COFFEE_MACHINES.filter((m) => {
    const matchesBrand = selectedBrand === "all" || m.brand === selectedBrand;
    const matchesType = selectedType === "all" || m.type === selectedType;
    const matchesCategory = selectedCategory === "all" || m.priceCategory === selectedCategory;
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.arabicName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.features.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesBrand && matchesType && matchesCategory && matchesSearch;
  });

  return (
    <section id="machines-store" className="my-16 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400 text-xs font-black uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4" />
            <span>الاستور الرسمي لماكينات القهوة المتخصصة (Official Espresso Machines Store)</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-stone-900 dark:text-white leading-tight">
            أقوى ماكينات القهوة العالمية بأعلى مواصفات وأفضل أسعار تنافسية
          </h2>
          <p className="text-stone-500 text-sm mt-1 max-w-3xl">
            مواصفات دقيقة لكل ماكينة (قوة الضغط، السخان، المطحنة، والبورتافلتر)، مع مقارنة حية وتخفيضات وكوبونات حصرية وضمان الوكيل الرسمي المعتمد.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full lg:w-72 self-start lg:self-auto">
          <input
            type="text"
            placeholder="ابحث عن ماكينة أو ماركة..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-2xl bg-stone-100 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
        </div>
      </div>

      {/* Brand Sponsored Spotlight Banner */}
      <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-stone-900 via-amber-950/70 to-stone-900 text-white mb-8 border border-amber-500/20 shadow-xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-right">
            <span className="inline-block bg-amber-500/20 text-amber-300 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/30">
              🌟 عرض الرعاية الحصري للبراند الذهبي
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              خصومات حصرية على تشكيلة De'Longhi الإيطالية و Breville الاحترافية
            </h3>
            <p className="text-stone-300 text-xs sm:text-sm max-w-xl">
              احصل على خصومات تصل حتى 25% مع هدايا ملحقات الباريستا وضمان سنتين شامل لجميع الماكينات المختارة.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#machines-store"
              onClick={() => setSelectedBrand("De'Longhi")}
              className="bg-amber-600 hover:bg-amber-500 text-white font-bold px-5 py-3 rounded-xl text-xs shadow-lg transition-all"
            >
              عرض تشكيلة ديلونجي
            </a>
            <a
              href="#machines-store"
              onClick={() => setSelectedBrand("Breville / Sage")}
              className="bg-stone-800 hover:bg-stone-700 text-amber-300 font-bold px-5 py-3 rounded-xl text-xs border border-amber-500/30 transition-all"
            >
              عرض تشكيلة بريفيل
            </a>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Options */}
      <div className="space-y-4 mb-8">
        {/* Brand Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
          <span className="font-bold text-stone-500 shrink-0 ml-1">الماركة:</span>
          {brands.map((b) => (
            <button
              key={b.id}
              onClick={() => setSelectedBrand(b.id)}
              className={`px-3.5 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
                selectedBrand === b.id
                  ? "bg-amber-600 text-white shadow-md shadow-amber-900/20"
                  : "bg-stone-100 dark:bg-stone-800/80 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white"
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>

        {/* Type Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
          <span className="font-bold text-stone-500 shrink-0 ml-1">النوع:</span>
          {types.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelectedType(t.id)}
              className={`px-3.5 py-1.5 rounded-xl font-semibold whitespace-nowrap transition-all ${
                selectedType === t.id
                  ? "bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 shadow-md"
                  : "bg-stone-50 dark:bg-stone-900 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white border border-stone-200 dark:border-stone-800"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count & Comparison CTA */}
      <div className="flex items-center justify-between text-xs text-stone-500 mb-6 pb-2 border-b border-stone-200 dark:border-stone-800">
        <div>
          تم العثور على <strong className="text-amber-600 dark:text-amber-400">{filteredMachines.length}</strong> ماكينة قهوة متوفرة
        </div>
        {comparedMachines.length > 0 && (
          <button
            onClick={() => setIsCompareModalOpen(true)}
            className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-bold hover:underline"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>عرض جدول المقارنة ({comparedMachines.length})</span>
          </button>
        )}
      </div>

      {/* Machines Grid */}
      {filteredMachines.length === 0 ? (
        <div className="text-center py-16 bg-stone-50 dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800">
          <p className="text-stone-500 text-sm">لم يتم العثور على ماكينات تطابق خيارات البحث الحالية.</p>
          <button
            onClick={() => {
              setSelectedBrand("all");
              setSelectedType("all");
              setSearchQuery("");
            }}
            className="mt-3 text-xs text-amber-600 font-bold underline"
          >
            إعادة تعيين خيارات التصفية
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMachines.map((machine) => (
            <MachineCard
              key={machine.id}
              machine={machine}
              onOpenDetails={handleOpenDetails}
              onOpenOrder={handleOpenOrder}
              onToggleCompare={handleToggleCompare}
              isCompared={comparedMachines.some((m) => m.id === machine.id)}
            />
          ))}
        </div>
      )}

      {/* Docked Compare Bar */}
      {comparedMachines.length > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 max-w-3xl mx-auto bg-stone-900/95 dark:bg-stone-950/95 backdrop-blur-md text-white p-3.5 sm:p-4 rounded-2xl shadow-2xl border border-amber-500/40 flex items-center justify-between gap-3 animate-in slide-in-from-bottom duration-300">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex -space-x-2 space-x-reverse shrink-0">
              {comparedMachines.map((m) => (
                <div key={m.id} className="relative w-10 h-10 rounded-full border-2 border-stone-900 overflow-hidden bg-stone-800">
                  <img src={m.image} alt={m.arabicName} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="text-xs truncate">
              <span className="font-bold text-amber-400 block sm:inline ml-1">
                تم اختيار {comparedMachines.length} ماكينات:
              </span>
              <span className="text-stone-300 hidden sm:inline">
                {comparedMachines.map((m) => m.arabicName.split(" ")[0]).join(" vs ")}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setIsCompareModalOpen(true)}
              className="bg-amber-600 hover:bg-amber-500 text-white font-bold px-4 py-2 rounded-xl text-xs transition-all flex items-center gap-1.5 shadow-md"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>مقارنة المواصفات الآن</span>
            </button>
            <button
              onClick={() => setComparedMachines([])}
              className="p-2 rounded-xl bg-stone-800 text-stone-400 hover:text-white transition-colors"
              title="إلغاء المقارنة"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Modals */}
      <MachineDetailsModal
        machine={detailsMachine}
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        onOpenOrder={handleOpenOrder}
      />

      <MachineCompareModal
        machines={comparedMachines}
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        onRemoveMachine={handleRemoveCompare}
        onOpenOrder={handleOpenOrder}
      />

      <OrderModal
        item={orderItem}
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
      />
    </section>
  );
}
