"""Generate narration MP3s for the videos with Kokoro TTS, then write the clip lengths
back into each video's `dur:[...]` list in web/js/scenes/<key>.js.

Setup (once):  python3 -m venv venv && venv/bin/pip install kokoro-onnx soundfile
               model files kokoro-v1.0.onnx + voices-v1.0.bin from
               https://github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0)
               brew install lame
Usage:         venv/bin/python tools/narrate.py --models DIR [--force] [key ...]
               (no keys = every video; existing MP3s are kept unless --force)
Voice:         each video's MOTIONS entry has voice:'af_heart' | 'af_bella' | 'am_michael' |
               'bf_emma' | 'bm_george'. British voices (bf_/bm_) use en-gb pronunciation.
Remember to bump MEDIA_VERSION in web/sw.js when you replace existing MP3s.
"""
import argparse, json, os, re, subprocess, sys, tempfile
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WEB = os.path.join(ROOT, 'web')
SPEED = 1.02

ap = argparse.ArgumentParser()
ap.add_argument('--models', required=True)
ap.add_argument('--force', action='store_true')
ap.add_argument('keys', nargs='*')
a = ap.parse_args()

data = json.loads(subprocess.run(['node', os.path.join(ROOT, 'tools/extract_narration.mjs')],
                                 capture_output=True, text=True, check=True).stdout)
keys = a.keys or list(data)
tts = Kokoro(os.path.join(a.models, 'kokoro-v1.0.onnx'), os.path.join(a.models, 'voices-v1.0.bin'))

for key in keys:
    v = data[key]; voice = v['voice']; lang = 'en-gb' if voice[:1] == 'b' else 'en-us'
    durs = []
    for sc in v['scenes']:
        mp3 = os.path.join(WEB, 'audio', sc['file'])
        with tempfile.TemporaryDirectory() as td:
            wav = os.path.join(td, 'x.wav')
            if a.force or not os.path.exists(mp3):
                samples, sr = tts.create(sc['text'], voice=voice, speed=SPEED, lang=lang)
                sf.write(wav, samples, sr)
                subprocess.run(['lame', '--quiet', '-b', '56', '-m', 'm', wav, mp3], check=True)
            subprocess.run(['lame', '--quiet', '--decode', mp3, wav], check=True)
            info = sf.info(wav); d = round(info.frames / info.samplerate, 2)
        durs.append(d)
        print(f'{key:8} {voice:10} {sc["file"]:14} {d:6.2f}s', flush=True)
    js = os.path.join(WEB, 'js/scenes', f'{key}.js'); s = open(js, encoding='utf-8').read()
    new, n = re.subn(r'(^MOTIONS\.' + re.escape(key) + r'=\{[^\n]*?dur:\[)[^\]]*(\])',
                     lambda m: m.group(1) + ', '.join(str(x) for x in durs) + m.group(2), s, count=1, flags=re.M)
    if n != 1: sys.exit(f'could not update dur in {js}')
    open(js, 'w', encoding='utf-8').write(new)
