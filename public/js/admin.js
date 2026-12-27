import { DEFAULT_SHOP, DEFAULT_RULE, computeFee, cleanRule, mapLink } from "/js/fee.js";
import { pickPoint } from "/js/map.js";
import { T, SHOP, getLang, setLang, fmtPrice, ORDER_FLOW, orderStatusLabel, fmtDateTime } from "/js/i18n.js";

let lang = getLang();
let password = "";
let products = [];   // working copy
let original = "";   // JSON snapshot of last saved state
let orders = [];
let tab = SHOP.trackOrders ? "orders" : "products";
let orderFilter = "active";
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const FINISHED = ["done", "cancelled"];
const PP_TEXT = ["title_kk", "title_ru", "text_kk", "text_ru"];
let popup = { enabled: false, image: "" };
const DL = ["base", "includedKm", "perKm", "maxKm", "roundTo"];
let shop = null; // saved shop point, null = default
const SETTINGS = ["notice_kk", "notice_ru", "pickup_kk", "pickup_ru"];
const STATUSES = ["available", "preorder", "out", "hidden"];

const $ = (s) => document.querySelector(s);
const t = () => T[lang];

try { password = sessionStorage.getItem("adminpw") || ""; } catch {}

async function api(body) {
  const r = await fetch("/api/admin", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${password}` },
    body: JSON.stringify(body),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(data.error || r.status), { status: r.status });
  return data;
}

function snapshot() {
  return JSON.stringify({
    p: products.map(({ id, price, count, status }) => ({ id, price, count, status })),
    s: SETTINGS.map((k) => $("#" + k).value),
    pp: { enabled: $("#pp_enabled").checked, image: popup.image, ...Object.fromEntries(PP_TEXT.map((k) => [k, $("#pp_" + k).value])) },
    dl: readRule(),
    shop,
    ny: $("#ny_on").checked,
  });
}

function applyData(data) {
  products = data.products.map((p) => ({ ...p }));
  for (const k of SETTINGS) $("#" + k).value = data.settings?.[k] || "";
  popup = { enabled: false, image: "", ...(data.settings?.popup || {}) };
  $("#pp_enabled").checked = !!popup.enabled;
  for (const k of PP_TEXT) $("#pp_" + k).value = popup[k] || "";
  renderPhoto();
  const rule = { ...DEFAULT_RULE, ...(data.settings?.delivery || {}) };
  $("#dl_enabled").checked = !!rule.enabled;
  for (const k of DL) $("#dl_" + k).value = rule[k] || "";
  shop = data.settings?.shop || null;
  renderDelivery();
  $("#ny_on").checked = typeof data.settings?.newYear === "boolean" ? data.settings.newYear : SHOP.newYearDefault;
  renderRows();
  original = snapshot();
  updateDirty();
}

async function login(e) {
  e?.preventDefault();
  if (e) password = $("#pw").value;
  $("#loginErr").hidden = true;
  try {
    const data = await api({ action: "login" });
    try { sessionStorage.setItem("adminpw", password); } catch {}
    $("#loginView").hidden = true;
    $("#editView").hidden = false;
    applyData(data);
    if (!SHOP.trackOrders) document.querySelector('[data-tab="orders"]').hidden = true;
    showTab(tab);
    if (SHOP.trackOrders) loadOrders();
  } catch (err) {
    password = "";
    try { sessionStorage.removeItem("adminpw"); } catch {}
    if (e) {
      $("#loginErr").textContent = err.status === 401 ? t().wrongPassword : `${t().error} (${err.message})`;
      $("#loginErr").hidden = false;
    }
  }
}

function renderRows() {
  const wrap = $("#rows");
  wrap.innerHTML = "";
  for (const p of products) {
    const row = document.createElement("div");
    row.className = `row st-${p.status}`;
    row.dataset.id = p.id;
    row.innerHTML = `
      <img src="${p.image}" alt="" loading="lazy">
      <div>
        <div class="row-head">№${p.num}<span>${t().cat[p.category] || ""}</span></div>
        <div class="fields">
          <label>${t().price}<input type="number" inputmode="numeric" min="0" step="100" data-f="price" value="${p.price ?? ""}" placeholder="—"></label>
          <label>${t().count}<input type="number" inputmode="numeric" min="0" step="1" data-f="count" value="${p.count ?? ""}" placeholder="—"></label>
          <div class="full">
            <div class="seg">${STATUSES.map((s) =>
              `<button type="button" class="s-${s} ${p.status === s ? "on" : ""}" data-s="${s}">${t().status[s]}</button>`).join("")}
            </div>
          </div>
        </div>
      </div>`;
    row.querySelectorAll("input").forEach((inp) => (inp.oninput = () => {
      const v = inp.value.trim();
      p[inp.dataset.f] = v === "" ? null : Math.max(0, Math.round(Number(v)));
      updateDirty();
    }));
    row.querySelectorAll("[data-s]").forEach((b) => (b.onclick = () => {
      p.status = b.dataset.s;
      row.className = `row st-${p.status}`;
      row.querySelectorAll("[data-s]").forEach((x) => x.classList.toggle("on", x === b));
      updateDirty();
    }));
    wrap.append(row);
  }
}

function updateDirty() {
  const now = JSON.parse(snapshot());
  const was = original ? JSON.parse(original) : now;
  const dirty = JSON.stringify(now) !== JSON.stringify(was);
  document.querySelectorAll(".row").forEach((row, i) => {
    row.classList.toggle("changed", JSON.stringify(now.p[i]) !== JSON.stringify(was.p[i]));
  });
  $("#saveMsg").textContent = dirty ? t().unsaved : "";
  $("#saveMsg").className = dirty ? "dirty" : "";
  $("#saveBtn").disabled = !dirty;
}

async function save() {
  $("#saveBtn").disabled = true;
  $("#saveMsg").textContent = t().saving;
  try {
    const settings = Object.fromEntries(SETTINGS.map((k) => [k, $("#" + k).value]));
    settings.popup = JSON.parse(snapshot()).pp;
    settings.delivery = readRule();
    settings.shop = shop;
    settings.newYear = $("#ny_on").checked;
    const data = await api({
      action: "save",
      products: products.map(({ id, price, count, status }) => ({ id, price, count, status })),
      settings,
    });
    applyData(data);
    $("#saveMsg").textContent = t().saved;
    $("#saveMsg").className = "";
  } catch (err) {
    $("#saveMsg").textContent = err.status === 401 ? t().wrongPassword : t().error;
    $("#saveMsg").className = "dirty";
    $("#saveBtn").disabled = false;
  }
}

function renderStatic() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t()[el.dataset.t]));
  document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
}

document.querySelectorAll("[data-lang]").forEach((b) => (b.onclick = () => {
  lang = b.dataset.lang; setLang(lang); renderStatic();
  if (products.length) { const keep = original; renderRows(); original = keep; updateDirty(); }
  if (orders.length || password) renderOrders();
  if (password) renderDelivery();
}));
$("#loginForm").onsubmit = login;
$("#saveBtn").onclick = save;
SETTINGS.forEach((k) => ($("#" + k).oninput = updateDirty));
PP_TEXT.forEach((k) => ($("#pp_" + k).oninput = updateDirty));

// ---------------- delivery rates + shop point ----------------
function readRule() {
  return cleanRule({ enabled: $("#dl_enabled").checked, ...Object.fromEntries(DL.map((k) => [k, $("#dl_" + k).value])) });
}
function renderDelivery() {
  const L = t();
  const r = readRule();
  const ex = [2, 5, 10, 15].map((km) => {
    const { fee, overMax } = computeFee(km, { ...r, enabled: true });
    return `${km} км → ${overMax ? L.feeAgree : fmtPrice(fee)}`;
  });
  $("#feeExample").textContent = `${L.feeExample}: ${ex.join(" · ")}${r.enabled ? "" : ` (${L.feeOff})`}`;
  const p = shop || DEFAULT_SHOP;
  $("#shopCoords").textContent = shop ? `${p.lat}, ${p.lng}` : `${p.lat}, ${p.lng} — ${L.shopDefault}`;
  $("#shopView").href = mapLink(p);
}
["dl_enabled", ...DL.map((k) => "dl_" + k)].forEach((id) => {
  $("#" + id).addEventListener("input", () => { renderDelivery(); updateDirty(); });
  $("#" + id).addEventListener("change", () => { renderDelivery(); updateDirty(); });
});
$("#shopPick").onclick = async () => {
  const L = t();
  const p = await pickPoint({
    start: shop || DEFAULT_SHOP,
    labels: { hint: L.shopPointHint, myLocation: L.myLocation, confirm: L.save, geoError: L.geoError, mapError: L.error },
  });
  if (!p) return;
  shop = p;
  renderDelivery();
  updateDirty();
};
$("#pp_enabled").onchange = updateDirty;
$("#ny_on").onchange = updateDirty;

// ---------------- pop-up photo ----------------
function renderPhoto() {
  $("#pp_preview").hidden = !popup.image;
  if (popup.image) $("#pp_preview").src = popup.image;
  $("#pp_remove").hidden = !popup.image;
}
$("#pp_remove").onclick = () => { popup.image = ""; renderPhoto(); updateDirty(); };

function resizeImage(file, max = 1200) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      resolve(c.toDataURL("image/jpeg", 0.85).split(",")[1]);
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

$("#pp_file").onchange = async (e) => {
  const file = e.target.files?.[0];
  e.target.value = "";
  if (!file) return;
  $("#pp_status").textContent = t().uploading;
  try {
    const data = await resizeImage(file);
    const { url } = await api({ action: "upload_image", data, type: "image/jpeg" });
    popup.image = url;
    renderPhoto();
    updateDirty();
    $("#pp_status").textContent = "";
  } catch {
    $("#pp_status").textContent = t().error;
  }
};
$("#logout").onclick = () => {
  try { sessionStorage.removeItem("adminpw"); } catch {}
  location.reload();
};
window.addEventListener("beforeunload", (e) => {
  if ($("#saveMsg").classList.contains("dirty")) e.preventDefault();
});


// ---------------- tabs ----------------
function showTab(name) {
  tab = name;
  document.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("on", b.dataset.tab === name));
  $("#ordersView").hidden = name !== "orders";
  $("#productsView").hidden = name !== "products";
  $("#promoView").hidden = name !== "promo";
  $("#saveBar").hidden = name === "orders";
}
document.querySelectorAll("[data-tab]").forEach((b) => (b.onclick = () => { showTab(b.dataset.tab); if (b.dataset.tab === "orders") loadOrders(); }));

// ---------------- orders ----------------
async function loadOrders() {
  try {
    const data = await api({ action: "orders" });
    orders = data.orders || [];
    renderOrders();
  } catch (err) {
    if (err.status === 401) location.reload();
  }
}

function renderOrders() {
  const L = t();
  const active = orders.filter((o) => !FINISHED.includes(o.status));
  const finished = orders.filter((o) => FINISHED.includes(o.status));
  const newOnes = orders.filter((o) => o.status === "new").length;
  $("#newCount").hidden = !newOnes;
  $("#newCount").textContent = newOnes;
  $("#cntActive").textContent = active.length;
  $("#cntFinished").textContent = finished.length;
  document.querySelectorAll("[data-f]").forEach((b) => b.classList.toggle("on", b.dataset.f === orderFilter));

  const list = orderFilter === "active" ? active : finished;
  const wrap = $("#orderList");
  // keep a note the admin is typing
  const ae = document.activeElement;
  const typingSel = ae?.dataset?.note ? `[data-note="${ae.dataset.note}"]` : ae?.dataset?.addr ? `[data-addr="${ae.dataset.addr}"]` : null;
  const typed = typingSel ? ae.value : null;

  wrap.innerHTML = list.length ? "" : `<p class="muted">${L.noOrders}</p>`;
  for (const o of list) {
    const flow = ORDER_FLOW[o.method];
    const cur = flow.indexOf(o.status);
    const whenText = o.when?.asap ? L.nowMsg
      : [o.when?.date ? o.when.date.split("-").reverse().join(".") : "", o.when?.time].filter(Boolean).join(", ");
    const link = `${location.origin}/o/${o.id}`;
    const card = document.createElement("article");
    card.className = `ocard order st-${o.status}`;
    card.innerHTML = `
      <div class="ohead">
        <h2>№${esc(o.id)}</h2>
        <span class="pill st-${o.status}">${esc(orderStatusLabel(L, o.status, o.method))}</span>
      </div>
      <p class="muted small">${fmtDateTime(o.createdAt, lang)} · ${o.method === "delivery" ? L.delivery : L.pickupOpt}${whenText ? ` · ${esc(whenText)}` : ""}</p>
      <div class="oitems-mini">
        ${o.items.map((it) => `<span><img src="${esc(it.image)}" alt="">№${it.num} × ${it.qty}</span>`).join("")}
      </div>
      <dl class="odetails">
        ${o.total ? `<dt>${L.total}</dt><dd><b>${fmtPrice(o.total)}</b>${o.partial ? ` <small class="muted">(${L.totalPartial})</small>` : ""}</dd>` : ""}
        ${o.name ? `<dt>${L.msgName}</dt><dd>${esc(o.name)}</dd>` : ""}
        ${o.comment ? `<dt>${L.msgComment}</dt><dd>${esc(o.comment)}</dd>` : ""}
      </dl>
      <div class="ostep-btns">
        ${flow.map((st, i) => `<button type="button" data-st="${st}" class="${i < cur ? "past" : i === cur ? "cur" : ""}">${i + 1}. ${esc(orderStatusLabel(L, st, o.method))}</button>`).join("")}
        <button type="button" data-st="cancelled" class="cancel ${o.status === "cancelled" ? "cur" : ""}">✕ ${L.cancelOrder}</button>
      </div>
      <div class="omethod">
        <div class="seg-mini">
          <button type="button" data-method="delivery" class="${o.method === "delivery" ? "on" : ""}">${L.delivery}</button>
          <button type="button" data-method="pickup" class="${o.method === "pickup" ? "on" : ""}">${L.pickupOpt}</button>
        </div>
        ${o.method === "delivery" ? `<label class="oaddr">${L.msgAddress}
          <input type="text" data-addr="${o.id}" maxlength="300" value="${esc(o.address || "")}" placeholder="${esc(L.address)}"></label>` : ""}
      </div>
      <label class="oaddr">${L.noteFromShop}
        <input type="text" data-note="${o.id}" maxlength="300" placeholder="${esc(L.notePh)}" value="${esc(o.note || "")}">
      </label>
      <button type="button" class="btn btn-sm osave" data-savenote>${L.saveNote}</button>
      <div class="olinks">
        <a href="${link}" target="_blank">${L.openTrack}</a>
        <button type="button" class="link" data-copy>${L.copyLink}</button>
      </div>`;
    card.querySelectorAll("[data-st]").forEach((b) => (b.onclick = () => updateOrder(o.id, { status: b.dataset.st })));
    card.querySelector("[data-savenote]").onclick = () => {
      const patch = { note: card.querySelector("[data-note]").value };
      const a = card.querySelector("[data-addr]");
      if (a) patch.address = a.value;
      updateOrder(o.id, patch);
    };
    card.querySelectorAll("[data-method]").forEach((b) => (b.onclick = () => {
      if (b.dataset.method === o.method) return;
      const patch = { method: b.dataset.method, note: card.querySelector("[data-note]").value };
      const a = card.querySelector("[data-addr]");
      if (a) patch.address = a.value;
      updateOrder(o.id, patch).then(() => {
        if (patch.method === "delivery") document.querySelector(`[data-addr="${o.id}"]`)?.focus();
      });
    }));
    card.querySelector("[data-copy]").onclick = async (e) => {
      try { await navigator.clipboard.writeText(link); e.target.textContent = L.copied; } catch {}
    };
    wrap.append(card);
  }
  if (typingSel) {
    const inp = wrap.querySelector(typingSel);
    if (inp) { inp.value = typed; inp.focus(); }
  }
}

async function updateOrder(id, patch) {
  try {
    const { order } = await api({ action: "order_update", id, ...patch });
    orders = orders.map((o) => (o.id === id ? order : o));
    renderOrders();
  } catch (err) {
    alert(t().error);
  }
}

document.querySelectorAll("[data-f]").forEach((b) => (b.onclick = () => { orderFilter = b.dataset.f; renderOrders(); }));
$("#refreshOrders").onclick = loadOrders;
setInterval(() => { if (SHOP.trackOrders && password && tab === "orders" && !document.hidden) loadOrders(); }, 30000);

renderStatic();
if (password) login();
