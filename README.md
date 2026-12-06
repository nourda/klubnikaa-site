# klubnikaa.aktobe04 — catalogue site

Product catalogue for chocolate-dipped strawberries, with a password-protected admin page.

- **Public site** `/` — Kazakh by default, РУС switch. Clients pick sets and send one WhatsApp message to +7 702 401 5182.
- **Admin** `/admin` — set price, strawberry count and status (Бар / Алдын ала тапсырыспен / Қазір жоқ / Жасырын) for every product, plus a top-of-site notice and pickup text. Changes are live immediately, no redeploy.

## One-time setup (GitHub → Netlify)

1. **Create the repo.** On github.com click **New repository**, name it e.g. `klubnikaa-site`, keep it Private, click **Create**.
2. **Upload the files.** On the empty repo page click **uploading an existing file**, then drag in *everything inside* this folder (`netlify`, `public`, `netlify.toml`, `package.json`, `README.md`, `.gitignore`). Click **Commit changes**.
   - If `.gitignore` is hidden on Windows, skip it — it isn't required.
3. **Connect Netlify.** On app.netlify.com: **Add new project → Import an existing project → GitHub**, pick the repo. The build settings are read from `netlify.toml` automatically — just click **Deploy**.
4. **Set the admin password.** In Netlify: **Project configuration → Environment variables → Add a variable**
   - Key: `ADMIN_PASSWORD`
   - Value: a strong password for your sister (10+ characters)
   - Then **Deploys → Trigger deploy → Deploy project** so the password takes effect.
5. **Pick the address.** **Project configuration → Change project name** → e.g. `klubnikaa-aktobe04` gives `https://klubnikaa-aktobe04.netlify.app`.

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
netlify/functions/admin.mjs     POST /api/admin    (password-protected)
netlify/lib/shared.mjs          merges defaults with saved edits (Netlify Blobs)
public/products.js              the 32 products (starting values)
public/index.html, js/app.js    catalogue
public/admin.html, js/admin.js  admin page
```

---

## Әпкеге / Для сестры: басқару панелі

**ҚАЗ** — `сайт-адресі/admin` ашыңыз, құпиясөзді енгізіңіз. Әр жиынтыққа бағасын, құлпынай санын жазып, күйін таңдаңыз: **Бар**, **Алдын ала тапсырыспен**, **Қазір жоқ** (сатып алуға болмайды), **Жасырын** (сайтта көрінбейді). Соңында төмендегі **Сақтау** батырмасын басыңыз — өзгерістер бірден сайтта көрінеді. Бағасы бос болса, клиенттер «Бағасы сұраныс бойынша» деп көреді.

**РУС** — откройте `адрес-сайта/admin`, введите пароль. Для каждого набора укажите цену, количество клубник и статус: **В наличии**, **Под заказ**, **Нет в наличии** (заказать нельзя), **Скрыт** (не показывается на сайте). Нажмите **Сохранить** внизу — изменения сразу появятся на сайте. Если цена пустая, клиенты видят «Цена по запросу».
