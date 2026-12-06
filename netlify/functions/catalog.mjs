import { loadCatalog } from "../lib/shared.mjs";

// Public: GET /api/catalog -> { products, settings }
export default async () => {
  try {
    const data = await loadCatalog();
    return Response.json(data, { headers: { "cache-control": "no-store" } });
  } catch (err) {
    console.error(err);
    return Response.json({ error: "catalog_unavailable" }, { status: 500 });
  }
};

export const config = { path: "/api/catalog" };
