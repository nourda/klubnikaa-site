// Light falling snow for the New Year look. startSnow() / stopSnow().
// Skipped for people who ask their device for reduced motion; pauses in background tabs.
let canvas = null, raf = 0, flakes = [];

export function startSnow() {
  if (canvas || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  canvas = document.createElement("canvas");
  canvas.id = "nySnow";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas);
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(2, devicePixelRatio || 1);
  const resize = () => {
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    const n = Math.round(Math.min(70, (innerWidth * innerHeight) / 14000));
    flakes = Array.from({ length: n }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: 1 + Math.random() * 2.6, v: 0.3 + Math.random() * 0.8, w: Math.random() * Math.PI * 2,
    }));
  };
  resize();
  addEventListener("resize", resize);
  const tick = () => {
    raf = requestAnimationFrame(tick);
    if (document.hidden) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.fillStyle = "rgba(255,255,255,.9)";
    ctx.shadowColor = "rgba(150,170,190,.6)";
    ctx.shadowBlur = 2;
    for (const f of flakes) {
      f.y += f.v; f.w += 0.01; f.x += Math.sin(f.w) * 0.35;
      if (f.y > innerHeight + 5) { f.y = -5; f.x = Math.random() * innerWidth; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
    }
  };
  tick();
}

export function stopSnow() {
  cancelAnimationFrame(raf);
  canvas?.remove();
  canvas = null;
}

// ---------------------------------------------------------------------------
// Background fireworks and Santa's sleigh, every now and then, behind the content.
// Original drawings, made in code (no image files). Skipped with reduced motion.

const PALETTE = ["#ff4d5e", "#ffd35a", "#5fd38a", "#5ab8ff", "#ff8ad8", "#ffffff"];
let fx = null, fxRaf = 0, fxTimer = 0, santaTimer = 0, parts = [], rockets = [];

function scheduleFirework() {
  fxTimer = setTimeout(() => {
    if (!document.hidden) {
      const n = Math.random() < 0.35 ? 2 : 1;
      for (let i = 0; i < n; i++) setTimeout(launch, i * 450);
    }
    scheduleFirework();
  }, 6000 + Math.random() * 7000);
}

function launch() {
  const x = innerWidth * (0.12 + Math.random() * 0.76);
  const ty = innerHeight * (0.12 + Math.random() * 0.3);
  rockets.push({ x, y: innerHeight + 10, ty, vy: -(innerHeight - ty) / 48, c: PALETTE[(Math.random() * PALETTE.length) | 0] });
}

function burst(x, y, c) {
  const c2 = PALETTE[(Math.random() * PALETTE.length) | 0];
  const n = 60 + ((Math.random() * 30) | 0);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + Math.random() * 0.2;
    const s = 2 + Math.random() * 3.4;
    parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1,
      decay: 0.0045 + Math.random() * 0.0035, c: i % 3 ? c : c2 });
  }
}

let fxIdle = 0;
function fxTick() {
  fxRaf = requestAnimationFrame(fxTick);
  if (!fx || document.hidden) return;
  const ctx = fx.getContext("2d");
  const dpr = Math.min(2, devicePixelRatio || 1);
  if (fx.width !== innerWidth * dpr || fx.height !== innerHeight * dpr) { fx.width = innerWidth * dpr; fx.height = innerHeight * dpr; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // golden sparkles behind each flying sleigh
  for (const el of document.querySelectorAll(".ny-santa")) {
    const r = el.getBoundingClientRect(), d = el._dir;
    if (!d || !r.width) continue;
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const rx = cx - d.x * el._w * 0.45, ry = cy - d.y * el._w * 0.45 + el._w * 0.08;
    for (let i = 0; i < 3; i++) {
      parts.push({ x: rx + (Math.random() - 0.5) * 10, y: ry + (Math.random() - 0.5) * 10,
        vx: -d.x * (0.3 + Math.random() * 0.6), vy: 0.15 + Math.random() * 0.35, life: 1,
        decay: 0.014 + Math.random() * 0.012, c: Math.random() < 0.7 ? "#ffd86b" : "#ffffff", spark: true });
    }
  }

  if (!rockets.length && !parts.length) {
    if (fxIdle++ < 40) { // let the last trails fade out, then stop drawing
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.fillRect(0, 0, innerWidth, innerHeight);
      ctx.globalCompositeOperation = "source-over";
    } else if (fxIdle === 41) ctx.clearRect(0, 0, innerWidth, innerHeight);
    return;
  }
  fxIdle = 0;
  // fade the previous frame a little instead of wiping it: soft trails
  ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = "rgba(0,0,0,0.16)";
  ctx.fillRect(0, 0, innerWidth, innerHeight);
  ctx.globalCompositeOperation = "source-over";

  for (const r of rockets) {
    r.y += r.vy;
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = r.c;
    ctx.beginPath(); ctx.arc(r.x, r.y, 2, 0, Math.PI * 2); ctx.fill();
    if (r.y <= r.ty) { burst(r.x, r.y, r.c); r.done = true; }
  }
  rockets = rockets.filter((r) => !r.done);

  for (const p of parts) {
    if (p.spark) { p.vx *= 0.97; p.vy += 0.01; }
    else { p.vx *= 0.965; p.vy = p.vy * 0.965 + 0.022; }   // slow down, then drift down gently
    p.x += p.vx; p.y += p.vy;
    p.life -= p.decay;
    const k = Math.max(0, p.life);
    // bright for the first half of its life, then a gentle fade to nothing
    ctx.globalAlpha = p.spark ? k : k > 0.55 ? 1 : Math.pow(k / 0.55, 1.4);
    ctx.fillStyle = p.c;
    ctx.shadowColor = p.c;
    ctx.shadowBlur = p.spark ? 6 : 8;
    const rad = p.spark ? 0.6 + 1.6 * k : 1 + 1.8 * Math.min(1, k * 1.4);
    ctx.beginPath(); ctx.arc(p.x, p.y, rad, 0, Math.PI * 2); ctx.fill();
  }
  parts = parts.filter((p) => p.life > 0);
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
}

// Sleigh with three reindeer, facing right. Original drawing.
const SANTA_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 130" aria-hidden="true">
  <defs>
    <linearGradient id="sR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0444a"/><stop offset=".6" stop-color="#c41a24"/><stop offset="1" stop-color="#7d0c13"/></linearGradient>
    <linearGradient id="sG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1a8"/><stop offset=".5" stop-color="#e8b730"/><stop offset="1" stop-color="#a8770f"/></linearGradient>
    <linearGradient id="sB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b0743f"/><stop offset="1" stop-color="#6e4020"/></linearGradient>
    <linearGradient id="sSack" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a5a35"/><stop offset="1" stop-color="#5a3518"/></linearGradient>
    <radialGradient id="sFace" cx="40%" cy="40%" r="70%"><stop offset="0" stop-color="#ffe3cf"/><stop offset="1" stop-color="#f0b994"/></radialGradient>
    <g id="deer">
      <!-- far legs (darker) -->
      <path d="M44 62 L56 72 L64 70 M18 62 L8 72 L1 71" fill="none" stroke="#5a3418" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- body -->
      <ellipse cx="32" cy="54" rx="27" ry="12" fill="url(#sB)"/>
      <ellipse cx="34" cy="60" rx="18" ry="5" fill="#e6c49a" opacity=".9"/>
      <!-- tail -->
      <ellipse cx="5" cy="49" rx="5" ry="3.5" fill="#fff" transform="rotate(-25 5 49)"/>
      <!-- neck + head -->
      <path d="M50 50 Q58 40 61 30" fill="none" stroke="url(#sB)" stroke-width="11" stroke-linecap="round"/>
      <ellipse cx="66" cy="27" rx="10" ry="6.5" fill="#9a6235" transform="rotate(-12 66 27)"/>
      <ellipse cx="74" cy="29" rx="4.5" ry="3.6" fill="#e6c49a" transform="rotate(-12 74 29)"/>
      <circle cx="77.5" cy="28.5" r="2.2" fill="#3a1f12"/>
      <circle cx="67" cy="24" r="1.6" fill="#1b0f08"/>
      <path d="M59 22 Q55 18 56 14" fill="none" stroke="#9a6235" stroke-width="4" stroke-linecap="round"/>
      <!-- antlers -->
      <path d="M62 20 L58 9 L52 5 M58 9 L60 2 M66 19 L67 8 L63 2 M67 8 L72 3 M67 12 L72 10" fill="none" stroke="#5e3a1e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- near legs -->
      <path d="M46 63 L58 70 L66 66 M22 64 L14 76 L10 79" fill="none" stroke="#8a5530" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="66" cy="66" r="3" fill="#2b1a0e"/><circle cx="10" cy="79" r="3" fill="#2b1a0e"/>
      <!-- harness + bell -->
      <path d="M44 43 Q48 56 44 66" fill="none" stroke="#c41a24" stroke-width="5"/>
      <circle cx="46" cy="58" r="3.6" fill="url(#sG)" stroke="#8a6212" stroke-width=".8"/>
    </g>
  </defs>

  <!-- reins -->
  <path d="M108 60 Q170 66 236 52 Q296 42 330 50" fill="none" stroke="url(#sG)" stroke-width="2"/>
  <use href="#deer" x="150" y="8"/>
  <use href="#deer" x="230" y="-2"/>
  <use href="#deer" x="310" y="6"/>

  <!-- sack with gifts -->
  <path d="M18 64 Q12 40 30 30 Q44 24 52 38 Q58 52 52 66 Z" fill="url(#sSack)"/>
  <rect x="26" y="22" width="14" height="14" rx="2" fill="#2e7d4f" transform="rotate(-12 33 29)"/>
  <rect x="31.5" y="21" width="3" height="16" fill="url(#sG)" transform="rotate(-12 33 29)"/>
  <rect x="40" y="26" width="12" height="11" rx="2" fill="#e8b730" transform="rotate(10 46 31)"/>
  <rect x="44.5" y="25" width="3" height="13" fill="#c41a24" transform="rotate(10 46 31)"/>

  <!-- Santa -->
  <ellipse cx="80" cy="56" rx="19" ry="17" fill="url(#sR)"/>
  <rect x="62" y="58" width="36" height="5" rx="2" fill="#2b1a10"/>
  <rect x="77" y="57" width="7" height="7" rx="1" fill="url(#sG)"/>
  <path d="M84 50 Q96 50 104 58" fill="none" stroke="#c41a24" stroke-width="8" stroke-linecap="round"/>
  <path d="M86 46 Q95 47 101 53" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".9"/>
  <circle cx="106" cy="59" r="4.6" fill="#1f5f3a"/>
  <circle cx="84" cy="31" r="10.5" fill="url(#sFace)"/>
  <path d="M74 33 Q76 52 86 50 Q96 48 95 33 Q90 39 84 38 Q78 39 74 33 Z" fill="#fff"/>
  <ellipse cx="89" cy="31" rx="3.4" ry="2.2" fill="#fff"/>
  <circle cx="90" cy="30" r="2.2" fill="#e88a7a"/>
  <circle cx="86.5" cy="27" r="1.3" fill="#2b1a10"/>
  <circle cx="81" cy="31" r="2.2" fill="#f4a39a" opacity=".7"/>
  <path d="M74 25 Q76 12 88 10 Q98 9 102 4 Q100 14 94 22 Z" fill="url(#sR)"/>
  <rect x="72" y="20" width="25" height="7" rx="3.5" fill="#fff"/>
  <circle cx="102" cy="5" r="4.5" fill="#fff"/>

  <!-- sleigh -->
  <path d="M8 66 C8 92 28 102 56 102 L112 102 C126 102 132 92 126 76 L120 62 L58 62 C44 62 40 44 26 42 C14 40 6 52 8 66 Z" fill="url(#sR)"/>
  <path d="M10 66 C12 52 18 45 26 45 C38 46 42 64 58 65 L120 65" fill="none" stroke="url(#sG)" stroke-width="3.5"/>
  <path d="M30 84 Q44 74 60 84 Q76 94 92 84" fill="none" stroke="url(#sG)" stroke-width="2.4"/>
  <circle cx="22" cy="58" r="5" fill="none" stroke="url(#sG)" stroke-width="2.6"/>
  <!-- runner -->
  <path d="M2 117 L116 117 C134 117 142 106 136 96" fill="none" stroke="url(#sG)" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M30 102 L26 117 M92 102 L90 117" stroke="url(#sG)" stroke-width="3.5" stroke-linecap="round"/>
</svg>`;

function flySanta() {
  if (document.hidden) return;
  const el = document.createElement("div");
  el.className = "ny-santa";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = `<div class="ny-santa-bob">${SANTA_SVG}</div>`;
  document.body.append(el);
  const w = Math.max(190, Math.min(340, innerWidth * 0.3));
  el.style.width = w + "px";
  const toRight = Math.random() < 0.5;
  const y0 = innerHeight * (0.08 + Math.random() * 0.4);
  const y1 = Math.max(10, Math.min(innerHeight * 0.6, y0 + (Math.random() - 0.5) * innerHeight * 0.35));
  const x0 = toRight ? -w - 20 : innerWidth + 20, x1 = toRight ? innerWidth + 20 : -w - 20;
  const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
  const tilt = toRight ? ang : ang - 180;            // nose follows the path
  const flip = toRight ? 1 : -1;                     // face the way it flies
  const len = Math.hypot(x1 - x0, y1 - y0);
  el._dir = { x: (x1 - x0) / len, y: (y1 - y0) / len };
  el._w = w;
  const dur = 8000 + Math.random() * 5000;
  el.animate(
    [
      { transform: `translate(${x0}px, ${y0}px) rotate(${tilt}deg) scaleX(${flip})` },
      { transform: `translate(${x1}px, ${y1}px) rotate(${tilt}deg) scaleX(${flip})` },
    ],
    { duration: dur, easing: "linear" }
  ).onfinish = () => el.remove();
}

function scheduleSanta(first) {
  santaTimer = setTimeout(() => { flySanta(); scheduleSanta(false); }, first ? 3000 : 8000 + Math.random() * 7000);
}

export function startFx() {
  if (fx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  fx = document.createElement("canvas");
  fx.id = "nyFx";
  fx.setAttribute("aria-hidden", "true");
  document.body.append(fx);
  fxTick();
  setTimeout(launch, 1500);   // one right away, then every 6-13 s
  scheduleFirework();
  scheduleSanta(true);
}

export function stopFx() {
  cancelAnimationFrame(fxRaf);
  clearTimeout(fxTimer);
  clearTimeout(santaTimer);
  fx?.remove();
  fx = null;
  parts = []; rockets = [];
  document.querySelectorAll(".ny-santa").forEach((e) => e.remove());
}
