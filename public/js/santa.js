// Foreground Santa: every 15 s he pops up somewhere, says hi and leaves.
// Scenes: pop up + wave + run off the screen · lean in from the left/right edge ·
// hang upside down from the top (hat swings) · rise from the bottom.
// Original drawing with moving parts (arm, legs, hat). Clicks pass through him.
import { getLang } from "/js/i18n.js";

const SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 320" aria-hidden="true">
  <defs>
    <radialGradient id="fCoat" cx="38%" cy="30%" r="75%"><stop offset="0" stop-color="#ff5a5f"/><stop offset=".55" stop-color="#d21f2b"/><stop offset="1" stop-color="#8c0f18"/></radialGradient>
    <linearGradient id="fSleeve" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0404a"/><stop offset="1" stop-color="#a3141f"/></linearGradient>
    <linearGradient id="fFur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe5ec"/></linearGradient>
    <radialGradient id="fSkin" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#ffe6d4"/><stop offset="1" stop-color="#f2b996"/></radialGradient>
    <radialGradient id="fNose" cx="35%" cy="35%" r="70%"><stop offset="0" stop-color="#ffb3a3"/><stop offset="1" stop-color="#e0705f"/></radialGradient>
    <linearGradient id="fBoot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a22"/><stop offset="1" stop-color="#120c09"/></linearGradient>
    <linearGradient id="fGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a0"/><stop offset=".5" stop-color="#e3b12c"/><stop offset="1" stop-color="#9c6d0e"/></linearGradient>
    <radialGradient id="fMitt" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#3f9a5e"/><stop offset="1" stop-color="#1c5a33"/></radialGradient>
    <clipPath id="fCoatClip"><path d="M58 152 C46 196 48 244 70 258 L150 258 C172 244 174 196 162 152 C150 126 70 126 58 152 Z"/></clipPath>
  </defs>

  <!-- legs (rotate at the hips when running) -->
  <g class="sf-leg sf-legL" style="transform-box: view-box; transform-origin: 92px 236px">
    <path d="M80 230 L104 230 L102 276 L82 276 Z" fill="url(#fSleeve)"/>
    <path d="M76 274 L104 274 Q108 274 108 280 L108 290 Q108 296 100 296 L70 296 Q62 296 64 288 Q66 280 76 274 Z" fill="url(#fBoot)"/>
    <path d="M70 284 Q76 280 84 281" stroke="#fff" stroke-opacity=".25" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  </g>
  <g class="sf-leg sf-legR" style="transform-box: view-box; transform-origin: 128px 236px">
    <path d="M116 230 L140 230 L138 276 L118 276 Z" fill="url(#fSleeve)"/>
    <path d="M116 274 L144 274 Q154 280 156 288 Q158 296 150 296 L120 296 Q112 296 112 290 L112 280 Q112 274 116 274 Z" fill="url(#fBoot)"/>
    <path d="M136 281 Q144 280 150 284" stroke="#fff" stroke-opacity=".25" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  </g>

  <!-- coat -->
  <path d="M58 152 C46 196 48 244 70 258 L150 258 C172 244 174 196 162 152 C150 126 70 126 58 152 Z" fill="url(#fCoat)"/>
  <g clip-path="url(#fCoatClip)">
    <rect x="101" y="140" width="18" height="120" fill="url(#fFur)"/>
    <rect x="40" y="204" width="140" height="15" fill="#22160f"/>
    <rect x="94" y="200" width="32" height="23" rx="4" fill="url(#fGold)"/>
    <rect x="101" y="206" width="18" height="11" rx="2" fill="#22160f"/>
  </g>
  <!-- fluffy hem -->
  <path d="M60 248 Q66 240 74 246 Q82 238 92 245 Q101 238 110 245 Q119 238 128 245 Q138 238 146 246 Q154 240 160 248 Q166 256 160 264 Q152 270 146 264 Q138 272 128 266 Q119 272 110 266 Q101 272 92 266 Q82 272 74 264 Q66 270 60 264 Q54 256 60 248 Z" fill="url(#fFur)"/>

  <!-- resting arm (viewer's left) -->
  <path d="M66 156 Q46 180 54 214" stroke="url(#fSleeve)" stroke-width="20" fill="none" stroke-linecap="round"/>
  <ellipse cx="55" cy="214" rx="13" ry="8" fill="url(#fFur)" transform="rotate(-8 55 214)"/>
  <circle cx="57" cy="226" r="10" fill="url(#fMitt)"/>
  <circle cx="64" cy="221" r="4.5" fill="url(#fMitt)"/>

  <!-- waving arm (viewer's right), rotates at the shoulder -->
  <g class="sf-arm" style="transform-box: view-box; transform-origin: 154px 158px">
    <path d="M152 158 Q178 140 186 108" stroke="url(#fSleeve)" stroke-width="20" fill="none" stroke-linecap="round"/>
    <ellipse cx="187" cy="104" rx="13" ry="8" fill="url(#fFur)" transform="rotate(-70 187 104)"/>
    <ellipse cx="191" cy="88" rx="11" ry="13" fill="url(#fMitt)"/>
    <ellipse cx="181" cy="92" rx="4.5" ry="7" fill="url(#fMitt)" transform="rotate(-30 181 92)"/>
    <path d="M186 80 Q192 77 197 81" stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none" stroke-linecap="round"/>
  </g>

  <!-- head -->
  <g class="sf-head" style="transform-box: view-box; transform-origin: 110px 150px">
    <!-- beard (behind face) -->
    <path d="M72 104 Q66 124 74 140 Q70 152 82 160 Q82 174 96 176 Q102 188 110 186 Q118 188 124 176 Q138 174 138 160 Q150 152 146 140 Q154 124 148 104 Q130 128 110 128 Q90 128 72 104 Z" fill="url(#fFur)"/>
    <path d="M86 150 Q92 162 100 166 M120 166 Q128 162 134 150 M108 160 Q110 172 112 178" stroke="#c9d2dc" stroke-width="2" fill="none" stroke-linecap="round"/>
    <!-- face -->
    <ellipse cx="110" cy="104" rx="31" ry="29" fill="url(#fSkin)"/>
    <ellipse cx="87" cy="114" rx="8" ry="6" fill="#ff8f8f" opacity=".55"/>
    <ellipse cx="133" cy="114" rx="8" ry="6" fill="#ff8f8f" opacity=".55"/>
    <!-- eyes -->
    <ellipse cx="98" cy="99" rx="3.6" ry="4.6" fill="#2a1a12"/>
    <ellipse cx="122" cy="99" rx="3.6" ry="4.6" fill="#2a1a12"/>
    <circle cx="99.3" cy="97.4" r="1.3" fill="#fff"/><circle cx="123.3" cy="97.4" r="1.3" fill="#fff"/>
    <!-- bushy brows -->
    <path d="M88 90 Q94 82 104 88 Q100 86 96 88 Q92 86 88 90 Z" fill="#fff" stroke="#e1e7ee" stroke-width="1"/>
    <path d="M116 88 Q126 82 132 90 Q128 86 124 88 Q120 86 116 88 Z" fill="#fff" stroke="#e1e7ee" stroke-width="1"/>
    <!-- smile -->
    <path d="M100 130 Q110 140 120 130 Q110 134 100 130 Z" fill="#8c2a2a"/>
    <!-- moustache -->
    <path d="M110 118 Q98 112 88 118 Q80 124 76 120 Q78 132 92 132 Q104 132 110 124 Q116 132 128 132 Q142 132 144 120 Q140 124 132 118 Q122 112 110 118 Z" fill="url(#fFur)"/>
    <!-- nose -->
    <ellipse cx="110" cy="113" rx="8" ry="7" fill="url(#fNose)"/>
    <ellipse cx="107" cy="110" rx="2.6" ry="1.8" fill="#fff" opacity=".6"/>
    <!-- hat -->
    <g class="sf-hat" style="transform-box: view-box; transform-origin: 110px 80px">
      <path d="M140 80 Q138 50 112 40 Q92 32 76 40 L70 48 Q90 52 84 82 Z" fill="url(#fCoat)"/>
      <g class="sf-tip" style="transform-box: view-box; transform-origin: 74px 44px">
        <path d="M80 38 Q60 36 50 50 Q44 60 48 72 L56 70 Q56 58 70 50 Z" fill="url(#fCoat)"/>
        <circle cx="50" cy="76" r="10" fill="url(#fFur)"/>
        <circle cx="46.5" cy="72.5" r="3" fill="#fff"/>
      </g>
      <rect x="74" y="72" width="72" height="18" rx="9" fill="url(#fFur)"/>
      <path d="M80 80 Q90 76 100 80 Q110 76 120 80 Q130 76 140 80" stroke="#cfd7e0" stroke-width="1.5" fill="none"/>
    </g>
  </g>
</svg>`;
const LINES = {
  kk: ["Сәлем! 👋", "Хо-хо-хо! 🎄", "Жаңа жылыңызбен! ✨", "Сәлем, достар! 🎁"],
  ru: ["Привет! 👋", "Хо-хо-хо! 🎄", "С Новым годом! ✨", "Привет, друзья! 🎁"],
};
const RATIO = 320 / 220;
let timer = 0, busy = false, stopped = true;
const pick = (a) => a[(Math.random() * a.length) | 0];
const rnd = (a, b) => a + Math.random() * (b - a);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const play = (el, frames, opts) => el.animate(frames, { fill: "forwards", ...opts }).finished.catch(() => {});

function make() {
  const W = Math.round(Math.max(130, Math.min(210, innerWidth * 0.3)));
  const H = Math.round(W * RATIO);
  const el = document.createElement("div");
  el.className = "sf";
  el.setAttribute("aria-hidden", "true");
  el.style.width = W + "px";
  el.style.height = H + "px";
  el.innerHTML = `<div class="sf-bob">${SVG}</div>`;
  document.body.append(el);
  const q = (s) => el.querySelector(s);
  return { el, W, H, bob: q(".sf-bob"), arm: q(".sf-arm"), legL: q(".sf-legL"), legR: q(".sf-legR"),
           hat: q(".sf-hat"), tip: q(".sf-tip"), head: q(".sf-head") };
}

function wave(s, times = 6) {
  return s.arm.animate([{ transform: "rotate(-14deg)" }, { transform: "rotate(22deg)" }],
    { duration: 260, iterations: times, direction: "alternate", easing: "ease-in-out" });
}

// speech bubble next to his head; side: where the bubble goes relative to the head
async function say(s, side) {
  const r = s.head.getBoundingClientRect();
  const b = document.createElement("div");
  b.className = `sf-bubble sf-bubble-${side}`;
  b.setAttribute("aria-hidden", "true");
  b.textContent = pick(LINES[getLang()] || LINES.kk);
  document.body.append(b);
  const bw = b.offsetWidth, bh = b.offsetHeight;
  let x = r.left + r.width / 2 - bw / 2, y = r.top - bh - 6;
  if (side === "below") y = r.bottom + 6;
  if (side === "right") { x = r.right + 4; y = r.top + r.height * 0.15; }
  if (side === "left") { x = r.left - bw - 4; y = r.top + r.height * 0.15; }
  b.style.left = Math.max(6, Math.min(innerWidth - bw - 6, x)) + "px";
  b.style.top = Math.max(6, Math.min(innerHeight - bh - 6, y)) + "px";
  await play(b, [{ transform: "scale(.3)", opacity: 0 }, { transform: "scale(1.08)", opacity: 1, offset: .7 }, { transform: "scale(1)", opacity: 1 }],
    { duration: 320, easing: "ease-out" });
  return b;
}
const unsay = (b) => play(b, [{ opacity: 1 }, { opacity: 0, transform: "scale(.8)" }], { duration: 220 }).then(() => b.remove());

// damped swing of the floppy hat tip around a resting angle
function hatSwing(s, rest, kick, ms = 1600) {
  const f = [0, 1, -0.62, 0.38, -0.22, 0.12, -0.05, 0].map((k) => ({ transform: `rotate(${rest + kick * k}deg)` }));
  f[0] = { transform: "rotate(0deg)" };
  return play(s.tip, f, { duration: ms, easing: "ease-out" });
}

// ---------- scene 1: pop up from the bottom, wave, run off the nearest edge
async function sceneRun(s) {
  const x = rnd(0.12, 0.62) * innerWidth;
  const y = innerHeight - s.H + s.H * 0.02;
  const at = (dx, dy, extra = "") => ({ transform: `translate(${dx}px, ${dy}px) ${extra}` });
  await play(s.el, [at(x, innerHeight), at(x, y - 18), at(x, y + 4), at(x, y)], { duration: 650, easing: "ease-out" });
  hatSwing(s, 0, 14, 900);
  const w = wave(s, 8);
  const b = await say(s, "above");
  await wait(1500);
  w.cancel();
  await unsay(b);
  // run to the closer edge, leaning forward, legs going, hat flapping
  const right = x + s.W / 2 > innerWidth / 2;
  const tx = right ? innerWidth + 30 : -s.W - 30;
  const lean = right ? 9 : -9;
  const legs = [s.legL, s.legR].map((l, i) => l.animate(
    [{ transform: "rotate(-30deg)" }, { transform: "rotate(30deg)" }],
    { duration: 170, iterations: Infinity, direction: "alternate", delay: i * 170, easing: "ease-in-out" }));
  const bob = s.bob.animate([{ transform: "translateY(0)" }, { transform: "translateY(-8px)" }],
    { duration: 170, iterations: Infinity, direction: "alternate" });
  const arm = s.arm.animate([{ transform: "rotate(10deg)" }, { transform: "rotate(30deg)" }],
    { duration: 170, iterations: Infinity, direction: "alternate" });
  const flap = s.tip.animate([{ transform: `rotate(${right ? 18 : -18}deg)` }, { transform: `rotate(${right ? 30 : -6}deg)` }],
    { duration: 220, iterations: Infinity, direction: "alternate" });
  const dist = Math.abs(tx - x);
  await play(s.el, [at(x, y, "rotate(0deg)"), at(x + (right ? 10 : -10), y, `rotate(${lean}deg)`), at(tx, y, `rotate(${lean}deg)`)],
    { duration: Math.max(900, dist * 1.6), easing: "ease-in" });
  [...legs, bob, arm, flap].forEach((a) => a.cancel());
}

// ---------- scene 2: lean in from the left or right edge, wave, lean back out
async function sceneSide(s) {
  const left = Math.random() < 0.5;
  const y = rnd(0.22, 0.6) * innerHeight - s.H / 2;
  const hidden = left ? -s.W * 1.1 : innerWidth + s.W * 0.1;
  const shown = left ? -s.W * 0.52 : innerWidth - s.W * 0.48;
  const ang = left ? 30 : -30;
  const at = (dx, a) => ({ transform: `translate(${dx}px, ${y}px) rotate(${a}deg)` });
  s.el.style.transformOrigin = "50% 85%";
  const enter = play(s.el, [at(hidden, 0), at(shown, ang * 1.15), at(shown, ang)], { duration: 700, easing: "ease-out" });
  hatSwing(s, left ? -28 : 22, left ? -26 : 26);      // gravity pulls the hat sideways
  await enter;
  const w = wave(s, 8);
  const b = await say(s, left ? "right" : "left");
  await wait(1700);
  w.cancel();
  await unsay(b);
  hatSwing(s, 0, left ? 20 : -20, 700);
  await play(s.el, [at(shown, ang), at(hidden, 0)], { duration: 600, easing: "ease-in" });
}

// ---------- scene 3: hang upside down from the top, hat swings, wave, pull back up
async function sceneTop(s) {
  const x = rnd(0.08, 0.7) * innerWidth;
  const hidden = -s.H - 20, shown = -s.H * 0.44;
  const at = (dy) => ({ transform: `translate(${x}px, ${dy}px) rotate(180deg)` });
  const drop = play(s.el, [at(hidden), at(shown + 16), at(shown - 6), at(shown)], { duration: 800, easing: "ease-out" });
  // upside down the floppy tip falls the other way and swings
  play(s.hat, [0, 9, -6, 4, -2, 0].map((k) => ({ transform: `rotate(${k}deg)` })), { duration: 1500, easing: "ease-out" });
  hatSwing(s, 62, 34, 1900);
  await drop;
  const w = wave(s, 8);
  const b = await say(s, "below");
  await wait(1700);
  w.cancel();
  await unsay(b);
  hatSwing(s, 0, -30, 700);
  await play(s.el, [at(shown), at(shown + 10), at(hidden)], { duration: 650, easing: "ease-in" });
}

// ---------- scene 4: rise half way from the bottom edge, wave, sink
async function sceneBottom(s) {
  const x = rnd(0.08, 0.7) * innerWidth;
  const shown = innerHeight - s.H * 0.55, hidden = innerHeight + 10;
  const at = (dy, a = 0) => ({ transform: `translate(${x}px, ${dy}px) rotate(${a}deg)` });
  s.el.style.transformOrigin = "50% 100%";
  await play(s.el, [at(hidden), at(shown - 14, -4), at(shown + 4, 2), at(shown)], { duration: 750, easing: "ease-out" });
  hatSwing(s, 0, 16, 900);
  const w = wave(s, 8);
  const b = await say(s, "above");
  await wait(1700);
  w.cancel();
  await unsay(b);
  await play(s.el, [at(shown), at(shown - 8), at(hidden)], { duration: 550, easing: "ease-in" });
}

const SCENES = [sceneRun, sceneSide, sceneTop, sceneBottom];
let last = -1;

async function show() {
  if (busy || document.hidden || stopped) return;
  busy = true;
  let i;
  do { i = (Math.random() * SCENES.length) | 0; } while (i === last && SCENES.length > 1);
  last = i;
  const s = make();
  try { await SCENES[i](s); } finally { s.el.remove(); busy = false; }
}

function schedule(ms) {
  timer = setTimeout(() => { show(); schedule(15000); }, ms);
}

export function startSantaFg() {
  if (!stopped || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  stopped = false;
  schedule(7000);
}

export function stopSantaFg() {
  stopped = true;
  clearTimeout(timer);
  document.querySelectorAll(".sf, .sf-bubble").forEach((e) => e.remove());
}

// for testing: play one scene now (0 run · 1 side · 2 top · 3 bottom)
export async function playSantaScene(i) {
  if (busy) return;
  busy = true;
  const s = make();
  try { await SCENES[i](s); } finally { s.el.remove(); busy = false; }
}
