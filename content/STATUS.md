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
- r036 done: B|philo|Socrates: 6 scenes, bm_george, book theme, 2 pictures (David painting, Louvre bust; public domain), added quiz philo-2.
- r037 done: B|chain|What a blockchain is: 6 scenes, af_bella, cipher theme, no pictures, fingerprints labelled made-up, quiz chain-1.
- r038 done: B|psych|Memory: 6 scenes, bf_emma, chalk theme, 1 picture (Ebbinghaus, CC BY 4.0, credit shortened to Wellcome Collection), curve labelled as sketch, added quiz psych-2.
- r039 done: B|nego|BATNA: 5 scenes, am_michael, news theme, no pictures, bike prices labelled made-up, quiz nego-1.
- r040 done: D|mfg|Lathe: 6 scenes, af_heart, blue theme, 2 pictures (CC BY-SA 4.0), added quiz mfg-2.
Next: queue line 42 (r041).

## Skipped
(none yet)
