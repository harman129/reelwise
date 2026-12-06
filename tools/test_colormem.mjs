// Plays every Color memory level in Playwright WebKit (iPhone 13 viewport) with touch, from the feed, to the win state.
// The test only watches which pads light up, like a player. Also checks long-press, a wrong tap and the algorithm signals.
// Usage: node tools/test_colormem.mjs
import { openGame, check, done } from './gametest.mjs';

for (let level = 1; level <= 4; level++) {
  const g = await openGame('colormem-' + level);
  const { page, key } = g;
  const steps = await page.evaluate(k => __rw.GAMES[k].steps, key);
  await page.evaluate(() => {
    window.__seen = [];
    const root = document.querySelector('.reel.game');
    new MutationObserver(ms => ms.forEach(m => { const e = m.target; if (e.classList.contains('pad') && e.classList.contains('lit') && !String(m.oldValue).includes('lit') && !root.classList.contains('turn')) window.__seen.push(+e.dataset.i) }))
      .observe(root, { subtree: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true });
  });
  const waitTurn = () => page.waitForFunction(() => document.querySelector('.reel.game.turn'), null, { timeout: 30000 });
  const pad = i => g.centre(`.pad[data-i="${i}"]`);
  const before = await g.score();
  await g.tap('.gbtn');
  let wrongDone = false, held = false, len = 2;
  while (len <= steps) {
    await waitTurn();
    const seq = await page.evaluate(() => window.__seen.splice(0));
    if (seq.length !== len) { check(false, `${key}: expected ${len} flashes, saw ${seq.length}`); break }
    if (!wrongDone) {
      wrongDone = true;
      await g.tap(`.pad[data-i="${(seq[0] + 1) % 4}"]`);
      check((await page.textContent('.gmsg')).startsWith('Not that one'), `${key}: wrong tap replays the pattern`);
      await page.evaluate(() => { window.__seen.length = 0 }); // the player's own tap
      await waitTurn();
      check((await page.evaluate(() => window.__seen.splice(0))).join() === seq.join(), `${key}: same pattern replayed`);
    }
    for (let n = 0; n < seq.length; n++) {
      if (!held) { held = true; await g.longPress(await pad(seq[n]), 900) } else await g.tap(`.pad[data-i="${seq[n]}"]`);
      await page.waitForTimeout(60);
    }
    len++;
    await page.evaluate(() => { window.__seen.length = 0 }); // the last tap of the round; the next playback starts later
  }
  check(await page.evaluate(() => !!document.querySelector('.reel.game.won')), `${key}: reached the win state (${steps} steps)`);
  const after = await g.score();
  check(after.solved === 1 && after.a > before.a, `${key}: finish reported to the algorithm`);
  await g.shot('win');
  await g.close();
}
await done();
