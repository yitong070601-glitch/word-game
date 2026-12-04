// Board: a 5x5 grid of letter tiles. Generation seeds real words onto the board
// along adjacent-cell walks, so every board always has playable words, then fills
// the rest with frequency-weighted random letters.
import { WORDS, LETTER_BAG } from './words.js';
import { pick, shuffleInPlace } from './random.js';

export const SIZE = 5;
export const DIRS = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];

export function idx(r, c) { return r * SIZE + c; }
export function row(i) { return Math.floor(i / SIZE); }
export function col(i) { return i % SIZE; }
export function adjacent(a, b) {
  return Math.abs(row(a) - row(b)) <= 1 && Math.abs(col(a) - col(b)) <= 1 && a !== b;
}

// All words of length 3-6 that fit on a board (used for seeding + hints).
const SEED_WORDS = [...WORDS].filter((w) => w.length >= 3 && w.length <= 6);
const RARE = ['j', 'q', 'x', 'z', 'k'];

export function randomLetter(rng, rareBoost = 0) {
  if (rareBoost > 0 && rng() < rareBoost) return pick(rng, RARE);
  return LETTER_BAG[Math.floor(rng() * LETTER_BAG.length)];
}

// Try to lay `word` on the grid as an adjacent walk. Returns cell indices or null.
export function placeWord(grid, word, rng) {
  const letters = word.split('');
  for (let attempt = 0; attempt < 60; attempt++) {
    const start = Math.floor(rng() * SIZE * SIZE);
    const path = [start];
    const used = new Set([start]);
    let ok = true;
    for (let k = 1; k < letters.length; k++) {
      const cur = path[path.length - 1];
      const options = [];
      for (const [dr, dc] of DIRS) {
        const r = row(cur) + dr, c = col(cur) + dc;
        if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) continue;
        const ni = idx(r, c);
        if (used.has(ni)) continue;
        // A cell is usable if empty or already holding the letter we need.
        if (grid[ni] === '' || grid[ni] === letters[k]) options.push(ni);
      }
      if (!options.length) { ok = false; break; }
      const next = pick(rng, options);
      path.push(next); used.add(next);
    }
    if (!ok) continue;
    // First letter must also fit its cell.
    if (grid[path[0]] !== '' && grid[path[0]] !== letters[0]) continue;
    // Commit.
    for (let k = 0; k < letters.length; k++) grid[path[k]] = letters[k];
    return path;
  }
  return null;
}

// Build a fresh board. Returns { grid: string[25], seeded: [{word, path}] }.
export function buildBoard(rng, level = 1) {
  const grid = Array(SIZE * SIZE).fill('');
  const words = shuffleInPlace(rng, SEED_WORDS.slice());
  const seeded = [];
  const want = 7 + Math.min(level, 3);
  for (const w of words) {
    if (seeded.length >= want) break;
    // Prefer mid-length words; level 1 leans shorter.
    if (level === 1 && w.length > 5) continue;
    const path = placeWord(grid, w, rng);
    if (path) seeded.push({ word: w, path });
  }
  const rareBoost = Math.min(0.02 + level * 0.015, 0.08);
  for (let i = 0; i < grid.length; i++) {
    if (grid[i] === '') grid[i] = randomLetter(rng, rareBoost);
  }
  return { grid, seeded };
}

// Find a word that exists on the current grid (for hints). Searches seeded words
// first, then the whole list. Returns {word, path} or null.
export function findWordOnBoard(grid, rng) {
  const words = shuffleInPlace(rng, SEED_WORDS.slice());
  for (const w of words) {
    const path = findPath(grid, w);
    if (path) return { word: w, path };
  }
  return null;
}

// Depth-first search for `word` as an adjacent path on the grid.
export function findPath(grid, word) {
  const letters = word.split('');
  const dfs = (pos, k, used, path) => {
    if (grid[pos] !== letters[k]) return null;
    path.push(pos); used.add(pos);
    if (k === letters.length - 1) return path.slice();
    for (const [dr, dc] of DIRS) {
      const r = row(pos) + dr, c = col(pos) + dc;
      if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) continue;
      const ni = idx(r, c);
      if (used.has(ni)) continue;
      const found = dfs(ni, k + 1, used, path);
      if (found) return found;
    }
    path.pop(); used.delete(pos);
    return null;
  };
  for (let i = 0; i < grid.length; i++) {
    const found = dfs(i, 0, new Set(), []);
    if (found) return found;
  }
  return null;
}

// Gravity: remove the cells in `cells`, drop tiles above down, rain new letters
// in from the top. Returns the new grid. `gold` makes some new tiles gold.
export function cascade(grid, cells, rng, gold = 0) {
  const removed = new Set(cells);
  const next = grid.slice();
  for (let c = 0; c < SIZE; c++) {
    const kept = [];
    for (let r = SIZE - 1; r >= 0; r--) {
      if (!removed.has(idx(r, c))) kept.push(next[idx(r, c)]);
    }
    let r = SIZE - 1;
    for (const letter of kept) { next[idx(r, c)] = letter; r--; }
    while (r >= 0) {
      let letter;
      if (gold > 0) { letter = pick(rng, RARE); gold--; }
      else letter = randomLetter(rng, 0.03);
      next[idx(r, c)] = letter; r--;
    }
  }
  return next;
}
