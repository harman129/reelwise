// Plays every Maze level in Playwright WebKit (iPhone 13 viewport) with touch events, to the win state.
// Checks that each maze is a single-route (perfect) maze, then follows that route by drag, tap and long-press.
// Usage: node tools/test_maze.mjs
import { openGame, check, done } from './gametest.mjs';

let previous = 0;
for (let level = 1; level <= 5; level++) {
  const g = await openGame('maze-' + level);
  const { page, key } = g;
  const m = await page.evaluate(() => { const d = document.querySelector('.reel.game .maze').dataset; return { n: +d.size, open: d.open.split(',').map(Number), start: +d.at, goal: +d.goal } });
  const { n, open } = m, steps = [[1, -n, 4], [2, 1, 8], [4, n, 1], [8, -1, 2]];
  const prev = new Map([[m.start, null]]), queue = [m.start];
  let links = 0, mutual = true;
  for (const c of queue) for (const [bit, s, back] of steps) if (open[c] & bit) {
    links++; const t = c + s; if (!(open[t] & back)) mutual = false;
    if (!prev.has(t)) { prev.set(t, c); queue.push(t) }
  }
  check(mutual && prev.size === n * n && links === 2 * (n * n - 1), `${key}: ${n}x${n}, every cell reachable, exactly one route`);
  const route = []; for (let c = m.goal; c !== null; c = prev.get(c)) route.unshift(c);
  check(route[0] === m.start && n > previous, `${key}: solvable in ${route.length - 1} moves, grid larger than the level before`);
  previous = n;
  const point = c => page.evaluate(([x, y]) => { const t = new DOMPoint(x, y).matrixTransform(document.querySelector('.reel.game .maze').getScreenCTM()); return [t.x, t.y] }, [c % n + .5, Math.floor(c / n) + .5]);
  const at = () => page.evaluate(() => +document.querySelector('.reel.game .maze').dataset.at);
  const before = await g.score();
  await page.touchscreen.tap(...await point(m.goal));
  check(await at() === m.start, `${key}: tapping the goal does not solve it`);
  await page.touchscreen.tap(...await point(route[1]));
  check(await at() === route[1], `${key}: tap moves the dot`);
  await g.longPress(await point(route[2]), 900);
  check(await at() === route[2], `${key}: long-press moves once and nothing else happens`);
  const half = Math.max(3, route.length >> 1);
  for (let i = 3; i <= half; i++) await g.drag(await point(route[i - 1]), await point(route[i]));
  check(await at() === route[half], `${key}: dragging follows the route`);
  await g.shot('play');
  // one continuous drag for the rest
  const rest = []; for (const c of route.slice(half)) rest.push(await point(c));
  await page.evaluate(pts => {
    const svg = document.querySelector('.reel.game .maze');
    const send = (type, [x, y]) => svg.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId: 9, pointerType: 'touch', isPrimary: true, clientX: x, clientY: y }));
    send('pointerdown', pts[0]); pts.slice(1).forEach(p => send('pointermove', p)); send('pointerup', pts[pts.length - 1]);
  }, rest);
  check(await page.evaluate(() => !!document.querySelector('.reel.game.won')), `${key}: reached the win state`);
  const after = await g.score();
  check(after.solved === 1 && after.a > before.a, `${key}: finish reported to the algorithm`);
  check(await page.evaluate(() => getComputedStyle(document.querySelector('.reel.game .maze')).touchAction === 'none'), `${key}: dragging the board does not scroll the feed`);
  await g.shot('win');
  await g.close();
}
await done();
