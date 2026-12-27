import DEFAULTS from "/products.js";
import { T, SHOP, getLang, setLang, fmtPrice } from "/js/i18n.js";
import { DEFAULT_SHOP, mapLink } from "/js/fee.js";
import { pickPoint } from "/js/map.js";
import { startSnow, stopSnow, startFx, stopFx } from "/js/newyear.js";
import { startSantaFg, stopSantaFg } from "/js/santa.js";

let lang = getLang();
let products = [];
let settings = {};
let cat = "all";
let priceBand = "all";
let cart = loadCart(); // { id: qty }
let method = "delivery"; // "delivery" | "pickup"
let when = "now";        // "now" | "later"
let point = null;        // client's delivery pin {lat, lng}
let route = null;        // {km, min, fee, overMax} | {loading:true} | {error:true}
let sortMode = "num";    // "num" | "asc" | "desc"

const $ = (s) => document.querySelector(s);
const t = () => T[lang];

const BANDS = [
  { id: "lt10", test: (p) => p <= 10000, label: () => (lang === "kk" ? "10 000 ₸ дейін" : "до 10 000 ₸") },
  { id: "10to20", test: (p) => p > 10000 && p <= 20000, label: () => "10 000–20 000 ₸" },
  { id: "gt20", test: (p) => p > 20000, label: () => (lang === "kk" ? "20 000 ₸-ден жоғары" : "от 20 000 ₸") },
];

function loadCart() {
  try { return JSON.parse(localStorage.getItem("cart") || "{}"); } catch { return {}; }
}
function saveCart() {
  try { localStorage.setItem("cart", JSON.stringify(cart)); } catch {}
}

async function load() {
  try {
    const r = await fetch("/api/catalog", { cache: "no-store" });
    if (!r.ok) throw new Error(r.status);
    const data = await r.json();
    products = data.products;
    settings = data.settings || {};
  } catch {
    products = DEFAULTS; // server not reachable: show default list
  }
  // drop cart items that are no longer orderable
  for (const id of Object.keys(cart)) {
    const p = products.find((x) => x.id === id);
    if (!p || p.status === "out" || p.status === "hidden") delete cart[id];
  }
  applyTheme();
  render();
  maybePromo();
}

const newYearOn = () => (typeof settings.newYear === "boolean" ? settings.newYear : SHOP.newYearDefault);
function applyTheme() {
  const on = newYearOn();
  document.body.classList.toggle("theme-newyear", on);
  if (on) { startSnow(); startFx(); startSantaFg(); } else { stopSnow(); stopFx(); stopSantaFg(); }
}

function maybePromo() {
  const pp = settings.popup;
  if (!pp?.enabled) return;
  const title = pp[`title_${lang}`] || pp.title_kk || pp.title_ru || "";
  const text = pp[`text_${lang}`] || pp.text_kk || pp.text_ru || "";
  if (!pp.image && !title && !text) return;
  const key = "promoSeen";
  try { if (sessionStorage.getItem(key) === pp.version) return; } catch {}
  $("#promoImg").hidden = !pp.image;
  if (pp.image) $("#promoImg").src = pp.image;
  $("#promoTitle").hidden = !title; $("#promoTitle").textContent = title;
  $("#promoText").hidden = !text; $("#promoText").textContent = text;
  const close = () => { $("#promo").close(); try { sessionStorage.setItem(key, pp.version); } catch {} };
  $("#promoClose").onclick = close;
  $("#promoOk").onclick = close;
  $("#promo").onclick = (e) => { if (e.target.id === "promo") close(); };
  $("#promo").showModal();
}

const visible = () => products.filter((p) => p.status !== "hidden");

function render() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t()[el.dataset.t]));
  document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  $("#city").textContent = SHOP.city[lang];
  const lo = SHOP.trackOrders ? lastOrder() : null;
  $("#myOrder").hidden = !lo;
  if (lo) { $("#myOrder").href = `/o/${lo}`; $("#myOrder").textContent = `${t().myOrder} →`; }
  $("#waLink").href = `https://wa.me/${SHOP.whatsapp}`;
  $("#topWa").href = $("#waLink").href;
  $("#pickup").textContent = settings[`pickup_${lang}`] || t().pickupDefault;
  const notice = settings[`notice_${lang}`];
  $("#notice").hidden = !notice;
  $("#notice").textContent = notice || "";
  renderChips();
  renderGrid();
  renderCart();
}

function chip(label, count, active, onClick) {
  const b = document.createElement("button");
  b.className = "chip" + (active ? " on" : "");
  b.innerHTML = `${label} <span>${count}</span>`;
  b.onclick = onClick;
  return b;
}

function renderChips() {
  const list = visible();
  const cats = $("#cats");
  cats.innerHTML = "";
  cats.append(chip(t().all, list.length, cat === "all", () => { cat = "all"; render(); }));
  for (const c of Object.keys(t().cat)) {
    const n = list.filter((p) => p.category === c).length;
    if (n) cats.append(chip(t().cat[c], n, cat === c, () => { cat = c; render(); }));
  }

  const priced = list.filter((p) => p.price != null);
  const pr = $("#prices");
  pr.innerHTML = "";
  pr.hidden = priced.length < 3;
  if (pr.hidden) { priceBand = "all"; return; }
  pr.append(chip(t().anyPrice, priced.length, priceBand === "all", () => { priceBand = "all"; render(); }));
  for (const b of BANDS) {
    const n = priced.filter((p) => b.test(p.price)).length;
    if (n) pr.append(chip(b.label(), n, priceBand === b.id, () => { priceBand = b.id; render(); }));
  }
}

function renderGrid() {
  const band = BANDS.find((b) => b.id === priceBand);
  const list = visible().filter(
    (p) => (cat === "all" || p.category === cat) && (!band || (p.price != null && band.test(p.price)))
  );
  // out of stock goes last; the seasonal category (SHOP.pinnedCategory) goes first
  const rank = (p) => (p.status === "out" ? 2 : p.category === SHOP.pinnedCategory ? 0 : 1);
  list.sort((a, b) => {
    if (rank(a) !== rank(b)) return rank(a) - rank(b);
    if (sortMode !== "num") {
      if (a.price == null && b.price != null) return 1;   // no price -> after priced
      if (b.price == null && a.price != null) return -1;
      if (a.price != null && b.price != null && a.price !== b.price)
        return sortMode === "asc" ? a.price - b.price : b.price - a.price;
    }
    return a.num - b.num;
  });
  const grid = $("#grid");
  grid.innerHTML = "";
  for (const p of list) {
    const off = p.status === "out";
    const inCart = !!cart[p.id];
    const card = document.createElement("article");
    card.className = "card" + (off ? " is-off" : "") + (p.category === SHOP.pinnedCategory ? " ny-item" : "");
    card.innerHTML = `
      <button class="ph" aria-label="photo">
        <img src="${p.image}" alt="№${p.num}" loading="lazy" decoding="async">
        <span class="num">№${p.num}</span>
        ${p.status !== "available" ? `<span class="badge b-${p.status}">${t().status[p.status]}</span>` : ""}
      </button>
      <div class="info">
        <div class="price">${p.price != null ? fmtPrice(p.price) : `<span class="por">${t().priceOnRequest}</span>`}</div>
        <div class="meta">${t().cat[p.category] || ""}${p.count ? ` · ${t().pieces(p.count, p.category)}` : ""}</div>
        <button class="btn ${inCart ? "btn-chosen" : ""}" ${off ? "disabled" : ""}>
          ${off ? t().unavailable : inCart ? t().chosen : t().choose}
        </button>
      </div>`;
    card.querySelector(".ph").onclick = () => openViewer(p);
    card.querySelector(".btn").onclick = () => {
      if (cart[p.id]) delete cart[p.id]; else cart[p.id] = 1;
      saveCart();
      render();
    };
    grid.append(card);
  }
}

function cartItems() {
  return Object.entries(cart)
    .map(([id, qty]) => ({ p: products.find((x) => x.id === id), qty }))
    .filter((x) => x.p);
}

function renderCart() {
  const items = cartItems();
  const n = items.reduce((s, x) => s + x.qty, 0);
  $("#cartBar").hidden = n === 0;
  $("#cartBarText").textContent = t().cartBar(n);
  $("#cartBarCta").textContent = t().openCart + " →";
  $("#sendWa").textContent = SHOP.trackOrders ? t().placeOrder : t().send;
  document.querySelectorAll("[data-m]").forEach((b) => b.classList.toggle("on", b.dataset.m === method));
  $("#addrWrap").hidden = method !== "delivery";
  $("#pointWrap").hidden = method !== "delivery";
  renderRoute();
  $("#whenLabel").textContent = method === "delivery" ? t().timeDelivery : t().timePickup;
  document.querySelectorAll("[data-w]").forEach((b) => b.classList.toggle("on", b.dataset.w === when));
  $("#laterWrap").hidden = when !== "later";
  $("#nowNote").hidden = when !== "now";

  const ul = $("#cartList");
  ul.innerHTML = items.length ? "" : `<li class="muted">${t().cartEmpty}</li>`;
  for (const { p, qty } of items) {
    const li = document.createElement("li");
    li.innerHTML = `
      <img src="${p.image}" alt="">
      <div class="ci">
        <b>№${p.num}</b> <span class="muted">${t().cat[p.category] || ""}</span>
        <div>${p.price != null ? fmtPrice(p.price) : t().priceOnRequest}</div>
      </div>
      <div class="qty">
        <button type="button" data-d="-1">−</button><span>${qty}</span><button type="button" data-d="1">+</button>
      </div>`;
    li.querySelectorAll("[data-d]").forEach((b) => (b.onclick = () => {
      const q = (cart[p.id] || 0) + Number(b.dataset.d);
      if (q <= 0) delete cart[p.id]; else cart[p.id] = Math.min(q, 20);
      saveCart();
      render();
      if (!Object.keys(cart).length) $("#cart").close();
    }));
    ul.append(li);
  }
  const tot = totals(items);
  const fee = deliveryFee();
  $("#cartTotal").innerHTML = tot.sum || fee
    ? `${fee ? `<div class="muted">${t().deliveryFee}: ${fmtPrice(fee)}</div>` : ""}
       ${t().total}: <b>${fmtPrice(tot.sum + fee)}</b>${tot.partial ? ` <small>(${t().totalPartial})</small>` : ""}`
    : "";
}

const deliveryFee = () => (method === "delivery" && route?.fee != null ? route.fee : 0);

function renderRoute() {
  const L = t();
  $("#pickPoint").textContent = point ? `📍 ${L.changePoint}` : `📍 ${L.pickOnMap}`;
  const box = $("#routeInfo");
  let note = L.deliveryNote; // "price confirmed in WhatsApp"
  if (!point || !route) {
    box.hidden = true;
  } else if (route.loading) {
    box.hidden = false; box.textContent = L.routeCalc;
  } else if (route.error) {
    box.hidden = false; box.textContent = L.routeErr;
  } else {
    box.hidden = false;
    box.innerHTML = `${L.routeInfo(route.km, route.min)}${
      route.fee != null ? `<br><b>${L.deliveryFee}: ${fmtPrice(route.fee)}</b>`
      : route.overMax ? `<br><b>${L.deliveryFee}: ${L.feeAgree}</b>` : ""}`;
    if (route.fee != null || route.overMax) note = "";
  }
  $("#deliveryNote").textContent = note;
  $("#deliveryNote").hidden = method !== "delivery" || !note;
}

async function choosePoint() {
  const L = t();
  const p = await pickPoint({
    start: point || settings.shop || DEFAULT_SHOP,
    labels: { hint: L.mapHint, myLocation: L.myLocation, confirm: L.confirmPoint, geoError: L.geoError, mapError: L.routeErr },
  });
  if (!p) return;
  point = p;
  route = { loading: true };
  renderCart();
  try {
    const r = await fetch(`/api/route?lat=${p.lat}&lng=${p.lng}`, { cache: "no-store" });
    route = r.ok ? await r.json() : { error: true };
  } catch {
    route = { error: true };
  }
  renderCart();
}

function totals(items) {
  let sum = 0, partial = false;
  for (const { p, qty } of items) {
    if (p.price != null) sum += p.price * qty; else partial = true;
  }
  return { sum, partial };
}

function buildMessage(items, orderId) {
  const L = t();
  const lines = orderId ? [L.msgHello, `${L.msgOrder(orderId)}`] : [L.msgHello];
  for (const { p, qty } of items) {
    lines.push(`• №${p.num} (${L.cat[p.category] || ""}) × ${qty}${p.price != null ? ` — ${fmtPrice(p.price * qty)}` : ""}`);
  }
  const tot = totals(items);
  const fee = deliveryFee();
  const d = $("#fDate").value, tm = $("#fTime").value, nm = $("#fName").value.trim(), c = $("#fComment").value.trim();
  lines.push(`${L.msgMethod}: ${method === "delivery" ? L.delivery : L.pickupOpt}`);
  if (method === "delivery") {
    lines.push(`${L.msgAddress}: ${$("#fAddress").value.trim()}`);
    if (point) lines.push(`${L.msgPoint}: ${mapLink(point)}`);
    if (point && route?.km != null) lines.push(`${L.msgDistance}: ${route.km} км`);
    if (route?.fee != null) lines.push(`${L.deliveryFee}: ${fmtPrice(route.fee)}`);
    else if (route?.overMax) lines.push(`${L.deliveryFee}: ${L.feeAgree}`);
  }
  if (tot.sum) lines.push(`${L.msgTotal}${fee ? ` (${L.withDelivery})` : ""}: ${fmtPrice(tot.sum + fee)}${tot.partial ? ` (${L.totalPartial})` : ""}`);
  const whenText = when === "now" ? L.nowMsg
    : [d ? d.split("-").reverse().join(".") : "", tm].filter(Boolean).join(", ");
  if (whenText) lines.push(`${method === "delivery" ? L.timeDelivery : L.timePickup}: ${whenText}`);
  if (nm) lines.push(`${L.msgName}: ${nm}`);
  if (c) lines.push(`${L.msgComment}: ${c}`);
  if (orderId) lines.push("", `${L.msgTrack}: ${location.origin}/o/${orderId}`);
  return `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function rememberOrder(id) {
  try {
    const list = JSON.parse(localStorage.getItem("myOrders") || "[]").filter((x) => x !== id);
    localStorage.setItem("myOrders", JSON.stringify([id, ...list].slice(0, 10)));
  } catch {}
}
function lastOrder() {
  try { return JSON.parse(localStorage.getItem("myOrders") || "[]")[0] || null; } catch { return null; }
}

async function placeOrder() {
  const items = cartItems();
  if (!items.length) return;
  const addr = $("#fAddress").value.trim();
  if (method === "delivery" && !addr) { $("#fAddress").focus(); $("#fAddress").classList.add("need"); return; }

  if (!SHOP.trackOrders) {
    // simple mode: open the WhatsApp chat with the order text
    window.open(buildMessage(items, null), "_blank");
    cart = {};
    saveCart();
    $("#cart").close();
    render();
    return;
  }

  const btn = $("#sendWa");
  btn.disabled = true;
  btn.textContent = t().placing;
  let orderId = null;
  try {
    const r = await fetch("/api/orders", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        items: items.map(({ p, qty }) => ({ id: p.id, qty })),
        method,
        address: addr,
        point,
        when: { asap: when === "now", date: $("#fDate").value, time: $("#fTime").value },
        name: $("#fName").value,
        comment: $("#fComment").value,
        lang,
      }),
    });
    if (r.ok) orderId = (await r.json()).id;
  } catch {}
  btn.disabled = false;
  showDone(buildMessage(items, orderId), orderId);
  if (orderId) rememberOrder(orderId);
  cart = {};
  saveCart();
  render();
}

function showDone(waUrl, orderId) {
  const L = t();
  $("#cartForm").hidden = true;
  const box = $("#donePanel");
  box.hidden = false;
  box.innerHTML = `
    <div class="done-icon">✓</div>
    <h2>${orderId ? L.orderCreated(orderId) : ""}</h2>
    <p>${orderId ? L.lastStep : L.orderErr}</p>
    <a class="btn btn-wa" href="${waUrl}" target="_blank" rel="noopener">${L.send}</a>
    ${orderId ? `<a class="btn btn-ghost" href="/o/${orderId}">${L.trackOrder}</a>` : ""}
    <button type="button" class="link-btn" id="doneClose">${L.backToShop}</button>`;
  $("#doneClose").onclick = () => $("#cart").close();
}

function openViewer(p) {
  $("#viewerImg").src = p.image;
  $("#viewerCap").textContent =
    `№${p.num} · ${p.price != null ? fmtPrice(p.price) : t().priceOnRequest}` + (p.count ? ` · ${t().pieces(p.count, p.category)}` : "");
  $("#viewer").showModal();
}

// events
document.querySelectorAll("[data-lang]").forEach((b) => (b.onclick = () => {
  lang = b.dataset.lang; setLang(lang); render();
}));
$("#cartBar").onclick = () => $("#cart").showModal();
$("#sendWa").onclick = placeOrder;
$("#pickPoint").onclick = choosePoint;
$("#nyBanner").onclick = () => {
  if (SHOP.pinnedCategory) { cat = SHOP.pinnedCategory; render(); }
  $("#cats").scrollIntoView({ behavior: "smooth", block: "start" });
};
$("#cart").addEventListener("close", () => { $("#cartForm").hidden = false; $("#donePanel").hidden = true; });
document.querySelectorAll("[data-m]").forEach((b) => (b.onclick = () => { method = b.dataset.m; renderCart(); }));
document.querySelectorAll("[data-w]").forEach((b) => (b.onclick = () => { when = b.dataset.w; renderCart(); }));
$("#sort").onchange = (e) => { sortMode = e.target.value; renderGrid(); };
$("#fAddress").oninput = () => $("#fAddress").classList.remove("need");
$("#viewer").onclick = () => $("#viewer").close();
$("#cart").addEventListener("click", (e) => { if (e.target.id === "cart") $("#cart").close(); });
$("#fDate").min = new Date().toISOString().slice(0, 10);

load();
