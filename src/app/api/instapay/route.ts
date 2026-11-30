// Instapay checkout creation endpoint
// URL: /api/instapay
// Expects query param ?productId=xxx
// Returns JSON { checkout_url: string }

import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const productId = url.searchParams.get("productId");

  if (!productId) {
    return NextResponse.json({ error: "productId missing" }, { status: 400 });
  }

  // Load product data (adjust path if products are stored elsewhere)
  const productsPath = path.join(process.cwd(), "data", "products.json");
  let products: any[] = [];
  try {
    const raw = await fs.readFile(productsPath, "utf-8");
    products = JSON.parse(raw);
  } catch {
    // ignore – fallback to empty list
  }
  const product = products.find((p) => p.id === productId);
  if (!product) {
    return NextResponse.json({ error: "product not found" }, { status: 404 });
  }

  const apiKey = process.env.INSTAPAY_API_KEY as string;
  const callbackUrl = process.env.INSTAPAY_CALLBACK_URL as string;

  // Build payload for Instapay checkout creation
  const payload = {
    amount: product.discountedPrice,
    currency: "EGP",
    description: product.title,
    reference: `order_${Date.now()}`,
    callback_url: callbackUrl,
  };

  // Mock response for local development when Instapay API is unreachable
  if (process.env.NODE_ENV !== "production") {
    const mockData = { checkout_url: "https://sandbox.instapay.com/fake-checkout" };
    return NextResponse.json({ checkout_url: mockData.checkout_url });
  }

  // Real Instapay integration
  const resp = await fetch("https://api.instapay.com/v1/checkout", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await resp.json();
  if (!resp.ok) {
    return NextResponse.json({ error: data?.message || "Instapay error" }, { status: resp.status });
  }
  // Instapay returns a field `checkout_url`
  return NextResponse.json({ checkout_url: data.checkout_url });
}
