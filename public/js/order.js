import { T, SHOP, getLang, setLang, fmtPrice, ORDER_FLOW, orderStatusLabel, fmtDateTime } from "/js/i18n.js";

let lang = getLang();
let order = null;
let notFound = false;
const $ = (s) => document.querySelector(s);
const t = () => T[lang];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// id from /o/XXXXXXXX or ?id=XXXXXXXX
const id = (location.pathname.match(/\/o\/([A-Za-z0-9]+)/)?.[1] || new URLSearchParams(location.search).get("id") || "").toUpperCase();

async function load() {
  try {
    const r = await fetch(`/api/orders/${encodeURIComponent(id)}`, { cache: "no-store" });
    if (r.status === 404) { notFound = true; order = null; }
    else if (r.ok) { order = await r.json(); notFound = false; }
  } catch {}
  render();
}

function render() {
  const L = t();
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = L[el.dataset.t]));
  document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  $("#waLink").href = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(L.msgOrder(id))}`;
  $("#topWa").href = $("#waLink").href;

  const main = $("#order");
  if (notFound || !id) { main.innerHTML = `<div class="ocard"><p>${L.orderNotFound}</p></div>`; return; }
  if (!order) return;
  document.title = `${L.orderTitle(order.id)} · klubnikaa.aktobe04`;

  const o = order;
  const flow = ORDER_FLOW[o.method];
  const cancelled = o.status === "cancelled";
  const curIdx = flow.indexOf(o.status);
  const timeOf = (st) => {
    const h = [...(o.history || [])].reverse().find((x) => x.status === st);
    return h ? fmtDateTime(h.at, lang) : "";
  };
  const whenText = o.when?.asap ? L.nowMsg
    : [o.when?.date ? o.when.date.split("-").reverse().join(".") : "", o.when?.time].filter(Boolean).join(", ");

  main.innerHTML = `
    <div class="ocard">
      <div class="ohead">
        <h1>${esc(L.orderTitle(o.id))}</h1>
        <span class="pill st-${o.status}">${esc(orderStatusLabel(L, o.status, o.method))}</span>
      </div>
      <p class="muted small">${L.placedAt}: ${fmtDateTime(o.createdAt, lang)}</p>
      ${o.note ? `<div class="shop-note"><b>${L.noteFromShop}:</b> ${esc(o.note)}</div>` : ""}
      ${cancelled ? "" : `
      <ol class="steps">
        ${flow.map((st, i) => `
          <li class="${i < curIdx ? "done" : i === curIdx ? "current" : ""}">
            <span class="dot">${i < curIdx || (i === curIdx && st === "done") ? "✓" : i + 1}</span>
            <span class="lbl">${esc(orderStatusLabel(L, st, o.method))}</span>
            <span class="tm">${i <= curIdx ? timeOf(st) : ""}</span>
          </li>`).join("")}
      </ol>`}
      <p class="muted small refresh">${L.autoRefresh}</p>
    </div>

    <div class="ocard">
      <h2>${L.items}</h2>
      <ul class="oitems">
        ${o.items.map((it) => `
          <li><img src="${esc(it.image)}" alt=""><div><b>№${it.num}</b> <span class="muted">${esc(L.cat[it.category] || "")}</span></div>
          <div class="q">× ${it.qty}</div><div class="pr">${it.price != null ? fmtPrice(it.price * it.qty) : ""}</div></li>`).join("")}
      </ul>
      ${o.total ? `<div class="ototal">${L.total}: <b>${fmtPrice(o.total)}</b>${o.partial ? ` <small class="muted">(${L.totalPartial})</small>` : ""}</div>` : ""}
      <dl class="odetails">
        <dt>${L.msgMethod}</dt><dd>${o.method === "delivery" ? L.delivery : L.pickupOpt}</dd>
        ${o.method === "delivery" ? `<dt>${L.msgAddress}</dt><dd>${esc(o.address)}</dd>` : ""}
        ${whenText ? `<dt>${o.method === "delivery" ? L.timeDelivery : L.timePickup}</dt><dd>${esc(whenText)}</dd>` : ""}
        ${o.name ? `<dt>${L.msgName}</dt><dd>${esc(o.name)}</dd>` : ""}
        ${o.comment ? `<dt>${L.msgComment}</dt><dd>${esc(o.comment)}</dd>` : ""}
      </dl>
    </div>`;
}

document.querySelectorAll("[data-lang]").forEach((b) => (b.onclick = () => { lang = b.dataset.lang; setLang(lang); render(); }));
render();
load();
setInterval(() => { if (!document.hidden && order && !["done", "cancelled"].includes(order.status)) load(); }, 20000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) load(); });
