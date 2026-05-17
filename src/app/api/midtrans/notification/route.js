import { NextResponse } from "next/server";
import crypto from "crypto";
import { updateOrder } from "../../../../lib/orders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Midtrans posts a JSON body with: order_id, status_code, gross_amount, signature_key, transaction_status, fraud_status, etc.
// signature_key = sha512(order_id + status_code + gross_amount + serverKey)
//
// In production you would: verify the signature, look the order up in your DB,
// and update its payment status. This stub validates and logs — replace with
// real persistence (Supabase per the PRD) when the database is wired.

export async function POST(req) {
  const serverKey = process.env.MIDTRANS_SERVER_KEY;
  if (!serverKey) {
    return NextResponse.json({ error: "Server key not configured." }, { status: 500 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const { order_id, status_code, gross_amount, signature_key, transaction_status, fraud_status } = body || {};

  if (!order_id || !status_code || !gross_amount || !signature_key) {
    return NextResponse.json({ error: "Missing fields." }, { status: 400 });
  }

  const expected = crypto
    .createHash("sha512")
    .update(`${order_id}${status_code}${gross_amount}${serverKey}`)
    .digest("hex");

  if (expected !== signature_key) {
    console.warn("[midtrans/notification] Signature mismatch for order", order_id);
    return NextResponse.json({ error: "Invalid signature." }, { status: 401 });
  }

  const statusMap = {
    settlement: "paid",
    capture: fraud_status === "accept" ? "paid" : "failed",
    pending: "pending",
    deny: "failed",
    expire: "failed",
    cancel: "failed",
    refund: "refunded",
    partial_refund: "refunded",
  };
  const status = statusMap[transaction_status] || "pending";

  try {
    await updateOrder(order_id, { status, midtrans_status: transaction_status, fraud_status });
    console.log("[midtrans/notification]", { order_id, transaction_status, status });
  } catch (err) {
    console.error("[midtrans/notification] Failed to update order:", err.message);
  }

  return NextResponse.json({ ok: true });
}

export async function GET() {
  // Useful for a health check from the Midtrans dashboard.
  return NextResponse.json({ ok: true, endpoint: "midtrans-notification" });
}
