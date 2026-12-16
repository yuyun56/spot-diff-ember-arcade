// Twinlight Atelier — shared painting helpers.
// Every scene is painted fresh on both panels from the same code; the right
// panel only differs where a registered difference says so. Decorations are
// pre-generated from fixed seeds (see `scatter`) so the two panels can never
// drift apart through random-number consumption.

export const W = 640;
export const H = 480;

// Deterministic PRNG (mulberry32) for decoration layouts.
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Pre-generate n decoration points inside a box, once, at module load.
export function scatter(seed, n, x, y, w, h) {
  const r = rng(seed);
  return Array.from({ length: n }, () => ({
    x: x + r() * w, y: y + r() * h, s: 0.5 + r(), p: r() * Math.PI * 2, k: r(),
  }));
}

export function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, col] of stops) g.addColorStop(at, col);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function circ(ctx, x, y, r, col) {
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

export function ell(ctx, x, y, rx, ry, col, rot = 0) {
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); ctx.fill();
}

export function rect(ctx, x, y, w, h, col) {
  ctx.fillStyle = col;
  ctx.fillRect(x, y, w, h);
}

export function rrect(ctx, x, y, w, h, r, col) {
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
}

export function tri(ctx, x1, y1, x2, y2, x3, y3, col) {
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3);
  ctx.closePath(); ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, col, w = 2) {
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}

export function poly(ctx, pts, col) {
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath(); ctx.fill();
}

// Soft radial glow (lamps, sun, moon, windows).
export function glow(ctx, x, y, r, col, alpha = 0.55) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function cloud(ctx, x, y, s, col, alpha = 0.9) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = col;
  for (const [dx, dy, r] of [[0, 0, 26], [-28, 6, 19], [28, 6, 21], [-12, -10, 18], [14, -8, 16]]) {
    ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function star(ctx, x, y, r, col, rot = -Math.PI / 2) {
  ctx.fillStyle = col;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
}

export function sparkle(ctx, x, y, r, col) {
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
}

export function heart(ctx, x, y, s, col) {
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.9);
  ctx.bezierCurveTo(x - s * 1.4, y, x - s * 0.7, y - s * 1.1, x, y - s * 0.35);
  ctx.bezierCurveTo(x + s * 0.7, y - s * 1.1, x + s * 1.4, y, x, y + s * 0.9);
  ctx.fill();
}

export function tree(ctx, x, y, s, trunk, leaf, leaf2) {
  rect(ctx, x - 5 * s, y - 46 * s, 10 * s, 46 * s, trunk);
  circ(ctx, x, y - 78 * s, 34 * s, leaf);
  circ(ctx, x - 26 * s, y - 56 * s, 24 * s, leaf2);
  circ(ctx, x + 26 * s, y - 56 * s, 24 * s, leaf);
  circ(ctx, x, y - 96 * s, 22 * s, leaf2);
}

export function pine(ctx, x, y, s, col, snowCol = null) {
  rect(ctx, x - 4 * s, y - 16 * s, 8 * s, 16 * s, '#6b4a2f');
  for (let i = 0; i < 3; i++) {
    const wdt = (46 - i * 11) * s, top = y - (96 - i * 26) * s, bot = y - (38 - i * 24) * s;
    tri(ctx, x - wdt / 2, bot, x + wdt / 2, bot, x, top, col);
    if (snowCol) tri(ctx, x - wdt / 4, (top + bot) / 2 + 4 * s, x + wdt / 4, (top + bot) / 2 + 4 * s, x, top, snowCol);
  }
}

export function lampPost(ctx, x, y, s, lit, col = '#ffe9a8') {
  rect(ctx, x - 2.5 * s, y - 78 * s, 5 * s, 78 * s, '#2e3448');
  rrect(ctx, x - 10 * s, y - 4 * s, 20 * s, 5 * s, 2 * s, '#2e3448');
  if (lit) glow(ctx, x, y - 88 * s, 42 * s, col, 0.5);
  circ(ctx, x, y - 88 * s, 10 * s, lit ? col : '#8b93a8');
  tri(ctx, x - 13 * s, y - 96 * s, x + 13 * s, y - 96 * s, x, y - 110 * s, '#2e3448');
}

export function house(ctx, x, y, w, h, wall, roof, opts = {}) {
  const { door = '#7a4a2b', win = '#ffe9a8', win2 = null, chimney = false } = opts;
  rect(ctx, x, y - h, w, h, wall);
  tri(ctx, x - 8, y - h, x + w + 8, y - h, x + w / 2, y - h - h * 0.55, roof);
  if (chimney) rect(ctx, x + w * 0.72, y - h - h * 0.52, 14, h * 0.4, '#8a5a44');
  rrect(ctx, x + w / 2 - 13, y - 46, 26, 46, 10, door);
  circ(ctx, x + w / 2 + 7, y - 23, 2.6, '#ffd76a');
  for (const [wx, wy, c] of [[x + 14, y - h + 18, win], [x + w - 34, y - h + 18, win2 ?? win]]) {
    rrect(ctx, wx, wy, 20, 24, 3, c);
    line(ctx, wx + 10, wy, wx + 10, wy + 24, 'rgba(90,60,30,.55)', 2);
    line(ctx, wx, wy + 12, wx + 20, wy + 12, 'rgba(90,60,30,.55)', 2);
  }
}

// A small round cat, sitting. flip mirrors the tail side.
export function cat(ctx, x, y, s, col, flip = 1, stripe = null) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(flip * s, s);
  ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(14, -4); ctx.quadraticCurveTo(34, -6, 30, -30); ctx.stroke();
  ell(ctx, 0, -14, 17, 15, col);
  circ(ctx, -4, -36, 13, col);
  tri(ctx, -16, -44, -13, -58, -5, -47, col);
  tri(ctx, 2, -47, 8, -58, 10, -44, col);
  tri(ctx, -13, -46, -12, -53, -7, -47, '#f2a7b8');
  tri(ctx, 4, -47, 7, -53, 8, -46, '#f2a7b8');
  circ(ctx, -9, -37, 2, '#26222e'); circ(ctx, 2, -37, 2, '#26222e');
  tri(ctx, -5, -32, -2, -32, -3.5, -29.5, '#e56b8c');
  if (stripe) { line(ctx, -12, -20, 8, -20, stripe, 3); line(ctx, -13, -12, 9, -12, stripe, 3); }
  ell(ctx, -12, -2, 8, 4, col); ell(ctx, 8, -2, 8, 4, col);
  ctx.restore();
}

// A simple cheerful person: head, body, arms. pose: 0 stand, 1 wave, 2 hold.
export function person(ctx, x, y, s, skin, shirt, pants, hair, pose = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line(ctx, -6, -26, -8, 0, pants, 8); line(ctx, 6, -26, 9, 0, pants, 8);
  rrect(ctx, -13, -58, 26, 36, 9, shirt);
  if (pose === 1) { line(ctx, -12, -52, -24, -34, skin, 7); line(ctx, 12, -52, 26, -72, skin, 7); }
  else if (pose === 2) { line(ctx, -12, -52, -4, -34, skin, 7); line(ctx, 12, -52, 4, -34, skin, 7); }
  else { line(ctx, -12, -52, -22, -30, skin, 7); line(ctx, 12, -52, 22, -30, skin, 7); }
  circ(ctx, 0, -70, 13, skin);
  ctx.fillStyle = hair;
  ctx.beginPath(); ctx.arc(0, -73, 13.5, Math.PI * 1.02, Math.PI * 1.98); ctx.fill();
  circ(ctx, -4.5, -69, 1.7, '#26222e'); circ(ctx, 4.5, -69, 1.7, '#26222e');
  ctx.strokeStyle = '#26222e'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(0, -65, 5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  circ(ctx, -9, -64, 3, 'rgba(240,130,140,.55)'); circ(ctx, 9, -64, 3, 'rgba(240,130,140,.55)');
  ctx.restore();
}

export function bird(ctx, x, y, s, col, flap = 0) {
  ctx.strokeStyle = col; ctx.lineWidth = 3 * s; ctx.lineCap = 'round';
  const lift = Math.sin(flap) * 5 * s;
  ctx.beginPath();
  ctx.moveTo(x - 13 * s, y + lift);
  ctx.quadraticCurveTo(x - 5 * s, y - 7 * s, x, y);
  ctx.quadraticCurveTo(x + 5 * s, y - 7 * s, x + 13 * s, y + lift);
  ctx.stroke();
}

export function flower(ctx, x, y, s, petal, center = '#ffd76a') {
  line(ctx, x, y, x, y - 16 * s, '#3e7d44', 3 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circ(ctx, x + Math.cos(a) * 7 * s, y - 20 * s + Math.sin(a) * 7 * s, 5.5 * s, petal);
  }
  circ(ctx, x, y - 20 * s, 4.5 * s, center);
}

export function crescent(ctx, x, y, r, flip, col) {
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.arc(x + flip * r * 0.55, y - r * 0.18, r * 0.85, 0, Math.PI * 2);
  ctx.fill('evenodd');
}

export function lantern(ctx, x, y, s, col, rib = 'rgba(0,0,0,.18)') {
  glow(ctx, x, y, 34 * s, col, 0.35);
  ell(ctx, x, y, 15 * s, 19 * s, col);
  ctx.strokeStyle = rib; ctx.lineWidth = 1.6 * s;
  for (const k of [-0.62, -0.3, 0, 0.3, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(k) * 15 * s + 0.1, 19 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rect(ctx, x - 7 * s, y - 23 * s, 14 * s, 5 * s, '#8a5a2b');
  rect(ctx, x - 7 * s, y + 18 * s, 14 * s, 5 * s, '#8a5a2b');
  line(ctx, x, y + 23 * s, x, y + 34 * s, '#e8b64c', 2.5 * s);
}

export function bunting(ctx, x1, y1, x2, y2, sag, cols, n = 9, size = 13) {
  ctx.strokeStyle = 'rgba(40,34,54,.65)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2); ctx.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    tri(ctx, px - size / 2, py, px + size / 2, py, px, py + size * 1.25, cols[i % cols.length]);
  }
}

export function text(ctx, str, x, y, size, col, align = 'center', weight = 800) {
  ctx.fillStyle = col;
  ctx.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}
