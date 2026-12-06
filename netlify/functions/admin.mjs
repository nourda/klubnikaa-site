import { createHash, timingSafeEqual } from "node:crypto";
import { store, loadCatalog, DEFAULTS, STATUSES } from "../lib/shared.mjs";

// Admin API: POST /api/admin
//   Header:  Authorization: Bearer <ADMIN_PASSWORD>
//   Body:    { action: "login" }
//            { action: "save", products: [{id, price, count, status}], settings: {...} }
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
    const settings = {
      notice_kk: cleanText(s.notice_kk),
      notice_ru: cleanText(s.notice_ru),
      pickup_kk: cleanText(s.pickup_kk),
      pickup_ru: cleanText(s.pickup_ru),
    };
    const st = store();
    await Promise.all([st.setJSON("overrides", overrides), st.setJSON("settings", settings)]);
    return Response.json({ ok: true, ...(await loadCatalog()) });
  }

  return Response.json({ error: "unknown_action" }, { status: 400 });
};

export const config = { path: "/api/admin" };
