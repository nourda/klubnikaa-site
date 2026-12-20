import { store } from "../lib/shared.mjs";
import { computeFee, cleanPoint, DEFAULT_SHOP } from "../../public/js/fee.js";

// GET /api/route?lat=..&lng=..  ->  { km, min, fee, overMax, source }
// Driving distance from the shop to the client's pin, and the delivery fee.
// Uses OpenRouteService when ORS_API_KEY is set (free key: openrouteservice.org),
// otherwise / on failure the public OSRM server. Both use OpenStreetMap roads.

const json = (obj, status = 200) =>
  Response.json(obj, { status, headers: { "cache-control": "no-store" } });

// straight-line distance, used only to reject points far outside the city
function haversineKm(a, b) {
  const R = 6371, rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

async function viaORS(from, to, key) {
  const url = `https://api.openrouteservice.org/v2/directions/driving-car?start=${from.lng},${from.lat}&end=${to.lng},${to.lat}`;
  const r = await fetch(url, { headers: { Authorization: key, Accept: "application/geo+json" }, signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error(`ors ${r.status}`);
  const s = (await r.json()).features?.[0]?.properties?.summary;
  if (!s || !(s.distance >= 0)) throw new Error("ors no route");
  return { m: s.distance, s: s.duration, source: "openrouteservice" };
}

async function viaOSRM(from, to) {
  const url = `https://router.project-osrm.org/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}?overview=false`;
  const r = await fetch(url, { headers: { "User-Agent": "klubnikaa-aktobe04 delivery calculator" }, signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error(`osrm ${r.status}`);
  const route = (await r.json()).routes?.[0];
  if (!route) throw new Error("osrm no route");
  return { m: route.distance, s: route.duration, source: "osrm" };
}

export default async (req) => {
  const q = new URL(req.url).searchParams;
  const to = cleanPoint({ lat: q.get("lat"), lng: q.get("lng") });
  if (!to) return json({ error: "bad_point" }, 400);

  const settings = (await store().get("settings", { type: "json" })) || {};
  const shop = cleanPoint(settings.shop) || DEFAULT_SHOP;
  if (haversineKm(shop, to) > 80) return json({ error: "too_far" }, 400);

  let res = null;
  const key = process.env.ORS_API_KEY;
  if (key) { try { res = await viaORS(shop, to, key); } catch (e) { console.warn(String(e)); } }
  if (!res) { try { res = await viaOSRM(shop, to); } catch (e) { console.warn(String(e)); } }
  if (!res) return json({ error: "route_unavailable" }, 502);

  const km = Math.round(res.m / 100) / 10;
  const { fee, overMax } = computeFee(km, settings.delivery);
  return json({ km, min: Math.max(1, Math.round(res.s / 60)), fee, overMax, source: res.source });
};

export const config = { path: "/api/route" };
