import { T, getLang, setLang } from "/js/i18n.js";

let lang = getLang();
let password = "";
let products = [];   // working copy
let original = "";   // JSON snapshot of last saved state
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
  });
}

function applyData(data) {
  products = data.products.map((p) => ({ ...p }));
  for (const k of SETTINGS) $("#" + k).value = data.settings?.[k] || "";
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
    $("#saveBar").hidden = false;
    applyData(data);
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
}));
$("#loginForm").onsubmit = login;
$("#saveBtn").onclick = save;
SETTINGS.forEach((k) => ($("#" + k).oninput = updateDirty));
$("#logout").onclick = () => {
  try { sessionStorage.removeItem("adminpw"); } catch {}
  location.reload();
};
window.addEventListener("beforeunload", (e) => {
  if ($("#saveMsg").classList.contains("dirty")) e.preventDefault();
});

renderStatic();
if (password) login();
