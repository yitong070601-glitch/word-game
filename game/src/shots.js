// Screenshot presets (?shot=...&seed=...). Each drives the REAL game code paths —
// startGame, submitWord, endGame — so every screenshot is a genuine render of
// the app, not a mock. Used by shots.json and by the Playwright verifier.
import { startGame, playSeededWord, endGame } from './game.js';

export function applyShot(g, shot) {
  if (shot === 'start') {
    g.screen = 'title';
    return 'title';
  }
  if (shot === 'play') {
    startGame(g);
    return 'play';
  }
  if (shot === 'mid') {
    startGame(g);
    // Play three real words through the real submit path.
    for (let i = 0; i < 3; i++) playSeededWord(g);
    g.timeLeft = 62;
    g.combo = 3;
    g.comboExpiresAt = g.now() + 4000;
    return 'mid';
  }
  if (shot === 'end') {
    startGame(g);
    for (let i = 0; i < 12; i++) playSeededWord(g);
    g.timeLeft = 0;
    endGame(g);
    return 'end';
  }
  return null;
}
