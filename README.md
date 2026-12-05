# Reelwise — learning reels app (prototype → iPhone web app)

## What's here
- `web/` — the app (plain HTML/CSS/JS, no framework, no build step). This folder is what gets published.
  - `index.html` — page markup; loads the CSS and scripts below, in order
  - `css/` — `fonts` (local @font-face), `base`, `feed`, `sheets`, `motion`, `themes` (per-video art styles)
  - `js/data/` — `reels.js` (topics + all text reels), `pics.js` (photo credits)
  - `js/core/` — `state` (saved progress), `algorithm` (recommendations), `feed` (rendering, swipe tracking), `ui` (Saved sheet, toast), `patterns` (breathers), `sound` (generated music, mute)
  - `js/motion/` — `draw.js` (shared canvas drawing helpers), `engine.js` (video playback, narration, scrubbing)
  - `js/scenes/` — one file per video (`hyd`, `eng`, `emath`, …): its drawings plus its scene list (titles, narration text, timings), registered in `MOTIONS`
  - `js/main.js` — starts the app; `js/pwa.js` — registers the service worker
  - `sw.js` — service worker (offline support); `manifest.json`, `icons/` — home-screen app
  - `audio/` — narration clips (Kokoro TTS, voice `af_heart`, 56 kbps mono MP3)
  - `img/` — public-domain / Creative Commons photos from Wikimedia Commons (credits shown in-app)
  - `fonts/` — Google Fonts served locally (licences in `fonts/README.txt`)
- `content/` — source material: narration scripts, scene code drafts, image source list (titles, licenses, authors)
- `.github/workflows/pages.yml` — publishes `web/` to GitHub Pages on every push to `main`

Adding a video: create `js/scenes/<name>.js` (drawings + `MOTIONS.<name>={topic,quiz,…}`, where `quiz` is the id of a text reel whose question fits) and add a `<script>` tag for it in `index.html` before `js/main.js`. The algorithm picks it up automatically.

## Run locally
Use a server that supports byte ranges (Safari won't play audio otherwise; `python -m http.server` doesn't):
```
npx http-server web -c-1
```
Then open http://localhost:8080. Locally the service worker fetches app files from the network first, so edits show up on reload.

## Deploy + install on iPhone
- Every push to `main` deploys to `https://<your-username>.github.io/reelwise/` (repo Settings → Pages → Source: GitHub Actions, set once).
- Install: open that link in **Safari** on the iPhone → Share → **Add to Home Screen** → Add. Then open the app once from the home screen on Wi-Fi and leave it open about a minute so it downloads all audio and photos (the home-screen app has its own storage, separate from Safari).
- Updates: after a deploy, close the app (swipe it away) and open it again — it picks up the new version in the background; the next launch shows it.
- **Replaced an audio or image file but kept its name** (e.g. regenerated narration)? Bump `MEDIA_VERSION` in `web/sw.js`, or phones keep the old cached file.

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
   - Next, right after Phase 1: narrator voices — 5 Kokoro voices (3 female / 2 male; 3 US + 2 British), one per video, matched to the topic. Bump `MEDIA_VERSION` in `web/sw.js` when the MP3s are replaced.
2. Mind Games (42 reels).
3. Content batches, Core topics first, each reel visually reviewed before shipping.
4. Regenerate narration locally when needed: `pip install kokoro-onnx soundfile`, model files from github.com/thewh1teagle/kokoro-onnx releases (voice `af_heart`, speed 1.02, 56 kbps mono MP3).
