"use client";

import { useState } from "react";
import { COFFEE_MACHINES, CoffeeMachine } from "@/data/coffeeData";
import MachineCard from "@/components/MachineCard";
import MachineDetailsModal from "@/components/MachineDetailsModal";
import MachineCompareModal from "@/components/MachineCompareModal";
import OrderModal, { OrderableItem } from "@/components/OrderModal";
import { 
  Sparkles, Search, ArrowLeftRight, X 
} from "lucide-react";

export default function MachinesStoreSection() {
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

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
    { id: "De'Longhi", name: "ديلونجي" },
    { id: "Breville / Sage", name: "بريفيل" },
    { id: "Philips", name: "فيليبس" },
    { id: "Gaggia", name: "جاجيا" },
    { id: "Rocket Espresso", name: "روكيت" },
    { id: "Nespresso", name: "نسبريسو" },
    { id: "Wacaco", name: "واكاكو" },
    { id: "Bialetti", name: "بياليتي" },
  ];

  // Types list
  const types = [
    { id: "all", name: "كل الأنواع" },
    { id: "نصف أوتوماتيك", name: "نصف أوتوماتيك (باريستا يدوي)" },
    { id: "أوتوماتيك بالكامل", name: "أوتوماتيك بالكامل" },
    { id: "كبسولات", name: "كبسولات" },
    { id: "يدوية (Manual)", name: "ميكانيكية يدوية" },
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
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.arabicName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.features.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesBrand && matchesType && matchesSearch;
  });

  return (
    <section id="machines-store" className="my-16 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-stone-500 dark:text-stone-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>ماكينات القهوة المتخصصة</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white leading-tight">
            ماكينات الإسبريسو والتحضير المنزلي
          </h2>
          <p className="text-stone-500 text-xs sm:text-sm mt-1 max-w-2xl">
            مواصفات دقيقة لقوة الضغط والسخانات مع إمكانية المقارنة وخصومات حصرية بضمان رسمي.
          </p>
        </div>

        {/* Clean Search Bar */}
        <div className="relative w-full lg:w-72 self-start lg:self-auto">
          <input
            type="text"
            placeholder="ابحث عن ماكينة أو ماركة..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-xs text-stone-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-stone-400"
          />
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="space-y-3 mb-8">
        {/* Brand Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
          <span className="font-semibold text-stone-400 shrink-0 ml-1">الماركة:</span>
          {brands.map((b) => (
            <button
              key={b.id}
              onClick={() => setSelectedBrand(b.id)}
              className={`px-3 py-1.5 rounded-xl font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedBrand === b.id
                  ? "bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 shadow-sm"
                  : "bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white border border-stone-200/80 dark:border-stone-800"
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>

        {/* Type Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
          <span className="font-semibold text-stone-400 shrink-0 ml-1">النوع:</span>
          {types.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelectedType(t.id)}
              className={`px-3 py-1.5 rounded-xl font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedType === t.id
                  ? "bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 shadow-sm"
                  : "bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white border border-stone-200/80 dark:border-stone-800"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count & Comparison CTA */}
      <div className="flex items-center justify-between text-xs text-stone-400 mb-6 pb-2 border-b border-stone-200 dark:border-stone-800">
        <div>
          المعروض: <strong className="text-stone-700 dark:text-stone-200">{filteredMachines.length}</strong> ماكينة
        </div>
        {comparedMachines.length > 0 && (
          <button
            onClick={() => setIsCompareModalOpen(true)}
            className="flex items-center gap-1.5 text-stone-800 dark:text-stone-200 font-bold hover:underline cursor-pointer"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>جدول المقارنة ({comparedMachines.length})</span>
          </button>
        )}
      </div>

      {/* Machines Grid */}
      {filteredMachines.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800">
          <p className="text-stone-500 text-sm">لم يتم العثور على ماكينات تطابق خيارات البحث.</p>
          <button
            onClick={() => {
              setSelectedBrand("all");
              setSelectedType("all");
              setSearchQuery("");
            }}
            className="mt-3 text-xs text-stone-800 dark:text-stone-200 font-bold underline cursor-pointer"
          >
            إعادة تعيين الفلاتر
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
        <div className="fixed bottom-4 left-4 right-4 z-40 max-w-2xl mx-auto bg-stone-950/95 backdrop-blur-md text-white p-3 sm:p-4 rounded-2xl shadow-2xl border border-stone-800 flex items-center justify-between gap-3 animate-in slide-in-from-bottom duration-300">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex -space-x-2 space-x-reverse shrink-0">
              {comparedMachines.map((m) => (
                <div key={m.id} className="relative w-9 h-9 rounded-full border-2 border-stone-900 overflow-hidden bg-stone-800">
                  <img src={m.image} alt={m.arabicName} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="text-xs truncate text-stone-300">
              مقارنة ({comparedMachines.length} ماكينات)
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setIsCompareModalOpen(true)}
              className="bg-white hover:bg-stone-100 text-stone-950 font-bold px-3.5 py-1.5 rounded-xl text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>عرض المقارنة</span>
            </button>
            <button
              onClick={() => setComparedMachines([])}
              className="p-1.5 rounded-xl bg-stone-900 text-stone-400 hover:text-white transition-colors cursor-pointer"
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
