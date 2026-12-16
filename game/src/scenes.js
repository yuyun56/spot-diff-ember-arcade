// Twinlight Atelier — the eight painted scenes and their registered
// differences. paint(ctx, alt, t) draws a scene; alt(id) is true only on the
// right-hand panel for the difference with that id, so the panels are
// identical everywhere else — including the gentle ambient animation, which
// is a pure function of the shared clock t. Diff coordinates are in the
// 640x480 scene space and double as the click targets.

import {
  W, H, scatter, sky, circ, ell, rect, rrect, tri, line, poly, glow, cloud,
  star, sparkle, heart, tree, pine, lampPost, house, cat, person, bird,
  flower, lantern, bunting, text, crescent,
} from './helpers.js';

const starsA = scatter(11, 90, 0, 0, W, 300);
const starsB = scatter(23, 110, 0, 0, W, 320);
const speck = scatter(37, 160, 0, 330, W, 150);
const cobble = scatter(41, 70, 0, 395, W, 85);
const books1 = scatter(53, 60, 0, 0, 1, 1);
const flowersBed = scatter(67, 46, 20, 360, 600, 105);
const snowFlakes = scatter(71, 110, 0, 0, W, H);
const rainDrops = scatter(83, 90, 0, 0, W, H);
const fishSchool = scatter(97, 26, 30, 60, 580, 260);
const bubbles = scatter(103, 40, 0, 0, W, H);
const grassTufts = scatter(109, 80, 0, 350, W, 130);

function twinkles(ctx, pts, t, col = '#ffffff') {
  for (const p of pts) {
    const a = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.4 + p.p));
    ctx.save(); ctx.globalAlpha = a;
    circ(ctx, p.x, p.y, 1 + p.s * 1.5, col);
    ctx.restore();
  }
}

function moonCrescent(ctx, x, y, r, flip, col = '#f7e8b0') {
  glow(ctx, x, y, r * 2.6, '#f7e8b0', 0.35);
  crescent(ctx, x, y, r, flip, col);
}

// ---------------------------------------------------------------- Level 1
function paintHarbor(ctx, alt, t) {
  sky(ctx, [[0, '#7ec8e8'], [0.45, '#bfe6f2'], [0.72, '#ffe3b3'], [1, '#ffd9a0']]);
  // Sun (difference: its smile)
  glow(ctx, 500, 105, 95, '#ffd76a', 0.65);
  circ(ctx, 500, 105, 38, '#ffcf4d');
  circ(ctx, 500, 105, 33, '#ffe08a');
  if (!alt('sun-smile')) {
    circ(ctx, 488, 98, 3.4, '#8a5a1d'); circ(ctx, 512, 98, 3.4, '#8a5a1d');
    ctx.strokeStyle = '#8a5a1d'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(500, 106, 13, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    circ(ctx, 480, 110, 5, 'rgba(240,130,110,.6)'); circ(ctx, 520, 110, 5, 'rgba(240,130,110,.6)');
  }
  const drift = (t * 6) % 760;
  cloud(ctx, ((90 + drift) % 760) - 60, 62, 0.9, '#ffffff', 0.92);
  cloud(ctx, ((380 + drift * 0.7) % 760) - 60, 44, 0.65, '#ffffff', 0.85);
  cloud(ctx, ((610 + drift * 0.5) % 760) - 60, 150, 0.55, '#fff4e0', 0.8);
  // Gulls (difference: one gull missing on the right)
  bird(ctx, 250, 92, 1, '#3d5a73', t * 5);
  bird(ctx, 300, 118, 0.8, '#3d5a73', t * 5 + 2);
  bird(ctx, 415, 70, 0.9, '#3d5a73', t * 5 + 4);
  if (!alt('gull')) bird(ctx, 150, 72, 1.15, '#2f4a63', t * 5 + 1);
  // Distant headland + shore houses
  poly(ctx, [[0, 300], [150, 238], [300, 282], [430, 252], [640, 296], [640, 340], [0, 340]], '#7fae8e');
  poly(ctx, [[0, 318], [200, 276], [420, 306], [640, 282], [640, 345], [0, 345]], '#679a76');
  house(ctx, 452, 302, 62, 52, '#fdf3e0', '#c65b4e');
  house(ctx, 528, 310, 54, 46, '#ffe9ec', '#7a6fb0');
  tree(ctx, 438, 306, 0.62, '#6b4a2f', '#4e8a5a', '#63a870');
  tree(ctx, 600, 312, 0.55, '#6b4a2f', '#4e8a5a', '#63a870');
  // Sea
  const sea = ctx.createLinearGradient(0, 318, 0, H);
  sea.addColorStop(0, '#4fa8c9'); sea.addColorStop(1, '#2b7ba8');
  ctx.fillStyle = sea; ctx.fillRect(0, 318, W, H - 318);
  for (let i = 0; i < 26; i++) {
    const y = 332 + i * 6;
    const x = ((i * 173 + Math.sin(t * 1.6 + i) * 14) % 660) - 10;
    ctx.save(); ctx.globalAlpha = 0.35;
    line(ctx, x, y, x + 34 + (i % 4) * 9, y, '#dff4ff', 2.4);
    ctx.restore();
  }
  // Sun glitter path
  for (let i = 0; i < 14; i++) {
    const y = 326 + i * 11;
    const wdt = 16 + i * 4 + Math.sin(t * 3 + i * 1.7) * 7;
    ctx.save(); ctx.globalAlpha = 0.5 - i * 0.028;
    line(ctx, 500 - wdt / 2, y, 500 + wdt / 2, y, '#ffe9a8', 3.4);
    ctx.restore();
  }
  // Lighthouse on its rock (difference: lamp lit or dark)
  ell(ctx, 95, 352, 62, 20, '#6e7b8a'); ell(ctx, 95, 344, 48, 16, '#8494a5');
  poly(ctx, [[72, 348], [118, 348], [110, 168], [80, 168]], '#fdf8ee');
  poly(ctx, [[76, 308], [114, 308], [112, 272], [78, 272]], '#d9534f');
  poly(ctx, [[79, 238], [111, 238], [110, 204], [80, 204]], '#d9534f');
  rrect(ctx, 84, 318, 22, 30, 9, '#5a4632');
  rrect(ctx, 86, 252, 18, 20, 4, '#ffe9a8');
  rect(ctx, 74, 160, 42, 9, '#3d4a5c');
  if (!alt('lighthouse-lamp')) glow(ctx, 95, 140, 52, '#ffe9a8', 0.75);
  rrect(ctx, 82, 124, 26, 34, 4, alt('lighthouse-lamp') ? '#5c6a7d' : '#ffdf7e');
  line(ctx, 95, 124, 95, 158, '#3d4a5c', 3);
  tri(ctx, 76, 126, 114, 126, 95, 100, '#c65b4e');
  // Sailboat (difference: sail stripe colour)
  const bob = Math.sin(t * 1.8) * 3;
  ctx.save(); ctx.translate(330, 368 + bob); ctx.rotate(Math.sin(t * 1.8) * 0.012);
  line(ctx, 0, 6, 0, -128, '#6b4a2f', 5);
  poly(ctx, [[6, -122], [6, -16], [74, -16]], '#fdf8ee');
  poly(ctx, [[6, -122], [6, -88], [44, -88]], alt('sail-stripe') ? '#2a9d8f' : '#e4572e');
  poly(ctx, [[-6, -112], [-6, -16], [-56, -16]], '#f7ead2');
  tri(ctx, 0, -128, 30, -120, 0, -112, '#e4572e');
  poly(ctx, [[-72, 0], [84, 0], [62, 30], [-48, 30]], '#a8552f');
  rect(ctx, -72, -6, 156, 9, '#c97b4a');
  for (const px of [-38, -8, 22, 50]) circ(ctx, px, 13, 6, '#ffe9a8');
  person(ctx, 34, 2, 0.62, '#f2c29b', '#2a9d8f', '#33526e', '#3a2a20', 1);
  ctx.restore();
  ell(ctx, 330, 408, 86, 9, 'rgba(255,255,255,.28)');
  // Buoy (difference: its colour)
  const bb = Math.sin(t * 2.2 + 2) * 3;
  poly(ctx, [[440, 420 + bb], [476, 420 + bb], [466, 392 + bb], [450, 392 + bb]],
    alt('buoy') ? '#3a7bd5' : '#e4572e');
  rect(ctx, 446, 402 + bb, 24, 8, '#fdf8ee');
  circ(ctx, 458, 388 + bb, 6, alt('buoy') ? '#3a7bd5' : '#e4572e');
  ell(ctx, 458, 424, 30, 6, 'rgba(255,255,255,.3)');
  // Small rowboat, left
  poly(ctx, [[168, 402], [238, 402], [224, 424], [182, 424]], '#7a6fb0');
  rect(ctx, 168, 396, 70, 8, '#968bd0');
  line(ctx, 226, 398, 252, 424, '#6b4a2f', 4);
  // Dock foreground
  rect(ctx, 0, 440, W, 40, '#9a6b44');
  for (let x = 8; x < W; x += 46) line(ctx, x, 442, x, 478, 'rgba(90,58,32,.5)', 3);
  rect(ctx, 0, 436, W, 7, '#b9835a');
  for (const px of [40, 210, 400, 590]) rect(ctx, px, 443, 12, 37, '#7d5533');
  // Crates, barrel, rope, cat, fisherman
  rrect(ctx, 128, 404, 38, 34, 3, '#c98d54'); line(ctx, 128, 404, 166, 438, '#a06c3a', 3); line(ctx, 166, 404, 128, 438, '#a06c3a', 3);
  rrect(ctx, 140, 374, 30, 30, 3, '#d9a05f'); line(ctx, 140, 374, 170, 404, '#b07c42', 3);
  ell(ctx, 196, 421, 17, 19, '#a8552f'); rect(ctx, 180, 408, 32, 5, '#7d3f22'); rect(ctx, 180, 428, 32, 5, '#7d3f22');
  ctx.strokeStyle = '#e8d9b0'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(262, 430, 15, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(262, 430, 9, 0, Math.PI * 2); ctx.stroke();
  cat(ctx, 96, 440, 0.95, '#e8913a', 1, '#c96f24');
  person(ctx, 548, 440, 1.0, '#c98a5e', '#e4b33c', '#4a5a73', '#26222e', 2);
  line(ctx, 548, 408, 610, 372, '#6b4a2f', 3.5);
  line(ctx, 610, 372, 610, 416, 'rgba(255,255,255,.75)', 1.6);
  circ(ctx, 610, 420, 4, '#e4572e');
  ell(ctx, 548, 442, 30, 5, 'rgba(0,0,0,.18)');
}

// ---------------------------------------------------------------- Level 2
function stall(ctx, x, y, w, awnA, awnB, goods) {
  rect(ctx, x, y, w, 96, '#5a4030');
  rect(ctx, x + 6, y + 34, w - 12, 8, '#7d5a3e');
  rect(ctx, x + 6, y + 66, w - 12, 8, '#7d5a3e');
  for (let i = 0; i < 6; i++) {
    const gx = x + 16 + i * ((w - 32) / 5);
    circ(ctx, gx, y + 26, 9, goods[i % goods.length]);
    circ(ctx, gx, y + 58, 9, goods[(i + 2) % goods.length]);
    circ(ctx, gx, y + 88, 9, goods[(i + 4) % goods.length]);
  }
  for (let i = 0; i < 7; i++) {
    const sx = x - 8 + i * ((w + 16) / 7);
    poly(ctx, [[sx, y - 34], [sx + (w + 16) / 7, y - 34], [sx + (w + 16) / 7 - 4, y - 2], [sx + 4, y - 2]],
      i % 2 ? awnA : awnB);
    circ(ctx, sx + (w + 16) / 14, y - 2, (w + 16) / 14, i % 2 ? awnA : awnB);
  }
  rect(ctx, x - 4, y - 40, 7, 136, '#4a3424'); rect(ctx, x + w - 3, y - 40, 7, 136, '#4a3424');
}

function paintMarket(ctx, alt, t) {
  sky(ctx, [[0, '#1d2447'], [0.55, '#33356b'], [0.8, '#6b4470'], [1, '#8a5570']]);
  twinkles(ctx, starsA, t);
  moonCrescent(ctx, 565, 70, 27, alt('moon-flip') ? -1 : 1);
  // Rooftop silhouettes
  poly(ctx, [[0, 210], [0, 150], [70, 118], [140, 150], [140, 210]], '#252a4d');
  poly(ctx, [[470, 210], [470, 142], [550, 108], [640, 146], [640, 210]], '#252a4d');
  poly(ctx, [[190, 205], [190, 160], [255, 132], [320, 160], [320, 205]], '#2b3060');
  for (const [wx, wy] of [[36, 168], [92, 178], [228, 172], [512, 160], [578, 170]]) {
    rrect(ctx, wx, wy, 17, 21, 3, '#ffca6a');
    line(ctx, wx + 8.5, wy, wx + 8.5, wy + 21, 'rgba(90,60,30,.6)', 2);
  }
  // String lights, two swags
  for (const [x1, y1, x2, y2, sag] of [[-10, 96, 330, 78, 62], [310, 78, 650, 100, 62]]) {
    ctx.strokeStyle = 'rgba(20,18,40,.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2); ctx.stroke();
    const cols = ['#ffd76a', '#ff8fa3', '#7ee0c3', '#8ecbff', '#ffb26a'];
    for (let i = 0; i < 13; i++) {
      const u = (i + 0.5) / 13;
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * ((x1 + x2) / 2) + u * u * x2;
      const py = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + sag) + u * u * y2;
      glow(ctx, px, py + 7, 15, cols[i % 5], 0.5);
      circ(ctx, px, py + 7, 4.6, cols[i % 5]);
    }
  }
  // Hanging lanterns (difference: the big left lantern's colour)
  line(ctx, 95, 108, 95, 128, '#14122e', 2.5);
  lantern(ctx, 95, 152, 1.25, alt('lantern-colour') ? '#51c878' : '#ff9f43');
  line(ctx, 205, 92, 205, 112, '#14122e', 2.5);
  lantern(ctx, 205, 132, 0.95, '#ff6b8a');
  line(ctx, 425, 88, 425, 108, '#14122e', 2.5);
  lantern(ctx, 425, 128, 0.95, '#ffd76a');
  // Sign board (difference: star or heart emblem)
  rrect(ctx, 446, 150, 68, 58, 8, '#3a2c50');
  rrect(ctx, 452, 156, 56, 46, 6, '#fdf3e0');
  if (alt('sign-emblem')) heart(ctx, 480, 179, 15, '#e4572e');
  else star(ctx, 480, 179, 17, '#e8a13c');
  line(ctx, 480, 150, 480, 128, '#14122e', 3);
  // Stalls (difference: centre awning colour)
  stall(ctx, 28, 268, 150, '#2a9d8f', '#fdf3e0', ['#ff8fa3', '#ffd76a', '#7ee0c3', '#ff9f43']);
  stall(ctx, 245, 252, 170, alt('awning') ? '#8a5fb0' : '#d9534f', '#fdf3e0',
    ['#ffb26a', '#ff6b8a', '#ffe9a8', '#a8d86a']);
  stall(ctx, 478, 268, 140, '#3a7bd5', '#fdf3e0', ['#8ecbff', '#ffd76a', '#ff8fa3', '#7ee0c3']);
  // Steamer stack with drifting steam on the centre stall
  for (let i = 0; i < 3; i++) ell(ctx, 300, 240 - i * 13, 24, 8, '#d9b380');
  for (let i = 0; i < 3; i++) {
    const sy = 196 - ((t * 16 + i * 15) % 42);
    ctx.save(); ctx.globalAlpha = 0.4 * (1 - (196 - sy) / 46);
    cloud(ctx, 300 + Math.sin(t * 2 + i * 2) * 6, sy, 0.32, '#ffffff', 0.8);
    ctx.restore();
  }
  // Balloon bunch (difference: one balloon fewer)
  const balloons = [[548, 268, '#ff6b8a'], [578, 252, '#ffd76a'], [566, 292, '#7ee0c3'], [538, 296, '#8ecbff']];
  balloons.forEach(([bx, by, col], i) => {
    if (alt('balloon') && i === 3) return;
    line(ctx, bx, by + 22, 558, 368, 'rgba(240,240,255,.65)', 1.6);
    ell(ctx, bx, by, 17, 21, col);
    ell(ctx, bx - 6, by - 8, 5, 8, 'rgba(255,255,255,.55)');
    tri(ctx, bx - 4, by + 21, bx + 4, by + 21, bx, by + 27, col);
  });
  // Ground, cobbles, puddle glow
  rect(ctx, 0, 396, W, 84, '#3c3358');
  for (const p of cobble) ell(ctx, p.x, p.y, 17 * p.s, 6 * p.s, 'rgba(255,255,255,.07)');
  ell(ctx, 330, 448, 120, 15, 'rgba(255,183,106,.20)');
  ell(ctx, 110, 462, 70, 10, 'rgba(142,203,255,.16)');
  // Crates + cat (difference: cat absent on the right)
  rrect(ctx, 118, 404, 58, 40, 4, '#8a5a34');
  line(ctx, 118, 404, 176, 444, '#6e4525', 3); line(ctx, 176, 404, 118, 444, '#6e4525', 3);
  circ(ctx, 132, 398, 11, '#ff9f43'); circ(ctx, 154, 396, 11, '#ffb26a'); circ(ctx, 143, 386, 11, '#ff8a3c');
  if (!alt('market-cat')) cat(ctx, 222, 446, 1.0, '#4a4a63', -1);
  // Shoppers
  person(ctx, 330, 452, 1.05, '#f2c29b', '#ff6b8a', '#33526e', '#5a3421', 2);
  rrect(ctx, 318, 416, 24, 18, 4, '#ffd76a');
  person(ctx, 448, 456, 0.95, '#8a5a3c', '#2a9d8f', '#4a3a63', '#14122e', 1);
  person(ctx, 64, 458, 0.9, '#f2c29b', '#8a5fb0', '#2e4a63', '#e8b64c', 0);
  lampPost(ctx, 612, 452, 0.9, true);
}

// ---------------------------------------------------------------- Level 3
function bookshelf(ctx, x, y, w, rows, seedOff, gapAt) {
  rect(ctx, x - 6, y - 8, w + 12, rows * 62 + 16, '#6e4525');
  const palette = ['#c65b4e', '#2a9d8f', '#e8a13c', '#7a6fb0', '#3a7bd5', '#d96c8a', '#5a9e4b', '#e4572e'];
  for (let row = 0; row < rows; row++) {
    const shelfY = y + row * 62;
    rect(ctx, x, shelfY, w, 52, '#54341d');
    let bx = x + 6;
    let i = 0;
    while (bx < x + w - 16) {
      const bw = 11 + ((seedOff + row * 7 + i * 13) % 8);
      const bh = 38 + ((seedOff + i * 11 + row * 5) % 10);
      const isGap = gapAt && gapAt.row === row && gapAt.i === i;
      if (!isGap) {
        rrect(ctx, bx, shelfY + 52 - bh, bw, bh, 2, palette[(seedOff + i + row * 3) % palette.length]);
        rect(ctx, bx + 2, shelfY + 52 - bh + 6, bw - 4, 3, 'rgba(255,240,200,.75)');
      }
      bx += bw + 3; i++;
    }
    rect(ctx, x - 4, shelfY + 52, w + 8, 7, '#7d5533');
  }
}

function paintLibrary(ctx, alt, t) {
  sky(ctx, [[0, '#4a3560'], [0.7, '#5d4066'], [1, '#6e4a5e']]);
  // Wallpaper dots
  for (let y = 26; y < 380; y += 44) for (let x = 22; x < W; x += 44) {
    ctx.save(); ctx.globalAlpha = 0.14; circ(ctx, x + (y % 88 === 26 ? 0 : 22), y, 3, '#ffe9c9'); ctx.restore();
  }
  // Arched window with night sky
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(252, 330); ctx.lineTo(252, 130);
  ctx.arc(320, 130, 68, Math.PI, 0);
  ctx.lineTo(388, 330); ctx.closePath(); ctx.clip();
  const wg = ctx.createLinearGradient(0, 60, 0, 330);
  wg.addColorStop(0, '#1d2447'); wg.addColorStop(1, '#3d4a7d');
  ctx.fillStyle = wg; ctx.fillRect(252, 55, 136, 275);
  twinkles(ctx, starsA.filter((p) => p.x > 250 && p.x < 390 && p.y < 320), t);
  moonCrescent(ctx, 352, 108, 19, 1);
  poly(ctx, [[252, 330], [252, 286], [310, 258], [360, 282], [388, 270], [388, 330]], '#2b3060');
  ctx.restore();
  ctx.strokeStyle = '#8a5a34'; ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(252, 330); ctx.lineTo(252, 130);
  ctx.arc(320, 130, 68, Math.PI, 0);
  ctx.lineTo(388, 330); ctx.stroke();
  line(ctx, 320, 64, 320, 330, '#8a5a34', 6);
  line(ctx, 252, 205, 388, 205, '#8a5a34', 6);
  rect(ctx, 240, 328, 160, 10, '#8a5a34');
  // Curtains
  poly(ctx, [[238, 74], [272, 74], [262, 330], [240, 330]], '#a83a50');
  poly(ctx, [[368, 74], [402, 74], [400, 330], [378, 330]], '#a83a50');
  for (let i = 0; i < 4; i++) {
    line(ctx, 248 + i * 7, 82, 250 + i * 5, 324, 'rgba(0,0,0,.22)', 3);
    line(ctx, 376 + i * 7, 82, 384 + i * 5, 324, 'rgba(0,0,0,.22)', 3);
  }
  // Clock above window (difference: the time)
  circ(ctx, 320, 44, 30, '#8a5a34'); circ(ctx, 320, 44, 25, '#fdf3e0');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(ctx, 320 + Math.sin(a) * 20, 44 - Math.cos(a) * 20, i % 3 === 0 ? 2.6 : 1.5, '#5a4632');
  }
  const hourA = (alt('clock-time') ? 9 : 7) / 12 * Math.PI * 2;
  line(ctx, 320, 44, 320 + Math.sin(hourA) * 13, 44 - Math.cos(hourA) * 13, '#33261a', 4);
  line(ctx, 320, 44, 320, 44 - 19, '#33261a', 3);
  circ(ctx, 320, 44, 3, '#c65b4e');
  // Bookshelves (difference: one book missing, left shelf top row)
  bookshelf(ctx, 24, 92, 168, 3, 3, alt('missing-book') ? { row: 0, i: 4 } : null);
  bookshelf(ctx, 448, 196, 168, 2, 17, null);
  // Owl on the left shelf
  ell(ctx, 168, 76, 15, 17, '#8a6a9e');
  circ(ctx, 162, 68, 6.5, '#fdf3e0'); circ(ctx, 174, 68, 6.5, '#fdf3e0');
  circ(ctx, 162, 68, 3, '#26222e'); circ(ctx, 174, 68, 3, '#26222e');
  tri(ctx, 165, 74, 171, 74, 168, 79, '#e8a13c');
  tri(ctx, 154, 62, 158, 50, 164, 60, '#8a6a9e'); tri(ctx, 172, 60, 178, 50, 182, 62, '#8a6a9e');
  // Picture frame (difference: sun or moon in the painting)
  rrect(ctx, 442, 84, 92, 76, 5, '#c9a24c');
  rrect(ctx, 450, 92, 76, 60, 3, alt('picture') ? '#2b3060' : '#bfe6f2');
  poly(ctx, [[450, 152], [482, 118], [508, 138], [526, 124], [526, 152]], alt('picture') ? '#3d4a7d' : '#679a76');
  if (alt('picture')) moonCrescent(ctx, 508, 106, 10, 1);
  else { glow(ctx, 508, 106, 22, '#ffd76a', 0.6); circ(ctx, 508, 106, 10, '#ffcf4d'); }
  // Floor + rug (difference: rug motif)
  rect(ctx, 0, 392, W, 88, '#7d5533');
  for (let x = 0; x < W; x += 64) line(ctx, x, 394, x - 22, 478, 'rgba(70,44,22,.55)', 3);
  ell(ctx, 320, 438, 168, 36, '#a83a50');
  ell(ctx, 320, 438, 146, 29, '#c65b6e');
  ell(ctx, 320, 438, 112, 21, '#a83a50');
  if (alt('rug-motif')) { circ(ctx, 320, 438, 13, '#ffd76a'); circ(ctx, 320, 438, 7, '#e8a13c'); }
  else star(ctx, 320, 438, 16, '#ffd76a');
  // Armchair + sleeping cat + book
  rrect(ctx, 268, 330, 104, 78, 22, '#2a7d8f');
  rrect(ctx, 256, 356, 30, 58, 14, '#23808f');
  rrect(ctx, 354, 356, 30, 58, 14, '#23808f');
  rrect(ctx, 282, 380, 76, 30, 12, '#35a3b5');
  rrect(ctx, 292, 342, 56, 44, 14, '#35a3b5');
  ell(ctx, 320, 398, 26, 12, '#e8913a');
  circ(ctx, 300, 392, 11, '#e8913a');
  tri(ctx, 292, 386, 294, 376, 300, 384, '#e8913a');
  tri(ctx, 304, 384, 310, 376, 311, 386, '#e8913a');
  ctx.strokeStyle = '#8a4a1d'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(297, 392, 3.6, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  text(ctx, 'z', 284, 372 - Math.sin(t * 2) * 3, 17, '#cfd8ff');
  text(ctx, 'z', 272, 356 - Math.sin(t * 2 + 1) * 3, 12, '#cfd8ff');
  // Globe (difference: ocean colour)
  line(ctx, 95, 392, 95, 428, '#6e4525', 6);
  ell(ctx, 95, 432, 30, 7, '#6e4525');
  circ(ctx, 95, 352, 38, alt('globe') ? '#7a5fb0' : '#3a8ac9');
  ctx.save();
  ctx.beginPath(); ctx.arc(95, 352, 38, 0, Math.PI * 2); ctx.clip();
  ell(ctx, 78, 336, 17, 12, '#5a9e4b', 0.5);
  ell(ctx, 112, 366, 15, 11, '#6ab85a', -0.4);
  ell(ctx, 96, 384, 12, 8, '#5a9e4b', 0.2);
  ell(ctx, 118, 330, 9, 7, '#6ab85a', 0.3);
  ctx.restore();
  ctx.strokeStyle = '#c9a24c'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(95, 352, 44, -0.4, Math.PI * 0.75); ctx.stroke();
  // Floor lamp (difference: lit or dark)
  line(ctx, 552, 428, 552, 316, '#3a2c50', 6);
  ell(ctx, 552, 432, 26, 7, '#3a2c50');
  if (!alt('lamp-off')) glow(ctx, 552, 292, 78, '#ffd76a', 0.55);
  poly(ctx, [[524, 316], [580, 316], [566, 262], [538, 262]], alt('lamp-off') ? '#8b93a8' : '#ffdf7e');
  rect(ctx, 524, 312, 56, 6, '#e8a13c');
  // Side table, teapot, book stack, plant
  ell(ctx, 168, 420, 44, 10, '#6e4525');
  line(ctx, 140, 424, 134, 458, '#54341d', 6); line(ctx, 196, 424, 202, 458, '#54341d', 6);
  ell(ctx, 156, 404, 17, 13, '#d96c8a');
  circ(ctx, 156, 392, 5, '#b04a68');
  poly(ctx, [[170, 400], [188, 392], [172, 410]], '#d96c8a');
  ctx.strokeStyle = '#b04a68'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(140, 402, 9, Math.PI * 0.6, Math.PI * 1.5); ctx.stroke();
  rrect(ctx, 462, 416, 52, 12, 3, '#2a9d8f');
  rrect(ctx, 468, 404, 44, 12, 3, '#c65b4e');
  rrect(ctx, 474, 392, 36, 12, 3, '#e8a13c');
  poly(ctx, [[196, 340], [224, 340], [218, 368], [202, 368]], '#c65b4e');
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i - 2.5) * 0.42;
    ell(ctx, 210 + Math.cos(a) * 20, 336 + Math.sin(a) * 20, 13, 6, i % 2 ? '#4e8a5a' : '#63a870', a);
  }
}

// ---------------------------------------------------------------- Level 4
function paintGarden(ctx, alt, t) {
  sky(ctx, [[0, '#8fb6cc'], [0.5, '#b9d4de'], [1, '#d8e8dd']]);
  // Rainbow (difference: one band missing)
  const bands = ['#e4572e', '#f2a541', '#ffd76a', '#5a9e4b', '#3a8ac9', '#7a6fb0'];
  bands.forEach((col, i) => {
    if (alt('rainbow-band') && i === 2) return;
    ctx.strokeStyle = col; ctx.lineWidth = 13; ctx.globalAlpha = 0.75;
    ctx.beginPath(); ctx.arc(470, 318, 212 - i * 14, Math.PI * 1.02, Math.PI * 1.98); ctx.stroke();
    ctx.globalAlpha = 1;
  });
  cloud(ctx, 120, 66, 1.05, '#eef4f7', 0.95);
  cloud(ctx, 330, 48, 0.8, '#e4eef2', 0.92);
  cloud(ctx, 540, 84, 0.95, '#eef4f7', 0.95);
  cloud(ctx, 215, 108, 0.6, '#dbe7ec', 0.9);
  // Hills + lawn
  poly(ctx, [[0, 300], [160, 248], [340, 292], [520, 256], [640, 296], [640, 480], [0, 480]], '#7fb069');
  poly(ctx, [[0, 348], [220, 312], [460, 344], [640, 322], [640, 480], [0, 480]], '#679a52');
  for (const p of grassTufts) {
    line(ctx, p.x, p.y + 60, p.x - 4, p.y + 48, 'rgba(46,94,52,.6)', 2.2);
    line(ctx, p.x + 4, p.y + 60, p.x + 7, p.y + 47, 'rgba(46,94,52,.6)', 2.2);
  }
  // Greenhouse, left
  ctx.save(); ctx.globalAlpha = 0.55;
  poly(ctx, [[34, 352], [34, 262], [96, 222], [158, 262], [158, 352]], '#cfeaf2');
  ctx.restore();
  ctx.strokeStyle = '#4a7d6b'; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(34, 352); ctx.lineTo(34, 262); ctx.lineTo(96, 222); ctx.lineTo(158, 262); ctx.lineTo(158, 352);
  ctx.stroke();
  line(ctx, 96, 222, 96, 352, '#4a7d6b', 4);
  line(ctx, 34, 306, 158, 306, '#4a7d6b', 4);
  rrect(ctx, 78, 300, 36, 52, 4, 'rgba(74,125,107,.35)');
  tree(ctx, 62, 352, 0.5, '#6b4a2f', '#4e8a5a', '#63a870');
  flower(ctx, 132, 350, 0.9, '#ff8fa3'); flower(ctx, 118, 352, 0.8, '#ffd76a');
  // Birdhouse on a pole (difference: bird at home or away)
  rect(ctx, 66, 238, 7, 96, '#7d5533');
  rrect(ctx, 44, 196, 52, 48, 6, '#e8a13c');
  tri(ctx, 38, 198, 102, 198, 70, 166, '#c65b4e');
  circ(ctx, 70, 216, 11, '#54341d');
  if (!alt('birdhouse-bird')) {
    circ(ctx, 70, 214, 9, '#3a8ac9');
    ell(ctx, 70, 224, 7, 6, '#bfe6f2');
    circ(ctx, 66, 211, 1.8, '#26222e'); circ(ctx, 74, 211, 1.8, '#26222e');
    tri(ctx, 67, 216, 73, 216, 70, 220, '#f2a541');
  }
  line(ctx, 58, 234, 82, 234, '#7d5533', 4);
  // Trees and bushes
  tree(ctx, 205, 340, 0.95, '#6b4a2f', '#4e8a5a', '#63a870');
  tree(ctx, 452, 336, 0.8, '#6b4a2f', '#55855e', '#6fae7a');
  for (const [bx, by, br] of [[262, 356, 30], [540, 352, 34], [596, 366, 26], [168, 368, 24]]) {
    circ(ctx, bx, by, br, '#55855e'); circ(ctx, bx - br * 0.6, by + 6, br * 0.7, '#679a6e');
    circ(ctx, bx + br * 0.6, by + 6, br * 0.7, '#4e7d58');
  }
  // Sunflower (difference: petal colour)
  line(ctx, 585, 398, 585, 322, '#3e7d44', 6);
  ell(ctx, 568, 362, 17, 8, '#4e8a5a', -0.6); ell(ctx, 602, 376, 17, 8, '#63a870', 0.6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ell(ctx, 585 + Math.cos(a) * 27, 300 + Math.sin(a) * 27, 15, 8,
      alt('sunflower') ? '#ff8fa3' : '#ffb703', a);
  }
  circ(ctx, 585, 300, 21, '#7d4a21');
  for (const p of scatter(131, 22, 570, 285, 30, 30)) circ(ctx, p.x, p.y, 2.2, '#5a3413');
  // Stone path
  for (let i = 0; i < 6; i++) {
    ell(ctx, 318 + Math.sin(i * 1.4) * 26, 392 + i * 16, 30 - i * 1.5, 10, '#b9c4c0');
    ell(ctx, 318 + Math.sin(i * 1.4) * 26, 389 + i * 16, 26 - i * 1.5, 8, '#cfdbd6');
  }
  // Flower beds
  const petalCols = ['#ff8fa3', '#ffd76a', '#c39bd3', '#ff9f43', '#fdf3e0', '#e4572e'];
  flowersBed.forEach((p, i) => {
    if (Math.abs(p.x - 320) < 52 && p.y > 385) return;
    flower(ctx, p.x, p.y, 0.55 + p.s * 0.4, petalCols[i % petalCols.length]);
  });
  // Puddles with ripples + pond with frog (difference: frog)
  ell(ctx, 150, 438, 62, 14, '#a8cddd');
  ell(ctx, 492, 452, 74, 16, '#a8cddd');
  for (const [px, py] of [[150, 438], [492, 452], [452, 446]]) {
    const rr = 6 + ((t * 14 + px) % 26);
    ctx.save(); ctx.globalAlpha = 0.55 * (1 - rr / 34);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(px, py, rr, rr * 0.32, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  ell(ctx, 520, 434, 26, 8, '#4e8a5a');
  flower(ctx, 508, 438, 0.7, '#ff8fa3');
  if (!alt('frog')) {
    ell(ctx, 524, 424, 15, 11, '#5a9e4b');
    circ(ctx, 516, 414, 6, '#5a9e4b'); circ(ctx, 532, 414, 6, '#5a9e4b');
    circ(ctx, 516, 413, 3.4, '#ffffff'); circ(ctx, 532, 413, 3.4, '#ffffff');
    circ(ctx, 516, 413, 1.8, '#26222e'); circ(ctx, 532, 413, 1.8, '#26222e');
    ctx.strokeStyle = '#2e5e34'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(524, 424, 7, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    circ(ctx, 512, 422, 3.4, 'rgba(240,130,140,.6)'); circ(ctx, 536, 422, 3.4, 'rgba(240,130,140,.6)');
  }
  // Person with umbrella (difference: umbrella colour)
  person(ctx, 320, 408, 1.12, '#c98a5e', '#3a7bd5', '#e4b33c', '#26222e', 2);
  line(ctx, 332, 372, 320, 268, '#54341d', 4);
  const umb = alt('umbrella') ? '#ffd60a' : '#e63946';
  ctx.fillStyle = umb;
  ctx.beginPath(); ctx.arc(320, 272, 66, Math.PI, 0); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 6; i++) {
    const ux = 320 - 55 + i * 22;
    circ(ctx, ux, 272, 11, i % 2 ? umb : 'rgba(255,255,255,.35)');
  }
  line(ctx, 320, 206, 320, 192, '#54341d', 4);
  circ(ctx, 320, 190, 5, '#54341d');
  // Watering can (difference: present or absent)
  if (!alt('watering-can')) {
    rrect(ctx, 88, 408, 42, 30, 7, '#2a9d8f');
    poly(ctx, [[88, 414], [64, 398], [58, 408], [88, 428]], '#23808f');
    circ(ctx, 60, 402, 7, '#1d6e7d');
    ctx.strokeStyle = '#23808f'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(112, 406, 15, Math.PI, 0); ctx.stroke();
    flower(ctx, 104, 408, 0.8, '#ff8fa3');
  }
  // Snail on the path (difference: shell colour)
  ell(ctx, 218, 452, 24, 9, '#c9b458');
  circ(ctx, 240, 444, 8, '#c9b458');
  line(ctx, 244, 438, 248, 428, '#c9b458', 3); line(ctx, 238, 438, 236, 428, '#c9b458', 3);
  circ(ctx, 248, 427, 3, '#26222e'); circ(ctx, 236, 427, 3, '#26222e');
  circ(ctx, 212, 436, 17, alt('snail-shell') ? '#7a6fb0' : '#e4572e');
  ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(212, 436, 11, 0.4, Math.PI * 1.7); ctx.stroke();
  ctx.beginPath(); ctx.arc(212, 436, 5.5, 0.4, Math.PI * 1.8); ctx.stroke();
  // Rain, identical on both panels
  ctx.strokeStyle = 'rgba(230,244,250,.55)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  ctx.beginPath();
  for (const p of rainDrops) {
    const ry = (p.y + t * 330) % (H + 30) - 15;
    ctx.moveTo(p.x, ry); ctx.lineTo(p.x - 4, ry + 15);
  }
  ctx.stroke();
}

// ---------------------------------------------------------------- Level 5
function palm(ctx, x, y, s, lean, coconuts) {
  ctx.strokeStyle = '#8a5a34'; ctx.lineWidth = 11 * s; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + lean * 18 * s, y - 70 * s, x + lean * 44 * s, y - 128 * s);
  ctx.stroke();
  const tx = x + lean * 44 * s, ty = y - 128 * s;
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.08 + i * 0.14);
    ctx.strokeStyle = i % 2 ? '#3e8a4e' : '#4ea35e'; ctx.lineWidth = 6 * s;
    ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(
      tx + Math.cos(a) * 52 * s, ty - Math.sin(a) * 40 * s - 14 * s,
      tx + Math.cos(a) * 78 * s, ty - Math.sin(a) * 26 * s + 22 * s);
    ctx.stroke();
  }
  for (let i = 0; i < coconuts; i++) {
    circ(ctx, tx - 12 * s + i * 13 * s, ty + 12 * s + (i % 2) * 7 * s, 8 * s, '#6e4525');
  }
}

function camel(ctx, x, y, s, saddleCol) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // legs
  for (const lx of [-34, -20, 26, 40]) {
    line(ctx, lx, -34, lx + (lx < 0 ? -3 : 3), 0, '#c98d54', 9);
    ell(ctx, lx + (lx < 0 ? -2 : 4), 0, 8, 4, '#b07c42');
  }
  // tail
  ctx.strokeStyle = '#b07c42'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-52, -62); ctx.quadraticCurveTo(-64, -40, -58, -18); ctx.stroke();
  circ(ctx, -58, -14, 6, '#6e4525');
  // body + humps
  ell(ctx, 0, -58, 56, 27, '#d9a05f');
  ell(ctx, -24, -82, 20, 17, '#d9a05f');
  ell(ctx, 22, -82, 20, 17, '#d9a05f');
  ell(ctx, 0, -50, 48, 19, '#e4b478');
  // neck + head
  ctx.strokeStyle = '#d9a05f'; ctx.lineWidth = 19;
  ctx.beginPath(); ctx.moveTo(46, -66); ctx.quadraticCurveTo(72, -84, 74, -116); ctx.stroke();
  ell(ctx, 84, -120, 17, 11, '#d9a05f', 0.25);
  ell(ctx, 97, -114, 9, 7, '#e4b478', 0.25);
  circ(ctx, 80, -126, 3.2, '#26222e');
  tri(ctx, 68, -130, 72, -142, 78, -130, '#c98d54');
  circ(ctx, 100, -117, 2, '#8a5a34');
  ctx.strokeStyle = '#8a5a34'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(94, -108, 6, 0.1 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  // saddle blanket (difference: its colour)
  rrect(ctx, -30, -96, 60, 40, 8, saddleCol);
  rrect(ctx, -30, -96, 60, 11, 5, 'rgba(255,255,255,.4)');
  for (let i = 0; i < 5; i++) tri(ctx, -26 + i * 13, -56, -14 + i * 13, -56, -20 + i * 13, -44, saddleCol);
  star(ctx, 0, -76, 11, '#fdf3e0');
  ctx.restore();
}

function paintDesert(ctx, alt, t) {
  sky(ctx, [[0, '#f7b267'], [0.45, '#f4845f'], [0.75, '#e76f51'], [1, '#d95d5d']]);
  glow(ctx, 118, 96, 90, '#ffe3a3', 0.7);
  circ(ctx, 118, 96, 40, '#ffd76a'); circ(ctx, 118, 96, 34, '#ffe9a8');
  cloud(ctx, 330, 70, 0.8, '#ffd9c0', 0.75);
  cloud(ctx, 540, 52, 0.62, '#ffcfb8', 0.7);
  bird(ctx, 430, 110, 0.9, '#7d3f2e', t * 4);
  bird(ctx, 478, 132, 0.75, '#7d3f2e', t * 4 + 2);
  // Distant dunes + pyramid silhouettes
  poly(ctx, [[470, 268], [545, 178], [620, 268]], '#c97b5a');
  poly(ctx, [[545, 178], [620, 268], [545, 268]], '#b96a4e');
  poly(ctx, [[0, 300], [170, 238], [360, 292], [520, 252], [640, 296], [640, 480], [0, 480]], '#eaa06a');
  poly(ctx, [[0, 356], [200, 306], [430, 350], [640, 318], [640, 480], [0, 480]], '#e08e57');
  poly(ctx, [[0, 420], [240, 382], [480, 416], [640, 398], [640, 480], [0, 480]], '#d17f4a');
  for (const p of speck) {
    ctx.save(); ctx.globalAlpha = 0.25;
    ell(ctx, p.x, p.y + 60, 9 * p.s, 2.4 * p.s, '#b96a3e');
    ctx.restore();
  }
  // Oasis pond (difference: lily flower colour)
  ell(ctx, 196, 436, 128, 32, '#2a9d8f');
  ell(ctx, 196, 432, 112, 26, '#35b5a5');
  for (let i = 0; i < 8; i++) {
    const x = 110 + i * 24 + Math.sin(t * 2 + i * 1.8) * 5;
    ctx.save(); ctx.globalAlpha = 0.5;
    line(ctx, x, 424 + (i % 3) * 9, x + 18, 424 + (i % 3) * 9, '#dffcf4', 2.6);
    ctx.restore();
  }
  ell(ctx, 150, 442, 20, 8, '#3e8a4e'); ell(ctx, 252, 448, 17, 7, '#4ea35e');
  flower(ctx, 215, 446, 0.85, alt('lily') ? '#c39bd3' : '#ff8fa3');
  // Palms (difference: coconut count on the tall palm)
  palm(ctx, 92, 428, 1.25, 1, alt('coconuts') ? 2 : 4);
  palm(ctx, 292, 420, 0.95, -1, 3);
  palm(ctx, 44, 400, 0.8, 1, 2);
  // Tent (differences: flag colour, door open or shut)
  poly(ctx, [[352, 392], [430, 238], [508, 392]], '#fdf3e0');
  poly(ctx, [[352, 392], [430, 238], [392, 392]], '#f2dfc0');
  for (let i = 0; i < 4; i++) {
    const y0 = 392 - i * 38;
    poly(ctx, [[430 - (392 - y0) * 0.51, y0], [430 + (392 - y0) * 0.51, y0],
      [430 + (392 - y0 - 19) * 0.51, y0 - 19], [430 - (392 - y0 - 19) * 0.51, y0 - 19]],
      i % 2 ? '#d9534f' : '#e8a13c');
  }
  if (alt('tent-door')) {
    poly(ctx, [[404, 392], [430, 306], [456, 392]], '#fdf3e0');
    line(ctx, 430, 306, 430, 392, '#c9b458', 3);
  } else {
    poly(ctx, [[404, 392], [430, 306], [456, 392]], '#4a3424');
    poly(ctx, [[404, 392], [430, 306], [420, 392]], '#8a5a34');
  }
  line(ctx, 430, 238, 430, 196, '#6e4525', 4);
  poly(ctx, [[430, 196], [466, 206], [430, 218]], alt('tent-flag') ? '#2a9d8f' : '#7a3a8f');
  line(ctx, 356, 386, 322, 420, '#8a5a34', 3); line(ctx, 504, 386, 538, 420, '#8a5a34', 3);
  // Camel resting by the tent (difference: saddle colour)
  camel(ctx, 524, 446, 0.9, alt('saddle') ? '#2a7d8f' : '#c0392b');
  // Jars (difference: how many)
  const jars = [[338, 438], [366, 444], [352, 420]];
  jars.forEach(([jx, jy], i) => {
    if (alt('jars') && i === 2) return;
    ell(ctx, jx, jy - 14, 13, 16, i % 2 ? '#b96a4e' : '#c97b5a');
    rect(ctx, jx - 6, jy - 34, 12, 9, '#8a4a34');
    ell(ctx, jx, jy - 34, 8, 3.4, '#6e3a28');
    ctx.strokeStyle = 'rgba(253,243,224,.7)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(jx, jy - 16, 12, 5, 0, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  });
  // Campfire + kettle
  for (const a of [-0.5, 0, 0.5]) line(ctx, 452, 452, 452 + Math.sin(a) * 26, 452 - Math.cos(a) * 8, '#6e4525', 6);
  const fl = 1 + Math.sin(t * 9) * 0.12;
  poly(ctx, [[438, 450], [452, 450 - 34 * fl], [466, 450]], '#f4845f');
  poly(ctx, [[444, 450], [452, 450 - 24 * fl], [460, 450]], '#ffd76a');
  glow(ctx, 452, 436, 44, '#ffb26a', 0.45);
  for (let i = 0; i < 5; i++) {
    const sy = 412 - ((t * 22 + i * 13) % 52);
    ctx.save(); ctx.globalAlpha = 0.4 * (1 - (412 - sy) / 56);
    circ(ctx, 452 + Math.sin(t * 2.4 + i * 2.2) * 7, sy, 5 + (412 - sy) * 0.14, '#ffe9d9');
    ctx.restore();
  }
  // Cactus (difference: its flower)
  rrect(ctx, 590, 330, 24, 84, 12, '#3e8a4e');
  rrect(ctx, 564, 356, 16, 38, 8, '#3e8a4e'); rect(ctx, 564, 382, 30, 13, '#3e8a4e');
  rrect(ctx, 620, 346, 16, 34, 8, '#4ea35e'); rect(ctx, 608, 368, 28, 13, '#4ea35e');
  for (let i = 0; i < 7; i++) circ(ctx, 602, 344 + i * 11, 1.8, '#dff2d9');
  if (!alt('cactus-flower')) flower(ctx, 602, 334, 0.95, '#ff6b8a');
  // Rug, crates, traveller
  poly(ctx, [[120, 472], [300, 472], [278, 448], [142, 448]], '#a83a50');
  poly(ctx, [[150, 466], [270, 466], [258, 454], [162, 454]], '#e8a13c');
  rrect(ctx, 60, 446, 34, 30, 3, '#a06c3a'); line(ctx, 60, 446, 94, 476, '#7d5533', 3);
  person(ctx, 398, 466, 0.92, '#8a5a3c', '#fdf3e0', '#7a3a8f', '#26222e', 2);
  ell(ctx, 398, 436, 17, 6, '#e8d9b0'); rrect(ctx, 388, 424, 20, 13, 5, '#e8d9b0');
}

// ---------------------------------------------------------------- Level 6
function paintSnow(ctx, alt, t) {
  sky(ctx, [[0, '#16204a'], [0.55, '#27356b'], [1, '#3d4a7d']]);
  twinkles(ctx, starsB, t);
  // Aurora ribbons
  for (let band = 0; band < 3; band++) {
    ctx.save();
    ctx.globalAlpha = 0.16 + band * 0.05;
    ctx.fillStyle = ['#51e0a5', '#7ee0c3', '#8ecbff'][band];
    ctx.beginPath();
    ctx.moveTo(0, 66 + band * 26);
    for (let x = 0; x <= W; x += 32) {
      ctx.lineTo(x, 52 + band * 26 + Math.sin(x / 90 + t * 0.5 + band) * 20);
    }
    for (let x = W; x >= 0; x -= 32) {
      ctx.lineTo(x, 104 + band * 26 + Math.sin(x / 90 + t * 0.5 + band) * 20);
    }
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  moonCrescent(ctx, 78, 72, 24, 1);
  // Snowy hills
  poly(ctx, [[0, 330], [180, 282], [380, 322], [640, 286], [640, 480], [0, 480]], '#dbe7f5');
  poly(ctx, [[0, 392], [240, 356], [470, 388], [640, 366], [640, 480], [0, 480]], '#eef4fb');
  for (const p of speck) {
    ctx.save(); ctx.globalAlpha = 0.5;
    sparkle(ctx, p.x, p.y + 66, 3.2 * p.s, '#ffffff');
    ctx.restore();
  }
  // Background pines
  pine(ctx, 36, 356, 1.0, '#2e5e4e', '#eef4fb');
  pine(ctx, 596, 350, 1.1, '#2e5e4e', '#eef4fb');
  pine(ctx, 556, 332, 0.8, '#35705c', '#eef4fb');
  pine(ctx, 96, 336, 0.75, '#35705c', '#eef4fb');
  // Houses (differences: one dark window, chimney smoke, icicles)
  house(ctx, 96, 398, 104, 84, '#8a5a44', '#5a3a5e', { chimney: true });
  poly(ctx, [[88, 316], [208, 316], [148, 268]], '#eef4fb');
  house(ctx, 428, 404, 112, 90, '#a86a4e', '#7a3a44', { chimney: true, win2: alt('dark-window') ? '#3d4a63' : '#ffe9a8' });
  poly(ctx, [[420, 316], [548, 316], [484, 264]], '#eef4fb');
  if (!alt('chimney-smoke')) {
    for (let i = 0; i < 4; i++) {
      const sy = 258 - ((t * 15 + i * 17) % 62);
      ctx.save(); ctx.globalAlpha = 0.55 * (1 - (258 - sy) / 68);
      circ(ctx, 508 + Math.sin(t * 1.6 + i * 2) * 6 + (258 - sy) * 0.24, sy, 7 + (258 - sy) * 0.22, '#eef4fb');
      ctx.restore();
    }
  }
  // Icicles under the right roof eave (difference: present or gone)
  if (!alt('icicles')) {
    for (let i = 0; i < 6; i++) {
      const ix = 438 + i * 18;
      tri(ctx, ix, 318, ix + 9, 318, ix + 4.5, 318 + 16 + (i % 3) * 7, '#cfe8f7');
    }
  }
  // Grand pine with ornaments (difference: star topper)
  pine(ctx, 322, 404, 2.15, '#2e6e52', '#eef4fb');
  const ornCols = ['#ff6b8a', '#ffd76a', '#8ecbff', '#ff9f43', '#c39bd3'];
  scatter(149, 26, 262, 240, 120, 140).forEach((p, i) => {
    const spread = (p.y - 218) * 0.42;
    if (Math.abs(p.x - 322) > spread) return;
    glow(ctx, p.x, p.y, 11, ornCols[i % 5], 0.55);
    circ(ctx, p.x, p.y, 5, ornCols[i % 5]);
  });
  if (!alt('star-topper')) {
    glow(ctx, 322, 196, 30, '#ffd76a', 0.7);
    star(ctx, 322, 196, 16, '#ffd76a');
  }
  // Snowman (difference: scarf colour)
  ell(ctx, 188, 442, 42, 14, 'rgba(160,190,225,.5)');
  circ(ctx, 188, 420, 34, '#ffffff');
  circ(ctx, 188, 368, 25, '#ffffff');
  circ(ctx, 188, 330, 18, '#ffffff');
  circ(ctx, 181, 326, 2.6, '#26222e'); circ(ctx, 195, 326, 2.6, '#26222e');
  tri(ctx, 188, 332, 188, 338, 214, 335, '#f4845f');
  ctx.strokeStyle = '#8a5a34'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(188, 338, 8, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  circ(ctx, 174, 336, 4.4, 'rgba(240,130,140,.6)'); circ(ctx, 202, 336, 4.4, 'rgba(240,130,140,.6)');
  const scarf = alt('scarf') ? '#3a7bd5' : '#e63946';
  rrect(ctx, 166, 344, 44, 13, 6, scarf);
  rrect(ctx, 196, 352, 13, 34, 5, scarf);
  line(ctx, 196, 380, 209, 380, 'rgba(255,255,255,.6)', 3);
  line(ctx, 166, 372, 128, 348, '#6e4525', 5); line(ctx, 210, 372, 248, 350, '#6e4525', 5);
  line(ctx, 140, 356, 130, 340, '#6e4525', 4); line(ctx, 236, 358, 244, 342, '#6e4525', 4);
  for (const by of [362, 380, 398]) circ(ctx, 188, by, 3.6, '#33261a');
  rrect(ctx, 168, 306, 40, 9, 4, '#33261a');
  rrect(ctx, 176, 278, 24, 30, 4, '#33261a');
  rect(ctx, 176, 298, 24, 8, '#e63946');
  // Lamp (difference: lit or dark)
  lampPost(ctx, 262, 452, 1.0, !alt('snow-lamp'));
  lampPost(ctx, 402, 458, 0.9, true);
  // Sled (difference: its colour)
  ctx.save(); ctx.translate(92, 448);
  const sled = alt('sled') ? '#2a9d8f' : '#c0392b';
  for (let i = 0; i < 4; i++) rrect(ctx, -34, -16 + i * 0, 68, 6, 3, sled);
  rect(ctx, -30, -22, 60, 6, sled);
  line(ctx, -28, -10, -28, 2, '#6e4525', 5); line(ctx, 28, -10, 28, 2, '#6e4525', 5);
  ctx.strokeStyle = '#8a5a34'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-40, 4); ctx.lineTo(34, 4);
  ctx.quadraticCurveTo(48, 4, 46, -8); ctx.stroke();
  rrect(ctx, -18, -40, 36, 20, 5, '#e8a13c');
  line(ctx, -18, -30, 18, -30, '#c65b4e', 4);
  ctx.restore();
  // Rabbit (difference: present or absent)
  if (!alt('rabbit')) {
    ell(ctx, 556, 444, 20, 14, '#f4f7fb');
    circ(ctx, 540, 432, 11, '#f4f7fb');
    ell(ctx, 534, 408, 5, 17, '#f4f7fb', -0.18); ell(ctx, 546, 408, 5, 17, '#f4f7fb', 0.14);
    ell(ctx, 534, 410, 2.4, 11, '#f2a7b8', -0.18); ell(ctx, 546, 410, 2.4, 11, '#f2a7b8', 0.14);
    circ(ctx, 536, 431, 2.2, '#26222e');
    circ(ctx, 531, 436, 2.6, '#f2a7b8');
    circ(ctx, 576, 438, 8, '#ffffff');
    ell(ctx, 548, 456, 13, 5, '#e4ecf5');
  }
  // Footprints + falling snow (identical on both panels)
  for (let i = 0; i < 7; i++) {
    ell(ctx, 250 + i * 26, 464 - (i % 2) * 7, 7, 3.6, 'rgba(160,190,225,.55)', 0.4);
  }
  ctx.fillStyle = 'rgba(255,255,255,.9)';
  for (const p of snowFlakes) {
    const fy = (p.y + t * 42 * p.s) % (H + 12) - 6;
    const fx = p.x + Math.sin(t * 1.3 + p.p) * 12;
    circ(ctx, fx, fy, 1.6 + p.s * 1.9, 'rgba(255,255,255,.9)');
  }
}

// ---------------------------------------------------------------- Level 7
function coralBranch(ctx, x, y, s, col) {
  ctx.strokeStyle = col; ctx.lineCap = 'round';
  const branch = (bx, by, len, ang, wdt, depth) => {
    if (depth === 0 || len < 7) { circ(ctx, bx, by, wdt * 0.75, col); return; }
    const nx = bx + Math.cos(ang) * len, ny = by + Math.sin(ang) * len;
    ctx.lineWidth = wdt;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(nx, ny); ctx.stroke();
    branch(nx, ny, len * 0.74, ang - 0.42, wdt * 0.74, depth - 1);
    branch(nx, ny, len * 0.74, ang + 0.38, wdt * 0.74, depth - 1);
  };
  branch(x, y, 34 * s, -Math.PI / 2, 10 * s, 4);
}

function seaweed(ctx, x, y, hgt, t, phase, col) {
  ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y);
  for (let i = 1; i <= 5; i++) {
    ctx.lineTo(x + Math.sin(t * 1.4 + phase + i * 0.9) * 9 * (i / 5), y - (hgt * i) / 5);
  }
  ctx.stroke();
}

function heroFish(ctx, x, y, s, stripes, flip = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip * s, s);
  poly(ctx, [[-24, 0], [-44, -16], [-44, 16]], '#f4845f');
  ell(ctx, 0, 0, 30, 19, '#ff9f43');
  ctx.save();
  ctx.beginPath(); ctx.ellipse(0, 0, 30, 19, 0, 0, Math.PI * 2); ctx.clip();
  const stripeX = stripes === 3 ? [-16, 0, 16] : [-10, 10];
  for (const sx of stripeX) {
    ctx.fillStyle = '#fdf8ee';
    ctx.beginPath(); ctx.ellipse(sx, 0, 6.5, 20, 0.12, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  ell(ctx, -2, 12, 12, 6, '#f4845f', 0.5);
  circ(ctx, 19, -5, 4.6, '#ffffff'); circ(ctx, 20.5, -5, 2.6, '#26222e');
  ctx.strokeStyle = '#b95a2e'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(25, 3, 5, 0.1 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  ctx.restore();
}

function paintReef(ctx, alt, t) {
  sky(ctx, [[0, '#7fd4e8'], [0.4, '#3a9bc9'], [0.78, '#1d6e9e'], [1, '#17557f']]);
  // God rays
  for (let i = 0; i < 6; i++) {
    ctx.save(); ctx.globalAlpha = 0.10 + 0.04 * Math.sin(t * 0.8 + i);
    poly(ctx, [[40 + i * 108, 0], [96 + i * 108, 0], [150 + i * 108, 400], [60 + i * 108, 400]], '#ffffff');
    ctx.restore();
  }
  // Far reef silhouettes
  poly(ctx, [[0, 400], [0, 330], [90, 300], [180, 340], [300, 312], [430, 346], [540, 316], [640, 344], [640, 400]], 'rgba(23,85,127,.55)');
  // Fish school (identical swimmers)
  const fishCols = ['#ffd76a', '#8ecbff', '#ff8fa3', '#7ee0c3'];
  fishSchool.forEach((p, i) => {
    const fx = ((p.x + t * 13 * (i % 3 + 1)) % 700) - 30;
    const fy = p.y + Math.sin(t * 2 + p.p) * 6;
    ctx.save(); ctx.globalAlpha = 0.75;
    ell(ctx, fx, fy, 11 * p.s, 5.5 * p.s, fishCols[i % 4]);
    tri(ctx, fx - 10 * p.s, fy, fx - 18 * p.s, fy - 6 * p.s, fx - 18 * p.s, fy + 6 * p.s, fishCols[i % 4]);
    circ(ctx, fx + 6 * p.s, fy - 1.5, 1.6, '#17557f');
    ctx.restore();
  });
  // Turtle (difference: shell spot colour)
  const tx = 330 + Math.sin(t * 0.45) * 16, ty = 138 + Math.sin(t * 1.1) * 7;
  ctx.save(); ctx.translate(tx, ty); ctx.rotate(Math.sin(t * 1.1) * 0.04);
  ell(ctx, -52, 16, 20, 9, '#5a9e7d', 0.6); ell(ctx, 46, 18, 20, 9, '#5a9e7d', -0.5);
  ell(ctx, -40, -20, 17, 8, '#6ab88f', -0.6);
  circ(ctx, 66, -8, 15, '#6ab88f');
  circ(ctx, 71, -12, 3, '#26222e');
  ctx.strokeStyle = '#2e5e44'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(72, -4, 6, 0.1 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  circ(ctx, 62, -2, 4, 'rgba(240,130,140,.55)');
  ell(ctx, 0, 0, 58, 36, '#3e8a5e');
  ell(ctx, 0, -3, 50, 30, '#4ea36e');
  const spot = alt('turtle-spots') ? '#ffd76a' : '#2e6e4a';
  for (const [sx, sy, sr] of [[-26, -12, 11], [4, -18, 13], [30, -8, 10], [-8, 6, 12], [24, 12, 9], [-34, 8, 8]]) {
    ell(ctx, sx, sy, sr, sr * 0.78, spot);
  }
  ctx.restore();
  // Jellyfish (difference: its colour)
  const jx = 548 + Math.sin(t * 0.8) * 8, jy = 152 + Math.sin(t * 1.3) * 9;
  const jelly = alt('jellyfish') ? '#7ee0c3' : '#ff8fa3';
  ctx.save(); ctx.globalAlpha = 0.88;
  ctx.fillStyle = jelly;
  ctx.beginPath(); ctx.arc(jx, jy, 27, Math.PI, 0); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 5; i++) circ(ctx, jx - 22 + i * 11, jy + 2, 6.5, jelly);
  circ(ctx, jx - 9, jy - 12, 3, '#26222e'); circ(ctx, jx + 9, jy - 12, 3, '#26222e');
  circ(ctx, jx - 16, jy - 5, 4, 'rgba(255,255,255,.6)'); circ(ctx, jx + 16, jy - 5, 4, 'rgba(255,255,255,.6)');
  ctx.strokeStyle = jelly; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(jx - 20 + i * 10, jy + 6);
    ctx.quadraticCurveTo(jx - 26 + i * 10 + Math.sin(t * 2.4 + i) * 6, jy + 30,
      jx - 20 + i * 10 + Math.sin(t * 2.4 + i + 1) * 8, jy + 52);
    ctx.stroke();
  }
  ctx.restore();
  glow(ctx, jx, jy, 52, jelly, 0.3);
  // Sandy floor
  poly(ctx, [[0, 428], [180, 408], [420, 426], [640, 410], [640, 480], [0, 480]], '#e8d9a8');
  poly(ctx, [[0, 452], [260, 436], [640, 450], [640, 480], [0, 480]], '#dcc78e');
  for (const p of speck) {
    ctx.save(); ctx.globalAlpha = 0.35;
    ell(ctx, p.x, 420 + (p.y - 330) * 0.36, 7 * p.s, 2 * p.s, '#bfae72');
    ctx.restore();
  }
  // Rocks + corals + seaweed
  ell(ctx, 70, 432, 58, 26, '#7d8a99'); ell(ctx, 580, 436, 64, 28, '#7d8a99');
  ell(ctx, 330, 448, 70, 22, '#8b99a8');
  coralBranch(ctx, 52, 430, 1.15, '#ff6b8a');
  coralBranch(ctx, 606, 434, 1.0, '#ff9f43');
  coralBranch(ctx, 300, 452, 0.8, '#c39bd3');
  for (const [cx, cy, col] of [[150, 446, '#ff8fa3'], [470, 452, '#ffd76a'], [392, 458, '#ff9f43']]) {
    for (let i = 0; i < 7; i++) circ(ctx, cx - 18 + i * 6, cy - (i % 3) * 6, 7, col);
  }
  seaweed(ctx, 112, 452, 118, t, 0, '#2e8a5e');
  seaweed(ctx, 128, 456, 92, t, 2, '#3ea36e');
  seaweed(ctx, 512, 456, 108, t, 4, '#2e8a5e');
  seaweed(ctx, 528, 460, 84, t, 1, '#3ea36e');
  // Anemone (difference: its colour) with the hero clownfish (difference: stripes)
  const anem = alt('anemone') ? '#9b7ed9' : '#ff6b9d';
  ell(ctx, 205, 392, 34, 16, anem);
  for (let i = 0; i < 13; i++) {
    const ax = 205 - 30 + i * 5;
    ctx.strokeStyle = anem; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(ax, 388);
    ctx.quadraticCurveTo(ax + Math.sin(t * 2.6 + i) * 6, 366, ax + Math.sin(t * 2.6 + i + 1) * 9, 352);
    ctx.stroke();
    circ(ctx, ax + Math.sin(t * 2.6 + i + 1) * 9, 352, 4, '#ffd9e8');
  }
  heroFish(ctx, 262 + Math.sin(t * 1.7) * 9, 322 + Math.sin(t * 2.3) * 6, 1.05,
    alt('fish-stripes') ? 2 : 3);
  heroFish(ctx, 452 + Math.sin(t * 1.4 + 3) * 12, 262 + Math.cos(t * 2) * 7, 0.8, 3, -1);
  // Treasure chest (difference: open with gold, or shut)
  ctx.save(); ctx.translate(118, 448);
  rrect(ctx, -42, -26, 84, 34, 6, '#8a5a34');
  rect(ctx, -42, -26, 84, 8, '#6e4525');
  for (const bx of [-30, 24]) rect(ctx, bx, -26, 9, 34, '#c9a24c');
  if (alt('chest')) {
    ctx.save(); ctx.translate(-42, -26); ctx.rotate(-0.5);
    rrect(ctx, 0, -22, 84, 24, 10, '#a06c3a');
    rect(ctx, 12, -22, 9, 24, '#c9a24c'); rect(ctx, 60, -22, 9, 24, '#c9a24c');
    ctx.restore();
    for (let i = 0; i < 9; i++) circ(ctx, -30 + i * 8, -28 - (i % 3) * 4, 6, '#ffd76a');
    glow(ctx, 0, -34, 44, '#ffd76a', 0.5);
    sparkle(ctx, -18, -48, 8, '#fff3c9'); sparkle(ctx, 22, -42, 6, '#fff3c9');
  } else {
    rrect(ctx, -42, -48, 84, 24, 11, '#a06c3a');
    for (const bx of [-30, 24]) rect(ctx, bx, -48, 9, 24, '#c9a24c');
  }
  rrect(ctx, -8, -34, 16, 18, 4, '#e8c85a');
  circ(ctx, 0, -27, 3.4, '#8a6a1d');
  ctx.restore();
  // Clam with pearl (difference: pearl present or gone)
  ctx.save(); ctx.translate(252, 452);
  ell(ctx, 0, 4, 30, 13, '#c39bd3');
  ctx.save(); ctx.rotate(-0.42);
  ell(ctx, -6, -8, 30, 13, '#d9b8e8');
  ctx.restore();
  ell(ctx, 0, -2, 22, 8, '#f2d9ec');
  if (!alt('pearl')) {
    glow(ctx, 0, -8, 24, '#ffffff', 0.65);
    circ(ctx, 0, -8, 9, '#ffffff');
    circ(ctx, -3, -11, 3, '#e8f4ff');
  }
  ctx.restore();
  // Starfish (difference: its colour) + shells + anchor
  star(ctx, 522, 446, 19, alt('starfish') ? '#3a8ac9' : '#ff9f43', -Math.PI / 2 + 0.3);
  circ(ctx, 522, 446, 4, 'rgba(255,255,255,.75)');
  for (const [sx, sy] of [[420, 462], [160, 466], [580, 466]]) {
    ell(ctx, sx, sy, 11, 8, '#f2d9c9');
    for (let i = -2; i <= 2; i++) line(ctx, sx, sy + 6, sx + i * 5, sy - 7, '#d9b8a0', 2);
  }
  ctx.save(); ctx.translate(356, 420); ctx.rotate(0.35);
  line(ctx, 0, -34, 0, 26, '#5a6a7d', 7);
  circ(ctx, 0, -42, 9, 'rgba(0,0,0,0)');
  ctx.strokeStyle = '#5a6a7d'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, -42, 9, 0, Math.PI * 2); ctx.stroke();
  line(ctx, -20, -22, 20, -22, '#5a6a7d', 6);
  ctx.beginPath(); ctx.arc(0, 6, 30, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  tri(ctx, -34, 16, -18, 10, -24, 28, '#5a6a7d');
  tri(ctx, 34, 16, 18, 10, 24, 28, '#5a6a7d');
  ctx.restore();
  // Bubble column by the left rock (difference: how many bubbles)
  const colN = alt('bubbles') ? 3 : 6;
  for (let i = 0; i < colN; i++) {
    const by = 330 - i * 34 - ((t * 26) % 34);
    ctx.save(); ctx.globalAlpha = 0.75;
    ctx.strokeStyle = '#dff6ff'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(85 + Math.sin(t * 2.4 + i * 1.7) * 6, by, 6 + (i % 3) * 2.4, 0, Math.PI * 2); ctx.stroke();
    circ(ctx, 82 + Math.sin(t * 2.4 + i * 1.7) * 6, by - 3, 2, '#ffffff');
    ctx.restore();
  }
  // Ambient bubbles everywhere (identical)
  for (const p of bubbles) {
    const by = H - ((p.y + t * 34 * p.s) % (H + 20));
    ctx.save(); ctx.globalAlpha = 0.4;
    ctx.strokeStyle = '#dff6ff'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(p.x + Math.sin(t * 2 + p.p) * 5, by, 2.4 + p.s * 2.6, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
}

// ---------------------------------------------------------------- Level 8
function firework(ctx, x, y, r, col, col2, t, phase) {
  const pulse = 0.92 + 0.08 * Math.sin(t * 2.6 + phase);
  glow(ctx, x, y, r * 1.25, col, 0.32);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const x1 = x + Math.cos(a) * r * 0.34 * pulse, y1 = y + Math.sin(a) * r * 0.34 * pulse;
    const x2 = x + Math.cos(a) * r * pulse, y2 = y + Math.sin(a) * r * pulse + r * 0.1;
    line(ctx, x1, y1, x2, y2, i % 2 ? col : col2, 3.2);
    circ(ctx, x2, y2, 3.4, i % 2 ? col2 : col);
  }
  circ(ctx, x, y, 5, '#ffffff');
}

function paintFestival(ctx, alt, t) {
  sky(ctx, [[0, '#241a4d'], [0.5, '#46306e'], [0.8, '#7a4470'], [1, '#a85a6e']]);
  twinkles(ctx, starsB, t);
  moonCrescent(ctx, 596, 58, 21, -1);
  // Fireworks (difference: the left burst's colours)
  firework(ctx, 105, 95, 52, alt('firework') ? '#51e0a5' : '#ff6b8a',
    alt('firework') ? '#8ecbff' : '#ffd76a', t, 0);
  firework(ctx, 512, 118, 42, '#8ecbff', '#c39bd3', t, 2.2);
  firework(ctx, 420, 62, 30, '#ffd76a', '#ff9f43', t, 4.1);
  // Ferris wheel, left (difference: top cabin colour)
  const fx = 108, fy = 268, fr = 88;
  line(ctx, fx, fy, fx - 44, 412, '#33261a', 7);
  line(ctx, fx, fy, fx + 44, 412, '#33261a', 7);
  ctx.strokeStyle = 'rgba(253,243,224,.85)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(fx, fy, fr, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(fx, fy, fr * 0.62, 0, Math.PI * 2); ctx.stroke();
  const cabinCols = ['#ff6b8a', '#ffd76a', '#7ee0c3', '#8ecbff', '#ff9f43', '#c39bd3'];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2 + Math.sin(t * 0.25) * 0.035;
    const px = fx + Math.cos(a) * fr, py = fy + Math.sin(a) * fr;
    line(ctx, fx, fy, px, py, 'rgba(253,243,224,.55)', 2.2);
    // The cabin that starts at the top is the registered difference; it is
    // painted in its home position so the target never drifts.
    if (i === 0) continue;
    rrect(ctx, px - 11, py - 2, 22, 17, 6, cabinCols[i % 6]);
    tri(ctx, px - 13, py - 2, px + 13, py - 2, px, py - 13, '#fdf3e0');
  }
  rrect(ctx, fx - 11, fy - fr - 2, 22, 17, 6, alt('ferris-cabin') ? '#51c878' : '#ff6b8a');
  tri(ctx, fx - 13, fy - fr - 2, fx + 13, fy - fr - 2, fx, fy - fr - 13, '#fdf3e0');
  circ(ctx, fx, fy, 11, '#ffd76a');
  star(ctx, fx, fy, 8, '#e8a13c');
  // Rooftops right + cat (difference: cat on the roof)
  poly(ctx, [[452, 420], [452, 322], [540, 282], [640, 326], [640, 420]], '#3a2c50');
  poly(ctx, [[444, 326], [540, 278], [648, 330], [648, 342], [540, 294], [444, 338]], '#5a3a5e');
  for (const [wx, wy] of [[478, 348], [540, 356], [592, 348], [508, 388]]) {
    rrect(ctx, wx, wy, 20, 25, 3, '#ffca6a');
    line(ctx, wx + 10, wy, wx + 10, wy + 25, 'rgba(90,60,30,.6)', 2);
  }
  if (!alt('roof-cat')) cat(ctx, 522, 296, 0.82, '#26222e', 1);
  // Clocktower, centre (differences: clock time, banner emblem)
  rect(ctx, 284, 168, 72, 244, '#8a5a6e');
  rect(ctx, 284, 168, 16, 244, '#7a4c60');
  for (let y = 196; y < 400; y += 34) line(ctx, 288, y, 352, y, 'rgba(0,0,0,.16)', 3);
  poly(ctx, [[272, 172], [368, 172], [320, 96]], '#46306e');
  line(ctx, 320, 96, 320, 66, '#33261a', 4);
  poly(ctx, [[320, 66], [350, 74], [320, 84]], '#ffd76a');
  circ(ctx, 320, 132, 35, '#c9a24c');
  circ(ctx, 320, 132, 30, '#fdf3e0');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(ctx, 320 + Math.sin(a) * 24, 132 - Math.cos(a) * 24, i % 3 === 0 ? 3 : 1.8, '#5a4632');
  }
  const hourA = (alt('tower-clock') ? 10 : 8) / 12 * Math.PI * 2;
  line(ctx, 320, 132, 320 + Math.sin(hourA) * 16, 132 - Math.cos(hourA) * 16, '#33261a', 5);
  line(ctx, 320, 132, 320 + 20, 132 - 8, '#33261a', 3.6);
  circ(ctx, 320, 132, 4, '#c65b4e');
  // Banner down the tower (difference: star or moon)
  rrect(ctx, 298, 196, 44, 88, 6, '#a83a50');
  rrect(ctx, 298, 196, 44, 10, 5, '#ffd76a');
  poly(ctx, [[298, 284], [342, 284], [320, 306]], '#a83a50');
  if (alt('banner')) moonCrescent(ctx, 320, 238, 17, 1, '#ffd76a');
  else star(ctx, 320, 238, 19, '#ffd76a');
  rrect(ctx, 306, 330, 28, 40, 13, '#ffca6a');
  line(ctx, 320, 330, 320, 370, 'rgba(90,60,30,.6)', 2.4);
  rrect(ctx, 300, 378, 40, 34, 16, '#4a3424');
  // Bunting across the plaza (difference: one flag's colour, centre-left)
  const buntCols = ['#ff6b8a', '#ffd76a', '#7ee0c3', '#8ecbff', '#ff9f43'];
  const buntAlt = alt('bunting-flag')
    ? buntCols.map((c, i) => (i === 2 ? '#fdf3e0' : c)) : buntCols;
  bunting(ctx, 196, 322, 284, 300, 34, buntCols, 5, 15);
  bunting(ctx, 356, 300, 452, 322, 34, buntCols, 5, 15);
  // The watched flag hangs from its own short swag so its colour is the only
  // change: draw the swag, then the flag at the registered spot.
  bunting(ctx, 150, 330, 280, 330, 40, buntCols, 0, 15);
  tri(ctx, 203, 352, 227, 352, 215, 372, alt('bunting-flag') ? '#fdf3e0' : '#7ee0c3');
  // Lantern string, right (difference: one lantern fewer)
  ctx.strokeStyle = 'rgba(20,18,40,.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(356, 196);
  ctx.quadraticCurveTo(470, 244, 600, 208); ctx.stroke();
  const lantCols = ['#ff9f43', '#ff6b8a', '#ffd76a', '#7ee0c3', '#8ecbff'];
  for (let i = 0; i < 5; i++) {
    if (alt('lantern-count') && i === 2) continue;
    const u = (i + 0.5) / 5;
    const px = (1 - u) * (1 - u) * 356 + 2 * (1 - u) * u * 470 + u * u * 600;
    const py = (1 - u) * (1 - u) * 196 + 2 * (1 - u) * u * 244 + u * u * 208;
    lantern(ctx, px, py + 20, 0.72, lantCols[i]);
  }
  // Plaza ground
  rect(ctx, 0, 412, W, 68, '#4a3a63');
  for (const p of cobble) ell(ctx, p.x, p.y + 18, 18 * p.s, 6 * p.s, 'rgba(255,255,255,.08)');
  ell(ctx, 320, 456, 150, 18, 'rgba(255,202,106,.14)');
  // Market stall, right (difference: awning colour)
  stall(ctx, 500, 356, 124, alt('festival-awning') ? '#2a9d8f' : '#d9534f', '#fdf3e0',
    ['#ffd76a', '#ff8fa3', '#7ee0c3', '#ff9f43']);
  // Fountain (difference: jet height)
  ell(ctx, 320, 448, 74, 17, '#5a6a8a');
  ell(ctx, 320, 444, 64, 13, '#8ecbff');
  rect(ctx, 312, 404, 16, 40, '#7d8a99');
  ell(ctx, 320, 404, 30, 9, '#8b99a8');
  ell(ctx, 320, 402, 24, 7, '#a8d8f0');
  const jet = alt('fountain') ? 26 : 52;
  ctx.strokeStyle = 'rgba(190,230,255,.9)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (const dx of [-30, -15, 0, 15, 30]) {
    ctx.beginPath(); ctx.moveTo(320, 398);
    ctx.quadraticCurveTo(320 + dx * 0.7, 398 - jet, 320 + dx * 1.7, 440);
    ctx.stroke();
  }
  for (let i = 0; i < 8; i++) {
    const dy = 398 - jet + ((t * 60 + i * 17) % (jet + 26));
    circ(ctx, 320 + Math.sin(i * 2.4) * 26, dy, 2.6, 'rgba(220,245,255,.9)');
  }
  // Crowd + child with balloon (difference: balloon colour)
  person(ctx, 226, 462, 0.98, '#f2c29b', '#7ee0c3', '#46306e', '#5a3421', 1);
  person(ctx, 420, 466, 1.0, '#8a5a3c', '#ff9f43', '#2e4a63', '#14122e', 0);
  person(ctx, 462, 458, 0.88, '#f2c29b', '#c39bd3', '#33526e', '#e8b64c', 2);
  person(ctx, 150, 466, 0.78, '#c98a5e', '#ffd60a', '#e63946', '#26222e', 1);
  line(ctx, 166, 424, 150, 392, 'rgba(253,243,224,.8)', 1.8);
  ell(ctx, 150, 368, 19, 24, alt('balloon-colour') ? '#51c878' : '#e63946');
  ell(ctx, 143, 358, 6, 9, 'rgba(255,255,255,.55)');
  tri(ctx, 146, 392, 154, 392, 150, 398, alt('balloon-colour') ? '#51c878' : '#e63946');
  lampPost(ctx, 66, 462, 0.95, true);
  lampPost(ctx, 576, 466, 0.85, true);
}

// ---------------------------------------------------------------- Registry
export const LEVELS = [
  {
    name: 'Sunrise Harbor', sub: 'First light over the water', time: 110, hints: 3,
    accent: '#f4845f', paint: paintHarbor,
    diffs: [
      { id: 'sun-smile', x: 500, y: 105, r: 44, label: "the sun's smile" },
      { id: 'gull', x: 150, y: 72, r: 34, label: 'a missing gull' },
      { id: 'lighthouse-lamp', x: 95, y: 140, r: 36, label: 'the lighthouse lamp' },
      { id: 'sail-stripe', x: 348, y: 272, r: 42, label: 'the sail stripe' },
      { id: 'buoy', x: 458, y: 404, r: 32, label: "the buoy's colour" },
    ],
  },
  {
    name: 'Night Market', sub: 'Lanterns, steam and sweet stalls', time: 115, hints: 3,
    accent: '#ff6b8a', paint: paintMarket,
    diffs: [
      { id: 'moon-flip', x: 565, y: 70, r: 36, label: 'the moon turned around' },
      { id: 'lantern-colour', x: 95, y: 152, r: 38, label: 'the big lantern' },
      { id: 'sign-emblem', x: 480, y: 179, r: 36, label: 'the sign emblem' },
      { id: 'awning', x: 330, y: 232, r: 52, label: 'the centre awning' },
      { id: 'balloon', x: 556, y: 278, r: 44, label: 'a missing balloon' },
      { id: 'market-cat', x: 222, y: 422, r: 38, label: 'the market cat' },
    ],
  },
  {
    name: 'The Cozy Library', sub: 'One quiet room, six small shifts', time: 120, hints: 3,
    accent: '#c39bd3', paint: paintLibrary,
    diffs: [
      { id: 'clock-time', x: 320, y: 44, r: 36, label: 'the clock time' },
      { id: 'missing-book', x: 96, y: 118, r: 34, label: 'a missing book' },
      { id: 'picture', x: 488, y: 122, r: 42, label: 'the painting' },
      { id: 'globe', x: 95, y: 352, r: 42, label: "the globe's ocean" },
      { id: 'lamp-off', x: 552, y: 290, r: 42, label: 'the reading lamp' },
      { id: 'rug-motif', x: 320, y: 438, r: 34, label: 'the rug motif' },
    ],
  },
  {
    name: 'Rainy Garden', sub: 'Puddles, petals and a patient frog', time: 125, hints: 3,
    accent: '#5a9e4b', paint: paintGarden,
    diffs: [
      { id: 'rainbow-band', x: 470, y: 128, r: 46, label: 'a rainbow band' },
      { id: 'birdhouse-bird', x: 70, y: 210, r: 34, label: 'the bird at home' },
      { id: 'sunflower', x: 585, y: 300, r: 40, label: 'the sunflower' },
      { id: 'umbrella', x: 320, y: 240, r: 52, label: 'the umbrella' },
      { id: 'watering-can', x: 92, y: 416, r: 38, label: 'the watering can' },
      { id: 'snail-shell', x: 214, y: 440, r: 32, label: "the snail's shell" },
      { id: 'frog', x: 524, y: 420, r: 34, label: 'the frog' },
    ],
  },
  {
    name: 'Desert Oasis', sub: 'Dunes, dates and a resting camel', time: 130, hints: 3,
    accent: '#f2a541', paint: paintDesert,
    diffs: [
      { id: 'coconuts', x: 150, y: 278, r: 40, label: 'the coconuts' },
      { id: 'tent-flag', x: 446, y: 206, r: 32, label: 'the tent flag' },
      { id: 'tent-door', x: 430, y: 348, r: 42, label: 'the tent door' },
      { id: 'jars', x: 352, y: 420, r: 38, label: 'the clay jars' },
      { id: 'lily', x: 215, y: 428, r: 34, label: 'the lily flower' },
      { id: 'saddle', x: 524, y: 378, r: 44, label: "the camel's saddle" },
      { id: 'cactus-flower', x: 602, y: 330, r: 34, label: 'the cactus flower' },
    ],
  },
  {
    name: 'Snow Village', sub: 'Aurora over the rooftops', time: 140, hints: 3,
    accent: '#8ecbff', paint: paintSnow,
    diffs: [
      { id: 'star-topper', x: 322, y: 198, r: 34, label: 'the tree-top star' },
      { id: 'chimney-smoke', x: 512, y: 228, r: 40, label: 'the chimney smoke' },
      { id: 'icicles', x: 452, y: 330, r: 32, label: 'the icicles' },
      { id: 'dark-window', x: 516, y: 344, r: 30, label: 'a dark window' },
      { id: 'scarf', x: 196, y: 356, r: 40, label: "the snowman's scarf" },
      { id: 'snow-lamp', x: 262, y: 366, r: 36, label: 'the street lamp' },
      { id: 'sled', x: 92, y: 432, r: 42, label: 'the sled' },
      { id: 'rabbit', x: 554, y: 430, r: 38, label: 'the snow rabbit' },
    ],
  },
  {
    name: 'Coral Reef', sub: 'Turtles, treasure and bubbles', time: 145, hints: 3,
    accent: '#35b5a5', paint: paintReef,
    diffs: [
      { id: 'turtle-spots', x: 330, y: 138, r: 52, label: "the turtle's spots" },
      { id: 'jellyfish', x: 548, y: 158, r: 42, label: 'the jellyfish' },
      { id: 'bubbles', x: 85, y: 252, r: 40, label: 'the bubble column' },
      { id: 'fish-stripes', x: 262, y: 322, r: 42, label: "the clownfish's stripes" },
      { id: 'anemone', x: 205, y: 372, r: 40, label: 'the anemone' },
      { id: 'chest', x: 118, y: 420, r: 46, label: 'the treasure chest' },
      { id: 'pearl', x: 252, y: 444, r: 34, label: 'the pearl' },
      { id: 'starfish', x: 522, y: 446, r: 34, label: 'the starfish' },
    ],
  },
  {
    name: 'Festival Clocktower', sub: 'The grand finale — ten shifts', time: 160, hints: 3,
    accent: '#ffd76a', paint: paintFestival,
    diffs: [
      { id: 'firework', x: 105, y: 95, r: 52, label: 'the firework colours' },
      { id: 'tower-clock', x: 320, y: 132, r: 42, label: 'the tower clock' },
      { id: 'ferris-cabin', x: 108, y: 182, r: 34, label: 'the top ferris cabin' },
      { id: 'banner', x: 320, y: 238, r: 38, label: 'the tower banner' },
      { id: 'lantern-count', x: 478, y: 240, r: 38, label: 'a missing lantern' },
      { id: 'roof-cat', x: 522, y: 278, r: 34, label: 'the roof cat' },
      { id: 'bunting-flag', x: 215, y: 360, r: 32, label: 'one bunting flag' },
      { id: 'balloon-colour', x: 150, y: 368, r: 36, label: "the child's balloon" },
      { id: 'fountain', x: 320, y: 388, r: 42, label: 'the fountain jet' },
      { id: 'festival-awning', x: 562, y: 338, r: 46, label: 'the stall awning' },
    ],
  },
];
