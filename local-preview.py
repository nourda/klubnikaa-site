#!/usr/bin/env python3
"""Local preview of the site, no Netlify needed.

    python local-preview.py          -> http://localhost:8080   (admin: /admin, password: test123)

Mimics the two Netlify functions (/api/catalog and /api/admin). Admin edits are
saved to .local-data.json next to this file - they do NOT touch the live site.
"""
import base64, http.server, json, math, os, re, secrets, socketserver, sys, time, urllib.parse, urllib.request
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.abspath(__file__))
PUBLIC = os.path.join(ROOT, "public")
DATA = os.path.join(ROOT, ".local-data.json")
MEDIA = os.path.join(ROOT, ".local-media")
PASSWORD = os.environ.get("ADMIN_PASSWORD", "test123")
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
STATUSES = ["available", "preorder", "out", "hidden"]
ORDER_STATUSES = ["new", "accepted", "making", "ready", "delivering", "waiting", "done", "cancelled"]
ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ"


def now_iso():
    return datetime.now(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")


def defaults():
    src = open(os.path.join(PUBLIC, "products.js"), encoding="utf-8").read()
    return json.loads(src.split("export default", 1)[1].strip().rstrip(";"))


def load_saved():
    try:
        d = json.load(open(DATA, encoding="utf-8"))
    except Exception:
        d = {}
    d.setdefault("overrides", {}); d.setdefault("settings", {}); d.setdefault("orders", {})
    return d


DEFAULT_SHOP = {"lat": 50.3388, "lng": 57.2785}


def clean_rule(v):
    v = v or {}
    def num(x, mx):
        try:
            n = float(x)
            return min(n, mx) if n >= 0 else 0
        except (TypeError, ValueError):
            return 0
    return {"enabled": v.get("enabled") is True, "base": round(num(v.get("base"), 1e6)),
            "includedKm": num(v.get("includedKm"), 500), "perKm": round(num(v.get("perKm"), 1e5)),
            "maxKm": num(v.get("maxKm"), 1000), "roundTo": round(num(v.get("roundTo"), 1e4))}


def clean_point(v):
    try:
        lat, lng = float(v["lat"]), float(v["lng"])
        if abs(lat) <= 90 and abs(lng) <= 180:
            return {"lat": round(lat, 6), "lng": round(lng, 6)}
    except Exception:
        pass
    return None


def compute_fee(km, rule):
    r = clean_rule(rule)
    if not r["enabled"]:
        return None, False
    if r["maxKm"] > 0 and km > r["maxKm"]:
        return None, True
    fee = r["base"] + max(0, math.ceil(km - r["includedKm"] - 1e-9)) * r["perKm"]
    if r["roundTo"] > 0:
        fee = math.ceil(fee / r["roundTo"]) * r["roundTo"]
    return fee, False


def driving_route(a, b):
    """Same services as netlify/functions/route.mjs (needs internet on this PC)."""
    key = os.environ.get("ORS_API_KEY")
    if key:
        try:
            u = f"https://api.openrouteservice.org/v2/directions/driving-car?start={a['lng']},{a['lat']}&end={b['lng']},{b['lat']}"
            req = urllib.request.Request(u, headers={"Authorization": key, "Accept": "application/geo+json"})
            sm = json.load(urllib.request.urlopen(req, timeout=8))["features"][0]["properties"]["summary"]
            return sm["distance"], sm["duration"]
        except Exception:
            pass
    u = f"https://router.project-osrm.org/route/v1/driving/{a['lng']},{a['lat']};{b['lng']},{b['lat']}?overview=false"
    req = urllib.request.Request(u, headers={"User-Agent": "klubnikaa-aktobe04 local preview"})
    rt = json.load(urllib.request.urlopen(req, timeout=8))["routes"][0]
    return rt["distance"], rt["duration"]


def write_saved(d):
    json.dump(d, open(DATA, "w", encoding="utf-8"), ensure_ascii=False)


def create_order(body):
    cat = {p["id"]: p for p in catalog()["products"]}
    items = []
    for it in (body.get("items") or [])[:20]:
        p = cat.get(it.get("id"))
        if not p or p["status"] in ("out", "hidden"):
            continue
        qty = min(20, max(1, int(it.get("qty") or 1)))
        items.append({"id": p["id"], "num": p["num"], "category": p["category"], "image": p["image"], "qty": qty, "price": p.get("price")})
    if not items:
        return None, "no_items"
    method = "pickup" if body.get("method") == "pickup" else "delivery"
    address = str(body.get("address") or "").strip()[:300]
    if method == "delivery" and not address:
        return None, "address_required"
    w = body.get("when") or {}
    asap = w.get("asap") is not False
    date = w.get("date") if re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(w.get("date") or "")) else ""
    tm = w.get("time") if re.fullmatch(r"\d{2}:\d{2}", str(w.get("time") or "")) else ""
    total = sum(i["price"] * i["qty"] for i in items if i["price"] is not None)
    oid = "".join(secrets.choice(ALPHABET) for _ in range(8))
    ts = now_iso()
    order = {"id": oid, "createdAt": ts, "items": items, "total": total,
             "partial": any(i["price"] is None for i in items), "method": method,
             "address": address if method == "delivery" else "",
             "when": {"asap": asap, "date": "" if asap else date, "time": "" if asap else tm},
             "name": str(body.get("name") or "").strip()[:80], "comment": str(body.get("comment") or "").strip()[:500],
             "lang": "ru" if body.get("lang") == "ru" else "kk", "status": "new",
             "history": [{"status": "new", "at": ts}], "note": ""}
    d = load_saved(); d["orders"][oid] = order; write_saved(d)
    return oid, None


def catalog():
    saved = load_saved()
    ov = saved.get("overrides", {})
    products = [{**p, **ov.get(p["id"], {})} for p in defaults()]
    return {"products": products, "settings": saved.get("settings", {})}


def int_or_none(v, mx):
    try:
        n = round(float(v))
        return n if 0 <= n <= mx else None
    except (TypeError, ValueError):
        return None


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=PUBLIC, **kw)

    def send_json(self, obj, code=200):
        body = json.dumps(obj, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header("content-type", "application/json; charset=utf-8")
        self.send_header("cache-control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        path = self.path.split("?")[0]
        if path == "/api/catalog":
            return self.send_json(catalog())
        if path == "/api/route":
            q = urllib.parse.parse_qs(self.path.split("?", 1)[1] if "?" in self.path else "")
            to = clean_point({"lat": (q.get("lat") or [""])[0], "lng": (q.get("lng") or [""])[0]})
            if not to:
                return self.send_json({"error": "bad_point"}, 400)
            st = load_saved()["settings"]
            shop = clean_point(st.get("shop") or {}) or DEFAULT_SHOP
            try:
                m, sec = driving_route(shop, to)
            except Exception:
                return self.send_json({"error": "route_unavailable"}, 502)
            km = round(m / 100) / 10
            fee, over = compute_fee(km, st.get("delivery"))
            return self.send_json({"km": km, "min": max(1, round(sec / 60)), "fee": fee, "overMax": over})
        m = re.fullmatch(r"/api/orders/([A-Za-z0-9]+)", path)
        if m:
            o = load_saved()["orders"].get(m.group(1).upper())
            return self.send_json(o) if o else self.send_json({"error": "not_found"}, 404)
        m = re.fullmatch(r"/api/media/([A-Z0-9]{8,12})", path)
        if m:
            f = os.path.join(MEDIA, m.group(1))
            if not os.path.exists(f):
                return self.send_json({"error": "not_found"}, 404)
            data = open(f, "rb").read()
            self.send_response(200); self.send_header("content-type", "image/jpeg")
            self.send_header("content-length", str(len(data))); self.end_headers(); self.wfile.write(data)
            return
        if path.startswith("/o/"):
            self.path = "/order.html"
        if path == "/admin":
            self.path = "/admin.html"
        return super().do_GET()

    def do_POST(self):
        if self.path.split("?")[0] == "/api/orders":
            body = json.loads(self.rfile.read(int(self.headers.get("content-length", 0))) or b"{}")
            oid, err = create_order(body)
            return self.send_json({"id": oid}) if oid else self.send_json({"error": err}, 400)
        if self.path.split("?")[0] != "/api/admin":
            return self.send_json({"error": "not_found"}, 404)
        auth = self.headers.get("authorization", "").replace("Bearer ", "", 1)
        if auth != PASSWORD:
            time.sleep(1)
            return self.send_json({"error": "wrong_password"}, 401)
        body = json.loads(self.rfile.read(int(self.headers.get("content-length", 0))) or b"{}")
        if body.get("action") == "login":
            return self.send_json({"ok": True, **catalog()})
        if body.get("action") == "save":
            known = {p["id"] for p in defaults()}
            ov = {}
            for p in body.get("products", []):
                if p.get("id") in known:
                    ov[p["id"]] = {
                        "price": int_or_none(p.get("price"), 10_000_000),
                        "count": int_or_none(p.get("count"), 1000),
                        "status": p.get("status") if p.get("status") in STATUSES else "available",
                    }
            s = body.get("settings", {})
            settings = {k: str(s.get(k, ""))[:600].strip() for k in ["notice_kk", "notice_ru", "pickup_kk", "pickup_ru"]}
            pp = s.get("popup") or {}
            popup = {"enabled": pp.get("enabled") is True,
                     "image": pp.get("image") if re.fullmatch(r"/api/media/[A-Z0-9]{8,12}", str(pp.get("image") or "")) else "",
                     **{k: str(pp.get(k) or "").strip()[:600] for k in ["title_kk", "title_ru", "text_kk", "text_ru"]}}
            prev = dict(load_saved()["settings"].get("popup") or {})
            pv = prev.pop("version", None)
            popup["version"] = pv if (pv and prev == popup) else now_iso()
            settings["popup"] = popup
            settings["delivery"] = clean_rule(s.get("delivery"))
            settings["shop"] = clean_point(s.get("shop") or {})
            settings["newYear"] = s.get("newYear") is True
            d = load_saved(); d["overrides"] = ov; d["settings"] = settings; write_saved(d)
            return self.send_json({"ok": True, **catalog()})
        if body.get("action") == "upload_image":
            try:
                raw = base64.b64decode(body.get("data") or "")
            except Exception:
                raw = b""
            if not raw or len(raw) > 3_000_000:
                return self.send_json({"error": "bad_image"}, 400)
            os.makedirs(MEDIA, exist_ok=True)
            mid = "".join(secrets.choice(ALPHABET) for _ in range(8))
            open(os.path.join(MEDIA, mid), "wb").write(raw)
            return self.send_json({"ok": True, "url": f"/api/media/{mid}"})
        if body.get("action") == "orders":
            orders = sorted(load_saved()["orders"].values(), key=lambda o: o["createdAt"], reverse=True)
            return self.send_json({"ok": True, "orders": orders})
        if body.get("action") == "order_update":
            d = load_saved(); o = d["orders"].get(body.get("id"))
            if not o:
                return self.send_json({"error": "not_found"}, 404)
            ts = now_iso()
            if "status" in body:
                if body["status"] not in ORDER_STATUSES:
                    return self.send_json({"error": "bad_status"}, 400)
                if body["status"] != o["status"]:
                    o["status"] = body["status"]; o["history"].append({"status": body["status"], "at": ts})
            if "note" in body:
                o["note"] = str(body["note"] or "").strip()[:300]
            if "address" in body:
                o["address"] = str(body["address"] or "").strip()[:300]
            if body.get("method") in ("delivery", "pickup") and body["method"] != o["method"]:
                o["method"] = body["method"]
                flow = {"delivery": ["new", "accepted", "making", "ready", "delivering", "done"],
                        "pickup": ["new", "accepted", "making", "waiting", "done"]}[o["method"]]
                if o["status"] not in flow and o["status"] != "cancelled":
                    o["status"] = {"delivering": "waiting", "ready": "waiting", "waiting": "ready"}.get(o["status"], "accepted")
                    o["history"].append({"status": o["status"], "at": ts})
                o["history"].append({"status": "method:" + o["method"], "at": ts})
            o["updatedAt"] = ts; write_saved(d)
            return self.send_json({"ok": True, "order": o})
        return self.send_json({"error": "unknown_action"}, 400)

    def guess_type(self, path):
        if str(path).endswith(".js"):
            return "text/javascript"
        return super().guess_type(path)

    def log_message(self, *a):
        pass


class Server(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


if __name__ == "__main__":
    print(f"Preview: http://localhost:{PORT}   Admin: http://localhost:{PORT}/admin  (password: {PASSWORD})")
    print("Press Ctrl+C to stop.")
    Server(("0.0.0.0", PORT), Handler).serve_forever()
