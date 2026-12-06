import { getStore } from "@netlify/blobs";
import DEFAULTS from "../../public/products.js";

export const STATUSES = ["available", "preorder", "out", "hidden"];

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

export { DEFAULTS };
