// Shared helpers for the Mind Games touch tests (Playwright WebKit, iPhone 13 viewport).
// openGame() boots the real app and puts one game at the top of the feed.
// tap() is a real WebKit touch. Long-press and drag have no Playwright touch API, so they are sent as
// touch-type pointer events on the element under the finger.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const PW = process.env.PLAYWRIGHT || '/Users/tau/.npm/_npx/e41f203b7505f1fb/node_modules/playwright';
const { webkit } = createRequire(import.meta.url)(PW);
const port = 8912;
const srv = spawn('python3', ['-m', 'http.server', String(port)], { cwd: path.join(ROOT, 'web'), stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
const browser = await webkit.launch();
let failed = 0;
export function check(ok, what) { console.log((ok ? 'ok   ' : 'FAIL ') + what); if (!ok) failed++ }

export async function openGame(key) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage();
  page.on('pageerror', e => check(false, key + ' page error: ' + e));
  await page.goto(`http://127.0.0.1:${port}/index.html?review=1`, { waitUntil: 'load' });
  await page.addStyleTag({ content: ':root{--sat:47px!important;--sab:34px!important}' });
  await page.evaluate(async key => {
    const it = { type: 'game', key, acc: 0 }; it.el = __rw.gameEl(it); it.el._it = it; __rw.items.push(it);
    document.getElementById('feed').appendChild(it.el); enter(it); active = it; window.__game = it; await document.fonts.ready;
  }, key);
  const centre = async sel => { const b = await page.locator('.reel.game ' + sel).first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2] };
  const pointer = (type, [x, y], from) => page.evaluate(({ type, x, y, from }) => {
    const t = document.elementFromPoint(...(from || [x, y]));
    t.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 7, pointerType: 'touch', isPrimary: true, clientX: x, clientY: y }));
  }, { type, x, y, from });
  return {
    page, key, centre,
    tap: async sel => page.touchscreen.tap(...await centre(sel)),
    longPress: async (p, ms) => { await pointer('pointerdown', p); await page.waitForTimeout(ms); await pointer('pointerup', p) },
    drag: async (a, b) => { await pointer('pointerdown', a); for (let i = 1; i <= 8; i++) await pointer('pointermove', [a[0] + (b[0] - a[0]) * i / 8, a[1] + (b[1] - a[1]) * i / 8], a); await pointer('pointerup', b, a) },
    score: () => page.evaluate(key => ({ a: S.topics.games.a, b: S.topics.games.b, solved: rs('g:' + key).solved || 0 }), key),
    shot: name => { const dir = path.join(ROOT, 'content/review/iphone', key); fs.mkdirSync(dir, { recursive: true }); return page.screenshot({ path: path.join(dir, name + '.jpg'), type: 'jpeg', quality: 72, scale: 'css' }) },
    close: () => ctx.close()
  };
}
export async function done() { await browser.close(); srv.kill(); console.log(failed ? failed + ' check(s) failed' : 'all checks passed'); process.exit(failed ? 1 : 0) }
