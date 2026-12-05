// Contact sheet: node tools/sheet.mjs out.jpg img1 img2 ...   (images side by side, each 260 px wide, 6 per row)
import path from "node:path"; import fs from "node:fs";
import { createRequire } from 'node:module';
const require2 = createRequire(import.meta.url);
const { webkit } = require2(process.env.PLAYWRIGHT || '/Users/tau/.npm/_npx/e41f203b7505f1fb/node_modules/playwright');
const [out, ...imgs] = process.argv.slice(2);
const per = 6, cw = +(process.env.CW || 260), rows = Math.ceil(imgs.length / per);
const html = `<body style="margin:0;background:#888;display:grid;grid-template-columns:repeat(${Math.min(per, imgs.length)},${cw}px);gap:4px">` +
  imgs.map(p => `<div style="font:11px sans-serif;color:#fff"><img src="data:image/jpeg;base64,${fs.readFileSync(p).toString("base64")}" style="width:${cw}px;display:block">${path.basename(path.dirname(p))}/${path.basename(p)}</div>`).join('') + '</body>';
const b = await webkit.launch();
const pg = await b.newPage({ viewport: { width: Math.min(per, imgs.length) * (cw + 4), height: Math.round(rows * (cw * 844 / 390 + 18)) } });
await pg.setContent(html, { waitUntil: 'load' });
await pg.screenshot({ path: out, type: 'jpeg', quality: 70, fullPage: true });
await b.close();
