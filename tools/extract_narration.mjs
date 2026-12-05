// Prints every video's narration as JSON: {key: {voice, audio, scenes:[{file, text}]}}.
// Reads web/js/scenes/*.js directly; unknown names (drawing helpers) are stubbed, nothing is drawn.
import fs from 'node:fs';
import path from 'node:path';
const dir = path.join(path.dirname(new URL(import.meta.url).pathname), '../web/js/scenes');
const MOTIONS = {};
const stub = new Proxy(function () {}, { get: () => stub, apply: () => stub });
const scope = new Proxy({ MOTIONS }, {
  has: (t, k) => !(k in globalThis) || k === 'MOTIONS',
  get: (t, k) => (k in t ? t[k] : k === Symbol.unscopables ? undefined : stub),
});
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort()) {
  new Function('scope', 'with (scope) {' + fs.readFileSync(path.join(dir, f), 'utf8') + '\n}')(scope);
}
const out = {};
for (const [k, M] of Object.entries(MOTIONS)) {
  out[k] = { voice: M.voice || 'af_heart', audio: M.audio,
    scenes: M.scenes.map((s, i) => ({ file: `${s.a || M.audio + '-' + (i + 1)}.mp3`, text: s.say })) };
}
process.stdout.write(JSON.stringify(out, null, 1));
