// Plays every Mini sudoku level in Playwright WebKit (iPhone 13 viewport) with touch events, to the win state.
// Solves each grid independently and checks it has exactly one solution. Usage: node tools/test_sudoku.mjs
import { openGame, check, done } from './gametest.mjs';

const peers = (a, b) => a !== b && ((a / 6 | 0) === (b / 6 | 0) || a % 6 === b % 6 || ((a / 12 | 0) === (b / 12 | 0) && (a % 6 / 3 | 0) === (b % 6 / 3 | 0)));
const fits = (g, i, v) => !g.some((x, j) => x === v && peers(i, j));
function solve(g, out = []) {
  const i = g.indexOf(0);
  if (i < 0) { out.push(g.slice()); return out }
  for (let v = 1; v <= 6 && out.length < 2; v++) if (fits(g, i, v)) { g[i] = v; solve(g, out); g[i] = 0 }
  return out;
}

let previous = 36;
for (let level = 1; level <= 5; level++) {
  const g = await openGame('sudoku-' + level);
  const { page, key } = g;
  const grid = await page.evaluate(key => [...__rw.GAMES[key].grid].map(Number), key);
  const given = grid.filter(Boolean).length;
  const valid = grid.length === 36 && grid.every((v, i) => !v || fits(grid, i, v));
  const found = valid ? solve(grid.slice()) : [];
  check(found.length === 1, `${key}: exactly one solution`);
  check(given < previous, `${key}: ${given} givens, fewer than the level before`);
  previous = given;
  const sol = found[0], empty = grid.map((v, i) => v ? -1 : i).filter(i => i >= 0);
  const cell = i => g.centre(`.scell[data-i="${i}"]`), pad = v => g.centre(`.skey[data-v="${v}"]`);
  const value = i => page.evaluate(i => +document.querySelector(`.reel.game .scell[data-i="${i}"]`).textContent, i);
  const put = async i => { await page.touchscreen.tap(...await cell(i)); await page.touchscreen.tap(...await pad(sol[i])) };
  const before = await g.score();

  const fixed = grid.findIndex(Boolean);
  await page.touchscreen.tap(...await cell(fixed));
  await page.touchscreen.tap(...await pad(grid[fixed] % 6 + 1));
  check(await value(fixed) === grid[fixed], `${key}: a given cannot be changed`);
  await put(empty[0]);
  check(await value(empty[0]) === sol[empty[0]], `${key}: tap cell then number fills it`);
  await g.longPress(await cell(empty[0]), 800);
  check(await value(empty[0]) === 0, `${key}: long-press clears the cell`);
  await g.drag(await pad(sol[empty[0]]), await cell(empty[0]));
  check(await value(empty[0]) === sol[empty[0]], `${key}: dragging a number onto a cell fills it`);
  // a repeated number is marked, and does not count as solved
  const twin = grid.find((v, j) => v && peers(empty[1], j));
  await g.drag(await pad(twin), await cell(empty[1]));
  check(await page.evaluate(i => document.querySelector(`.reel.game .scell[data-i="${i}"]`).classList.contains('bad'), empty[1]), `${key}: a repeat is marked red`);
  await g.longPress(await cell(empty[1]), 800);
  await g.shot('play');
  for (const i of empty.slice(1)) {
    if (i === empty[empty.length - 1]) check(await page.evaluate(() => !document.querySelector('.reel.game.won')), `${key}: not won before the last cell`);
    await put(i);
  }
  check(await page.evaluate(() => !!document.querySelector('.reel.game.won')), `${key}: reached the win state`);
  const after = await g.score();
  check(after.solved === 1 && after.a > before.a, `${key}: finish reported to the algorithm`);
  await g.shot('win');
  await g.close();
}
await done();
