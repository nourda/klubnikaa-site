# klubnikaa.aktobe04 — catalogue site

Product catalogue for chocolate-dipped strawberries, with a password-protected admin page.

- **Public site** `/` — Kazakh by default, РУС switch. Clients pick sets and send one WhatsApp message to +7 702 401 5182.
- **Delivery fee by road distance** — in the order form the client marks their home on a map (or taps "my location"); the site gets the driving distance from the shop and shows the fee. The WhatsApp message carries a 2GIS link to the point, the distance and the fee. Rates and the shop point are set in **/admin → Баптаулар**; until "show the fee" is ticked the site only shows the distance and says the price is confirmed in WhatsApp.
- **Order tracking** (switched off: `trackOrders: false` in `public/js/i18n.js`; the order button just opens WhatsApp) — every order gets a code (e.g. `7KQ2MX9P`) and the WhatsApp message carries a link `/o/7KQ2MX9P` where the client sees its progress (auto-refreshes).
- **Admin** `/admin`, three tabs:
  - **Тапсырыстар** — all orders; tap a checkpoint (Қабылданды → Дайындалуда → Дайын → Жолда / Алып кетуге дайын → Жеткізілді / Берілді, or Бас тарту) and optionally leave a note the client sees.
  - **Өнімдер** — price, strawberry count and status (Бар / Алдын ала тапсырыспен / Қазір жоқ / Жасырын) for every product. The catalogue can be sorted by price, so new prices re-order it automatically.
  - **Жарнама** — a pop-up announcement with photo shown when the site opens (once per visit; shows again whenever it is changed), a banner at the top, and the delivery/pickup text.
- Changes are live immediately, no redeploy.

## One-time setup (GitHub → Netlify)

1. **Create the repo.** On github.com click **New repository**, name it e.g. `klubnikaa-site`, keep it Private, click **Create**.
2. **Upload the files.** On the empty repo page click **uploading an existing file**, then drag in *everything inside* this folder (`netlify`, `public`, `netlify.toml`, `package.json`, `README.md`, `.gitignore`). Click **Commit changes**.
   - If `.gitignore` is hidden on Windows, skip it — it isn't required.
3. **Connect Netlify.** On app.netlify.com: **Add new project → Import an existing project → GitHub**, pick the repo. The build settings are read from `netlify.toml` automatically — just click **Deploy**.
4. **Set the admin password.** In Netlify: **Project configuration → Environment variables → Add a variable**
   - Key: `ADMIN_PASSWORD`
   - Value: a strong password for your sister (10+ characters)
   - Then **Deploys → Trigger deploy → Deploy project** so the password takes effect.
5. **(Recommended) Free route key.** Sign up at openrouteservice.org → Dashboard → create a *Standard* (free) token. In Netlify add the variable `ORS_API_KEY` with that token and redeploy. Without it the site uses the public OSRM demo server, which works but has no guarantees.
6. **Pick the address.** **Project configuration → Change project name** → e.g. `klubnikaa-aktobe04` gives `https://klubnikaa-aktobe04.netlify.app`.

Every later change pushed to GitHub redeploys automatically. Prices/statuses set in `/admin` are stored in Netlify Blobs and survive redeploys.

## Common changes

| Want to… | Do this |
|---|---|
| Replace the logo | Replace `public/img/logo.png` and `public/img/icon-192.png` (round, transparent corners) |
| Add a new product | Add a photo to `public/img/products/` and a new entry at the end of `public/products.js` (next `id`/`num`, `category` one of `box, heart, bow, basket, long, set, cake`) |
| Change texts / translations | `public/js/i18n.js` |
| Change WhatsApp number | `whatsapp` in `public/js/i18n.js` (digits only) |

## Project layout

```
netlify.toml                 build + /admin route
netlify/functions/catalog.mjs   GET  /api/catalog  (public)
netlify/functions/admin.mjs     POST /api/admin    (password-protected: products, settings, orders, photo upload)
netlify/functions/orders.mjs    POST /api/orders, GET /api/orders/:id   (place + track orders)
netlify/functions/media.mjs     GET  /api/media/:id                    (uploaded pop-up photos)
netlify/functions/route.mjs     GET  /api/route?lat=&lng=              (road distance + delivery fee)
public/js/fee.js                fee formula (shared by server and admin)
public/js/map.js                map pin picker (Leaflet + OpenStreetMap)
netlify/lib/shared.mjs          merges defaults with saved edits (Netlify Blobs)
public/products.js              the 32 products (starting values)
public/index.html, js/app.js    catalogue
public/admin.html, js/admin.js  admin page
public/order.html, js/order.js  order tracking page (/o/:id)
local-preview.py, Open preview.bat   run the whole site locally (admin password test123)
```

---

## Әпкеге / Для сестры: басқару панелі

**ҚАЗ** — `сайт-адресі/admin` ашыңыз, құпиясөзді енгізіңіз. Әр жиынтыққа бағасын, құлпынай санын жазып, күйін таңдаңыз: **Бар**, **Алдын ала тапсырыспен**, **Қазір жоқ** (сатып алуға болмайды), **Жасырын** (сайтта көрінбейді). Соңында төмендегі **Сақтау** батырмасын басыңыз — өзгерістер бірден сайтта көрінеді. Бағасы бос болса, клиенттер «Бағасы сұраныс бойынша» деп көреді.

**РУС** — откройте `адрес-сайта/admin`, введите пароль. Для каждого набора укажите цену, количество клубник и статус: **В наличии**, **Под заказ**, **Нет в наличии** (заказать нельзя), **Скрыт** (не показывается на сайте). Нажмите **Сохранить** внизу — изменения сразу появятся на сайте. Если цена пустая, клиенты видят «Цена по запросу».
