// Delivery fee from driving distance. Shared by the server (netlify/functions/route.mjs)
// and the admin page (live example), so both always agree.
//
// rule = { enabled, base, includedKm, perKm, maxKm, roundTo }
//   base        price that covers the first `includedKm` km
//   perKm       price for each started km after that
//   maxKm       beyond this distance the price is "by agreement" (0 = no limit)
//   roundTo     round the fee up to this step (e.g. 100 -> 1 250 becomes 1 300)

// Approximate default (Akzhar-2); the exact shop point is set on /admin.
export const DEFAULT_SHOP = { lat: 50.3388, lng: 57.2785 };

export const DEFAULT_RULE = { enabled: false, base: 0, includedKm: 0, perKm: 0, maxKm: 0, roundTo: 100 };

export function computeFee(km, rule) {
  const r = { ...DEFAULT_RULE, ...(rule || {}) };
  if (!r.enabled || !(km >= 0)) return { fee: null, overMax: false };
  if (r.maxKm > 0 && km > r.maxKm) return { fee: null, overMax: true };
  const extraKm = Math.max(0, Math.ceil(km - r.includedKm - 1e-9));
  let fee = r.base + extraKm * r.perKm;
  if (r.roundTo > 0) fee = Math.ceil(fee / r.roundTo) * r.roundTo;
  return { fee, overMax: false };
}

// Sanitise what the admin sends.
export function cleanRule(v) {
  const num = (x, max) => {
    const n = Number(x);
    return Number.isFinite(n) && n >= 0 ? Math.min(n, max) : 0;
  };
  return {
    enabled: v?.enabled === true,
    base: Math.round(num(v?.base, 1_000_000)),
    includedKm: num(v?.includedKm, 500),
    perKm: Math.round(num(v?.perKm, 100_000)),
    maxKm: num(v?.maxKm, 1000),
    roundTo: Math.round(num(v?.roundTo, 10_000)),
  };
}

export function cleanPoint(v) {
  const lat = Number(v?.lat), lng = Number(v?.lng);
  return Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180
    ? { lat: Math.round(lat * 1e6) / 1e6, lng: Math.round(lng * 1e6) / 1e6 }
    : null;
}

// Map link for the courier (2GIS is what people use in Aktobe; it opens the app on phones).
export const mapLink = (p) => `https://2gis.kz/aktobe/geo/${p.lng},${p.lat}`;
