"use client";

import { useState } from "react";
import { X, Send, CheckCircle2, ShieldCheck, ExternalLink, MessageCircle, Copy, Check } from "lucide-react";

export interface OrderableItem {
  id: string;
  title: string;
  originalPrice: number;
  discountedPrice: number;
  image: string;
  platform?: string;
  brand?: string;
  couponCode?: string;
  warranty?: string;
}

interface OrderModalProps {
  item?: OrderableItem | null;
  product?: any;
  isOpen: boolean;
  onClose: () => void;
}

const STORE_WHATSAPP = "201093303340";

export default function OrderModal({ item, product, isOpen, onClose }: OrderModalProps) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("القاهرة");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [orderCode, setOrderCode] = useState("");
  const [codeCopied, setCodeCopied] = useState(false);

  const activeItem: OrderableItem | null = item || (product ? {
    id: product.id,
    title: product.title,
    originalPrice: product.originalPrice,
    discountedPrice: product.discountedPrice,
    image: product.image,
    platform: product.platform,
    brand: product.brand,
    couponCode: product.couponCode,
    warranty: "ضمان رسمي معتمد",
  } : null);

  if (!isOpen || !activeItem) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          phone,
          city,
          address,
          notes,
          productId: activeItem.id,
          productTitle: activeItem.title,
          productPrice: activeItem.discountedPrice,
          originalPrice: activeItem.originalPrice,
          couponCode: activeItem.couponCode || "",
          platform: activeItem.brand || activeItem.platform || "Official Store",
        }),
      });

      const data = await res.json();
      if (data.success) {
        setOrderCode(data.order?.orderCode || "ORD-CF-????");
        setSubmitted(true);
      } else {
        alert(data.error || "حدث خطأ أثناء حفظ البيانات");
      }
    } catch {
      alert("تعذر الاتصال بالخادم، يرجى المحاولة لاحقاً");
    } finally {
      setLoading(false);
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(orderCode).catch(() => {});
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 2000);
  };

  const buildWhatsAppMsg = () => {
    const lines = [
      `🛒 *طلب شراء جديد من متجر CoffeeZone (كافي زون)*`,
      ``,
      `📋 كود تتبع الطلب: *${orderCode}*`,
      `👤 اسم العميل: ${customerName}`,
      `📱 رقم الهاتف: ${phone}`,
      `📍 المدينة: ${city}`,
      `🏠 العنوان: ${address}`,
      ``,
      `☕ المنتج: ${activeItem.title}`,
      `💰 السعر المخفض: ${activeItem.discountedPrice.toLocaleString()} ج.م`,
      activeItem.couponCode ? `🎟️ كود الخصم المطبق: ${activeItem.couponCode}` : "",
      notes ? `📝 ملاحظات العميل: ${notes}` : "",
      ``,
      `يرجى تأكيد موعد الشحن والتسليم بالضمان الرسمي المعتمد.`
    ].filter(Boolean).join("\n");
    return encodeURIComponent(lines);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative text-stone-900 dark:text-stone-100 max-h-[92vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 z-10 p-2 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-500 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="p-8 text-center space-y-5">
            {/* Success Icon */}
            <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 rounded-full flex items-center justify-center mx-auto border-2 border-emerald-400/40">
              <CheckCircle2 className="w-11 h-11" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-stone-900 dark:text-white">تم تأكيد طلبك بنجاح! 🎉</h3>
              <p className="text-sm text-stone-500 dark:text-stone-400 mt-1 leading-relaxed">
                سيتواصل معك فريق التوصيل لتأكيد ميعاد الشحن والضمان الرسمي
              </p>
            </div>

            {/* Order Code Card */}
            <div className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950/40 dark:to-amber-900/30 border border-amber-200 dark:border-amber-800/60 rounded-2xl p-4 text-right space-y-2">
              <p className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wide flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                رقم تتبع طلبك الرسمي
              </p>
              <div className="flex items-center justify-between gap-3">
                <span className="font-black text-2xl text-amber-700 dark:text-amber-300 tracking-widest font-mono">
                  {orderCode}
                </span>
                <button
                  type="button"
                  onClick={copyCode}
                  className="flex items-center gap-1.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  {codeCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {codeCopied ? "تم النسخ" : "نسخ"}
                </button>
              </div>
              <div className="text-xs text-right space-y-0.5 pt-1 border-t border-amber-200 dark:border-amber-800/50 text-amber-800 dark:text-amber-300">
                <p>المنتج: <span className="font-semibold">{activeItem.title}</span></p>
                <p>
                  السعر المؤكد:{" "}
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    {activeItem.discountedPrice.toLocaleString()} ج.م
                  </span>
                </p>
                {activeItem.couponCode && (
                  <p>كود الخصم: <span className="font-bold text-amber-600 dark:text-amber-300">{activeItem.couponCode}</span></p>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-1">
              {/* WhatsApp Direct Handshake Button */}
              <a
                href={`https://wa.me/${STORE_WHATSAPP}?text=${buildWhatsAppMsg()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-900/30 transition-all text-sm"
              >
                <MessageCircle className="w-5 h-5" />
                <span>تأكيد وشحن فوري عبر واتساب المتجر (01093303340)</span>
              </a>

              {/* Masked Redirect Button */}
              <a
                href={`/api/redirect/${activeItem.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-stone-800 to-stone-900 hover:from-stone-700 hover:to-stone-800 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all text-xs border border-stone-700"
              >
                <span>متابعة تفاصيل الشحن والمخزون عبر المستودع</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setOrderCode("");
                  onClose();
                }}
                className="w-full py-2.5 text-xs text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 font-medium"
              >
                العودة للتسوق في المتجر
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-3.5 pb-4 mb-4 border-b border-stone-100 dark:border-stone-800">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="w-16 h-16 object-cover rounded-2xl border border-stone-200 dark:border-stone-700 shrink-0"
              />
              <div className="overflow-hidden">
                <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider block mb-0.5">
                  طلب وشراء مباشر من المتجر
                </span>
                <h4 className="text-sm font-bold truncate text-stone-900 dark:text-stone-100">{activeItem.title}</h4>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-emerald-600 dark:text-emerald-400 font-black text-base">
                    {activeItem.discountedPrice.toLocaleString()} ج.م
                  </span>
                  <span className="text-xs text-stone-400 line-through">
                    {activeItem.originalPrice.toLocaleString()} ج.م
                  </span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-stone-700 dark:text-stone-300 font-semibold mb-1">الاسم بالكامل:</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: أحمد محمد"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-stone-700 dark:text-stone-300 font-semibold mb-1">رقم الهاتف / الواتساب للتأكيد:</label>
                <input
                  type="tel"
                  required
                  placeholder="01XXXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 dark:text-stone-300 font-semibold mb-1">المحافظة / الدولة:</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="القاهرة">القاهرة</option>
                    <option value="الجيزة">الجيزة</option>
                    <option value="الإسكندرية">الإسكندرية</option>
                    <option value="الدلتا والقناة">الدلتا ومدن القناة</option>
                    <option value="الصعيد">الصعيد</option>
                    <option value="السعودية">المملكة العربية السعودية</option>
                    <option value="الإمارات">الإمارات العربية المتحدة</option>
                    <option value="أخرى">دولة / محافظة أخرى</option>
                  </select>
                </div>
                <div>
                  <label className="block text-stone-700 dark:text-stone-300 font-semibold mb-1">عنوان التوصيل بالتفصيل:</label>
                  <input
                    type="text"
                    required
                    placeholder="المنطقة والشارع ورقم العمارة"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-700 dark:text-stone-300 font-semibold mb-1">ملاحظات خاصة بالطلب (اختياري):</label>
                <textarea
                  rows={2}
                  placeholder="أي طلب خاص أو تفاصيل إضافية..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 via-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold py-3.5 rounded-xl text-sm shadow-lg shadow-amber-900/30 transition-all disabled:opacity-50 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{loading ? "جاري تسجيل طلبك..." : "تأكيد الطلب والحجز بالسعر المخفض"}</span>
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-400 text-center pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>دفع آمن عند الاستلام مع ضمان الوكيل الرسمي واستبدال 14 يوماً</span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
