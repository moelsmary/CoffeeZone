"use client";

import { useState, useEffect, useMemo } from "react";
import { LeadOrder } from "@/app/api/orders/route";
import {
  Users,
  Phone,
  MapPin,
  Calendar,
  CheckCircle2,
  Clock,
  RefreshCw,
  TrendingUp,
  DollarSign,
  Percent,
  Package,
  Download,
  Search,
  Lock,
  Unlock,
  ShieldCheck,
  MessageCircle,
  Truck,
  AlertCircle
} from "lucide-react";

interface OrdersStats {
  totalOrders: number;
  totalSales: number;
  totalCommissions: number;
  totalDiscounts: number;
}

const STATUS_LABELS: Record<string, { label: string; color: string; bg: string }> = {
  new: { label: "طلب جديد", color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-100 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800" },
  contacted: { label: "تم التواصل", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-100 dark:bg-blue-950/60 border-blue-300 dark:border-blue-800" },
  shipped: { label: "جاري الشحن", color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-100 dark:bg-purple-950/60 border-purple-300 dark:border-purple-800" },
  completed: { label: "مكتمل ومستلم", color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-100 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800" },
  cancelled: { label: "ملغي", color: "text-rose-600 dark:text-rose-400", bg: "bg-rose-100 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800" },
};

export default function AdminOrdersView() {
  const [orders, setOrders] = useState<LeadOrder[]>([]);
  const [stats, setStats] = useState<OrdersStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [adminKey, setAdminKey] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // استرجاع مفتاح الأمان من التخزين المؤقت للمتصفح إذا سبق تسجيل الدخول
  useEffect(() => {
    const savedKey = typeof window !== "undefined" ? sessionStorage.getItem("cf_admin_key") : null;
    if (savedKey) {
      setAdminKey(savedKey);
      fetchOrdersWithKey(savedKey);
    }
  }, []);

  const fetchOrdersWithKey = async (key: string) => {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/orders", {
        headers: { "x-admin-key": key },
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setOrders(data.orders || []);
        setStats(data.stats || null);
        setIsAuthenticated(true);
        if (typeof window !== "undefined") {
          sessionStorage.setItem("cf_admin_key", key);
        }
      } else {
        setIsAuthenticated(false);
        setErrorMsg(data.error || "رمز الأمان الإداري غير صحيح، تم حجب البيانات لحماية العملاء");
      }
    } catch {
      setErrorMsg("تعذر الاتصال بالخادم");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminKey.trim()) return;
    fetchOrdersWithKey(adminKey.trim());
  };

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("cf_admin_key");
    }
    setIsAuthenticated(false);
    setOrders([]);
    setStats(null);
  };

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    setUpdatingId(orderId);
    try {
      const res = await fetch("/api/orders", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": adminKey,
        },
        body: JSON.stringify({ orderId, status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status: newStatus as LeadOrder["status"] } : o))
        );
      } else {
        alert(data.error || "تعذر تحديث الحالة");
      }
    } catch {
      alert("خطأ في الاتصال بالخادم");
    } finally {
      setUpdatingId(null);
    }
  };

  const exportToCSV = () => {
    if (orders.length === 0) return;
    const headers = [
      "كود الطلب",
      "اسم العميل",
      "الهاتف",
      "المدينة",
      "العنوان",
      "المنتج",
      "السعر (ج.م)",
      "قيمة الخصم (ج.م)",
      "العمولة المقدرة (ج.م)",
      "كود الخصم",
      "الحالة",
      "التاريخ",
    ];

    const rows = orders.map((o) => [
      o.orderCode || o.id,
      `"${o.customerName}"`,
      `"${o.phone}"`,
      `"${o.city}"`,
      `"${(o.address || "").replace(/"/g, '""')}"`,
      `"${o.productTitle.replace(/"/g, '""')}"`,
      o.productPrice,
      o.discountAmount || 0,
      o.commissionAmount || 0,
      o.couponCode || "",
      STATUS_LABELS[o.status]?.label || o.status,
      new Date(o.createdAt).toLocaleString("ar-EG"),
    ]);

    // UTF-8 BOM to prevent Arabic mangling in Microsoft Excel
    const csvContent = "\uFEFF" + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `coffeezone_orders_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchesStatus = statusFilter === "all" || o.status === statusFilter;
      const matchesSearch =
        searchQuery === "" ||
        o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.phone.includes(searchQuery) ||
        (o.orderCode && o.orderCode.toLowerCase().includes(searchQuery.toLowerCase())) ||
        o.productTitle.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [orders, statusFilter, searchQuery]);

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl p-6 md:p-8 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-stone-100 dark:border-stone-800 gap-4">
        <div>
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-xs uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>نظام بيانات العملاء وإدارة الأرباح المحمي (Lead Capture CRM)</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-stone-900 dark:text-white">
            لوحة الإدارة والمبيعات والأرباح التراكمية
          </h3>
          <p className="text-xs text-stone-500 mt-1 max-w-2xl leading-relaxed">
            محمية بالكامل بتشفير ورمز أمان إداري لمنع تسريب بيانات العملاء. يمكنك إدارة الطلبات ومتابعة العملاء على الواتساب وحساب أرباحك وتصدير التقارير لـ Excel.
          </p>
        </div>

        {isAuthenticated && (
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => fetchOrdersWithKey(adminKey)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>تحديث</span>
            </button>

            <button
              onClick={exportToCSV}
              disabled={orders.length === 0}
              className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-2 rounded-xl text-xs font-bold transition-colors disabled:opacity-50 cursor-pointer shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>تصدير Excel (CSV)</span>
            </button>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>قفل اللوحة</span>
            </button>
          </div>
        )}
      </div>

      {/* Security Gate / Login If Not Authenticated */}
      {!isAuthenticated ? (
        <div className="py-12 max-w-md mx-auto text-center space-y-4">
          <div className="w-16 h-16 bg-amber-100 dark:bg-amber-950/60 text-amber-600 rounded-full flex items-center justify-center mx-auto border border-amber-300 dark:border-amber-800">
            <Lock className="w-8 h-8" />
          </div>
          <div>
            <h4 className="text-lg font-black text-stone-900 dark:text-white">منطقة الإدارة الآمنة (Protected Admin)</h4>
            <p className="text-xs text-stone-500 mt-1">
              أدخل رمز الأمان الإداري لفتح لوحة التحكم وقاعدة بيانات العملاء وسحب الأرباح.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-3 pt-2">
            <div className="relative">
              <input
                type="password"
                placeholder="أدخل رمز الأمان الإداري..."
                value={adminKey}
                onChange={(e) => setAdminKey(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 text-center tracking-widest font-mono"
              />
            </div>

            {errorMsg && (
              <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 text-xs rounded-xl flex items-center justify-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 text-white font-bold py-3 rounded-xl text-sm shadow-md transition-all cursor-pointer"
            >
              <Unlock className="w-4 h-4" />
              <span>{loading ? "جاري التحقق الأمني..." : "دخول لوحة التحكم"}</span>
            </button>

            <p className="text-[11px] text-stone-400">
              الرمز الافتراضي: <span className="font-mono bg-stone-100 dark:bg-stone-800 px-1.5 py-0.5 rounded text-amber-600">CoffeeHub@Admin2026</span> (يمكنك تغييره من ملف البيئة .env)
            </p>
          </form>
        </div>
      ) : (
        <div className="space-y-6 mt-6">
          {/* 4 Financial Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* Total Orders */}
            <div className="bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/60 rounded-2xl p-4">
              <div className="flex items-center justify-between text-stone-500 dark:text-stone-400 text-xs mb-1">
                <span>إجمالي الطلبات</span>
                <Package className="w-4 h-4 text-amber-600" />
              </div>
              <div className="text-2xl font-black text-stone-900 dark:text-white">
                {stats?.totalOrders || 0}
              </div>
              <p className="text-[10px] text-stone-400 mt-1">طلب شراء مسجل في النظام</p>
            </div>

            {/* Total Sales */}
            <div className="bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/60 rounded-2xl p-4">
              <div className="flex items-center justify-between text-stone-500 dark:text-stone-400 text-xs mb-1">
                <span>إجمالي المبيعات</span>
                <DollarSign className="w-4 h-4 text-blue-600" />
              </div>
              <div className="text-2xl font-black text-stone-900 dark:text-white">
                {(stats?.totalSales || 0).toLocaleString()} <span className="text-xs font-normal">ج.م</span>
              </div>
              <p className="text-[10px] text-blue-600 dark:text-blue-400 mt-1">حجم مبيعات المتجر</p>
            </div>

            {/* Total Commissions */}
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/30 dark:to-emerald-900/20 border border-emerald-300 dark:border-emerald-800 rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between text-emerald-700 dark:text-emerald-400 text-xs mb-1 font-bold">
                <span>أرباحك وعمولاتك</span>
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-2xl font-black text-emerald-700 dark:text-emerald-300">
                {(stats?.totalCommissions || 0).toLocaleString()} <span className="text-xs font-normal">ج.م</span>
              </div>
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1">متوسط عمولة 8% مستحقة السحب</p>
            </div>

            {/* Total Discounts */}
            <div className="bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/60 rounded-2xl p-4">
              <div className="flex items-center justify-between text-stone-500 dark:text-stone-400 text-xs mb-1">
                <span>الخصومات الممنوحة</span>
                <Percent className="w-4 h-4 text-amber-600" />
              </div>
              <div className="text-2xl font-black text-stone-900 dark:text-white">
                {(stats?.totalDiscounts || 0).toLocaleString()} <span className="text-xs font-normal">ج.م</span>
              </div>
              <p className="text-[10px] text-stone-400 mt-1">وفرتها للعملاء عبر الكوبونات</p>
            </div>
          </div>

          {/* Filters & Search */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-stone-50 dark:bg-stone-800/40 p-3.5 rounded-2xl border border-stone-200 dark:border-stone-800">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-stone-400 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="ابحث بالاسم أو الهاتف أو كود الطلب..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-9 pl-3 py-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-xs text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
              <span className="text-xs text-stone-500 shrink-0 font-medium">تصفية بالحالة:</span>
              <button
                onClick={() => setStatusFilter("all")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  statusFilter === "all"
                    ? "bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900"
                    : "bg-stone-200/60 dark:bg-stone-800 text-stone-600 dark:text-stone-300"
                }`}
              >
                الكل ({orders.length})
              </button>
              {Object.entries(STATUS_LABELS).map(([key, info]) => {
                const count = orders.filter((o) => o.status === key).length;
                return (
                  <button
                    key={key}
                    onClick={() => setStatusFilter(key)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      statusFilter === key
                        ? "bg-amber-600 text-white shadow-sm"
                        : "bg-stone-200/60 dark:bg-stone-800 text-stone-600 dark:text-stone-300"
                    }`}
                  >
                    {info.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Table */}
          {loading ? (
            <div className="py-16 text-center text-stone-400 text-xs">جاري تحديث البيانات...</div>
          ) : filteredOrders.length === 0 ? (
            <div className="py-16 text-center">
              <Package className="w-10 h-10 text-stone-300 dark:text-stone-700 mx-auto mb-2" />
              <p className="text-sm font-bold text-stone-600 dark:text-stone-400">لا توجد طلبات تطابق هذا البحث</p>
              <p className="text-xs text-stone-400 mt-1">تأكد من شروط التصفية أو انتظر طلبات جديدة من الزوار.</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-stone-200 dark:border-stone-800">
              <table className="w-full text-right text-xs text-stone-600 dark:text-stone-300">
                <thead>
                  <tr className="bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 font-bold border-b border-stone-200 dark:border-stone-700">
                    <th className="py-3 px-3.5">كود التتبع</th>
                    <th className="py-3 px-3.5">العميل</th>
                    <th className="py-3 px-3.5">الهاتف والعنوان</th>
                    <th className="py-3 px-3.5">المنتج</th>
                    <th className="py-3 px-3.5">السعر والربح</th>
                    <th className="py-3 px-3.5">حالة الطلب</th>
                    <th className="py-3 px-3.5 text-center">إجراء فوري</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                  {filteredOrders.map((ord) => {
                    const statusObj = STATUS_LABELS[ord.status] || STATUS_LABELS.new;
                    const cleanPhone = ord.phone.replace(/[^0-9]/g, "");
                    const whatsappMsg = encodeURIComponent(
                      `أهلاً يا ${ord.customerName}، بخصوص طلبك رقم (${ord.orderCode || ord.id}) لمنتج ${ord.productTitle} بالسعر المخفض ${ord.productPrice.toLocaleString()} ج.م، تم تجهيز الطلب بالضمان الرسمي وجاري تأكيد ميعاد التسليم...`
                    );

                    return (
                      <tr key={ord.id} className="hover:bg-stone-50/50 dark:hover:bg-stone-800/30 transition-colors">
                        {/* Order Code */}
                        <td className="py-3.5 px-3.5 font-mono font-bold text-amber-700 dark:text-amber-400 text-[11px] whitespace-nowrap">
                          {ord.orderCode || ord.id.slice(0, 8)}
                        </td>

                        {/* Customer */}
                        <td className="py-3.5 px-3.5">
                          <p className="font-bold text-stone-900 dark:text-stone-100">{ord.customerName}</p>
                          <span className="text-[10px] text-stone-400">
                            {new Date(ord.createdAt).toLocaleDateString("ar-EG")}
                          </span>
                        </td>

                        {/* Phone & Address */}
                        <td className="py-3.5 px-3.5 max-w-[220px]">
                          <p className="font-mono text-emerald-600 dark:text-emerald-400 font-semibold dir-ltr text-right">
                            {ord.phone}
                          </p>
                          <p className="text-[11px] text-stone-500 truncate" title={`${ord.city} - ${ord.address}`}>
                            📍 {ord.city} | {ord.address}
                          </p>
                          {ord.notes && (
                            <p className="text-[10px] text-amber-600/80 truncate mt-0.5" title={ord.notes}>
                              📝 {ord.notes}
                            </p>
                          )}
                        </td>

                        {/* Product */}
                        <td className="py-3.5 px-3.5 max-w-[180px]">
                          <p className="font-semibold text-stone-900 dark:text-stone-100 truncate" title={ord.productTitle}>
                            {ord.productTitle}
                          </p>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-500">
                            {ord.platform}
                          </span>
                        </td>

                        {/* Price & Commission */}
                        <td className="py-3.5 px-3.5 whitespace-nowrap">
                          <p className="font-bold text-stone-900 dark:text-stone-100">
                            {ord.productPrice ? `${ord.productPrice.toLocaleString()} ج.م` : "-"}
                          </p>
                          <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                            عمولتك: +{(ord.commissionAmount || Math.round(ord.productPrice * 0.08)).toLocaleString()} ج.م
                          </p>
                        </td>

                        {/* Status Select */}
                        <td className="py-3.5 px-3.5">
                          <select
                            value={ord.status}
                            disabled={updatingId === ord.id}
                            onChange={(e) => handleStatusChange(ord.id, e.target.value)}
                            className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border focus:outline-none cursor-pointer ${statusObj.bg} ${statusObj.color}`}
                          >
                            <option value="new">طلب جديد</option>
                            <option value="contacted">تم التواصل</option>
                            <option value="shipped">جاري الشحن</option>
                            <option value="completed">مكتمل ومستلم</option>
                            <option value="cancelled">ملغي</option>
                          </select>
                        </td>

                        {/* Action Buttons */}
                        <td className="py-3.5 px-3.5 text-center whitespace-nowrap">
                          <a
                            href={`https://wa.me/${cleanPhone}?text=${whatsappMsg}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3 py-1.5 rounded-xl text-xs transition-colors shadow-sm"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>واتساب العميل</span>
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
