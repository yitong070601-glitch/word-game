// Word Cascade — wiring: input (click + drag), timer loop, sound blips, screens.
import { createGame, startGame, toggleSelect, clearSelection, submitWord, useHint, shuffleBoard, tick, endGame, canSelect } from './game.js';
import { buildDom, render } from './render.js';
import { applyShot } from './shots.js';
import { hashSeed } from './random.js';

const params = new URLSearchParams(location.search);
const seedParam = params.get('seed');
const seed = seedParam ? (Number(seedParam) || hashSeed(seedParam)) : ((Math.random() * 0xffffffff) >>> 0);

const g = createGame(seed);
window.__wordCascade = { game: g, version: 1 }; // debug hook for the verifier

let muted = false;
let audioCtx = null;
function blip(freq, dur = 0.09, type = 'sine', gain = 0.05) {
  if (muted) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') void audioCtx.resume();
    const o = audioCtx.createOscillator();
    const amp = audioCtx.createGain();
    o.type = type; o.frequency.value = freq;
    amp.gain.setValueAtTime(gain, audioCtx.currentTime);
    amp.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    o.connect(amp).connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + dur);
  } catch { /* sound is decoration; never break the game */ }
}

const statusEl = document.getElementById('status');
function announce(text) { if (statusEl) statusEl.textContent = text; }

function refresh() {
  render(g);
  announce(g.screen === 'play'
    ? `Score ${g.score}. ${g.timeLeft} seconds left. ${g.message}`
    : g.message);
}

// ---- timer loop (1s tick + 100ms refresh for the combo bar) ----
setInterval(() => { if (g.screen === 'play' && !g.over) { tick(g); refresh(); } }, 1000);
setInterval(() => { if (g.screen === 'play' && !g.over) render(g); }, 120);

// ---- input: click to select, drag across tiles, keyboard shortcuts ----
const gridEl = document.getElementById('grid');
let dragging = false;
let dragMoved = false;

function tileFromEvent(e) {
  const t = e.target.closest('.tile');
  return t ? Number(t.dataset.i) : -1;
}
function selectTile(i, viaDrag) {
  if (i < 0) return;
  if (g.selection.includes(i)) {
    // Clicking the last tile again unselects it (click only, not drag).
    if (!viaDrag) toggleSelect(g, i);
    return;
  }
  if (toggleSelect(g, i)) { blip(520, 0.04, 'sine', 0.03); refresh(); }
}

gridEl.addEventListener('pointerdown', (e) => {
  if (g.screen !== 'play') return;
  const i = tileFromEvent(e);
  if (i < 0) return;
  e.preventDefault();
  dragging = true; dragMoved = false;
  // Clicking a tile far from the current word starts a fresh word; clicking a
  // neighbour extends it (toggleSelect trims when clicking back along the word).
  if (g.selection.length > 0 && !g.selection.includes(i) && !canSelect(g, i)) clearSelection(g);
  selectTile(i, false);
});
gridEl.addEventListener('pointerover', (e) => {
  if (!dragging || g.screen !== 'play') return;
  const i = tileFromEvent(e);
  if (i < 0 || g.selection.includes(i)) return;
  if (toggleSelect(g, i)) { dragMoved = true; blip(560 + g.selection.length * 30, 0.04, 'sine', 0.03); refresh(); }
});
window.addEventListener('pointerup', () => { dragging = false; });

function doSubmit() {
  if (g.screen !== 'play' || g.selection.length < 3) return;
  const r = submitWord(g);
  if (r.ok) { blip(660, 0.1, 'sine', 0.06); setTimeout(() => blip(880, 0.12, 'sine', 0.06), 90); }
  else blip(180, 0.15, 'square', 0.04);
  refresh();
}

document.getElementById('btn-submit').addEventListener('click', doSubmit);
document.getElementById('btn-clear').addEventListener('click', () => { clearSelection(g); refresh(); });
document.getElementById('btn-hint').addEventListener('click', () => { if (useHint(g)) blip(740, 0.1); refresh(); });
document.getElementById('btn-shuffle').addEventListener('click', () => { if (shuffleBoard(g)) blip(440, 0.08); refresh(); });
document.getElementById('btn-mute').addEventListener('click', (e) => {
  muted = !muted;
  e.currentTarget.textContent = muted ? '🔇 SOUND OFF' : '🔊 SOUND ON';
});

document.getElementById('btn-start').addEventListener('click', () => {
  startGame(g); blip(523, 0.1); setTimeout(() => blip(784, 0.12), 100); refresh();
});
document.getElementById('btn-how').addEventListener('click', () => {
  document.getElementById('howto').classList.toggle('hidden');
});
document.getElementById('btn-again').addEventListener('click', () => {
  startGame(g); refresh();
});
document.getElementById('btn-menu').addEventListener('click', () => {
  g.screen = 'title'; refresh();
});
document.getElementById('btn-quit').addEventListener('click', () => { endGame(g); refresh(); });

window.addEventListener('keydown', (e) => {
  if (g.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); document.getElementById('btn-start').click(); return; }
  if (g.screen === 'results' && (e.key === 'r' || e.key === 'R' || e.key === 'Enter')) { document.getElementById('btn-again').click(); return; }
  if (g.screen !== 'play') return;
  if (e.key === 'Enter') { e.preventDefault(); doSubmit(); }
  else if (e.key === 'Escape' || e.key === 'Backspace') { e.preventDefault(); clearSelection(g); refresh(); }
  else if (e.key === 'h' || e.key === 'H') { if (useHint(g)) blip(740, 0.1); refresh(); }
  else if (e.key === 's' || e.key === 'S') { if (shuffleBoard(g)) blip(440, 0.08); refresh(); }
});

// ---- boot ----
buildDom();
const shot = params.get('shot');
if (shot) {
  applyShot(g, shot);
  // Mid/end presets should show a lively board, not the title.
} else {
  g.screen = 'title';
}
refresh();
