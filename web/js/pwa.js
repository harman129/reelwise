/* ============ PWA: offline support for the installed app ============ */
/* Registers the service worker, hands it every narration clip and photo the videos use
   (so they are downloaded once for offline viewing), and asks iOS to keep our storage. */
(() => {
  if (!('serviceWorker' in navigator)) return;
  const mediaUrls = () => {
    const urls = new Set();
    for (const M of Object.values(MOTIONS)) M.scenes.forEach((sc, i) => urls.add(`audio/${sc.a || (M.audio + '-' + (i + 1))}.mp3`));
    for (const n of Object.keys(PICS)) urls.add(`img/${n}.jpg`);
    return [...urls].map(u => new URL(u, location.href).href);
  };
  addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .then(() => navigator.serviceWorker.ready)
      .then(reg => { if (reg.active) reg.active.postMessage({ type: 'cache-media', urls: mediaUrls() }); })
      .catch(() => {});
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  });
})();
