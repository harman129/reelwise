#!/usr/bin/env python3
"""Automated checks for one reel. Exit 0 only when everything passes.

Usage:  python3 tools/check_reel.py <key>
Checks:
 1. data loads (scene file parses, MOTIONS entry complete, topic/quiz/voice/theme valid)
 2. every scene's MP3 exists and its real duration matches dur[i]
 3. every picture used by the reel has a credit, and every credited picture has a file
"""
import json, os, re, subprocess, sys
import soundfile as sf

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WEB = os.path.join(ROOT, 'web')
key = sys.argv[1]
errors = []


def note(msg):
    print('  ok  ' + msg)


# 1 · scenes + narration summary (this parses every scene file, so it fails on syntax errors)
try:
    data = json.loads(subprocess.run(
        ['node', os.path.join(ROOT, 'tools/extract_narration.mjs')],
        capture_output=True, text=True, check=True).stdout)
except subprocess.CalledProcessError as e:
    sys.exit('FAIL: scene files did not load:\n' + e.stderr)
if key not in data:
    sys.exit(f'FAIL: MOTIONS.{key} is not registered')
v = data[key]
scenes = v['scenes']
note(f'MOTIONS.{key} registered: {len(scenes)} scenes, voice {v["voice"]}')

js = open(os.path.join(WEB, 'js/scenes', key + '.js'), encoding='utf-8').read()
mt = re.search(r'MOTIONS\.' + key + r'=\{(.*?)^\]\};', js, re.S | re.M)
if not mt:
    sys.exit(f'FAIL: could not read MOTIONS.{key} definition')
body = mt.group(1)
dur = [float(x) for x in re.search(r'dur:\[([^\]]*)\]', body).group(1).split(',')]
topic = re.search(r"topic:'([^']+)'", body).group(1)
quiz = re.search(r"quiz:'([^']+)'", body).group(1)
theme = re.search(r"theme:'([^']+)'", body).group(1)
audio = re.search(r"audio:'([^']+)'", body).group(1)
if len(dur) != len(scenes):
    errors.append(f'dur has {len(dur)} entries but there are {len(scenes)} scenes')

# topics + quizzes + pics (evaluated the same way the app loads them)
eval_js = """
const fs=require('fs');
const strip=s=>s.replace(/\\b(const|let)\\s+/g,'');
const picsSrc=strip(fs.readFileSync('web/js/data/pics.js','utf8'));
const reelsSrc=strip(fs.readFileSync('web/js/data/reels.js','utf8'));
const fn=new Function('PICS','MOTIONS','GROUPS','TIERN','TOPICS','TOP','RAW','cnt','REELS','RBYID',
  picsSrc+'\\n'+reelsSrc+'\\nreturn {TOP,RBYID,PICS};');
const out=fn({},{},{},{},[],[],[],0,[],{});
const pics={};for(const [n,p] of Object.entries(out.PICS))if(n.startsWith(__K__))pics[n]=p;
console.log(JSON.stringify({topicExists:!!out.TOP[__T__],quizExists:!!out.RBYID[__Q__],pics}));
"""
eval_js = eval_js.replace('__K__', json.dumps(key)).replace('__T__', json.dumps(topic)).replace('__Q__', json.dumps(quiz))
ev = json.loads(subprocess.run(['node', '-e', eval_js], cwd=ROOT,
                               capture_output=True, text=True, check=True).stdout)
if not ev['topicExists']:
    errors.append(f"topic '{topic}' is not a known topic")
if not ev['quizExists']:
    errors.append(f"quiz '{quiz}' is not a known text reel")
note(f'topic {topic!r}, quiz {quiz!r}, theme {theme!r}')

# 2 · audio exists and matches timing
for i, sc in enumerate(scenes):
    f = sc['file']
    p = os.path.join(WEB, 'audio', f)
    if not os.path.exists(p):
        errors.append(f'missing audio {f}')
        continue
    info = sf.info(p)
    real = round(info.frames / info.samplerate, 2)
    want = dur[i] if i < len(dur) else None
    if want is not None and abs(real - want) > 0.06:
        errors.append(f'{f}: real {real}s vs dur[{i}]={want}s')
note(f'audio present and matches dur for all {len(scenes)} scenes')

# 3 · every picture has a credit (both directions)
credited = set(ev['pics'].keys())
files = set(n[:-4] for n in os.listdir(os.path.join(WEB, 'img')) if n.startswith(key + '-') and n.endswith('.jpg'))
for n in files - credited:
    errors.append(f'image {n}.jpg has no PICS credit')
for n in credited - files:
    errors.append(f'PICS entry {n} has no image file')
for n, p in ev['pics'].items():
    if not p.get('credit', '').strip():
        errors.append(f'PICS[{n}] has an empty credit')
note(f'{len(credited)} pictures, all credited and present')

if errors:
    print('FAIL:')
    for e in errors:
        print('  - ' + e)
    sys.exit(1)
print('ALL CHECKS PASS for ' + key)
