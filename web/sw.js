/* Reelwise service worker: makes the installed app work offline.

   App files (HTML, CSS, JS, icons, fonts)
     Found by reading index.html and its stylesheets, cached at install, served from the cache.
     VERSION is replaced with the git commit by the GitHub Pages workflow, so every deploy
     installs a fresh copy. Left as '__BUILD__' (local dev), app files are fetched from the
     network first, so edits show up on reload; the cache is only a fallback.

   Media (narration audio, photos)
     Cached in a separate cache that survives deploys. The page sends the full list after
     load, so everything is downloaded once for offline use.
     >>> Bump MEDIA_VERSION when you replace an audio or image file but keep its file name
         (for example regenerated narration), so phones fetch the new files. <<<

   Audio is answered with HTTP range responses (206), which iOS Safari needs in order to
   play media that comes from a service worker. */

const VERSION = '__BUILD__';
const MEDIA_VERSION = '1';
const DEV = VERSION.startsWith('__');
const SHELL = 'rw-shell-' + VERSION;
const MEDIA = 'rw-media-' + MEDIA_VERSION;

const isMedia = u => /\/(audio|img)\/[^/]+$/.test(u.pathname);
const fresh = url => new Request(url, { cache: 'reload' }); // skip the browser's HTTP cache

async function shellUrls() {
  const html = await (await fetch(fresh('./'))).text();
  const urls = new Set([new URL('./', location).href, new URL('manifest.json', location).href]);
  for (const m of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
    const u = new URL(m[1], location);
    if (u.origin === location.origin && !isMedia(u)) urls.add(u.href);
  }
  for (const u of [...urls]) {
    if (!u.endsWith('.css')) continue;
    const css = await (await fetch(fresh(u))).text();
    for (const m of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) urls.add(new URL(m[1], u).href);
  }
  return [...urls].filter(u => new URL(u).origin === location.origin);
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(SHELL);
    const urls = await shellUrls();
    await Promise.all(urls.map(async u => {
      const res = await fetch(fresh(u));
      if (!res.ok) throw new Error('precache failed: ' + u + ' ' + res.status);
      await cache.put(u, res);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('rw-') && k !== SHELL && k !== MEDIA) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (req.mode === 'navigate') e.respondWith(appFile(new URL('./', location).href, req));
  else if (isMedia(url)) e.respondWith(mediaFile(req));
  else e.respondWith(appFile(url.href.split('?')[0], req));
});

async function appFile(key, req) {
  const cache = await caches.open(SHELL);
  if (DEV) {
    try { const res = await fetch(req); if (res.ok && req.mode !== 'navigate') cache.put(key, res.clone()); return res; }
    catch (err) { return (await cache.match(key)) || Response.error(); }
  }
  const hit = await cache.match(key);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok && req.mode !== 'navigate') cache.put(key, res.clone());
  return res;
}

async function getMedia(key) {
  const cache = await caches.open(MEDIA);
  const hit = await cache.match(key);
  if (hit) return hit;
  const res = await fetch(fresh(key)); // whole file, no Range header
  if (res.status === 200) await cache.put(key, res.clone());
  return res;
}

async function mediaFile(req) {
  const key = req.url.split(/[?#]/)[0];
  let full;
  try { full = await getMedia(key); } catch (err) { return Response.error(); }
  const range = req.headers.get('range');
  if (!range || full.status !== 200) return full;
  const buf = await full.arrayBuffer(), size = buf.byteLength;
  const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  let start = 0, end = size - 1;
  if (m && m[1] === '' && m[2] !== '') start = Math.max(0, size - Number(m[2]));
  else if (m) { start = Number(m[1]); if (m[2] !== '') end = Math.min(Number(m[2]), size - 1); }
  if (start >= size || start > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  return new Response(buf.slice(start, end + 1), {
    status: 206, statusText: 'Partial Content',
    headers: {
      'Content-Type': full.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes'
    }
  });
}

// The page sends every audio/image URL it uses; download the missing ones in the background.
self.addEventListener('message', e => {
  if (!e.data || e.data.type !== 'cache-media') return;
  const urls = (e.data.urls || []).filter(u => new URL(u).origin === location.origin);
  e.waitUntil((async () => {
    const cache = await caches.open(MEDIA);
    const todo = [];
    for (const u of urls) if (!(await cache.match(u))) todo.push(u);
    const worker = async () => { while (todo.length) { const u = todo.shift(); try { await getMedia(u); } catch (err) {} } };
    await Promise.all([worker(), worker(), worker(), worker()]);
  })());
});
