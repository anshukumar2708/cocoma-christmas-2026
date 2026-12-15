/**
 * Canvas painters for the gold scratch foil, the confetti burst and the snowfall.
 * Pure browser code, only imported by client components.
 */

/** Seeded PRNG so the foil looks identical on every repaint. */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

let grain: HTMLCanvasElement | null = null;

/** Brushed-metal + grain tile, built once. */
function grainTile() {
  if (grain) return grain;
  const S = 192;
  const t = document.createElement("canvas");
  t.width = t.height = S;
  const g = t.getContext("2d")!;
  const img = g.createImageData(S, S);
  const d = img.data;
  const R = rng(7);
  const row: number[] = [];
  const phase: number[] = [];
  for (let y = 0; y < S; y++) {
    row[y] = (R() - 0.5) * 0.9;
    phase[y] = R() * 6.283;
  }
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) {
      const v = row[y] * (0.55 + 0.45 * Math.sin((x * 6.283) / 96 + phase[y])) + (R() - 0.5) * 0.75;
      const i = (y * S + x) * 4;
      d[i] = v > 0 ? 255 : 60;
      d[i + 1] = v > 0 ? 250 : 40;
      d[i + 2] = v > 0 ? 225 : 0;
      d[i + 3] = Math.min(255, Math.abs(v) * 70);
    }
  g.putImageData(img, 0, 0);
  grain = t;
  return t;
}

function sparkle(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
}

function rrect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function setSpacing(ctx: CanvasRenderingContext2D, value: string) {
  if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = value;
}

export interface FoilFonts {
  display: string;
  body: string;
}

/** Paint the whole foil at CSS size w×h onto a canvas already sized to w·dpr × h·dpr. */
export function paintFoil(
  cv: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  dpr: number,
  fonts: FoilFonts,
) {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;

  // 1 — metallic base: warm gold with brand-yellow highlights
  const g = ctx.createLinearGradient(0, 0, w * 0.9, h);
  (
    [
      [0, "#B88700"], [0.16, "#E9BC10"], [0.3, "#FFF7B8"], [0.4, "#FFE600"], [0.55, "#C99700"],
      [0.68, "#F5D21A"], [0.78, "#FFF000"], [0.86, "#FFFBD8"], [1, "#B98A00"],
    ] as const
  ).forEach(([o, c]) => g.addColorStop(o, c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // 2 — soft anisotropic sheen pools
  ctx.globalCompositeOperation = "screen";
  for (const [sx, sy, sr, sa] of [
    [0.25, 0.18, 0.55, 0.55],
    [0.8, 0.62, 0.5, 0.7],
    [0.4, 0.92, 0.6, 0.35],
  ]) {
    const rg = ctx.createRadialGradient(w * sx, h * sy, 0, w * sx, h * sy, Math.max(w, h) * sr);
    rg.addColorStop(0, `rgba(255,253,225,${sa})`);
    rg.addColorStop(1, "rgba(255,253,225,0)");
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.globalCompositeOperation = "multiply";
  const vg = ctx.createRadialGradient(w / 2, h * 0.45, Math.min(w, h) * 0.3, w / 2, h * 0.45, Math.max(w, h) * 0.8);
  vg.addColorStop(0, "rgba(255,255,255,1)");
  vg.addColorStop(1, "rgba(170,120,20,1)");
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = "source-over";

  // 3 — fine brushed texture + grain, in device pixels so it stays crisp
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.translate(cv.width / 2, cv.height / 2);
  ctx.rotate(-0.12);
  const pattern = ctx.createPattern(grainTile(), "repeat");
  if (pattern) {
    ctx.fillStyle = pattern;
    const D = Math.hypot(cv.width, cv.height);
    ctx.fillRect(-D / 2, -D / 2, D, D);
  }
  ctx.restore();

  // 4 — embossed sparkles scattered across the foil
  const R = rng(42);
  for (let yy = 28; yy < h; yy += 52) {
    for (let xx = 20 + ((yy / 52) % 2) * 26; xx < w; xx += 52) {
      const sx = xx + (R() - 0.5) * 18;
      const sy = yy + (R() - 0.5) * 18;
      const sr = 2.5 + R() * 3.5;
      ctx.fillStyle = "rgba(110,70,0,.28)";
      sparkle(ctx, sx + 0.8, sy + 0.8, sr);
      ctx.fillStyle = "rgba(255,255,245,.7)";
      sparkle(ctx, sx, sy, sr);
    }
  }

  // 5 — scratch-card frame
  ctx.lineWidth = 1;
  ctx.strokeStyle = "rgba(255,255,240,.6)";
  rrect(ctx, 12.5, 12.5, w - 24, h - 24, 14);
  ctx.stroke();
  ctx.strokeStyle = "rgba(120,80,0,.35)";
  rrect(ctx, 11.5, 11.5, w - 24, h - 24, 14);
  ctx.stroke();

  // 6 — centre plate + debossed instructions
  const cy = h * 0.47;
  const pwid = Math.min(w - 48, 340);
  const phgt = 190;
  const pg = ctx.createLinearGradient(0, cy - 80, 0, cy + 110);
  pg.addColorStop(0, "rgba(255,255,235,.28)");
  pg.addColorStop(1, "rgba(150,100,0,.12)");
  ctx.fillStyle = pg;
  rrect(ctx, w / 2 - pwid / 2, cy - 78, pwid, phgt, 20);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,240,.5)";
  rrect(ctx, w / 2 - pwid / 2 + 0.5, cy - 77.5, pwid - 1, phgt - 1, 20);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  const fs = Math.min(64, w * 0.16);
  ctx.font = `400 ${fs}px ${fonts.display}`;
  setSpacing(ctx, "1px");
  ctx.fillStyle = "rgba(255,255,240,.75)";
  ctx.fillText("RUB HERE", w / 2, cy + 1.5);
  ctx.fillStyle = "#12101F";
  ctx.fillText("RUB HERE", w / 2, cy);
  ctx.font = `600 ${Math.min(15, w * 0.04)}px ${fonts.body}`;
  setSpacing(ctx, "0.5px");
  ctx.fillStyle = "rgba(18,16,31,.78)";
  ctx.fillText("your invite is underneath", w / 2, cy + 32);
  setSpacing(ctx, "0px");

  // touch indicator
  const ix = w / 2;
  const iy = cy + 78;
  ctx.strokeStyle = "rgba(18,16,31,.35)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(ix, iy, 22, 0, 7);
  ctx.stroke();
  ctx.strokeStyle = "rgba(18,16,31,.6)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(ix, iy, 13, 0, 7);
  ctx.stroke();
  ctx.fillStyle = "#12101F";
  ctx.beginPath();
  ctx.arc(ix, iy, 5, 0, 7);
  ctx.fill();
  ctx.strokeStyle = "rgba(18,16,31,.55)";
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(ix - 46, iy);
  ctx.lineTo(ix - 32, iy);
  ctx.moveTo(ix + 32, iy);
  ctx.lineTo(ix + 46, iy);
  ctx.stroke();
}

/** Share of the foil (0–1) that has been rubbed away, sampled sparsely. */
export function clearedRatio(cv: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
  let t = 0;
  let n = 0;
  for (let i = 3; i < d.length; i += 4 * 220) {
    n++;
    if (d[i] < 40) t++;
  }
  return n ? t / n : 0;
}

/** One-shot confetti burst on its own full-screen canvas, removed when done. */
export function burstConfetti() {
  const c = document.createElement("canvas");
  c.setAttribute("aria-hidden", "true");
  c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60";
  document.body.appendChild(c);
  const g = c.getContext("2d");
  if (!g) return c.remove();
  c.width = innerWidth;
  c.height = innerHeight;
  const cols = ["#FFF000", "#E8212E", "#FFFFFF", "#FFC9CC"];
  const P = Array.from({ length: 130 }, (_, i) => ({
    x: innerWidth / 2,
    y: innerHeight * 0.42,
    vx: (Math.random() - 0.5) * 15,
    vy: Math.random() * -14 - 3,
    r: Math.random() * 6 + 3,
    c: cols[i % 4],
    a: 1,
    rot: Math.random() * 6,
  }));
  let t = 0;
  const run = () => {
    t++;
    g.clearRect(0, 0, c.width, c.height);
    for (const p of P) {
      p.vy += 0.38;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += 0.15;
      p.a -= 0.009;
      if (p.a > 0) {
        g.save();
        g.globalAlpha = Math.max(p.a, 0);
        g.translate(p.x, p.y);
        g.rotate(p.rot);
        g.fillStyle = p.c;
        g.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.6);
        g.restore();
      }
    }
    if (t < 170) requestAnimationFrame(run);
    else c.remove();
  };
  requestAnimationFrame(run);
}

/** Endless gentle snowfall on the given canvas. Returns a stop function. */
export function startSnow(c: HTMLCanvasElement) {
  const g = c.getContext("2d");
  if (!g) return () => {};
  const size = () => {
    c.width = innerWidth;
    c.height = innerHeight;
  };
  size();
  addEventListener("resize", size);
  const F = Array.from({ length: 70 }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 2.6 + 0.8,
    s: Math.random() * 0.8 + 0.3,
    d: Math.random() * 2,
  }));
  let raf = 0;
  const fall = () => {
    g.clearRect(0, 0, c.width, c.height);
    g.fillStyle = "rgba(255,255,255,.75)";
    for (const f of F) {
      f.y += f.s;
      f.x += Math.sin((f.d += 0.009)) * 0.5;
      if (f.y > c.height) {
        f.y = -6;
        f.x = Math.random() * c.width;
      }
      g.beginPath();
      g.arc(f.x, f.y, f.r, 0, 7);
      g.fill();
    }
    raf = requestAnimationFrame(fall);
  };
  raf = requestAnimationFrame(fall);
  return () => {
    cancelAnimationFrame(raf);
    removeEventListener("resize", size);
  };
}
