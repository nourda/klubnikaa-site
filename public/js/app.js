import DEFAULTS from "/products.js";
import { T, SHOP, getLang, setLang, fmtPrice } from "/js/i18n.js";

let lang = getLang();
let products = [];
let settings = {};
let cat = "all";
let priceBand = "all";
let cart = loadCart(); // { id: qty }
let method = "delivery"; // "delivery" | "pickup"
let when = "now";        // "now" | "later"
let sortMode = "asc";    // "asc" | "desc" | "num"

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
  render();
}

const visible = () => products.filter((p) => p.status !== "hidden");

function render() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t()[el.dataset.t]));
  document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  $("#city").textContent = SHOP.city[lang];
  $("#waLink").href = `https://wa.me/${SHOP.whatsapp}`;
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
  const rank = (p) => (p.status === "out" ? 1 : 0); // out of stock goes last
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
    card.className = "card" + (off ? " is-off" : "");
    card.innerHTML = `
      <button class="ph" aria-label="photo">
        <img src="${p.image}" alt="№${p.num}" loading="lazy" decoding="async">
        <span class="num">№${p.num}</span>
        ${p.status !== "available" ? `<span class="badge b-${p.status}">${t().status[p.status]}</span>` : ""}
      </button>
      <div class="info">
        <div class="price">${p.price != null ? fmtPrice(p.price) : `<span class="por">${t().priceOnRequest}</span>`}</div>
        <div class="meta">${t().cat[p.category] || ""}${p.count ? ` · ${t().berries(p.count)}` : ""}</div>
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
  $("#sendWa").textContent = t().send;
  document.querySelectorAll("[data-m]").forEach((b) => b.classList.toggle("on", b.dataset.m === method));
  $("#addrWrap").hidden = method !== "delivery";
  $("#deliveryNote").hidden = method !== "delivery";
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
  $("#cartTotal").innerHTML = tot.sum
    ? `${t().total}: <b>${fmtPrice(tot.sum)}</b>${tot.partial ? ` <small>(${t().totalPartial})</small>` : ""}`
    : "";
}

function totals(items) {
  let sum = 0, partial = false;
  for (const { p, qty } of items) {
    if (p.price != null) sum += p.price * qty; else partial = true;
  }
  return { sum, partial };
}

function sendWhatsApp() {
  const items = cartItems();
  if (!items.length) return;
  const L = t();
  const lines = [L.msgHello];
  for (const { p, qty } of items) {
    lines.push(`• №${p.num} (${L.cat[p.category] || ""}) × ${qty}${p.price != null ? ` — ${fmtPrice(p.price * qty)}` : ""}`);
  }
  const tot = totals(items);
  if (tot.sum) lines.push(`${L.msgTotal}: ${fmtPrice(tot.sum)}${tot.partial ? ` (${L.totalPartial})` : ""}`);
  const d = $("#fDate").value, nm = $("#fName").value.trim(), c = $("#fComment").value.trim();
  const addr = $("#fAddress").value.trim();
  if (method === "delivery" && !addr) { $("#fAddress").focus(); $("#fAddress").classList.add("need"); return; }
  lines.push(`${L.msgMethod}: ${method === "delivery" ? L.delivery : L.pickupOpt}`);
  if (method === "delivery") lines.push(`${L.msgAddress}: ${addr}`);
  const tm = $("#fTime").value;
  const whenText = when === "now" ? L.nowMsg
    : [d ? d.split("-").reverse().join(".") : "", tm].filter(Boolean).join(", ");
  if (whenText) lines.push(`${method === "delivery" ? L.timeDelivery : L.timePickup}: ${whenText}`);
  if (nm) lines.push(`${L.msgName}: ${nm}`);
  if (c) lines.push(`${L.msgComment}: ${c}`);
  window.open(`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
}

function openViewer(p) {
  $("#viewerImg").src = p.image;
  $("#viewerCap").textContent =
    `№${p.num} · ${p.price != null ? fmtPrice(p.price) : t().priceOnRequest}` + (p.count ? ` · ${t().berries(p.count)}` : "");
  $("#viewer").showModal();
}

// events
document.querySelectorAll("[data-lang]").forEach((b) => (b.onclick = () => {
  lang = b.dataset.lang; setLang(lang); render();
}));
$("#cartBar").onclick = () => $("#cart").showModal();
$("#sendWa").onclick = sendWhatsApp;
document.querySelectorAll("[data-m]").forEach((b) => (b.onclick = () => { method = b.dataset.m; renderCart(); }));
document.querySelectorAll("[data-w]").forEach((b) => (b.onclick = () => { when = b.dataset.w; renderCart(); }));
$("#sort").onchange = (e) => { sortMode = e.target.value; renderGrid(); };
$("#fAddress").oninput = () => $("#fAddress").classList.remove("need");
$("#viewer").onclick = () => $("#viewer").close();
$("#cart").addEventListener("click", (e) => { if (e.target.id === "cart") $("#cart").close(); });
$("#fDate").min = new Date().toISOString().slice(0, 10);

load();
