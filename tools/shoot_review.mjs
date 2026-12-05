// Render one reel's review frames (400x700) for each scene and save PNGs.
// Usage: node tools/shoot_review.mjs <key> <scenes>
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const WEB = path.join(ROOT, 'web');
const key = process.argv[2];
const scenes = Number(process.argv[3] || 6);
const tArg = process.argv[4] !== undefined && process.argv[4] !== '' ? Number(process.argv[4]) : null;
const PW = '/Users/tau/.npm/_npx/e41f203b7505f1fb/node_modules/playwright';
const require2 = createRequire(import.meta.url);
const { chromium } = require2(PW);

const port = 8901;
const srv = spawn('python3', ['-m', 'http.server', String(port)], { cwd: WEB, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 700));

const outDir = path.join(ROOT, 'content/review', key);
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 400, height: 700 }, deviceScaleFactor: 1 });
for (let i = 0; i < scenes; i++) {
  const url = `http://127.0.0.1:${port}/_review_${key}.html?scene=${i}${tArg!==null?('&t='+tArg):''}`;
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
  await page.waitForTimeout(150);
  const out = path.join(outDir, `scene-${i + 1}.png`);
  await page.screenshot({ path: out });
  console.log('saved', out);
}
await browser.close();
srv.kill();
