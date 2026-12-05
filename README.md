# Reelwise — learning reels app (prototype → Android)

## What's here
- `web/` — the working HTML app (open `web/index.html` through a local server, not file://, so audio seeking works)
  - `audio/` — narration clips (Kokoro TTS, voice `af_heart`, 56 kbps mono MP3)
  - `img/` — public-domain / Creative Commons photos from Wikimedia Commons (credits shown in-app)
- `content/` — source material: narration scripts, scene code drafts, image source list (titles, licenses, authors)

## Plan (agreed)
- 750 reels total. Budget: Core 17×20, Strong 23×11, Light 6×6, Extra 40, Claude's picks 20, Mind Games 42, Pattern breathers 19.
- Mind Games: chess puzzles 10 (Lichess CC0 database, engine-verified), picture puzzle 5 (6×6 and 7×7), maze 5, mini sudoku 6×6 5, color memory 4, Schulte table 4, Tower of Hanoi 4, riddles 3, sliding puzzle 2.
- Decided: picture puzzle = drag pieces from a tray onto the board (snap when correct, press-and-hold to peek at the full picture); sizes 6×6 (3 reels) and 7×7 (2 reels). Sliding puzzle = 5×5 (both reels).
- Recommendation logic: Beta/Thompson-sampling topic scores, 70% interests / 20% related / 10% wildcard, skip cooldowns (7d, 30d after 3 skips), quiz-review resurfacing, slow decay toward tier priors. All on-device.
- Rule: never animate a mechanism inaccurately — use a labelled real picture instead. Every reel gets a visual review pass before shipping.

## Target platform
- iPhone 13, as an installable web app (PWA): hosted on GitHub Pages, installed via Safari → Share → Add to Home Screen.
- No Android/Capacitor, no App Store. All browsers on iOS use WebKit; install with Safari.
- iOS notes: audio may only start after a user tap (the ▶ button handles this); iOS can clear site data if the app isn't opened for weeks; service worker caches app + audio + images for offline use.

## Phases
1. Baseline + split + PWA + GitHub Pages deploy (see PROMPTS.md, Phase 1).
2. Mind Games (42 reels).
3. Content batches, Core topics first, each reel visually reviewed before shipping.
4. Regenerate narration locally when needed: `pip install kokoro-onnx soundfile`, model files from github.com/thewh1teagle/kokoro-onnx releases (voice `af_heart`, speed 1.02, 56 kbps mono MP3).
