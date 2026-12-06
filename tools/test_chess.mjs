// Plays every chess puzzle in Playwright WebKit (iPhone 13 viewport) with touch events, to the win state.
// The answers themselves are verified by tools/chesspuzzles.py.  Usage: node tools/test_chess.mjs
import { openGame, check, done } from './gametest.mjs';

for (let level = 1; level <= 10; level++) {
  const g = await openGame('chess-' + level);
  const { page, key } = g;
  const D = await page.evaluate(key => __rw.GAMES[key], key);
  const white = D.fen.split(' ')[1] === 'b';
  const point = s => page.evaluate(([s, white]) => {
    const f = s.charCodeAt(0) - 97, r = +s[1] - 1, x = white ? f : 7 - f, y = white ? 7 - r : r;
    const t = new DOMPoint(x + .5, y + .5).matrixTransform(document.querySelector('.reel.game .chess').getScreenCTM()); return [t.x, t.y]
  }, [s, white]);
  const tap = async s => page.touchscreen.tap(...await point(s));
  const state = () => page.evaluate(() => { const d = document.querySelector('.reel.game .chess').dataset; return { ply: +d.ply, open: +d.open, msg: document.querySelector('.reel.game .gmsg').textContent } });
  const ready = ply => page.waitForFunction(ply => { const d = document.querySelector('.reel.game .chess').dataset; return +d.ply === ply && d.open === '1' }, ply, { timeout: 4000 });
  const before = await g.score();
  await ready(1);
  const answer = D.moves[1];
  const wrong = D.legal[0].split(' ').find(u => u !== answer && !D.mates.includes(u));
  await tap(wrong.slice(0, 2)); await tap(wrong.slice(2, 4));
  let s = await state();
  check(s.ply === 1 && s.msg.startsWith('Not that one'), `${key}: a wrong move is refused`);
  await g.tap('.gbtn');
  check(await page.locator('.reel.game .mhint').count() === 1, `${key}: hint marks the piece`);
  await g.shot('play');
  for (let i = 1, turn = 0; i < D.moves.length; i += 2, turn++) {
    await ready(i);
    const u = D.moves[i], from = await point(u.slice(0, 2)), to = await point(u.slice(2, 4));
    // levels alternate between drag, tap and long-press so every level gets at least one of each over two turns
    const how = ['drag', 'tap', 'long-press'][(level + turn) % 3];
    if (how === 'drag') await g.drag(from, to);
    else if (how === 'tap') { await page.touchscreen.tap(...from); await page.touchscreen.tap(...to) }
    else { await g.longPress(from, 700); await g.longPress(to, 700) }
    check((await state()).ply >= i + 1, `${key}: ${D.san[i]} played by ${how}`);
  }
  check(await page.evaluate(() => !!document.querySelector('.reel.game.won')), `${key}: reached the win state`);
  const after = await g.score();
  check(after.solved === 1 && after.a > before.a, `${key}: finish reported to the algorithm`);
  check(await page.evaluate(() => getComputedStyle(document.querySelector('.reel.game .chess')).touchAction === 'none'), `${key}: dragging a piece does not scroll the feed`);
  await g.shot('win');
  await g.close();
}
await done();
