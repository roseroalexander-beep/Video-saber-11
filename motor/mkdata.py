#!/usr/bin/env python3
"""mkdata.py videos/NN  -> data.js con SENTS y WORDS desde al.json"""
import sys, json, re, unicodedata
d = sys.argv[1]; A = json.load(open(d + '/al.json'))
def nrm(w):
    w = unicodedata.normalize('NFD', w.lower()); return re.sub(r'[^a-zñ0-9]', '', ''.join(c for c in w if unicodedata.category(c) != 'Mn'))
S = [{'t0': s['t0'], 't1': s['t1'], 'es': s['es']} for s in A['sents']]
W = [[nrm(w[0]), w[1], w[2]] for w in A['words']]
open(d + '/data.js', 'w').write('const SENTS=' + json.dumps(S, ensure_ascii=False) + ';\nconst WORDS=' + json.dumps(W) + ';\n')
print(len(S), 'frases', len(W), 'palabras')
