// Feed checks for Mind Games: spacing, quick-skip signal, level order. Usage: node tools/test_games_feed.mjs
import { openGame, check, done } from './gametest.mjs';
const g = await openGame('colormem-1');
const r = await g.page.evaluate(() => {
  const it = window.__game, a = S.topics.games.a, b = S.topics.games.b;
  leaveGame(it, 1);
  const skip = { db: S.topics.games.b - b, cool: rs('g:colormem-1').cool > Date.now() + 6 * DAY };
  const picks = () => Array.from({ length: 60 }, () => pickGame([]));
  const cooling = picks();
  rs('g:colormem-1').cool = 0; rs('g:colormem-1').solved = 1; S.lastGame = null; // pickGame prefers a type other than the last one
  const next = picks().filter(k => k.startsWith('colormem'));
  const feedEl = document.getElementById('feed'); feedEl.innerHTML = ''; items.length = 0; active = null; sinceGame = 0; sinceQuiz = 0; sincePat = 0;
  rs('g:colormem-1').solved = 0; append(30);
  const types = items.map(i => i.type), at = types.indexOf('game');
  return { skip, cooling, next, at, videos: types.slice(0, at).filter(t => t === 'motion').length, keys: items.filter(i => i.type === 'game').map(i => i.key) };
});
check(r.skip.db === 1 && r.skip.cool, 'quick skip = topic down + 7-day cooldown');
check(!r.cooling.includes('colormem-1'), 'a skipped game is not offered again at once');
check(r.next.length > 0 && r.next.every(k => k === 'colormem-2'), 'solving a level unlocks the next one');
check(r.at >= 0 && r.videos >= 8 && r.videos <= 10, `first game in the feed after ${r.videos} videos`);
check(new Set(r.keys).size === r.keys.length, 'the same game is not queued twice');
await g.close();
await done();
