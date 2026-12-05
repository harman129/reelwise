# Build status

Updated 2026-12-05.

## Part 1: layout engine (done, pushed e8c6d32)
All 56 videos pass `node tools/review.mjs` at iPhone 13 size. False positives checked by eye are listed in `tools/review-allow.json`.

## Part 2: template kit (done, approved)
Test reels, built from templates only. Each has passed `check_reel.py` and the overlap check.
- r033 A|sikh|Ranjit Singh's modernised army: 6 scenes, 74 s, bf_emma, parch theme.
- r034 D|safe|PPE: 6 scenes, 84 s, af_heart, graph theme. Added quiz safe-2.
- r035 B|phys|Newton's laws: 5 scenes, 70 s, am_michael, chart theme.

## Part 3: rest of the queue
In progress.
Queue line N is reel r(N-1).

## Skipped
(none yet)
