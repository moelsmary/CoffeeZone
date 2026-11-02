import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export interface LeadOrder {
  id: string;
  orderCode: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  notes?: string;
  productId: string;
  productTitle: string;
  productPrice: number;
  originalPrice?: number;
  discountAmount: number;
  commissionRate: number;
  commissionAmount: number;
  couponCode?: string;
  platform: string;
  status: "new" | "contacted" | "shipped" | "completed" | "cancelled";
  createdAt: string;
}

const dataDir = path.join(process.cwd(), "data");
const ordersFilePath = path.join(dataDir, "orders.json");

// كلمة السر الإدارية لحماية لوحة التحكم وبيانات العملاء من أي وصول غير مصرح
const ADMIN_SECRET = process.env.ADMIN_SECRET_KEY || "CoffeeHub@Admin2026";

// Rate limiting بسيط في الذاكرة لحماية الخادم من السبام وهجمات الإغراق
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000; // 10 دقائق
  const maxRequests = 10; // أقصى حد 10 طلبات لكل آي بي في 10 دقائق

  const timestamps = (rateLimitMap.get(ip) || []).filter((t) => now - t < windowMs);
  if (timestamps.length >= maxRequests) {
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

// دالة تنظيف وتطهير المدخلات من أي أكواد ضارة (Sanitization against XSS & Injection)
function sanitizeText(input: unknown, maxLen = 200): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[<>'"`;]/g, "") // إزالة الرموز الخاصة بالحقن
    .trim()
    .slice(0, maxLen);
}

function ensureDirectoryAndFile() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(ordersFilePath)) {
    fs.writeFileSync(ordersFilePath, JSON.stringify([], null, 2), "utf8");
  }
}

function verifyAdminAuth(request: Request): boolean {
  const adminKey = request.headers.get("x-admin-key");
  return Boolean(adminKey && adminKey === ADMIN_SECRET);
}

// GET: استرجاع جميع الطلبات والإحصائيات - محمي برمز أمان الإدارة فقط
export async function GET(request: Request) {
  try {
    if (!verifyAdminAuth(request)) {
      return NextResponse.json(
        { success: false, error: "وصول غير مصرح به. يرجى إدخال رمز الأمان الإداري لحماية بيانات العملاء." },
        { status: 401 }
      );
    }

    ensureDirectoryAndFile();
    const data = fs.readFileSync(ordersFilePath, "utf8");
    const orders: LeadOrder[] = JSON.parse(data || "[]");

    // حساب الإحصائيات المالية
    const totalOrders = orders.length;
    const totalSales = orders.reduce((sum, o) => sum + (Number(o.productPrice) || 0), 0);
    const totalCommissions = orders.reduce((sum, o) => sum + (Number(o.commissionAmount) || 0), 0);
    const totalDiscounts = orders.reduce((sum, o) => sum + (Number(o.discountAmount) || 0), 0);

    return NextResponse.json({
      success: true,
      stats: {
        totalOrders,
        totalSales,
        totalCommissions,
        totalDiscounts,
      },
      orders,
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: "تعذر قراءة بيانات الطلبات" }, { status: 500 });
  }
}

// POST: تسجيل طلب جديد من العميل مع فلترة أمنية مشددة وحساب العمولات
export async function POST(request: Request) {
  try {
    // التحقق من عنوان الآي بي والحماية من السبام
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { success: false, error: "تم إرسال عدة طلبات خلال وقت قصير، يرجى الانتظار بضع دقائق." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const rawCustomerName = body.customerName;
    const rawPhone = body.phone;
    const rawCity = body.city;
    const rawAddress = body.address;
    const rawNotes = body.notes;
    const rawProductId = body.productId;
    const rawProductTitle = body.productTitle;
    const rawProductPrice = body.productPrice;
    const rawOriginalPrice = body.originalPrice;
    const rawCouponCode = body.couponCode;
    const rawPlatform = body.platform;

    // تطهير المدخلات أمنياً
    const customerName = sanitizeText(rawCustomerName, 80);
    const phone = sanitizeText(rawPhone, 25);
    const city = sanitizeText(rawCity, 50);
    const address = sanitizeText(rawAddress, 250);
    const notes = sanitizeText(rawNotes, 400);
    const productId = sanitizeText(rawProductId, 60);
    const productTitle = sanitizeText(rawProductTitle, 120);
    const couponCode = sanitizeText(rawCouponCode, 30);
    const platform = sanitizeText(rawPlatform, 50);

    // التحقق من الحقول الأساسية
    if (!customerName || customerName.length < 2) {
      return NextResponse.json({ success: false, error: "يرجى كتابة الاسم بشكل صحيح" }, { status: 400 });
    }

    // التحقق من رقم الهاتف (أرقام فقط مع علامة + إذا وجدت)
    const phoneRegex = /^[0-9+\s\-()]{7,20}$/;
    if (!phone || !phoneRegex.test(phone)) {
      return NextResponse.json({ success: false, error: "يرجى كتابة رقم هاتف صحيح للتواصل" }, { status: 400 });
    }

    if (!productId) {
      return NextResponse.json({ success: false, error: "المنتج غير محدد" }, { status: 400 });
    }

    ensureDirectoryAndFile();
    const data = fs.readFileSync(ordersFilePath, "utf8");
    const orders: LeadOrder[] = JSON.parse(data || "[]");

    const price = Math.max(0, Number(rawProductPrice) || 0);
    const origPrice = Math.max(price, Number(rawOriginalPrice) || price);
    const discountAmount = Math.max(0, origPrice - price);

    // نسبة العمولة المقدرة (متوسط 8% من قيمة المبيعات)
    const commissionRate = 0.08;
    const commissionAmount = Math.round(price * commissionRate);

    // توليد كود تتبع فريد
    const orderCode = `ORD-CF-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: LeadOrder = {
      id: "ord_" + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
      orderCode,
      customerName,
      phone,
      city: city || "القاهرة",
      address: address || "العنوان بالتفصيل عند الاتصال",
      notes: notes || "",
      productId,
      productTitle: productTitle || "منتج قهوة",
      productPrice: price,
      originalPrice: origPrice,
      discountAmount,
      commissionRate,
      commissionAmount,
      couponCode: couponCode || "OFFICIAL_DEAL",
      platform: platform || "Official Store",
      status: "new",
      createdAt: new Date().toISOString(),
    };

    orders.unshift(newOrder);
    fs.writeFileSync(ordersFilePath, JSON.stringify(orders, null, 2), "utf8");

    return NextResponse.json({
      success: true,
      message: "تم تسجيل وتأكيد طلبك بنجاح!",
      order: newOrder,
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: "خطأ أثناء معالجة الطلب" }, { status: 500 });
  }
}

// PATCH: تحديث حالة الطلب من لوحة تحكم الإدارة - محمي برمز أمان الإدارة فقط
export async function PATCH(request: Request) {
  try {
    if (!verifyAdminAuth(request)) {
      return NextResponse.json(
        { success: false, error: "غير مصرح لك بتعديل الطلبات بدون رمز الأمان الإداري." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { orderId, status } = body;

    const validStatuses = ["new", "contacted", "shipped", "completed", "cancelled"];
    if (!orderId || !status || !validStatuses.includes(status)) {
      return NextResponse.json({ success: false, error: "بيانات غير صالحة" }, { status: 400 });
    }

    ensureDirectoryAndFile();
    const data = fs.readFileSync(ordersFilePath, "utf8");
    const orders: LeadOrder[] = JSON.parse(data || "[]");

    const orderIndex = orders.findIndex((o) => o.id === orderId);
    if (orderIndex === -1) {
      return NextResponse.json({ success: false, error: "الطلب غير موجود" }, { status: 404 });
    }

    orders[orderIndex].status = status;
    fs.writeFileSync(ordersFilePath, JSON.stringify(orders, null, 2), "utf8");

    return NextResponse.json({
      success: true,
      message: "تم تحديث حالة الطلب بنجاح",
      order: orders[orderIndex],
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: "تعذر تحديث الطلب" }, { status: 500 });
  }
}
