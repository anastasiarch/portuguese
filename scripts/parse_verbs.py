import re, json, subprocess
txt = subprocess.run(['pdftotext','-layout','/Users/anastasiia/Downloads/999-portuguese-verbs-list-PDF.pdf','-'],capture_output=True,text=True).stdout
verbs = {}
cell = re.compile(r'([A-ZÁÀÂÃÉÊÍÓÔÕÚÇ][a-záàâãéêíóôõúç\-]+)\s{2,}(to\b.*?)(?=\s{2,}[A-ZÁÀÂÃÉÊÍÓÔÕÚÇ][a-záàâãéêíóôõúç\-]+\s{2,}to\b|$)')
last = None
for line in txt.splitlines():
    s = line.rstrip()
    if not s.strip() or 'language-blueprints' in s or 'VERBS LIST' in s or s.startswith('999 PORT') or s.startswith('All '):
        continue
    ms = list(cell.finditer(s.strip()))
    if ms:
        for m in ms:
            last = [m.group(1), m.group(2).strip()]
            verbs.setdefault(m.group(1).lower(), last)
    elif last is not None and not s.startswith(' '*5):
        last[1] += s.strip()
    elif last is not None:
        last[1] += s.strip()
out = [{'pt': k, 'en': v[1]} for k, v in verbs.items()]
json.dump(out, open('/tmp/verbs_raw.json','w'), ensure_ascii=False, indent=0)
print(len(out))

# post-process fixes
d = {x['pt']: x['en'] for x in out}
d['contribuir'] = 'to contribute'; d['cumprimentar'] = 'to greet'
d['relatar'] = 'to report'; d['responsabilizar'] = 'to hold accountable'
d['vagar'] = 'to wander'
d['pôr'] = 'to put'; d['jantar'] = 'to have dinner'
for k in list(d):
    d[k] = d[k].lower().strip()
res = []
for k in sorted(d):
    g = 'or' if k == 'pôr' else k[-2:]
    res.append({'pt': k, 'en': d[k], 'group': g})
json.dump(res, open('src/data/verbs.json', 'w'), ensure_ascii=False, indent=0)
print(len(res), [x for x in res if x['pt'] in ('ser','estar','haver','pôr','jantar','ir','ter')])
