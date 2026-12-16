// Twinlight Atelier — game state, input, HUD and overlays.
// The paintings themselves live in scenes.js; this file runs the hunt:
// click either twin, build combos, spend hints, beat the clock.

import { LEVELS } from './scenes.js';
import { W, H } from './helpers.js';
import * as sfx from './audio.js';

const $ = (id) => document.getElementById(id);
const cvL = $('cv-left'), cvR = $('cv-right');
const ctxL = cvL.getContext('2d'), ctxR = cvR.getContext('2d');
const shellL = $('shell-left'), shellR = $('shell-right');
const overlay = $('overlay'), card = $('overlay-card');
const toast = $('toast');
const lensCv = $('lens'), lensCtx = lensCv.getContext('2d');

const params = new URLSearchParams(location.search);
const SHOT = params.get('shot'); // deterministic states for screenshots

const MAX_MISTAKES = 6;
const WRONG_TIME = 5;
const HINT_COST = 150;

const state = {
  level: 0,
  found: new Set(),
  score: 0,
  scoreAtLevelStart: 0,
  levelScore: 0,
  timeLeft: 0,
  hintsLeft: 0,
  hintsUsed: 0,
  mistakes: 0,
  streak: 0,
  lastFindAt: -99,
  mode: 'menu', // menu | playing | paused | complete | failed | finale
  hintMark: null, // {diff, until}
  wrongMarks: [], // {panel, x, y, until}
  particles: [],
  aim: { panel: 1, x: W / 2, y: H / 2, active: false },
  lens: false,
  toastUntil: 0,
};

let progress = { unlocked: 1, stars: {}, best: 0 };
try {
  const saved = JSON.parse(localStorage.getItem('twinlight-progress-v1') || 'null');
  if (saved && typeof saved === 'object') progress = { ...progress, ...saved };
} catch { /* private mode: play without persistence */ }
function saveProgress() {
  try { localStorage.setItem('twinlight-progress-v1', JSON.stringify(progress)); } catch { /* ignore */ }
}

const level = () => LEVELS[state.level];
const remaining = () => level().diffs.length - state.found.size;
let clock = 0; // shared ambient-animation clock, seconds
let lastTickSecond = -1;

function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function showToast(msg, bad = false) {
  toast.textContent = msg;
  toast.className = 'show' + (bad ? ' bad' : '');
  state.toastUntil = clock + 2.1;
}

// ------------------------------------------------------------------- HUD
function refreshHud() {
  const lv = level();
  document.documentElement.style.setProperty('--accent', lv.accent);
  $('level-name').textContent = `${state.level + 1} · ${lv.name}`;
  $('level-sub').textContent = lv.sub;
  $('remain-count').textContent = remaining();
  $('remain-of').textContent = `of ${lv.diffs.length}`;
  $('versus-count').textContent = remaining();
  $('pips').innerHTML = lv.diffs
    .map((d) => `<i class="${state.found.has(d.id) ? 'found' : ''}"></i>`).join('');
  $('time-text').textContent = fmtTime(state.timeLeft);
  const frac = Math.max(0, state.timeLeft / lv.time);
  $('time-fill').style.width = `${frac * 100}%`;
  const low = state.timeLeft <= 15 && state.mode === 'playing';
  $('time-fill').className = low ? 'low' : '';
  $('time-text').className = low ? 'low' : '';
  $('score-text').textContent = state.score.toLocaleString('en-US');
  $('combo-text').textContent = state.streak >= 2 ? `combo ×${Math.min(state.streak, 5)}` : '';
  $('mistake-text').textContent =
    '●'.repeat(state.mistakes) + '○'.repeat(MAX_MISTAKES - state.mistakes);
  $('hint-count').textContent = `×${state.hintsLeft}`;
  $('btn-hint').disabled = state.mode !== 'playing' || state.hintsLeft <= 0;
  $('btn-lens').className = 'btn' + (state.lens ? ' on' : '');
  $('btn-sound').textContent = sfx.isMuted() ? '✕' : '♪';
  shellL.classList.toggle('aiming', state.aim.active && state.aim.panel === 0);
  shellR.classList.toggle('aiming', state.aim.active && state.aim.panel === 1);
}

function bumpVersus() {
  const v = $('versus');
  v.classList.remove('bump');
  void v.offsetWidth;
  v.classList.add('bump');
}

// --------------------------------------------------------------- Painting
function drawMarkers(ctx, panel) {
  const lv = level();
  for (const d of lv.diffs) {
    if (state.found.has(d.id)) {
      const rr = Math.max(24, d.r * 0.82);
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,.95)';
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(d.x, d.y, rr, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#ffb703';
      ctx.lineWidth = 3.6;
      ctx.setLineDash([11, 8]);
      ctx.lineDashOffset = -clock * 22;
      ctx.beginPath(); ctx.arc(d.x, d.y, rr, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#ffb703';
      ctx.beginPath(); ctx.arc(d.x + rr * 0.72, d.y - rr * 0.72, 11, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff7ea'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(d.x + rr * 0.72 - 5.5, d.y - rr * 0.72);
      ctx.lineTo(d.x + rr * 0.72 - 1.5, d.y - rr * 0.72 + 4.5);
      ctx.lineTo(d.x + rr * 0.72 + 6, d.y - rr * 0.72 - 5);
      ctx.stroke();
      ctx.restore();
    } else if (state.mode === 'failed') {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,107,138,.95)';
      ctx.lineWidth = 3.4;
      ctx.setLineDash([7, 7]);
      ctx.beginPath(); ctx.arc(d.x, d.y, Math.max(22, d.r * 0.8), 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
  }
  if (state.hintMark && clock < state.hintMark.until) {
    const d = state.hintMark.diff;
    const phase = (state.hintMark.until - clock) / 2.6;
    const rr = 26 + phase * 64;
    ctx.save();
    ctx.strokeStyle = 'rgba(126,224,195,.95)';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(d.x, d.y, rr, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.8)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(d.x, d.y, Math.max(18, rr - 13), 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  for (const m of state.wrongMarks) {
    if (m.panel !== panel || clock > m.until) continue;
    const a = Math.min(1, (m.until - clock) / 0.5);
    ctx.save(); ctx.globalAlpha = a;
    ctx.strokeStyle = '#e63946'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.x - 13, m.y - 13); ctx.lineTo(m.x + 13, m.y + 13);
    ctx.moveTo(m.x + 13, m.y - 13); ctx.lineTo(m.x - 13, m.y + 13);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(m.x, m.y, 20, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  for (const p of state.particles) {
    if (p.panel !== panel) continue;
    ctx.save(); ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.col;
    ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    if (p.star) {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? p.size : p.size * 0.45;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath(); ctx.fill();
    } else {
      ctx.beginPath(); ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  if (state.aim.active && state.aim.panel === panel && state.mode === 'playing') {
    const { x, y } = state.aim;
    ctx.save();
    ctx.strokeStyle = 'rgba(255,215,106,.98)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y, 22, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
      ctx.beginPath();
      ctx.moveTo(x + dx * 27, y + dy * 27);
      ctx.lineTo(x + dx * 38, y + dy * 38);
      ctx.stroke();
    }
    ctx.fillStyle = '#ffd76a';
    ctx.beginPath(); ctx.arc(x, y, 3.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}

function paint() {
  const lv = level();
  const altIds = new Set(lv.diffs.map((d) => d.id));
  lv.paint(ctxL, () => false, clock);
  lv.paint(ctxR, (id) => altIds.has(id), clock);
  drawMarkers(ctxL, 0);
  drawMarkers(ctxR, 1);
}

function burst(x, y) {
  const cols = ['#ffd76a', '#ff6b8a', '#7ee0c3', '#8ecbff', '#ffffff'];
  for (let panel = 0; panel < 2; panel++) {
    for (let i = 0; i < 22; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 46 + Math.random() * 130;
      state.particles.push({
        panel, x, y,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 56,
        life: 0.75 + Math.random() * 0.45,
        col: cols[i % cols.length],
        size: 4 + Math.random() * 6,
        rot: Math.random() * Math.PI,
        star: i % 3 === 0,
      });
    }
  }
}

// -------------------------------------------------------------- Game flow
function startLevel(idx, { keepScore = false } = {}) {
  state.level = idx;
  if (!keepScore) state.score = 0;
  state.scoreAtLevelStart = state.score;
  state.levelScore = 0;
  state.found = new Set();
  state.timeLeft = level().time;
  state.hintsLeft = level().hints;
  state.hintsUsed = 0;
  state.mistakes = 0;
  state.streak = 0;
  state.lastFindAt = -99;
  state.hintMark = null;
  state.wrongMarks = [];
  state.particles = [];
  state.mode = 'playing';
  lastTickSecond = -1;
  overlay.hidden = true;
  refreshHud();
  paint();
}

function starsFor() {
  if (state.mistakes <= 1 && state.hintsUsed === 0) return 3;
  if (state.mistakes <= 3 && state.hintsUsed <= 1) return 2;
  return 1;
}

function completeLevel() {
  const timeBonus = Math.round(state.timeLeft) * 10;
  const cleanBonus = state.mistakes === 0 ? 300 : 0;
  state.score += timeBonus + cleanBonus;
  state.levelScore += timeBonus + cleanBonus;
  const stars = starsFor();
  progress.stars[state.level] = Math.max(progress.stars[state.level] || 0, stars);
  progress.unlocked = Math.max(progress.unlocked, Math.min(LEVELS.length, state.level + 2));
  progress.best = Math.max(progress.best, state.score);
  saveProgress();
  const last = state.level === LEVELS.length - 1;
  state.mode = last ? 'finale' : 'complete';
  sfx.winSound();
  for (const d of level().diffs) burst(d.x, d.y);
  const starRow = '★★★'.slice(0, stars) +
    `<span class="dim">${'★★★'.slice(0, 3 - stars)}</span>`;
  card.innerHTML = `
    <div class="kicker">${last ? 'The atelier is complete' : 'Painting restored'}</div>
    <h2>${last ? '🏆 Grand Finale Cleared!' : `${level().name} — Solved!`}</h2>
    <div class="stars">${starRow}</div>
    <p>${last
      ? `All eight twin paintings match again — ${LEVELS.reduce((n, l) => n + l.diffs.length, 0)} shifts found in total.`
      : `Every shift spotted with ${fmtTime(state.timeLeft)} to spare.`}</p>
    <div class="score-lines">
      <div><span>Finds</span><strong>${(state.levelScore - timeBonus - cleanBonus).toLocaleString('en-US')}</strong></div>
      <div><span>Time bonus</span><strong>+${timeBonus.toLocaleString('en-US')}</strong></div>
      <div><span>${cleanBonus ? 'Flawless' : 'Mistakes'}</span><strong>${cleanBonus ? '+300' : state.mistakes}</strong></div>
      <div><span>Total score</span><strong>${state.score.toLocaleString('en-US')}</strong></div>
    </div>
    <div class="actions">
      ${last
        ? '<button class="btn big primary" id="ov-again">↻ Play the gallery again</button>'
        : '<button class="btn big primary" id="ov-next">Next painting →</button>'}
      <button class="btn big" id="ov-replay">↻ Replay</button>
      <button class="btn big" id="ov-menu">☰ Gallery</button>
    </div>`;
  overlay.hidden = false;
  wireOverlay();
  refreshHud();
}

function failLevel(reason) {
  state.mode = 'failed';
  sfx.loseSound();
  card.innerHTML = `
    <div class="kicker">The twin keeps its secrets</div>
    <h2>${reason === 'time' ? '⏳ Out of Time' : '✕ Too Many Mistakes'}</h2>
    <p>${remaining()} shift${remaining() === 1 ? '' : 's'} still hiding in
       <b>${level().name}</b> — they are ringed in rose behind this card.
       Take a look, then try again.</p>
    <div class="score-lines">
      <div><span>Found</span><strong>${state.found.size} / ${level().diffs.length}</strong></div>
      <div><span>Mistakes</span><strong>${state.mistakes}</strong></div>
      <div><span>Score</span><strong>${state.score.toLocaleString('en-US')}</strong></div>
    </div>
    <div class="actions">
      <button class="btn big primary" id="ov-retry">↻ Try again</button>
      <button class="btn big" id="ov-menu">☰ Gallery</button>
    </div>`;
  overlay.hidden = false;
  wireOverlay();
  refreshHud();
  paint();
}

function showMenu() {
  state.mode = 'menu';
  const totalDiffs = LEVELS.reduce((n, l) => n + l.diffs.length, 0);
  const tiles = LEVELS.map((lv, i) => {
    const locked = i + 1 > progress.unlocked && !SHOT;
    const stars = progress.stars[i] || 0;
    return `<button class="level-tile" data-level="${i}" ${locked ? 'disabled' : ''}
      style="--tile:${lv.accent}">
      <div class="num">PAINTING ${i + 1}${locked ? ' · 🔒' : ''}</div>
      <div class="name">${lv.name}</div>
      <div class="meta">${lv.diffs.length} shifts · ${fmtTime(lv.time)}</div>
      <div class="tile-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
    </button>`;
  }).join('');
  card.innerHTML = `
    <div class="kicker">A spot-the-difference gallery</div>
    <h2>🖼️ Twinlight Atelier</h2>
    <p>Eight pairs of twin paintings hang in the atelier — and in every pair,
       a few details have quietly shifted. Find all ${totalDiffs} before the
       clock runs out.</p>
    <ul class="howto">
      <li><b>Click</b> a difference in <b>either</b> painting to ring it.</li>
      <li>Fast consecutive finds build a <b>combo</b> worth bonus points.</li>
      <li>A wrong click costs <b>5 seconds</b>; six mistakes end the level.</li>
      <li><b>Hints</b> (−${HINT_COST}) ring one hiding shift. The <b>lens</b> (Z) magnifies.</li>
      <li>Keyboard: <b>arrows + Enter</b> to aim, <b>Tab</b> switches painting.</li>
    </ul>
    <div class="level-grid">${tiles}</div>
    <div class="actions">
      <button class="btn big primary" id="ov-play">▶ Start at Painting 1</button>
      ${progress.best ? `<span class="btn big" aria-hidden="true">Best score ${progress.best.toLocaleString('en-US')}</span>` : ''}
    </div>`;
  overlay.hidden = false;
  card.querySelectorAll('.level-tile').forEach((el) => {
    el.addEventListener('click', () => { sfx.clickSound(); startLevel(Number(el.dataset.level)); });
  });
  $('ov-play').addEventListener('click', () => { sfx.clickSound(); startLevel(0); });
  refreshHud();
}

function showPause() {
  if (state.mode !== 'playing') return;
  state.mode = 'paused';
  card.innerHTML = `
    <div class="kicker">Paused</div>
    <h2>☕ Take a Breath</h2>
    <p>${level().name} · ${remaining()} shift${remaining() === 1 ? '' : 's'} still hiding ·
       ${fmtTime(state.timeLeft)} left on the clock.</p>
    <div class="actions">
      <button class="btn big primary" id="ov-resume">▶ Keep hunting</button>
      <button class="btn big" id="ov-replay">↻ Restart</button>
      <button class="btn big" id="ov-menu">☰ Gallery</button>
    </div>`;
  overlay.hidden = false;
  wireOverlay();
  refreshHud();
}

function wireOverlay() {
  const on = (id, fn) => { const el = $(id); if (el) el.addEventListener('click', fn); };
  on('ov-next', () => { sfx.clickSound(); startLevel(state.level + 1, { keepScore: true }); });
  on('ov-again', () => { sfx.clickSound(); startLevel(0); });
  on('ov-replay', () => {
    sfx.clickSound();
    state.score = state.scoreAtLevelStart;
    startLevel(state.level, { keepScore: true });
  });
  on('ov-retry', () => {
    sfx.clickSound();
    state.score = state.scoreAtLevelStart;
    startLevel(state.level, { keepScore: true });
  });
  on('ov-resume', () => {
    sfx.clickSound();
    state.mode = 'playing';
    overlay.hidden = true;
    refreshHud();
  });
  on('ov-menu', () => { sfx.clickSound(); showMenu(); });
}

// ------------------------------------------------------------------ Input
function markAt(panel, x, y) {
  if (state.mode !== 'playing') return;
  const lv = level();
  let best = null, bestDist = Infinity;
  for (const d of lv.diffs) {
    if (state.found.has(d.id)) continue;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = d; bestDist = dist; }
  }
  if (best) {
    state.found.add(best.id);
    state.streak = clock - state.lastFindAt <= 8 ? state.streak + 1 : 1;
    state.lastFindAt = clock;
    const points = 200 + Math.min(state.streak - 1, 4) * 75;
    state.score += points;
    state.levelScore += points;
    if (state.hintMark && state.hintMark.diff.id === best.id) state.hintMark = null;
    burst(best.x, best.y);
    bumpVersus();
    sfx.foundSound(state.streak - 1);
    showToast(remaining() > 0
      ? `✦ Found ${best.label}  +${points}${state.streak >= 2 ? `  · combo ×${Math.min(state.streak, 5)}` : ''}`
      : `✦ Found ${best.label}  +${points}`);
    refreshHud();
    if (remaining() === 0) setTimeout(completeLevel, 650);
  } else {
    // Clicking an already-found ring is forgiven, not punished.
    const already = lv.diffs.some((d) =>
      state.found.has(d.id) && Math.hypot(x - d.x, y - d.y) <= d.r);
    if (already) { showToast('Already ringed — keep hunting!'); return; }
    state.mistakes++;
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - WRONG_TIME);
    state.score = Math.max(state.scoreAtLevelStart, state.score - 50);
    state.levelScore = Math.max(0, state.levelScore - 50);
    state.wrongMarks.push({ panel, x, y, until: clock + 0.9 });
    const shell = panel === 0 ? shellL : shellR;
    shell.classList.remove('shake'); void shell.offsetWidth; shell.classList.add('shake');
    sfx.wrongSound();
    showToast(`✕ Not there — −${WRONG_TIME}s`, true);
    refreshHud();
    if (state.mistakes >= MAX_MISTAKES) setTimeout(() => failLevel('mistakes'), 450);
    else if (state.timeLeft <= 0) setTimeout(() => failLevel('time'), 450);
  }
}

function useHint() {
  if (state.mode !== 'playing' || state.hintsLeft <= 0) return;
  const hiding = level().diffs.filter((d) => !state.found.has(d.id));
  if (!hiding.length) return;
  const pick = hiding[Math.floor(Math.random() * hiding.length)];
  state.hintsLeft--;
  state.hintsUsed++;
  state.score = Math.max(state.scoreAtLevelStart, state.score - HINT_COST);
  state.levelScore = Math.max(0, state.levelScore - HINT_COST);
  state.hintMark = { diff: pick, until: clock + 2.6 };
  sfx.hintSound();
  showToast(`✦ Hint: look for ${pick.label}  −${HINT_COST}`);
  refreshHud();
}

function canvasPoint(cv, ev) {
  const rect = cv.getBoundingClientRect();
  return {
    x: ((ev.clientX - rect.left) / rect.width) * W,
    y: ((ev.clientY - rect.top) / rect.height) * H,
  };
}

for (const [cv, panel] of [[cvL, 0], [cvR, 1]]) {
  cv.addEventListener('pointerdown', (ev) => {
    const p = canvasPoint(cv, ev);
    state.aim.panel = panel;
    markAt(panel, p.x, p.y);
  });
  cv.addEventListener('pointermove', (ev) => {
    if (!state.lens || state.mode !== 'playing') { lensCv.hidden = true; return; }
    const p = canvasPoint(cv, ev);
    const src = 96; // scene units shown across the lens (2x magnification)
    lensCtx.clearRect(0, 0, 190, 190);
    lensCtx.drawImage(cv, p.x - src / 2, p.y - src / 2, src, src, 0, 0, 190, 190);
    lensCtx.strokeStyle = 'rgba(255,215,106,.9)'; lensCtx.lineWidth = 2;
    lensCtx.beginPath();
    lensCtx.moveTo(95, 78); lensCtx.lineTo(95, 112);
    lensCtx.moveTo(78, 95); lensCtx.lineTo(112, 95);
    lensCtx.stroke();
    lensCv.style.left = `${ev.clientX - 95}px`;
    lensCv.style.top = `${ev.clientY - 95}px`;
    lensCv.hidden = false;
  });
  cv.addEventListener('pointerleave', () => { lensCv.hidden = true; });
}

$('btn-hint').addEventListener('click', useHint);
$('btn-lens').addEventListener('click', () => {
  state.lens = !state.lens;
  if (!state.lens) lensCv.hidden = true;
  sfx.clickSound(); refreshHud();
});
$('btn-pause').addEventListener('click', () => {
  if (state.mode === 'playing') showPause();
  else if (state.mode === 'paused') {
    state.mode = 'playing'; overlay.hidden = true; refreshHud();
  }
});
$('btn-restart').addEventListener('click', () => {
  sfx.clickSound();
  state.score = state.scoreAtLevelStart;
  startLevel(state.level, { keepScore: true });
});
$('btn-sound').addEventListener('click', () => {
  sfx.setMuted(!sfx.isMuted());
  if (!sfx.isMuted()) sfx.clickSound();
  refreshHud();
});
$('btn-menu').addEventListener('click', () => { sfx.clickSound(); showMenu(); });

document.addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  if (k === 'tab') {
    ev.preventDefault();
    state.aim.panel = 1 - state.aim.panel;
    state.aim.active = true;
    refreshHud();
    return;
  }
  if (k.startsWith('arrow')) {
    ev.preventDefault();
    state.aim.active = true;
    const step = ev.shiftKey ? 3 : 15;
    if (k === 'arrowleft') state.aim.x -= step;
    if (k === 'arrowright') state.aim.x += step;
    if (k === 'arrowup') state.aim.y -= step;
    if (k === 'arrowdown') state.aim.y += step;
    state.aim.x = Math.max(8, Math.min(W - 8, state.aim.x));
    state.aim.y = Math.max(8, Math.min(H - 8, state.aim.y));
    refreshHud();
    return;
  }
  if (k === 'enter' || k === ' ') {
    if (state.mode === 'playing' && state.aim.active) {
      ev.preventDefault();
      markAt(state.aim.panel, state.aim.x, state.aim.y);
    }
    return;
  }
  if (k === 'h') useHint();
  else if (k === 'z') $('btn-lens').click();
  else if (k === 'm') $('btn-sound').click();
  else if (k === 'r' && state.mode !== 'menu') $('btn-restart').click();
  else if (k === 'p') $('btn-pause').click();
  else if (k === 'escape') {
    if (state.mode === 'playing') showPause();
    else if (state.mode === 'paused') { state.mode = 'playing'; overlay.hidden = true; refreshHud(); }
  }
});

// ------------------------------------------------------------------- Loop
let prevNow = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - prevNow) / 1000);
  prevNow = now;
  if (!SHOT) clock += dt;
  if (state.mode === 'playing' && !SHOT) {
    state.timeLeft -= dt;
    const sec = Math.ceil(state.timeLeft);
    if (sec !== lastTickSecond) {
      lastTickSecond = sec;
      if (sec <= 10 && sec > 0) sfx.tickSound();
      refreshHud();
    } else if (state.timeLeft <= 15) {
      refreshHud();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      refreshHud();
      failLevel('time');
    }
  }
  for (const p of state.particles) {
    p.x += p.vx * dt; p.y += p.vy * dt;
    p.vy += 190 * dt; p.vx *= 0.985;
    p.rot += dt * 4; p.life -= dt * 0.95;
  }
  state.particles = state.particles.filter((p) => p.life > 0);
  state.wrongMarks = state.wrongMarks.filter((m) => clock <= m.until);
  if (toast.classList.contains('show') && clock > state.toastUntil) {
    toast.className = '';
  }
  paint();
  requestAnimationFrame(frame);
}

// -------------------------------------------------------------------- Boot
if (SHOT) {
  clock = 2.4; // one fixed ambient instant: screenshots are reproducible
  const idx = Math.max(0, Math.min(LEVELS.length - 1, Number(params.get('level') || 1) - 1));
  startLevel(idx);
  const preFound = Math.max(0, Math.min(level().diffs.length - 1, Number(params.get('found') || 0)));
  for (let i = 0; i < preFound; i++) state.found.add(level().diffs[i].id);
  state.score = Number(params.get('score') || preFound * 275);
  state.levelScore = state.score;
  state.scoreAtLevelStart = 0;
  state.streak = preFound >= 2 ? 3 : 0;
  if (params.get('time')) state.timeLeft = Number(params.get('time'));
  if (params.get('mistakes')) state.mistakes = Number(params.get('mistakes'));
  if (SHOT === 'menu') showMenu();
  else if (SHOT === 'win') {
    for (const d of level().diffs) state.found.add(d.id);
    completeLevel();
  } else if (SHOT === 'fail') failLevel('time');
  refreshHud();
  paint();
} else {
  startLevel(0);
  showMenu();
}
requestAnimationFrame(frame);
