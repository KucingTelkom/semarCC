import { existsSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";

const ORDERS_FILE = join(process.cwd(), "data", "orders.json");

function readAll() {
  if (!existsSync(ORDERS_FILE)) return [];
  try {
    return JSON.parse(readFileSync(ORDERS_FILE, "utf8"));
  } catch {
    return [];
  }
}

function writeAll(orders) {
  writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf8");
}

export function createOrder(order) {
  const orders = readAll();
  const record = { ...order, created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
  orders.push(record);
  writeAll(orders);
  return record;
}

export function getOrder(orderId) {
  return readAll().find((o) => o.order_id === orderId) || null;
}

export function updateOrder(orderId, patch) {
  const orders = readAll();
  const idx = orders.findIndex((o) => o.order_id === orderId);
  if (idx === -1) return null;
  orders[idx] = { ...orders[idx], ...patch, updated_at: new Date().toISOString() };
  writeAll(orders);
  return orders[idx];
}

export function listOrders() {
  return readAll();
}
