// Plays every Tower of Hanoi level in Playwright WebKit (iPhone 13 viewport) with touch events, to the win state.
// Finds the shortest solution by its own search, then plays it by tapping and dragging. Usage: node tools/test_hanoi.mjs
import { openGame, check, done } from './gametest.mjs';

function solve(n) {
  const start = [Array.from({ length: n }, (_, k) => n - k), [], []], seen = new Set([JSON.stringify(start)]), queue = [[start, []]];
  for (const [T, path] of queue) {
    if (T[2].length === n) return path;
    for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) {
      if (a === b || !T[a].length || T[b].at(-1) < T[a].at(-1)) continue;
      const U = T.map(p => p.slice()); U[b].push(U[a].pop());
      const k = JSON.stringify(U);
      if (!seen.has(k)) { seen.add(k); queue.push([U, [...path, [a, b]]]) }
    }
  }
}

for (let level = 1; level <= 4; level++) {
  const g = await openGame('hanoi-' + level);
  const { page, key } = g;
  const n = await page.evaluate(key => __rw.GAMES[key].discs, key);
  check(n === level + 2, `${key}: ${n} discs`);
  const sol = solve(n);
  check(!!sol && sol.length === 2 ** n - 1, `${key}: solvable in ${sol && sol.length} moves`);
  const peg = i => g.centre(`.peg[data-i="${i}"]`), tap = async i => page.touchscreen.tap(...await peg(i));
  const state = () => page.evaluate(() => [...document.querySelectorAll('.reel.game .peg')].map(p => [...p.children].map(d => +d.dataset.d).join('')).join('|'));
  const full = Array.from({ length: n }, (_, k) => n - k).join('');
  const before = await g.score();

  await tap(0); await tap(1);
  check(await state() === `${full.slice(0, -1)}|1|`, `${key}: tap peg then peg moves the top disc`);
  await tap(0); await tap(1);
  check(await state() === `${full.slice(0, -1)}|1|`, `${key}: a bigger disc is refused on a smaller one`);
  await g.drag(await peg(1), await peg(0));
  check(await state() === `${full}||`, `${key}: dragging a disc moves it`);
  await g.longPress(await peg(0), 800);
  check(await page.evaluate(() => !!document.querySelector('.reel.game .peg.sel')), `${key}: long-press lifts the disc`);
  await tap(0);
  check(await state() === `${full}||`, `${key}: tapping the same peg puts it back`);
  for (const [i, [a, b]] of sol.entries()) {
    if (i === sol.length - 1) check(await page.evaluate(() => !document.querySelector('.reel.game.won')), `${key}: not won before the last move`);
    if (i % 2) await g.drag(await peg(a), await peg(b)); else { await tap(a); await tap(b) }
    if (i === (sol.length >> 1)) await g.shot('play');
  }
  check(await state() === `||${full}` && await page.evaluate(() => !!document.querySelector('.reel.game.won')), `${key}: reached the win state`);
  const after = await g.score();
  check(after.solved === 1 && after.a > before.a, `${key}: finish reported to the algorithm`);
  await g.shot('win');
  await g.close();
}
await done();
