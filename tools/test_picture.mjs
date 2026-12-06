// Plays all five picture puzzles in Playwright WebKit (iPhone 13 viewport) with touch events, to the win state:
// tap, wrong drop, press-and-hold to peek, then every piece dragged home. Also checks that each cut covers
// the picture once and that no two pieces look alike (so every puzzle can be solved by eye).
// Usage: node tools/test_picture.mjs
import { openGame, check, done } from './gametest.mjs';

const LIFT = 34; // the dragged piece is drawn this far above the finger
for (let level = 1; level <= 5; level++) {
  const g = await openGame('picture-' + level);
  const { page, key } = g;
  const { n, img } = await page.evaluate(key => __rw.GAMES[key], key);
  check(n === (level <= 3 ? 6 : 7), `${key}: ${n}x${n}`);
  const closest = await page.evaluate(async ({ n, img }) => {
    const im = new Image(); im.src = `img/${img}.jpg`; await im.decode();
    const s = im.width / n, c = document.createElement('canvas'); c.width = c.height = 16;
    const x = c.getContext('2d'), P = [];
    for (let i = 0; i < n * n; i++) { x.drawImage(im, i % n * s, (i / n | 0) * s, s, s, 0, 0, 16, 16); P.push(x.getImageData(0, 0, 16, 16).data) }
    let min = 255;
    P.forEach((a, i) => P.slice(i + 1).forEach(b => { let d = 0; for (let k = 0; k < a.length; k += 4) for (let j = 0; j < 3; j++) d += Math.abs(a[k + j] - b[k + j]); min = Math.min(min, d / 768) }));
    return im.width === im.height ? min : 0;
  }, { n, img });
  check(closest > 4, `${key}: the two most similar pieces still differ (${closest.toFixed(1)} of 255)`);

  const settle = () => page.waitForTimeout(40);
  const count = () => page.evaluate(() => document.querySelectorAll('.reel.game .jc.in').length);
  const tray = () => page.evaluate(() => [...document.querySelectorAll('.reel.game .jp')].map(p => +p.dataset.i));
  const peeking = () => page.evaluate(() => !document.querySelector('.reel.game .jpeek').hidden);
  const board = await page.locator('.reel.game .jboard').boundingBox();
  check(Math.abs(board.width - board.height) < 1 && board.width >= 280, `${key}: square board, ${Math.round(board.width)} px`);
  const home = i => [board.x + (i % n + .5) * board.width / n, board.y + ((i / n | 0) + .5) * board.height / n + LIFT];
  const from = i => g.centre(`.jp[data-i="${i}"]`);
  const before = await g.score();

  const first = (await tray())[0];
  await page.touchscreen.tap(...await from(first)); await settle();
  check(await count() === 0, `${key}: a tap on a piece places nothing`);
  await g.drag(await from(first), home((first + 1) % (n * n))); await settle();
  check(await count() === 0 && (await tray()).includes(first), `${key}: a wrong drop goes back to the tray`);

  const mid = [board.x + board.width / 2, board.y + board.height / 2];
  for (const [what, at] of [['board', mid], ['button', await g.centre('.gbtn')]]) {
    await page.evaluate(([x, y]) => document.elementFromPoint(x, y).dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 7, pointerType: 'touch', clientX: x, clientY: y })), at);
    await page.waitForTimeout(500);
    check(await peeking(), `${key}: holding the ${what} shows the picture`);
    if (what === 'board') await g.shot('peek');
    await page.evaluate(([x, y]) => document.elementFromPoint(x, y).dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 7, pointerType: 'touch', clientX: x, clientY: y })), at);
    check(!await peeking(), `${key}: letting go hides it (${what})`);
  }
  await g.longPress(mid, 500);
  check(!await peeking(), `${key}: a full long-press ends hidden`);

  const used = new Set();
  for (let k = 0; k < n * n; k++) {
    const i = (await tray())[0];
    if (k === n * n - 1) check(await page.evaluate(() => !document.querySelector('.reel.game.won')), `${key}: not won before the last piece`);
    await g.drag(await from(i), home(i)); used.add(i);
    if (await count() !== k + 1) { check(false, `${key}: piece ${i} did not snap`); break }
    if (k === (n * n >> 1)) await g.shot('play');
  }
  await settle();
  check(used.size === n * n && await count() === n * n && (await tray()).length === 0, `${key}: ${n * n} different pieces dragged home`);
  check(await page.evaluate(() => !!document.querySelector('.reel.game.won')), `${key}: reached the win state`);
  const after = await g.score();
  check(after.solved === 1 && after.a > before.a, `${key}: finish reported to the algorithm`);
  await g.shot('win');
  await g.tap('.gbtn'); await settle();
  check(await count() === 0 && (await tray()).length === 6, `${key}: Play again resets`);
  await g.close();
}
await done();
