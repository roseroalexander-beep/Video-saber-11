"""oye.py voz.json mezcla.json → palabras que el reconocedor oye en la voz sola y pierde en la mezcla (ts.json de motor/ts.py)"""
import json, re, difflib, sys
def W(p):
    o = []
    for g in json.load(open(p))['segs']:
        t = g.get('text') or g.get('texto') or ''.join(str(x) for x in g.get('tok', g.get('tokens', []))) if isinstance(g, dict) else ' '.join(str(x) for x in g if isinstance(x, str))
        a = next((g[k] for k in ('t0', 'start', 'a', 's') if k in g), 0) if isinstance(g, dict) else 0
        o += [(x, a) for x in re.findall(r'[a-záéíóúñü0-9]+', t.lower())]
    return o
a, b = W(sys.argv[1]), W(sys.argv[2]); s = difflib.SequenceMatcher(None, [x[0] for x in a], [x[0] for x in b], autojunk=False)
print(len(a), len(b), 'palabras · igual', round(s.ratio(), 3))
for op, i1, i2, j1, j2 in s.get_opcodes():
    if op != 'equal': print(op, 'seg', round(a[min(i1, len(a) - 1)][1], 1), [x[0] for x in a[i1:i2]], '→', [x[0] for x in b[j1:j2]])
