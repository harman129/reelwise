// Layout review at iPhone 13 size (390x844 CSS px, deviceScaleFactor 3) in Playwright WebKit,
// with iPhone safe areas simulated (top 47px, bottom 34px).
// For every scene it saves a screenshot and runs an automatic overlap check:
//   text vs text, text vs photo (unless the text sits on its own label box), text vs title/header,
//   text clipped by the stage, photo or credit in the control zone, credit truncated, title drawn on the canvas.
// Usage: node tools/review.mjs [key ...]        (no keys = every video)
// Output: content/review/iphone/<key>/s<N>.jpg and content/review/iphone/report.json; exit 1 if anything fails.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const WEB = path.join(ROOT, 'web');
const OUT = path.join(ROOT, 'content/review/iphone');
const require2 = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT || '/Users/tau/.npm/_npx/e41f203b7505f1fb/node_modules/playwright';
const { webkit } = require2(PW);
const keys = process.argv.slice(2);
const noShots = process.env.NOSHOTS === '1';

const port = 8911;
const srv = spawn('python3', ['-m', 'http.server', String(port)], { cwd: WEB, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
const browser = await webkit.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage();
const errs = [];
page.on('pageerror', e => errs.push(String(e)));
page.on('console', m => { if (m.type() === 'error') errs.push(m.text()) });
await page.addInitScript(() => {
  // record every fillText as a box in CSS px (with alpha and whether it sits on a label box)
  window.__txt = []; window.__boxed = 0;
  const P = CanvasRenderingContext2D.prototype, orig = P.fillText;
  P.fillText = function (txt, x, y, mw) {
    try {
      const m = this.measureText(txt), T = this.getTransform(), d = window.__dpr || 3;
      const xs = [x - m.actualBoundingBoxLeft, x + m.actualBoundingBoxRight], ys = [y - m.actualBoundingBoxAscent, y + m.actualBoundingBoxDescent];
      const pts = []; xs.forEach(a => ys.forEach(b => pts.push([(T.a * a + T.c * b + T.e) / d, (T.b * a + T.d * b + T.f) / d])));
      const X = pts.map(p => p[0]), Y = pts.map(p => p[1]);
      const fs = parseFloat((this.font.match(/([\d.]+)px/) || [0, 0])[1]) * Math.hypot(T.a, T.b) / d;
      if (this.canvas.__main) window.__txt.push({ t: String(txt), x0: Math.min(...X), y0: Math.min(...Y), x1: Math.max(...X), y1: Math.max(...Y), a: this.globalAlpha, fs, boxed: window.__boxed > 0 });
    } catch (e) {}
    return orig.call(this, txt, x, y, mw);
  };
});
await page.goto(`http://127.0.0.1:${port}/index.html?review=1`, { waitUntil: 'load' }); await page.evaluate(() => document.fonts.ready);
await page.addStyleTag({ content: ':root{--sat:47px!important;--sab:34px!important} .mpic img{animation:none!important} .mhead h2{transition:none!important}' });
await page.evaluate(() => {
  window.__dpr = 3;
  const op = window.pill; window.pill = function () { window.__boxed++; try { return op.apply(this, arguments) } finally { window.__boxed-- } };
  document.getElementById('top').style.zIndex = 20;
});
const all = await page.evaluate(() => Object.keys(__rw.MOTIONS).map(k => [k, __rw.MOTIONS[k].scenes.length, __rw.MOTIONS[k].dur]));
const list = keys.length ? all.filter(a => keys.includes(a[0])) : all;
const games = (await page.evaluate(() => Object.keys(__rw.GAMES))).filter(k => !keys.length || keys.includes(k));

// scenes checked by eye where a flag is a false positive (moving camera, words merging, labels that are content); listed in the report
const ALLOW = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/review-allow.json'), 'utf8'));
const QUEUE = fs.readFileSync(path.join(ROOT, 'content/queue.txt'), 'utf8').split('\n');
const altTitles = key => { const m = key.match(/^r(\d{3})$/); return m && QUEUE[+m[1]] ? [QUEUE[+m[1]].split('|')[2] || ''] : [] };
const report = {};
let fails = 0;
for (const [key, n, dur] of list) {
  fs.mkdirSync(path.join(OUT, key), { recursive: true });
  report[key] = [];
  for (let i = 0; i < n; i++) {
    const issues = new Set();
    const times = [Math.min(1.2, dur[i] * .2), dur[i] * .55, dur[i] + .9];
    for (let ti = 0; ti < times.length; ti++) {
      const t = times[ti];
      let r; try { r = await page.evaluate(async ({ key, i, t }) => {
        const R = __rw, feed = document.getElementById('feed');
        let it = window.__it;
        if (!it || it.key !== key) {
          feed.innerHTML = ''; it = { type: 'motion', key }; const el = R.motionEl(it); it.el = el; feed.appendChild(el); window.__it = it;
          el.querySelector('canvas').__main = true; await new Promise(r => setTimeout(r, 30));
          await document.fonts.ready;
        }
        const el = it.el, M = R.MOTIONS[key], cv = el.querySelector('canvas'), dpr = 3;
        el.querySelector('.play').hidden = true; el.querySelector('.mbar').hidden = false;
        el.querySelector('.mhead h2').textContent = M.scenes[i].title;
        it.m.i = i; it.m.t = t; it.m.st = { dt: 1 / 60 }; R.setPic(it, i); if (M.scenes[i].tpl) await TPL.load(M.scenes[i]);
        cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr;
        const c = cv.getContext('2d');
        // advance stateful scenes a little, then draw the frame we check
        for (let k = 5; k >= 1; k--) { it.m.t = Math.max(0, t - k / 30); window.__txt = []; R.drawMotion(it, c, i, dpr) }
        it.m.t = t; window.__txt = []; R.drawMotion(it, c, i, dpr);
        const img = el.querySelector('.mpic'), im = img.querySelector('img');
        if (!img.hidden && im && !im.complete) await new Promise(r => { im.onload = im.onerror = r; setTimeout(r, 2000) });
        const rc = e => { const b = e.getBoundingClientRect(); return { x0: b.left, y0: b.top, x1: b.right, y1: b.bottom } };
        const h2 = el.querySelector('.mhead h2'), chip = el.querySelector('.mhead .chip'), bar = el.querySelector('.mbar'), cap = el.querySelector('.mcap');
        let photo = null; if (!img.hidden && im.naturalWidth) photo = rc(im);
        return { txt: window.__txt, f: { k: it.fit.k, S: it.fit.S }, h2: rc(h2), chip: rc(chip), bar: rc(bar), photo,
          cap: cap.textContent ? { ...rc(cap), trunc: cap.scrollHeight > cap.clientHeight + 1 } : null, tpl: !!M.scenes[i].tpl, title: M.scenes[i].title, topic: (R.TOP[M.topic] || {}).n || '', W: el.clientWidth };
      }, { key, i, t }); } catch (e) { issues.add('scene throws: ' + String(e.message).split('\n')[0]); await page.evaluate(() => { window.__it = null }); report[key].push({ scene: i + 1, k: 0, issues: [...issues] }); break }
      const S = { x0: r.f.S.x, y0: r.f.S.y, x1: r.f.S.x + r.f.S.w, y1: r.f.S.y + r.f.S.h };
      const ov = (a, b, pad = 0) => Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0) - pad) * Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0) - pad);
      const area = a => Math.max(1, (a.x1 - a.x0) * (a.y1 - a.y0));
      const T = r.txt.filter(x => x.a > .35 && x.t.trim() && x.x1 > x.x0);
      const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
      T.forEach(x => {
        if (norm(x.t) && [r.title, r.topic, ...altTitles(key)].some(tt => norm(tt) === norm(x.t))) issues.add(`canvas draws the title "${x.t}"`);
        if (!r.tpl && x.fs >= 19 && x.y0 < S.y0 + (S.y1 - S.y0) * .14 && /[a-z]{3}/i.test(x.t) && !/\d/.test(x.t)) issues.add(`possible title drawn on the canvas: "${x.t}"`);
        if (ov(x, r.h2) > 0 || ov(x, r.chip) > 0) issues.add(`text under the heading: "${x.t}"`);
        const out = Math.max(S.x0 - x.x0, x.x1 - S.x1, S.y0 - x.y0, x.y1 - S.y1, -x.x0, x.x1 - r.W);
        if (out > 2 && ti === times.length - 1) issues.add(`text clipped by the stage: "${x.t}"`);
        if (r.photo && !x.boxed && ov(x, r.photo) > area(x) * .25) issues.add(`text on the photo: "${x.t}"`);
      });
      for (let a = 0; a < T.length; a++) for (let b = a + 1; b < T.length; b++) {
        const A = T[a], B = T[b];
        if (A.t === B.t && Math.abs(A.x0 - B.x0) < 3 && Math.abs(A.y0 - B.y0) < 3) continue; // same label drawn twice (shadow/outline)
        if (ov(A, B, 1) > Math.min(area(A), area(B)) * .12) issues.add(`text overlaps text: "${A.t}" / "${B.t}"`);
      }
      if (r.photo && (r.photo.y1 > r.bar.y0 + 1 || r.photo.y0 < r.h2.y1 - 1)) issues.add('photo outside the stage');
      if (r.cap && r.cap.y1 > r.bar.y0 + 1) issues.add('photo credit in the control zone');
      if (r.cap && r.cap.trunc) issues.add('photo credit truncated');
      if (process.env.ALLSHOTS && issues.size) await page.screenshot({ path: path.join(OUT, key, `s${i + 1}-t${ti}.jpg`), type: 'jpeg', quality: 72, scale: 'css' });
      if (!noShots && ti === times.length - 1) await page.screenshot({ path: path.join(OUT, key, `s${i + 1}.jpg`), type: 'jpeg', quality: 72, scale: 'css' });
      if (ti === times.length - 1) {
        const ok = ALLOW[`${key}/s${i + 1}`] || [], acc = [...issues].filter(x => ok.some(p => x.includes(p)));
        acc.forEach(x => issues.delete(x));
        report[key].push({ scene: i + 1, k: +r.f.k.toFixed(2), issues: [...issues], accepted: acc });
      }
    }
    if (issues.size) fails++;
  }
  const bad = report[key].filter(s => s.issues.length);
  console.log(`${key}: ${bad.length ? 'FAIL ' + bad.map(s => 's' + s.scene + ': ' + s.issues.join(' | ')).join('\n    ') : 'ok'}  (scale ${report[key].map(s => s.k).join(',')})`);
}
// Mind games are DOM, not canvas: check text boxes against each other and against the heading, stage and control zones.
for (const key of games) {
  fs.mkdirSync(path.join(OUT, key), { recursive: true });
  report[key] = [];
  for (const [i, state] of ['idle', 'play'].entries()) {
    const issues = await page.evaluate(async ({ key, state }) => {
      const feed = document.getElementById('feed'); feed.innerHTML = '';
      const it = { type: 'game', key }; it.el = __rw.gameEl(it); feed.appendChild(it.el); await document.fonts.ready;
      it.api.preview(state);
      const el = it.el, q = s => el.querySelector(s), box = e => e.getBoundingClientRect(), out = [];
      const head = box(q('.mhead')), stage = box(q('.gstage')), bar = box(q('.gbar')), hint = box(q('.hint'));
      const ov = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
      if (head.bottom > stage.top + 1) out.push('heading overlaps the stage');
      if (stage.bottom > bar.top + 1) out.push('stage overlaps the controls');
      if (bar.bottom > innerHeight - 34 || head.top < 47) out.push('outside the safe area');
      if (ov(bar, hint)) out.push('swipe hint under the controls');
      el.querySelectorAll('.gstage *').forEach(e => { const b = box(e); if (b.width && (b.top < stage.top - 1 || b.bottom > stage.bottom + 1 || b.left < 0 || b.right > innerWidth)) out.push('outside the stage: ' + (e.className || e.tagName)) });
      const texts = [...el.querySelectorAll('*')].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && !e.closest('.whyi')).map(e => {
        const r = document.createRange(); r.selectNodeContents(e); return { t: e.textContent.trim(), b: r.getBoundingClientRect(), clip: e.scrollWidth > e.clientWidth + 1 && e.clientWidth > 0 } });
      texts.forEach((a, n) => { if (a.clip) out.push('text clipped: ' + a.t); texts.slice(n + 1).forEach(b => { if (ov(a.b, b.b)) out.push(`text overlaps text: "${a.t}" / "${b.t}"`) }) });
      return [...new Set(out)];
    }, { key, state });
    if (!noShots) await page.screenshot({ path: path.join(OUT, key, `s${i + 1}.jpg`), type: 'jpeg', quality: 72, scale: 'css' });
    report[key].push({ scene: i + 1, state, issues });
    if (issues.length) fails++;
  }
  const bad = report[key].filter(s => s.issues.length);
  console.log(`${key}: ${bad.length ? 'FAIL ' + bad.map(s => s.state + ': ' + s.issues.join(' | ')).join('\n    ') : 'ok'}`);
}
if (errs.length) { console.log('PAGE ERRORS:\n' + [...new Set(errs)].join('\n')); fails++ }
fs.writeFileSync(path.join(OUT, keys.length ? `report-${keys.join('-').slice(0, 60)}.json` : 'report.json'), JSON.stringify(report, null, 1));
await browser.close(); srv.kill();
process.exit(fails ? 1 : 0);
