// Plays both 5x5 sliding puzzles in Playwright WebKit (iPhone 13 viewport) with touch events, to the win state.
// Checks solvability by parity and by solving each board with its own search (weighted A*), then plays that
// solution by tapping and swiping. Usage: node tools/test_sliding.mjs
import { openGame, check, done } from './gametest.mjs';

const dist = (v, i) => v ? Math.abs(i % 5 - (v - 1) % 5) + Math.abs((i / 5 | 0) - ((v - 1) / 5 | 0)) : 0;
const near = z => [z - 5, z + 5, z % 5 ? z - 1 : -1, z % 5 < 4 ? z + 1 : -1].filter(j => j >= 0 && j < 25);
// odd width: solvable exactly when the number of inversions is even
const even = B => { const a = B.filter(v => v); return a.reduce((n, v, i) => n + a.slice(i + 1).filter(w => w < v).length, 0) % 2 === 0 };

// returns the tiles to move, one square at a time
function solve(start) {
  const heap = [], seen = new Set([start.join()]);
  const push = n => { let i = heap.push(n) - 1; while (i) { const up = (i - 1) >> 1; if (heap[up].f <= n.f) break; heap[i] = heap[up]; i = up } heap[i] = n };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1].f < heap[c].f) c++; if (heap[c].f >= last.f) break; heap[i] = heap[c]; i = c } heap[i] = last } return top };
  push({ B: start, g: 0, h: start.reduce((s, v, i) => s + dist(v, i), 0), f: 0, path: [] });
  while (heap.length && seen.size < 2e6) {
    const n = pop();
    if (!n.h) return n.path;
    const z = n.B.indexOf(0);
    for (const j of near(z)) {
      const v = n.B[j], B = n.B.slice(); B[z] = v; B[j] = 0;
      const k = B.join(); if (seen.has(k)) continue; seen.add(k);
      const h = n.h - dist(v, j) + dist(v, z), g = n.g + 1;
      push({ B, g, h, f: g + 3 * h, path: [...n.path, v] });
    }
  }
}

const lengths = [];
for (let level = 1; level <= 2; level++) {
  const g = await openGame('sliding-' + level);
  const { page, key } = g;
  const start = await page.evaluate(key => __rw.GAMES[key].board, key);
  check([...start].sort((a, b) => a - b).join() === [...Array(25).keys()].join() && even(start), `${key}: tiles 0-24, even parity`);
  const sol = solve(start);
  check(!!sol, `${key}: solved by search in ${sol && sol.length} single moves`);
  lengths.push(sol.length);

  const B = start.slice(), at = v => g.centre(`.tile[data-v="${v}"]`);
  const state = () => page.evaluate(() => { const board = document.querySelector('.reel.game .slide').getBoundingClientRect(), out = Array(25).fill(0);
    document.querySelectorAll('.reel.game .tile').forEach(t => { const m = t.style.transform.match(/[\d.]+/g).map(Number); out[m[1] / 100 * 5 + m[0] / 100] = +t.dataset.v }); return out });
  const settle = () => page.waitForTimeout(150);
  const apply = v => { const i = B.indexOf(v), z = B.indexOf(0); B[z] = v; B[i] = 0 };
  const same = async what => { await settle(); check((await state()).join() === B.join(), `${key}: ${what}`) };
  const before = await g.score();
  const z = () => B.indexOf(0);

  const off = B.find((v, i) => v && i % 5 !== z() % 5 && (i / 5 | 0) !== (z() / 5 | 0));
  await page.touchscreen.tap(...await at(off));
  await same('a tile out of line with the gap does not move');
  const v1 = B[near(z())[0]], gap1 = z();
  await page.touchscreen.tap(...await at(v1)); apply(v1);
  await same('tap slides a tile into the gap');
  await g.drag(await at(v1), await (async () => { const [x, y] = await at(v1), i = B.indexOf(v1), s = (await page.locator('.reel.game .tile').first().boundingBox()).width;
    return [x + (gap1 === i ? 0 : (z() % 5 - i % 5) * s), y + ((z() / 5 | 0) - (i / 5 | 0)) * s] })()); apply(v1);
  await same('swiping a tile toward the gap slides it');
  await g.longPress(await at(v1), 800); apply(v1);
  await same('long-press moves the tile once');
  await page.touchscreen.tap(...await at(v1)); apply(v1);
  await same('and it can be moved back');
  // two squares from the gap in a row or column: both tiles move on one tap
  const gz = z(), far = gz % 5 < 3 ? gz + 2 : gz - 2, mid = (far + gz) / 2, [a, b] = [B[mid], B[far]];
  await page.touchscreen.tap(...await at(b)); apply(a); apply(b);
  await same('tapping further along the line moves every tile between');
  await page.touchscreen.tap(...await at(a)); apply(b); apply(a);
  await same('line move undone');
  check(B.join() === start.join(), `${key}: back at the start board`);

  for (const [i, v] of sol.entries()) {
    if (i === sol.length - 1) check(await page.evaluate(() => !document.querySelector('.reel.game.won')), `${key}: not won before the last move`);
    if (i % 5 === 4) { const from = await at(v), s = (await page.locator('.reel.game .tile').first().boundingBox()).width, j = B.indexOf(v);
      await g.drag(from, [from[0] + (z() % 5 - j % 5) * s, from[1] + ((z() / 5 | 0) - (j / 5 | 0)) * s]) }
    else await page.touchscreen.tap(...await at(v));
    apply(v);
    await settle();
    if (i === (sol.length >> 1)) await g.shot('play');
  }
  await same('final board matches');
  check(B.every((v, i) => v === (i + 1) % 25) && await page.evaluate(() => !!document.querySelector('.reel.game.won')), `${key}: reached the win state`);
  const after = await g.score();
  check(after.solved === 1 && after.a > before.a, `${key}: finish reported to the algorithm`);
  await g.shot('win');
  await g.tap('.gbtn'); await settle();
  check((await state()).join() === start.join(), `${key}: Play again resets`);
  await g.close();
}
check(lengths[1] > lengths[0], `rising difficulty (${lengths.join(' < ')})`);
await done();
