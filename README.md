# Reelwise — learning reels app (prototype → iPhone web app)

## What's here
- `web/` — the app (plain HTML/CSS/JS, no framework, no build step). This folder is what gets published.
  - `index.html` — page markup; loads the CSS and scripts below, in order
  - `css/` — `fonts` (local @font-face), `base`, `feed`, `sheets`, `motion`, `themes` (per-video art styles)
  - `js/data/` — `reels.js` (topics, plus the text reels that supply each video's quiz question), `pics.js` (photo credits)
  - `js/core/` — `state` (saved progress), `algorithm` (recommendations), `feed` (rendering, swipe tracking), `ui` (Saved sheet, toast), `patterns` (breathers), `sound` (generated music, mute)
  - `js/motion/` — `draw.js` (shared canvas drawing helpers), `engine.js` (video playback, narration, scrubbing)
  - `js/scenes/` — one file per video (`hyd`, `eng`, `emath`, …): its drawings plus its scene list (titles, narration text, timings), registered in `MOTIONS`
  - `js/main.js` — starts the app; `js/pwa.js` — registers the service worker
  - `sw.js` — service worker (offline support); `manifest.json`, `icons/` — home-screen app
  - `audio/` — narration clips (Kokoro TTS, 56 kbps mono MP3), one voice per video (see Voices below)
  - `img/` — public-domain / Creative Commons photos from Wikimedia Commons (credits shown in-app)
  - `fonts/` — Google Fonts served locally (licences in `fonts/README.txt`)
- `content/` — source material: narration scripts, scene code drafts, image source list (titles, licenses, authors)
- `.github/workflows/pages.yml` — publishes `web/` to GitHub Pages on every push to `main`

The feed is videos only: after every 3 videos comes a quick quiz about one you just watched, and every 6 a pattern breather. `pickVideo()` in `js/core/algorithm.js` chooses each video (your interests / related topics / wildcard, with cooldowns), so the app opens on a different video each time.

Adding a video: create `js/scenes/<name>.js` (drawings + `MOTIONS.<name>={topic,quiz,voice,theme,audio,dur,scenes}`, where `quiz` is the id of a text reel whose question fits) and add a `<script>` tag for it in `index.html` before `js/main.js`. Then generate its narration (below). The algorithm picks it up automatically.

## Layout zones (motion engine)
Every video screen has fixed zones, top to bottom: header (progress + topic chip), title (the HTML heading, the only title; scenes never draw one), **stage**, caption (photo credit, wraps to 2 lines), controls (scrubber + buttons; nothing is ever drawn there; respects the iPhone safe areas via `--sat`/`--sab` in `base.css`).
- Scenes draw in a fixed design space (`MV`: 400×700 for `rNNN` reels, 390×844 for the first 23 videos) and get `w,h,s` in design px with `dpr=1`.
- `engine.js` measures each scene's content box once (offscreen, sampled over its duration), then applies one uniform transform that fits it into the stage, centred, and clips to the stage. The canvas renders at the device pixel ratio (3× on iPhone 13). A scene can set `fit:[x,y,w,h]` (design px) when decoration (e.g. a starfield) would inflate the box.
- Photos (`pic`) are placed with the same transform; their credit goes in the caption line.

## Template reels (data only)
Most new reels need no drawing code: each scene sets `tpl:'<type>'` plus its content, and `js/motion/tpl.js` draws it inside a 400×470 box that the engine fits into the stage (so it can't collide with the title or controls). Text is wrapped and shrunk to fit; colours and heading font come from the theme; items appear one by one (or at `at:[seconds…]`).
Types: `photo` (img, crop, callouts, caption, sub) · `diagram` (shapes on a 0–100 grid, labels) · `steps` · `timeline` · `map` (real map + pins) · `number` (count-up) · `bars` · `beforeafter` (pictures or text panels) · `table` · `card`. Full field list at the top of `tpl.js`; examples: `js/scenes/r033.js`–`r035.js`.
New reel: plan in `content/plans/rNNN.md` → pictures with `python3 tools/addpics.py rNNN "File:…|rNNN-name" …` (public domain/CC only; registers credits) → data file `js/scenes/rNNN.js` + `<script>` tag → `venv/bin/python tools/narrate.py --models ~/.kokoro-models rNNN` → `venv/bin/python tools/check_reel.py rNNN` → `node tools/review.mjs rNNN`. Custom canvas code only when a plan says a mechanism can't be shown otherwise.

## Layout review
`node tools/review.mjs [keys…]` renders every scene in Playwright WebKit at iPhone 13 size (390×844, 3×, safe areas 47/34 px), saves screenshots to `content/review/iphone/<key>/` and checks: text vs text, text vs photo, text under the heading, text clipped by the stage, photo/credit in the control zone, credit truncated, titles drawn on the canvas. Scenes checked by eye where a flag is a false positive are listed in `tools/review-allow.json` (shown as `accepted` in the report). `node tools/sheet.mjs out.jpg imgs…` makes a contact sheet.

## Mind Games
One file per game type in `web/js/games/` (levels via `addGames`, engine in `GAME_TYPES`), shared helpers in `common.js` (screen zones, `onTap`, feed pick and signals); add its `<script>` tag before `js/main.js`. Styles in `css/games.css`. A game appears every 8–10 videos.
Chess positions are picked and verified by `tools/chesspuzzles.py` (needs `venv/bin/pip install chess`), which generates `js/games/chess-data.js`.
Checks: `node tools/test_<type>.mjs` (touch play to the win state, helpers in `tools/gametest.mjs`), `node tools/test_games_feed.mjs`, `node tools/review.mjs <type>-1 …`.

## Narration and voices
- `tools/narrate.py` reads every scene's `say` text, makes the MP3s with Kokoro TTS and writes the clip lengths back into the video's `dur:[…]`.
- Setup once: `python3 -m venv venv && venv/bin/pip install kokoro-onnx soundfile`, `brew install lame`, and the model files `kokoro-v1.0.onnx` + `voices-v1.0.bin` from github.com/thewh1teagle/kokoro-onnx releases.
- Run: `venv/bin/python tools/narrate.py --models <folder with the model files> <video names>` (add `--force` to redo existing clips; then bump `MEDIA_VERSION`).
- Voices (set per video with `voice:`): `af_heart`, `af_bella` (US female), `am_michael` (US male), `bf_emma` (UK female), `bm_george` (UK male).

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
   - Done after Phase 1: 5 narrator voices, one per video; 13 more animated videos with Wikimedia Commons photos (23 videos total).
2. Mind Games (42 reels).
3. Content batches, Core topics first, each reel visually reviewed before shipping.
4. Regenerate narration locally when needed with `tools/narrate.py` (see Narration and voices).
