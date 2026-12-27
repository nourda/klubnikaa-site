import { createHash, timingSafeEqual } from "node:crypto";
import { cleanRule, cleanPoint } from "../../public/js/fee.js";
import { store, loadCatalog, DEFAULTS, STATUSES, ORDER_STATUSES, ORDER_FLOW, listOrders, getOrder, orderKey, clean, newOrderId } from "../lib/shared.mjs";

// Admin API: POST /api/admin
//   Header:  Authorization: Bearer <ADMIN_PASSWORD>
//   Body:    { action: "login" }
//            { action: "save", products: [{id, price, count, status}], settings: {...} }
//            { action: "orders" }                                   -> list of orders, newest first
//            { action: "order_update", id, status?, note?, method?, address? } -> checkpoint, note, delivery/pickup
//            { action: "upload_image", data: <base64>, type }       -> { url } for the pop-up photo
// The password is set in Netlify -> Site configuration -> Environment variables.

const sha = (s) => createHash("sha256").update(String(s)).digest();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function checkPassword(req) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return "not_configured";
  const given = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  return timingSafeEqual(sha(given), sha(expected)) ? "ok" : "wrong";
}

const toIntOrNull = (v, max) => {
  if (v === null || v === undefined || v === "") return null;
  const n = Math.round(Number(v));
  return Number.isFinite(n) && n >= 0 && n <= max ? n : null;
};
const cleanText = (v, max = 600) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export default async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

  const auth = checkPassword(req);
  if (auth === "not_configured")
    return Response.json({ error: "ADMIN_PASSWORD is not set on Netlify" }, { status: 500 });
  if (auth !== "ok") {
    await sleep(1000); // slow down password guessing
    return Response.json({ error: "wrong_password" }, { status: 401 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad_json" }, { status: 400 });
  }

  if (body.action === "login") {
    return Response.json({ ok: true, ...(await loadCatalog()) });
  }

  if (body.action === "save") {
    const known = new Set(DEFAULTS.map((p) => p.id));
    const overrides = {};
    for (const p of Array.isArray(body.products) ? body.products : []) {
      if (!known.has(p.id)) continue;
      overrides[p.id] = {
        price: toIntOrNull(p.price, 10_000_000),
        count: toIntOrNull(p.count, 1000),
        status: STATUSES.includes(p.status) ? p.status : "available",
      };
    }
    const s = body.settings || {};
    const st = store();
    const prev = (await st.get("settings", { type: "json" })) || {};
    const pp = s.popup || {};
    const popup = {
      enabled: pp.enabled === true,
      image: typeof pp.image === "string" && /^\/api\/media\/[A-Z0-9]{8,12}$/.test(pp.image) ? pp.image : "",
      title_kk: cleanText(pp.title_kk, 120),
      title_ru: cleanText(pp.title_ru, 120),
      text_kk: cleanText(pp.text_kk),
      text_ru: cleanText(pp.text_ru),
    };
    // new version whenever the content changes, so clients see the updated pop-up again
    const { version: _v, ...prevContent } = prev.popup || {};
    popup.version = JSON.stringify(prevContent) === JSON.stringify(popup) && prev.popup?.version
      ? prev.popup.version
      : new Date().toISOString();
    const settings = {
      notice_kk: cleanText(s.notice_kk),
      notice_ru: cleanText(s.notice_ru),
      pickup_kk: cleanText(s.pickup_kk),
      pickup_ru: cleanText(s.pickup_ru),
      popup,
      delivery: cleanRule(s.delivery),
      shop: cleanPoint(s.shop),
      newYear: s.newYear === true,
    };
    await Promise.all([st.setJSON("overrides", overrides), st.setJSON("settings", settings)]);
    return Response.json({ ok: true, ...(await loadCatalog()) });
  }

  if (body.action === "upload_image") {
    const type = ["image/jpeg", "image/webp", "image/png"].includes(body.type) ? body.type : null;
    if (!type || typeof body.data !== "string") return Response.json({ error: "bad_image" }, { status: 400 });
    const buf = Buffer.from(body.data, "base64");
    if (!buf.length || buf.length > 3_000_000) return Response.json({ error: "image_too_large" }, { status: 400 });
    const id = newOrderId();
    await store().set(`media/${id}`, buf, { metadata: { contentType: type } });
    return Response.json({ ok: true, url: `/api/media/${id}` });
  }

  if (body.action === "orders") {
    return Response.json({ ok: true, orders: await listOrders() }, { headers: { "cache-control": "no-store" } });
  }

  if (body.action === "order_update") {
    const order = await getOrder(body.id);
    if (!order) return Response.json({ error: "not_found" }, { status: 404 });
    const now = new Date().toISOString();
    if (body.status !== undefined) {
      if (!ORDER_STATUSES.includes(body.status)) return Response.json({ error: "bad_status" }, { status: 400 });
      if (body.status !== order.status) {
        order.status = body.status;
        order.history = [...(order.history || []), { status: body.status, at: now }];
      }
    }
    if (body.note !== undefined) order.note = clean(body.note, 300);
    if (body.address !== undefined) order.address = clean(body.address, 300);
    if (body.method !== undefined && ["delivery", "pickup"].includes(body.method) && body.method !== order.method) {
      order.method = body.method;
      // keep the checkpoint valid for the new flow
      const swap = { delivering: "waiting", ready: "waiting", waiting: "ready" };
      if (!ORDER_FLOW[order.method].includes(order.status) && order.status !== "cancelled") {
        order.status = swap[order.status] || "accepted";
        order.history = [...(order.history || []), { status: order.status, at: now }];
      }
      order.history = [...(order.history || []), { status: `method:${order.method}`, at: now }];
    }
    order.updatedAt = now;
    await store().setJSON(orderKey(order.id), order);
    return Response.json({ ok: true, order });
  }

  return Response.json({ error: "unknown_action" }, { status: 400 });
};

export const config = { path: "/api/admin" };
