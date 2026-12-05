# Prompts for Claude Code (VS Code)

Paste one phase at a time. Test on the iPhone before moving to the next phase.

## Phase 1 — iPhone web app (PWA)

```
Read README.md first. This is Reelwise, a TikTok-style learning app prototype. The working app is web/index.html (one big file with the feed, recommendation algorithm, motion-reel engine and scenes), plus web/audio and web/img.

Target: an iPhone 13, as an installable web app (PWA) hosted on GitHub Pages and added to the home screen from Safari. Not Android, not the App Store.

Phase 1 goal: get it installed on my iPhone without changing how it looks or behaves.

1. Run git init and commit everything as the baseline.
2. Split web/index.html into separate files (styles, data/reels, feed + algorithm, motion engine, scenes per video). Plain HTML/CSS/JS, no framework. Confirm it still works exactly the same on a local server.
3. Make it a PWA: manifest.json, app icons (including apple-touch-icon), standalone full-screen display, iPhone safe-area padding, and a service worker that caches the app, audio and images so it works offline.
4. Download the Google Fonts it uses and serve them locally, so nothing depends on outside servers.
5. Check iOS Safari specifics: audio starts after the first tap and keeps working when swiping between videos; the mute button controls all sound; vertical swiping and scroll-snap feel right; no rubber-band glitches.
6. Set up GitHub Pages deployment and give me exact step-by-step instructions: create the repo, push, enable Pages, then open the link in Safari on my iPhone and Add to Home Screen.

Rules:
- Don't add, remove or rewrite any reel content in this phase.
- Commit after each step with a clear message.
- If anything is unclear, ask me before guessing.
```

## Phase 2 — Mind Games

```
Phase 2: build the Mind Games category described in README.md (42 single-player reels).
Order: picture puzzle first (drag pieces from a tray; 6×6 ×3 and 7×7 ×2; snap when correct; press-and-hold to peek; pictures from the public-domain/CC images in web/img or Wikimedia Commons with credits), then the 5×5 sliding puzzle (2 reels), then chess puzzles, maze, mini sudoku 6×6, color memory, Schulte table, Tower of Hanoi, riddles.
Chess puzzles must come from the Lichess CC0 puzzle database and be verified with python-chess.
Games appear in the feed every 8–10 reels and feed the recommendation algorithm (finish = topic up + harder next time; quit early = down).
Show me each game working on my iPhone before moving to the next one. Commit after each game.
```

## Phase 3 — Content batches

```
Phase 3: write reels for the Core topics in README.md, one topic at a time (20 reels each). Follow the existing reel format. Every fact must be accurate; if a mechanism can't be animated accurately, use a labelled public-domain/CC picture instead. After each batch, render screenshots of every reel and fix layout, overlap or accuracy problems before showing me.
```
