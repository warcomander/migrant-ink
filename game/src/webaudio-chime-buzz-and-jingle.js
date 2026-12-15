// Procedural WebAudio: chime on a find, buzz on a wrong click, a soft
// wing-flutter when a difference migrates, jingle on case complete.
let ac = null;
export function ensureAudio() {
  if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { ac = null; } }
  if (ac && ac.state === 'suspended') ac.resume();
  return ac;
}
function tone(freq, dur, type, gain, when = 0, slide = 0) {
  if (!ac) return;
  const t0 = ac.currentTime + when;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (slide) o.frequency.exponentialRampToValueAtTime(slide, t0 + dur);
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + dur + 0.02);
}
export const sfx = {
  find(combo) { tone(660 + combo * 90, 0.16, 'sine', 0.16); tone(990 + combo * 90, 0.22, 'sine', 0.12, 0.07); },
  wrong() { tone(180, 0.22, 'sawtooth', 0.1, 0, 110); },
  migrate() { tone(1200, 0.3, 'triangle', 0.08, 0, 500); tone(1500, 0.24, 'triangle', 0.06, 0.08, 700); },
  hint() { tone(880, 0.3, 'sine', 0.1, 0, 1320); },
  bank() { tone(523, 0.14, 'triangle', 0.14); tone(659, 0.14, 'triangle', 0.14, 0.09); tone(784, 0.24, 'triangle', 0.14, 0.18); },
  complete() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.3, 'triangle', 0.15, i * 0.13)); },
  click() { tone(440, 0.06, 'sine', 0.06); },
};
