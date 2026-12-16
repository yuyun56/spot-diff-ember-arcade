// Twinlight Atelier — tiny WebAudio synth. No audio files: every sound is
// an oscillator envelope, created lazily on the first user gesture.

let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, { type = 'sine', gain = 0.16, delay = 0, slide = null } = {}) {
  if (muted) return;
  const ac = ensure();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slide) osc.frequency.exponentialRampToValueAtTime(slide, t0 + dur);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

// A found difference: a bright chime that climbs with the combo streak.
export function foundSound(streak) {
  const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
  const base = scale[Math.min(streak, scale.length - 1)];
  tone(base, 0.34, { type: 'triangle', gain: 0.2 });
  tone(base * 2, 0.22, { gain: 0.07, delay: 0.02 });
  tone(base * 1.5, 0.3, { type: 'triangle', gain: 0.1, delay: 0.07 });
}

export function wrongSound() {
  tone(196, 0.24, { type: 'sawtooth', gain: 0.07, slide: 147 });
  tone(147, 0.28, { type: 'triangle', gain: 0.12, delay: 0.03 });
}

export function hintSound() {
  tone(1046.5, 0.4, { gain: 0.1, slide: 1568 });
  tone(1568, 0.34, { gain: 0.07, delay: 0.12 });
}

export function clickSound() {
  tone(740, 0.08, { type: 'triangle', gain: 0.09 });
}

export function tickSound() {
  tone(1174.66, 0.07, { gain: 0.06 });
}

export function winSound() {
  [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.51].forEach((f, i) => {
    tone(f, 0.42, { type: 'triangle', gain: 0.16, delay: i * 0.13 });
  });
  tone(261.63, 1.1, { gain: 0.08, delay: 0.1 });
  tone(392, 1.1, { gain: 0.06, delay: 0.1 });
}

export function loseSound() {
  [392, 349.23, 311.13, 261.63].forEach((f, i) => {
    tone(f, 0.4, { type: 'triangle', gain: 0.14, delay: i * 0.18 });
  });
}
