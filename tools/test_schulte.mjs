// Plays every Schulte table level in Playwright WebKit (iPhone 13 viewport) with touch to the win state.
// Checks each grid holds 1..n² once (so it is solvable), wrong tap, long-press, drag, the time limit and signals.
// Usage: node tools/test_schulte.mjs
import { openGame, check, done } from './gametest.mjs';

for (let level = 1; level <= 4; level++) {
  const g = await openGame('schulte-' + level);
  const { page, key } = g;
  const D = await page.evaluate(k => __rw.GAMES[k], key);
  const N = D.n * D.n;
  if (D.limit) await page.clock.install();
  const before = await g.score();
  const read = () => page.$$eval('.reel.game .schc', cs => cs.map(c => +c.textContent));
  const msg = () => page.textContent('.reel.game .gmsg');
  const cell = i => `.schc >> nth=${i}`;
  await g.tap('.gbtn');
  if (D.limit) {
    await page.clock.runFor(D.limit * 1000 + 100);
    check((await msg()).startsWith("Time's up") && (await read()).every(v => !v), `${key}: time limit ends the round`);
    check((await g.score()).solved === 0, `${key}: running out of time is not a finish`);
    await g.tap('.gbtn');
  }
  const grid = await read();
  check(grid.length === N && [...grid].sort((a, b) => a - b).every((v, i) => v === i + 1), `${key}: grid holds 1..${N} once each`);
  await g.tap(cell(grid.indexOf(2)));
  check(await msg() === 'Find 1', `${key}: wrong tap does not advance`);
  const one = await g.centre(cell(grid.indexOf(1)));
  await g.drag(one, [one[0], one[1] - 60]);
  check(await msg() === 'Find 1', `${key}: a swipe over a cell is not a tap`);
  await g.longPress(one, 700);
  check(await msg() === 'Find 2', `${key}: long-press counts`);
  await g.shot('play');
  for (let n = 2; n <= N; n++) await g.tap(cell(grid.indexOf(n)));
  check(await page.evaluate(() => !!document.querySelector('.reel.game.won')), `${key}: reached the win state`);
  const after = await g.score();
  check(after.solved === 1 && after.a > before.a, `${key}: finish reported to the algorithm`);
  await g.shot('win');
  await g.close();
}
await done();
