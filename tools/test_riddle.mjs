// Plays every riddle in Playwright WebKit (iPhone 13 viewport) with touch events, to the revealed answer.
// First proves each answer from the facts in its `check` field. Usage: node tools/test_riddle.mjs
import { openGame, check, done } from './gametest.mjs';

// river: breadth-first search over (items already across, side of the farmer)
function river({ size, eats, seats, crossings, plan }) {
  const items = Object.keys(size), safe = s => !eats.some(([a, b]) => s.includes(a) && s.includes(b));
  const subsets = L => L.reduce((out, x) => out.concat(out.map(s => [...s, x])), [[]]);
  const step = (across, side, load) => {
    const here = items.filter(x => across.includes(x) === (side === 1));
    if (!load.every(x => here.includes(x)) || load.reduce((n, x) => n + size[x], 0) > seats) return null;
    const next = side ? across.filter(x => !load.includes(x)) : [...across, ...load];
    const left = items.filter(x => !next.includes(x));
    return next.length === items.length || safe(side ? next : left) ? next : null;
  };
  let layer = [[]], n = 0; const seen = new Set();
  while (layer.length && !layer.some(s => s.length === items.length && n % 2)) {
    const out = [];
    for (const s of layer) for (const load of subsets(items)) {
      const t = step(s, n % 2, load); if (!t) continue;
      const k = [...t].sort() + '|' + (n + 1) % 2; if (!seen.has(k)) { seen.add(k); out.push(t) }
    }
    layer = out; n++;
  }
  let s = []; for (const [i, load] of plan.entries()) s = s && step(s, i % 2, load);
  return n === crossings && !!s && s.length === items.length && plan.length === crossings;
}
// doors: only one choice of door makes exactly one sign true
function doors({ red, limit, door }) {
  const ok = ['red', 'blue'].filter(g => [g !== 'blue', red.split(/\s+/).length < limit].filter(Boolean).length === 1);
  return ok.length === 1 && ok[0] === door;
}
// dollar: the money adds up, and the puzzle's wrong sum is exactly one short
function dollar({ people, each, price, back, kept }) {
  const total = people * each, paid = people * (each - back);
  return total - price === people * back + kept && paid === price + kept && paid + people * back === total && paid + kept === total - 1;
}
const proofs = [river, doors, dollar];

for (let level = 1; level <= 3; level++) {
  const g = await openGame('riddle-' + level);
  const { page, key } = g;
  const d = await page.evaluate(key => __rw.GAMES[key], key);
  check(proofs[level - 1](d.check), `${key}: answer proved by code`);
  if (level === 2) check(d.q.some(t => t.includes(d.check.red)), `${key}: the checked sign is the one shown`);
  const answered = () => page.evaluate(() => !!document.querySelector('.reel.game .rid.ans'));
  const before = await g.score();
  const at = await g.centre('.rid');
  await g.drag(at, [at[0], at[1] - 120]);
  await g.longPress(at, 800);
  await page.touchscreen.tap(...at);
  check(!(await answered()) && !(await g.score()).solved, `${key}: swiping, holding or tapping the text keeps the answer hidden`);
  await g.shot('play');
  await g.tap('.gbtn');
  check(await answered() && await page.evaluate(() => !!document.querySelector('.reel.game.won')), `${key}: tap reveals the answer`);
  const after = await g.score();
  check(after.solved === 1 && after.a > before.a, `${key}: finish reported to the algorithm`);
  await g.shot('win');
  await g.tap('.gbtn');
  check(!(await answered()), `${key}: can read the riddle again`);
  await g.tap('.gbtn');
  check((await g.score()).solved === 1, `${key}: counted only once`);
  await g.close();
}
await done();
