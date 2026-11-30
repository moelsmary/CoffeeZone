import { NextResponse } from "next/server";
import { existsSync, readFileSync, writeFileSync } from "fs";
import path from "path";

// Path to the orders JSON file (already used elsewhere in the project)
const ordersFile = path.resolve(process.cwd(), "data", "orders.json");

/**
 * Instapay will POST to this endpoint when a payment is completed.
 * Payload (example) – see Instapay docs for the exact schema:
 * {
 *   "orderId": "ORD-CF-1234",
 *   "status": "paid",
 *   "amount": 12500,
 *   "transactionId": "trx_abc123",
 *   "payer": { "phone": "+201234567890" }
 * }
 */
export async function POST(req: Request) {
  try {
    const payload = await req.json();
    const { orderId, status, transactionId, amount, payer } = payload;

    // Load existing orders (if file exists)
    const orders = existsSync(ordersFile)
      ? JSON.parse(readFileSync(ordersFile, "utf-8"))
      : [];

    // Find the order and update its payment status
    const idx = orders.findIndex((o: any) => o.orderCode === orderId);
    if (idx >= 0) {
      orders[idx].paid = status === "paid";
      orders[idx].payment = {
        transactionId,
        amount,
        payer,
        status,
        updatedAt: new Date().toISOString(),
      };
    } else {
      // If the order is not found we still log it for audit purposes
      orders.push({
        orderCode: orderId,
        paid: status === "paid",
        payment: {
          transactionId,
          amount,
          payer,
          status,
          createdAt: new Date().toISOString(),
        },
      });
    }

    // Persist the updated orders file
    writeFileSync(ordersFile, JSON.stringify(orders, null, 2), "utf-8");

    return NextResponse.json({ ok: true, received: payload });
  } catch (e) {
    console.error("Instapay webhook error", e);
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}
