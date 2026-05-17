import { supabase } from "./supabase";

export async function createOrder(order) {
  const { data, error } = await supabase
    .from("orders")
    .insert([
      {
        order_id: order.order_id,
        status: order.status,
        gross_amount: order.gross_amount,
        items: order.items,
        customer: order.customer,
        midtrans_status: order.midtrans_status || null,
        fraud_status: order.fraud_status || null,
      },
    ])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }
  return data;
}

export async function getOrder(orderId) {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("order_id", orderId)
    .single();

  if (error) {
    return null;
  }
  return data;
}

export async function updateOrder(orderId, patch) {
  const { data, error } = await supabase
    .from("orders")
    .update(patch)
    .eq("order_id", orderId)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }
  return data;
}

export async function listOrders() {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }
  return data;
}
