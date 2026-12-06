import { getStore } from "@netlify/blobs";
import { randomInt } from "node:crypto";
import DEFAULTS from "../../public/products.js";

export const STATUSES = ["available", "preorder", "out", "hidden"];

// Order checkpoints. "new" = placed on the site, not yet confirmed by the shop.
export const ORDER_FLOW = {
  delivery: ["new", "accepted", "making", "ready", "delivering", "done"],
  pickup: ["new", "accepted", "making", "waiting", "done"],
};
export const ORDER_STATUSES = ["new", "accepted", "making", "ready", "delivering", "waiting", "done", "cancelled"];

export function store() {
  return getStore({ name: "klubnika", consistency: "strong" });
}

// Default products merged with whatever the admin has saved.
export async function loadCatalog() {
  const s = store();
  const [overrides, settings] = await Promise.all([
    s.get("overrides", { type: "json" }),
    s.get("settings", { type: "json" }),
  ]);
  const ov = overrides || {};
  const products = DEFAULTS.map((p) => ({ ...p, ...(ov[p.id] || {}) }));
  return { products, settings: settings || {} };
}

// ---------- orders ----------
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ"; // no 0/O/1/I/L
export function newOrderId() {
  let id = "";
  for (let i = 0; i < 8; i++) id += ALPHABET[randomInt(ALPHABET.length)];
  return id;
}
export const isOrderId = (id) => typeof id === "string" && /^[2-9A-HJKMNP-Z]{8}$/.test(id);

export const orderKey = (id) => `orders/${id}`;

export async function getOrder(id) {
  if (!isOrderId(id)) return null;
  return store().get(orderKey(id), { type: "json" });
}

export async function listOrders() {
  const s = store();
  const { blobs } = await s.list({ prefix: "orders/" });
  const all = await Promise.all(blobs.map((b) => s.get(b.key, { type: "json" })));
  return all.filter(Boolean).sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

// What a client may see (everything except internal fields - currently none hidden).
export function publicOrder(o) {
  const { id, createdAt, items, total, partial, method, address, when, name, comment, status, history, note, lang } = o;
  return { id, createdAt, items, total, partial, method, address, when, name, comment, status, history, note, lang };
}

export const clean = (v, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export { DEFAULTS };
