import { NextResponse } from "next/server";
import { COFFEE_MACHINES } from "@/data/coffeeData";
import { STORE_PRODUCTS } from "@/data/storeCatalog";
import { DRINKWARE_ITEMS } from "@/data/drinkwareData";
import { COFFEE_BUNDLES } from "@/data/bundlesData";
import { getAmazonAffiliateUrl } from "@/lib/affiliate";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  // 1. البحث في ماكينات القهوة
  const machine = COFFEE_MACHINES.find((m) => m.id === id);
  if (machine) {
    const destinationUrl = getAmazonAffiliateUrl(
      machine.affiliateSearchQuery,
      machine.amazonAffiliateTag
    );
    return NextResponse.redirect(destinationUrl);
  }

  // 2. البحث في الفناجين والأكواب الفاخرة
  const drinkware = DRINKWARE_ITEMS.find((d) => d.id === id);
  if (drinkware) {
    const destinationUrl = getAmazonAffiliateUrl(drinkware.affiliateSearchQuery);
    return NextResponse.redirect(destinationUrl);
  }

  // 3. البحث في باقات ركن القهوة
  const bundle = COFFEE_BUNDLES.find((b) => b.id === id);
  if (bundle) {
    const destinationUrl = getAmazonAffiliateUrl(bundle.affiliateSearchQuery);
    return NextResponse.redirect(destinationUrl);
  }

  // 4. البحث في منتجات المتجر الأخرى
  const product = STORE_PRODUCTS.find((p) => p.id === id);
  if (product) {
    let destinationUrl = "";
    if (product.platform === "amazon") {
      destinationUrl = getAmazonAffiliateUrl(product.title);
    } else if (product.platform === "noon") {
      destinationUrl = `https://www.noon.com/egypt-ar/search?q=${encodeURIComponent(
        product.title
      )}`;
    } else {
      destinationUrl = `https://ar.shein.com/pdsearch/${encodeURIComponent(
        product.title
      )}.html`;
    }
    return NextResponse.redirect(destinationUrl);
  }

  // في حالة عدم العثور، العودة لصفحة المتجر الرئيسية
  return NextResponse.redirect(new URL("/", request.url));
}
