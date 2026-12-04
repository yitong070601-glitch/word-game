// DOM rendering for Word Cascade. Re-renders from game state; no canvas, so the
// text stays crisp in screenshots and the game is readable at a glance.
import { SIZE } from './board.js';
import { LETTER_VALUES } from './words.js';
import { levelTarget, accuracy, comboRemaining } from './game.js';

function el(id) { return document.getElementById(id); }
function fmtTime(s) {
  const m = Math.floor(s / 60), r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

export function buildDom() {
  const grid = el('grid');
  grid.innerHTML = '';
  for (let i = 0; i < SIZE * SIZE; i++) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tile';
    b.dataset.i = String(i);
    b.setAttribute('aria-label', `tile ${i + 1}`);
    grid.appendChild(b);
  }
}

export function render(g) {
  // Screens
  el('screen-title').classList.toggle('hidden', g.screen !== 'title');
  el('screen-play').classList.toggle('hidden', g.screen !== 'play');
  el('screen-results').classList.toggle('hidden', g.screen !== 'results');

  if (g.screen === 'play') renderPlay(g);
  if (g.screen === 'results') renderResults(g);
}

function renderPlay(g) {
  // HUD
  el('hud-score').textContent = String(g.score);
  el('hud-time').textContent = fmtTime(g.timeLeft);
  el('hud-time').classList.toggle('urgent', g.timeLeft <= 15);
  el('hud-level').textContent = `LEVEL ${g.level}`;
  el('hud-target').textContent = `${g.levelScore} / ${levelTarget(g.level)} pts`;
  const pct = Math.min(100, Math.round((g.levelScore / levelTarget(g.level)) * 100));
  el('target-fill').style.width = `${pct}%`;

  // Combo meter
  const comboEl = el('hud-combo');
  if (g.combo > 1) {
    comboEl.querySelector('.val').textContent = `COMBO ×${g.combo}`;
    comboEl.classList.remove('hidden');
    const remain = comboRemaining(g);
    el('combo-fill').style.width = `${Math.min(100, (remain / 6000) * 100)}%`;
  } else {
    comboEl.classList.add('hidden');
  }
  el('gold-banner').classList.toggle('hidden', !(g.goldRush && g.now() < g.goldRushUntil));

  // Tiles
  const tiles = el('grid').children;
  for (let i = 0; i < g.grid.length; i++) {
    const t = tiles[i];
    const letter = (g.grid[i] || '?').toUpperCase();
    t.textContent = letter;
    t.dataset.letter = letter;
    t.classList.toggle('sel', g.selection.includes(i));
    t.classList.toggle('sel-last', g.selection[g.selection.length - 1] === i);
    t.classList.toggle('gold', g.gold.has(i));
    t.classList.toggle('hint', g.hintPath.includes(i));
    const order = g.selection.indexOf(i);
    t.querySelector('.ord')?.remove();
    if (order !== -1) {
      const o = document.createElement('span');
      o.className = 'ord';
      o.textContent = String(order + 1);
      t.appendChild(o);
    }
    const val = LETTER_VALUES[g.grid[i]] || 1;
    t.setAttribute('aria-label', `tile ${letter}, ${val} point${val > 1 ? 's' : ''}`);
  }

  // Current word + message
  const word = g.selection.map((i) => g.grid[i]).join('').toUpperCase();
  el('current-word').textContent = word || '—';
  el('current-word').classList.toggle('empty', !word);
  const submit = el('btn-submit');
  submit.disabled = word.length < 3;
  submit.textContent = word.length >= 3 ? `SUBMIT “${word}”` : 'SUBMIT';
  const msg = el('message');
  msg.textContent = g.message;
  msg.className = `message ${g.messageKind}`;

  // Words found
  const list = el('words-list');
  list.innerHTML = '';
  if (g.wordsFound.length === 0) {
    const li = document.createElement('li');
    li.className = 'muted';
    li.textContent = 'No words yet — drag across neighbours to spell one.';
    list.appendChild(li);
  } else {
    for (const w of g.wordsFound.slice(0, 8)) {
      const li = document.createElement('li');
      li.innerHTML = `<b>${w.word.toUpperCase()}</b><span>${w.points} pts${w.combo > 1 ? ` ×${w.combo}` : ''}</span>`;
      list.appendChild(li);
    }
  }
  el('words-count').textContent = `${g.wordsFound.length} word${g.wordsFound.length === 1 ? '' : 's'}`;

  // Hint / shuffle cooldown labels
  const now = g.now();
  el('btn-hint').textContent = now < g.hintCooldownUntil
    ? `HINT… ${Math.ceil((g.hintCooldownUntil - now) / 1000)}s` : '💡 HINT (−10)';
  el('btn-shuffle').textContent = now < g.shuffleCooldownUntil
    ? `SHUFFLE… ${Math.ceil((g.shuffleCooldownUntil - now) / 1000)}s` : '🔀 SHUFFLE';
}

function renderResults(g) {
  el('res-score').textContent = String(g.score);
  el('res-level').textContent = String(g.level);
  el('res-words').textContent = String(g.wordsFound.length);
  el('res-accuracy').textContent = `${accuracy(g)}%`;
  el('res-best').textContent = g.bestWord ? `${g.bestWord.word.toUpperCase()} (+${g.bestWord.points})` : '—';
  el('res-longest').textContent = g.longestWord ? g.longestWord.word.toUpperCase() : '—';
  const verdict = el('res-verdict');
  if (g.score >= 600) verdict.textContent = '🏆 Word master! The cascade bows to you.';
  else if (g.score >= 350) verdict.textContent = '🌟 Brilliant — a true wordsmith.';
  else if (g.score >= 150) verdict.textContent = '👏 Solid run! One more cascade?';
  else verdict.textContent = '🌱 Warm-up done — the letters are waiting.';
  const list = el('res-list');
  list.innerHTML = '';
  if (g.wordsFound.length === 0) {
    const li = document.createElement('li');
    li.className = 'muted';
    li.textContent = 'No words this time — press PLAY AGAIN and chase the combo.';
    list.appendChild(li);
  } else {
    for (const w of g.wordsFound.slice(0, 12)) {
      const li = document.createElement('li');
      li.innerHTML = `<b>${w.word.toUpperCase()}</b><span>${w.points} pts</span>`;
      list.appendChild(li);
    }
  }
}
