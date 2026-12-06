#!/usr/bin/env python3
"""Local preview of the site, no Netlify needed.

    python local-preview.py          -> http://localhost:8080   (admin: /admin, password: test123)

Mimics the two Netlify functions (/api/catalog and /api/admin). Admin edits are
saved to .local-data.json next to this file - they do NOT touch the live site.
"""
import http.server, json, os, socketserver, sys, time

ROOT = os.path.dirname(os.path.abspath(__file__))
PUBLIC = os.path.join(ROOT, "public")
DATA = os.path.join(ROOT, ".local-data.json")
PASSWORD = os.environ.get("ADMIN_PASSWORD", "test123")
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
STATUSES = ["available", "preorder", "out", "hidden"]


def defaults():
    src = open(os.path.join(PUBLIC, "products.js"), encoding="utf-8").read()
    return json.loads(src.split("export default", 1)[1].strip().rstrip(";"))


def load_saved():
    try:
        return json.load(open(DATA, encoding="utf-8"))
    except Exception:
        return {"overrides": {}, "settings": {}}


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
        if path == "/admin":
            self.path = "/admin.html"
        return super().do_GET()

    def do_POST(self):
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
            json.dump({"overrides": ov, "settings": settings}, open(DATA, "w", encoding="utf-8"), ensure_ascii=False)
            return self.send_json({"ok": True, **catalog()})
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
