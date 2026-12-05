#!/usr/bin/env python3
"""Fetch Wikimedia Commons pictures for one reel and register their credits.

Usage:  python3 tools/addpics.py r033 "File:Some picture.jpg|r033-name" ["File:…|r033-other" …]
For each picture: runs tools/wikimedia.py (public domain / CC only, saves web/img/<name>.jpg),
retrying with backoff when Commons rate-limits, then adds or replaces the entry in
web/js/data/pics.js (one Object.assign block per reel) and content/image_sources.json.
"""
import json, os, re, subprocess, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
key, specs = sys.argv[1], sys.argv[2:]
got = []
for spec in specs:
    title, name = spec.rsplit('|', 1)
    for attempt in range(6):
        r = subprocess.run([sys.executable, os.path.join(ROOT, 'tools/wikimedia.py'), '--title', title, '--name', name],
                           cwd=ROOT, capture_output=True, text=True)
        try:
            d = json.loads(r.stdout.strip().splitlines()[-1])
            got.append(d)
            print(f"ok   {name}: {d['lic']} · {d['artist']}", flush=True)
            break
        except Exception:
            err = (r.stderr.strip().splitlines() or ['?'])[-1]
            if '429' not in err and 'Too Many' not in err:
                sys.exit(f'FAIL {name}: {err}')
            time.sleep(20 * (attempt + 1))
    else:
        sys.exit(f'FAIL {name}: still rate-limited')
    time.sleep(6)

# pics.js: one block per reel, replaced as a whole
pj = os.path.join(ROOT, 'web/js/data/pics.js')
src = open(pj, encoding='utf-8').read()
block_re = re.compile(r'\n/\* photos for ' + re.escape(key) + r'\b[^\n]*\*/\nObject\.assign\(PICS,(\{.*?\})\);\n', re.S)
m = block_re.search(src)
entries = json.loads(m.group(1)) if m else {}
for d in got:
    entries[d['name']] = {'ar': d['ar'], 'credit': d['credit'], 'page': d['page']}
block = f'\n/* photos for {key} */\nObject.assign(PICS,{json.dumps(entries, ensure_ascii=False)});\n'
src = block_re.sub(lambda _: block, src) if m else src.rstrip('\n') + '\n' + block
open(pj, 'w', encoding='utf-8').write(src)

# image_sources.json
isj = os.path.join(ROOT, 'content/image_sources.json')
lst = json.load(open(isj, encoding='utf-8'))
names = {d['name'] for d in got}
lst = [x for x in lst if x.get('name') not in names]
for d in got:
    lst.append({k: d[k] for k in ('title', 'w', 'h', 'mime', 'lic', 'artist', 'page')} | {'key': key, 'name': d['name'], 'file': d['file']})
json.dump(lst, open(isj, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'registered {len(got)} picture(s) for {key}')
