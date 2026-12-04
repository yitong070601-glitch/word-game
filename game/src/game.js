// Game state: screens, timer, scoring, combos, levels, gold rush.
// Pure logic — rendering lives in render.js, DOM events in main.js.
import { buildBoard, cascade, findWordOnBoard, findPath, SIZE, idx } from './board.js';
import { isWord, wordScore, LETTER_VALUES } from './words.js';
import { mulberry32 } from './random.js';

export const ROUND_SECONDS = 120;
export const COMBO_WINDOW_MS = 6000;
export const LEVEL_TARGETS = [150, 350, 600, 900, 1250, 1650, 2100];
export const GOLD_EVERY = 5; // every 5th accepted word triggers a Gold Rush

export function levelTarget(level) {
  if (level <= LEVEL_TARGETS.length) return LEVEL_TARGETS[level - 1];
  return LEVEL_TARGETS[LEVEL_TARGETS.length - 1] + (level - LEVEL_TARGETS.length) * 500;
}

export function createGame(seed) {
  const rng = mulberry32(seed);
  return {
    seed,
    rng,
    screen: 'title', // title | play | results
    grid: [],
    gold: new Set(), // indices of gold (double-value) tiles
    seeded: [],
    selection: [], // indices in order
    score: 0,
    level: 1,
    levelScore: 0, // points earned toward current level target
    timeLeft: ROUND_SECONDS,
    combo: 0,
    comboExpiresAt: 0,
    wordsFound: [], // {word, points, combo}
    foundSet: new Set(),
    bestWord: null, // {word, points}
    longestWord: null,
    accepted: 0,
    rejected: 0,
    goldRush: false,
    goldRushUntil: 0,
    message: '',
    messageKind: '',
    hintCooldownUntil: 0,
    shuffleCooldownUntil: 0,
    hintPath: [],
    lastTick: 0,
    timerId: 0,
    over: false,
    now: () => Date.now(),
  };
}

export function startGame(g) {
  const b = buildBoard(g.rng, g.level);
  g.grid = b.grid;
  g.seeded = b.seeded;
  g.gold = new Set();
  g.selection = [];
  g.score = 0;
  g.level = 1;
  g.levelScore = 0;
  g.timeLeft = ROUND_SECONDS;
  g.combo = 0;
  g.comboExpiresAt = 0;
  g.wordsFound = [];
  g.foundSet = new Set();
  g.bestWord = null;
  g.longestWord = null;
  g.accepted = 0;
  g.rejected = 0;
  g.goldRush = false;
  g.hintPath = [];
  g.screen = 'play';
  g.over = false;
  setMessage(g, 'Find words — 3 letters or more!', 'info');
}

export function newLevelBoard(g) {
  const b = buildBoard(g.rng, g.level);
  g.grid = b.grid;
  g.seeded = b.seeded;
  g.gold = new Set();
  g.selection = [];
  g.hintPath = [];
}

export function selectedWord(g) {
  return g.selection.map((i) => g.grid[i]).join('').toLowerCase();
}

export function canSelect(g, i) {
  if (g.screen !== 'play' || g.over) return false;
  if (g.selection.includes(i)) return false;
  if (g.selection.length === 0) return true;
  const last = g.selection[g.selection.length - 1];
  const dr = Math.abs(Math.floor(i / SIZE) - Math.floor(last / SIZE));
  const dc = Math.abs((i % SIZE) - (last % SIZE));
  return dr <= 1 && dc <= 1;
}

export function toggleSelect(g, i) {
  // Clicking the last selected tile unselects it; clicking an earlier one trims back.
  const pos = g.selection.indexOf(i);
  if (pos !== -1) {
    g.selection = g.selection.slice(0, pos);
    return true;
  }
  if (!canSelect(g, i)) return false;
  g.selection.push(i);
  return true;
}

export function clearSelection(g) { g.selection = []; }

export function setMessage(g, text, kind = 'info') {
  g.message = text;
  g.messageKind = kind;
}

function goldBonus(g, path) {
  return path.filter((i) => g.gold.has(i)).length;
}

// Submit the current selection. Returns {ok, word, points, reason}.
export function submitWord(g) {
  const word = selectedWord(g);
  const path = g.selection.slice();
  clearSelection(g);
  if (word.length < 3) {
    g.rejected++;
    setMessage(g, `"${word.toUpperCase()}" is too short — words need 3+ letters.`, 'bad');
    return { ok: false, word, points: 0, reason: 'short' };
  }
  if (!isWord(word)) {
    g.rejected++;
    setMessage(g, `"${word.toUpperCase()}" isn't in the dictionary.`, 'bad');
    return { ok: false, word, points: 0, reason: 'not-word' };
  }
  if (g.foundSet.has(word)) {
    g.rejected++;
    setMessage(g, `You already found "${word.toUpperCase()}".`, 'bad');
    return { ok: false, word, points: 0, reason: 'repeat' };
  }

  const now = g.now();
  const chained = now <= g.comboExpiresAt && g.combo > 0;
  g.combo = chained ? Math.min(g.combo + 1, 5) : 1;
  g.comboExpiresAt = now + COMBO_WINDOW_MS;

  let points = wordScore(word);
  const lenBonus = word.length >= 6 ? 2 : word.length >= 5 ? 1.5 : 1;
  points = Math.round(points * lenBonus);
  const goldCount = goldBonus(g, path);
  if (goldCount > 0) points *= 2;
  points *= g.combo;

  g.foundSet.add(word);
  g.wordsFound.unshift({ word, points, combo: g.combo });
  g.accepted++;
  g.score += points;
  g.levelScore += points;
  if (!g.bestWord || points > g.bestWord.points) g.bestWord = { word, points };
  if (!g.longestWord || word.length > g.longestWord.word.length) g.longestWord = { word, points };

  // The twist: the word's tiles pop and fresh letters cascade down.
  const rush = g.accepted % GOLD_EVERY === 0;
  const newGold = rush ? 3 : 0;
  g.grid = cascade(g.grid, path, g.rng, newGold);
  // Mark gold tiles: the new rare letters that rained in during a rush.
  if (rush) {
    const rare = ['j', 'q', 'x', 'z', 'k'];
    const fresh = [];
    g.grid.forEach((ch, i) => { if (rare.includes(ch)) fresh.push(i); });
    // Gold = the topmost rare letters (the ones that just rained in).
    fresh.slice(0, 3).forEach((i) => g.gold.add(i));
    g.goldRush = true;
    g.goldRushUntil = now + 10000;
  } else {
    g.goldRush = false;
  }
  // Remove gold flags for tiles that no longer hold rare letters.
  for (const i of [...g.gold]) {
    if (!['j', 'q', 'x', 'z', 'k'].includes(g.grid[i])) g.gold.delete(i);
  }

  let msg = `+${points} — "${word.toUpperCase()}"${g.combo > 1 ? ` ×${g.combo} COMBO!` : ''}`;
  if (goldCount > 0) msg += ' GOLD ×2!';
  if (rush) msg += ' GOLD RUSH — rare letters rain in!';
  setMessage(g, msg, 'good');

  // Level up?
  if (g.levelScore >= levelTarget(g.level)) {
    g.level++;
    g.levelScore = 0;
    g.timeLeft += 25;
    newLevelBoard(g);
    setMessage(g, `LEVEL ${g.level}! +25s and a fresh board. Target: ${levelTarget(g.level)} pts.`, 'good');
  }
  return { ok: true, word, points, reason: '' };
}

export function useHint(g) {
  const now = g.now();
  if (now < g.hintCooldownUntil) {
    setMessage(g, `Hint recharging — ${Math.ceil((g.hintCooldownUntil - now) / 1000)}s.`, 'info');
    return null;
  }
  const found = findWordOnBoard(g.grid, g.rng);
  if (!found) {
    shuffleBoard(g, true);
    setMessage(g, 'No word on this board — shuffled free!', 'info');
    return null;
  }
  g.hintPath = found.path;
  g.hintCooldownUntil = now + 8000;
  g.score = Math.max(0, g.score - 10);
  setMessage(g, `Hint: a ${found.word.length}-letter word is glowing (−10 pts).`, 'info');
  return found;
}

export function shuffleBoard(g, free = false) {
  const now = g.now();
  if (!free && now < g.shuffleCooldownUntil) {
    setMessage(g, `Shuffle recharging — ${Math.ceil((g.shuffleCooldownUntil - now) / 1000)}s.`, 'info');
    return false;
  }
  const letters = g.grid.slice();
  // Fisher-Yates with the game rng; keep gold flags on letters that stay rare.
  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(g.rng() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]];
  }
  g.grid = letters;
  const newGold = new Set();
  g.grid.forEach((ch, i) => { if (['j', 'q', 'x', 'z', 'k'].includes(ch) && g.gold.size) newGold.add(i); });
  g.gold = newGold;
  g.selection = [];
  g.hintPath = [];
  if (!free) g.shuffleCooldownUntil = now + 5000;
  if (!free) setMessage(g, 'Board shuffled.', 'info');
  return true;
}

export function tick(g) {
  if (g.screen !== 'play' || g.over) return;
  g.timeLeft = Math.max(0, g.timeLeft - 1);
  if (g.timeLeft <= 0) endGame(g);
}

export function endGame(g) {
  g.over = true;
  g.screen = 'results';
  g.selection = [];
  g.hintPath = [];
}

export function accuracy(g) {
  const total = g.accepted + g.rejected;
  return total === 0 ? 100 : Math.round((g.accepted / total) * 100);
}

export function comboRemaining(g) {
  if (g.combo === 0) return 0;
  return Math.max(0, g.comboExpiresAt - g.now());
}

// Test/shot helper: play a real word from the current board through submitWord.
// Tries every seeded word, then any word findable on the live board.
export function playSeededWord(g) {
  for (const s of g.seeded) {
    if (g.foundSet.has(s.word)) continue;
    const path = findPath(g.grid, s.word);
    if (!path) continue;
    g.selection = path.slice();
    return submitWord(g);
  }
  return playAnyWord(g);
}

export function playAnyWord(g) {
  for (let attempt = 0; attempt < 8; attempt++) {
    const found = findWordOnBoard(g.grid, g.rng);
    if (!found) return null;
    if (g.foundSet.has(found.word)) continue;
    g.selection = found.path.slice();
    return submitWord(g);
  }
  return null;
}
