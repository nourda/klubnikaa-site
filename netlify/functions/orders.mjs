import { loadCatalog, store, newOrderId, getOrder, orderKey, publicOrder, clean } from "../lib/shared.mjs";

// POST /api/orders        -> create an order, returns { id }
// GET  /api/orders/:id    -> order status for the tracking page

const json = (obj, status = 200) =>
  Response.json(obj, { status, headers: { "cache-control": "no-store" } });

export default async (req, context) => {
  try {
    if (req.method === "GET") {
      const id = context?.params?.id || new URL(req.url).pathname.split("/").pop();
      const order = await getOrder(String(id || "").toUpperCase());
      return order ? json(publicOrder(order)) : json({ error: "not_found" }, 404);
    }
    if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

    let body;
    try { body = await req.json(); } catch { return json({ error: "bad_json" }, 400); }

    const { products } = await loadCatalog();
    const byId = new Map(products.map((p) => [p.id, p]));

    const items = [];
    for (const it of Array.isArray(body.items) ? body.items.slice(0, 20) : []) {
      const p = byId.get(it?.id);
      const qty = Math.min(20, Math.max(1, Math.round(Number(it?.qty) || 1)));
      if (!p || p.status === "out" || p.status === "hidden") continue;
      items.push({ id: p.id, num: p.num, category: p.category, image: p.image, qty, price: p.price ?? null });
    }
    if (!items.length) return json({ error: "no_items" }, 400);

    const method = body.method === "pickup" ? "pickup" : "delivery";
    const address = clean(body.address, 300);
    if (method === "delivery" && !address) return json({ error: "address_required" }, 400);

    const asap = body.when?.asap !== false;
    const date = /^\d{4}-\d{2}-\d{2}$/.test(body.when?.date || "") ? body.when.date : "";
    const time = /^\d{2}:\d{2}$/.test(body.when?.time || "") ? body.when.time : "";

    let total = 0, partial = false;
    for (const it of items) { if (it.price != null) total += it.price * it.qty; else partial = true; }

    const now = new Date().toISOString();
    const id = newOrderId();
    const order = {
      id,
      createdAt: now,
      items,
      total,
      partial,
      method,
      address: method === "delivery" ? address : "",
      when: { asap, date: asap ? "" : date, time: asap ? "" : time },
      name: clean(body.name, 80),
      comment: clean(body.comment, 500),
      lang: body.lang === "ru" ? "ru" : "kk",
      status: "new",
      history: [{ status: "new", at: now }],
      note: "",
    };
    await store().setJSON(orderKey(id), order);
    return json({ id });
  } catch (err) {
    console.error(err);
    return json({ error: "server_error" }, 500);
  }
};

export const config = { path: ["/api/orders", "/api/orders/:id"] };
