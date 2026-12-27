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
    parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, c: i % 3 ? c : c2 });
  }
}

function fxTick() {
  fxRaf = requestAnimationFrame(fxTick);
  if (!fx || document.hidden) return;
  const ctx = fx.getContext("2d");
  const dpr = Math.min(2, devicePixelRatio || 1);
  if (fx.width !== innerWidth * dpr || fx.height !== innerHeight * dpr) { fx.width = innerWidth * dpr; fx.height = innerHeight * dpr; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  if (!rockets.length && !parts.length) return;
  for (const r of rockets) {
    r.y += r.vy;
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = r.c;
    ctx.fillRect(r.x - 1, r.y, 2, 9);
    if (r.y <= r.ty) { burst(r.x, r.y, r.c); r.done = true; }
  }
  rockets = rockets.filter((r) => !r.done);
  for (const p of parts) {
    p.vx *= 0.985; p.vy = p.vy * 0.985 + 0.035;
    p.x += p.vx; p.y += p.vy; p.life -= 0.0105;
    ctx.globalAlpha = Math.min(1, Math.max(0, p.life) * 1.2);
    ctx.fillStyle = p.c;
    ctx.shadowColor = p.c; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2); ctx.fill();
  }
  parts = parts.filter((p) => p.life > 0);
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
}

// Sleigh with three reindeer, facing right. Original silhouette.
function reindeer(x) {
  return `<g transform="translate(${x} 0)">
    <ellipse cx="20" cy="40" rx="17" ry="7.5"/>
    <path d="M31 37 Q38 30 40 24" fill="none" stroke-width="6"/>
    <ellipse cx="44" cy="22" rx="6.5" ry="4" transform="rotate(-15 44 22)"/>
    <path d="M40 19 L37 11 L33 9 M37 11 L40 6 M43 18 L44 9 L41 6 M44 9 L48 6" fill="none" stroke-width="2"/>
    <path d="M30 44 L40 50 L45 48 M27 46 L32 57 M10 44 L1 50 L-4 49 M13 45 L8 56" fill="none" stroke-width="3"/>
    <path d="M3 37 L-3 33" fill="none" stroke-width="3"/>
  </g>`;
}
const SANTA_SVG = `<svg viewBox="-6 -4 300 70" xmlns="http://www.w3.org/2000/svg" fill="#3a1f17" stroke="#3a1f17" stroke-linecap="round" stroke-linejoin="round">
  <path d="M57 22 Q140 30 236 24" fill="none" stroke-width="1.4"/>
  ${reindeer(100)}${reindeer(148)}${reindeer(196)}
  <circle cx="20" cy="27" r="11"/>
  <circle cx="40" cy="27" r="10"/>
  <circle cx="45" cy="13" r="6.5"/>
  <path d="M40 9 L51 8 L58 1" fill="none" stroke="#c8202f" stroke-width="5"/>
  <circle cx="59" cy="1" r="2.8" fill="#fff" stroke="none"/>
  <path d="M6 30 Q9 50 30 50 L63 50 Q71 50 71 41 L67 30 Z"/>
  <path d="M-2 59 L68 59 Q79 59 81 50 M16 50 L13 59 M55 50 L53 59" fill="none" stroke-width="3"/>
</svg>`;

function flySanta() {
  if (document.hidden) return;
  const el = document.createElement("div");
  el.className = "ny-santa";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = `<div class="ny-santa-bob">${SANTA_SVG}</div>`;
  document.body.append(el);
  const w = Math.max(150, Math.min(270, innerWidth * 0.24));
  el.style.width = w + "px";
  const toRight = Math.random() < 0.5;
  const y0 = innerHeight * (0.08 + Math.random() * 0.4);
  const y1 = Math.max(10, Math.min(innerHeight * 0.6, y0 + (Math.random() - 0.5) * innerHeight * 0.35));
  const x0 = toRight ? -w - 20 : innerWidth + 20, x1 = toRight ? innerWidth + 20 : -w - 20;
  const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
  const tilt = toRight ? ang : ang - 180;            // nose follows the path
  const flip = toRight ? 1 : -1;                     // face the way it flies
  const dur = 9000 + Math.random() * 6000;
  el.animate(
    [
      { transform: `translate(${x0}px, ${y0}px) rotate(${tilt}deg) scaleX(${flip})` },
      { transform: `translate(${x1}px, ${y1}px) rotate(${tilt}deg) scaleX(${flip})` },
    ],
    { duration: dur, easing: "linear" }
  ).onfinish = () => el.remove();
}

function scheduleSanta(first) {
  santaTimer = setTimeout(() => { flySanta(); scheduleSanta(false); }, first ? 5000 : 22000 + Math.random() * 25000);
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
