import { NextResponse } from "next/server";
import { SHIPPING_FLAT_IDR } from "../../../shop/_data";
import { createOrder } from "../../../../lib/orders";
import { supabase } from "../../../../lib/supabase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SANDBOX_URL = "https://app.sandbox.midtrans.com/snap/v1/transactions";
const PRODUCTION_URL = "https://app.midtrans.com/snap/v1/transactions";

function trim(value, max) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export async function POST(req) {
  const serverKey = process.env.MIDTRANS_SERVER_KEY;
  if (!serverKey) {
    return NextResponse.json(
      { error: "Server is not configured. Set MIDTRANS_SERVER_KEY in .env.local." },
      { status: 500 }
    );
  }
  const isProd = process.env.NEXT_PUBLIC_MIDTRANS_IS_PRODUCTION === "true";
  const apiUrl = isProd ? PRODUCTION_URL : SANDBOX_URL;

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { items: rawItems, customer: rawCustomer } = body || {};

  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    return NextResponse.json({ error: "Cart is empty." }, { status: 400 });
  }
  if (!rawCustomer || typeof rawCustomer !== "object") {
    return NextResponse.json({ error: "Customer details are required." }, { status: 400 });
  }

  // Fetch products from database to ensure correct prices
  const { data: products, error: dbError } = await supabase.from("products").select("*");
  if (dbError || !products) {
    return NextResponse.json({ error: "Failed to load product catalog." }, { status: 500 });
  }

  // Re-price every line item from the canonical product table.
  const item_details = [];
  let gross = 0;
  for (const line of rawItems) {
    const prod = products.find((p) => p.slug === line.slug);
    if (!prod) {
      return NextResponse.json({ error: `Unknown product: ${line.slug}` }, { status: 400 });
    }
    const qty = Math.max(1, Math.min(99, parseInt(line.qty, 10) || 0));
    if (qty <= 0) continue;
    const price = Math.round(prod.priceIDR || prod.price_idr);
    item_details.push({
      id: prod.slug,
      price,
      quantity: qty,
      name: prod.name.slice(0, 50),
      category: prod.category,
    });
    gross += price * qty;
  }

  if (item_details.length === 0 || gross <= 0) {
    return NextResponse.json({ error: "No valid items to checkout." }, { status: 400 });
  }

  // Flat shipping line
  if (SHIPPING_FLAT_IDR > 0) {
    item_details.push({
      id: "SHIPPING",
      price: SHIPPING_FLAT_IDR,
      quantity: 1,
      name: "Shipping (Indonesia-wide)",
      category: "Shipping",
    });
    gross += SHIPPING_FLAT_IDR;
  }

  // Required: name, email. Optional: phone, address.
  const first_name = trim(rawCustomer.firstName || rawCustomer.first_name, 60);
  const last_name = trim(rawCustomer.lastName || rawCustomer.last_name, 60);
  const email = trim(rawCustomer.email, 255);
  const phone = trim(rawCustomer.phone, 30);
  const address = trim(rawCustomer.address, 200);
  const city = trim(rawCustomer.city, 60);
  const postal_code = trim(rawCustomer.postalCode || rawCustomer.postal_code, 10);

  if (!first_name || !email) {
    return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email." }, { status: 400 });
  }

  const order_id = `SEMAR-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ||
    req.headers.get("origin") ||
    `${req.headers.get("x-forwarded-proto") || "http"}://${req.headers.get("host")}`;

  const customer_details = {
    first_name,
    last_name: last_name || undefined,
    email,
    phone: phone || undefined,
    billing_address: address
      ? {
          first_name,
          last_name: last_name || undefined,
          email,
          phone: phone || undefined,
          address,
          city: city || undefined,
          postal_code: postal_code || undefined,
          country_code: "IDN",
        }
      : undefined,
    shipping_address: address
      ? {
          first_name,
          last_name: last_name || undefined,
          email,
          phone: phone || undefined,
          address,
          city: city || undefined,
          postal_code: postal_code || undefined,
          country_code: "IDN",
        }
      : undefined,
  };

  const payload = {
    transaction_details: {
      order_id,
      gross_amount: gross,
    },
    item_details,
    customer_details,
    callbacks: {
      finish: `${origin}/shop/success?order_id=${order_id}`,
    },
    credit_card: { secure: true },
  };

  const auth = Buffer.from(`${serverKey}:`).toString("base64");

  let resp, data;
  try {
    resp = await fetch(apiUrl, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Basic ${auth}`,
      },
      body: JSON.stringify(payload),
    });
    data = await resp.json();
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to reach Midtrans. Check your connection or server key." },
      { status: 502 }
    );
  }

  if (!resp.ok || !data?.token) {
    const message =
      (Array.isArray(data?.error_messages) && data.error_messages.join("; ")) ||
      data?.message ||
      `Midtrans error (HTTP ${resp.status}).`;
    return NextResponse.json({ error: message, raw: data }, { status: 502 });
  }

  // Persist pending order to Supabase
  try {
    await createOrder({
      order_id,
      status: "pending",
      gross_amount: gross,
      items: item_details.filter((i) => i.id !== "SHIPPING").map((i) => ({
        slug: i.id,
        name: i.name,
        priceIDR: i.price,
        qty: i.quantity,
      })),
      customer: {
        firstName: first_name,
        lastName: last_name || "",
        email,
        phone: phone || "",
        address: address || "",
        city: city || "",
        postalCode: postal_code || "",
      },
    });
  } catch (err) {
    // Non-fatal: order persistence failure should not block payment (though in a real app, maybe it should)
    console.error("[midtrans/charge] Failed to save order:", err.message);
  }

  return NextResponse.json({
    token: data.token,
    redirect_url: data.redirect_url,
    order_id,
    gross_amount: gross,
  });
}
