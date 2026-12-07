#!/usr/bin/env python3
"""unir.py DIR  → une en data.js las frases cortas que terminan en «:» con la siguiente («Lunes:» + «21 y 38 grados.»),
para que el subtítulo no parpadee. Solo si la frase unida cabe en ~80 caracteres y no hay una pausa larga. Uso: después de nuevo.sh."""
import sys, json, re
p = sys.argv[1] + '/data.js'; s = open(p).read()
m = re.search(r'const SENTS=(\[.*?\]);?\s*(?=const|$)', s, re.S); S = json.loads(m.group(1)); out = []
for x in S:
    if out and out[-1]['es'].endswith(':') and len(out[-1]['es']) <= 34 and len(out[-1]['es']) + len(x['es']) < 84 and x['t0'] - out[-1]['t1'] < .75:
        out[-1]['es'] += ' ' + x['es']; out[-1]['t1'] = x['t1']
    else: out.append(dict(x))
for x in out:
    x['es'] = re.sub(r'(\d[\d.,]*) ([−+×÷]) (\d[\d.,]*), (\d)', r'\1 \2 \3 = \4', x['es'])
s = s[:m.start(1)] + json.dumps(out, ensure_ascii=False) + s[m.end(1):]; open(p, 'w').write(s)
for i, x in enumerate(out): print(i, round(x['t0'], 2), round(x['t1'], 2), x['es'])
