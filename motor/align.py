#!/usr/bin/env python3
"""Alinea el guion (texto exacto) con la transcripción por frases de Whisper.
uso: align.py guion.txt ts.json audio.mp3 salida.json
salida: {"words":[[token, t0, t1], ...], "sents":[{"es":texto_pantalla,"raw":texto,"t0","t1","w0","w1"}]}
Los tiempos son del audio original (sin recortar)."""
import sys, json, re, unicodedata, difflib, subprocess, numpy as np

g_txt, ts_f, au, out = sys.argv[1:5]
TS = json.load(open(ts_f))

def nrm(w):
    w = unicodedata.normalize('NFD', w.lower())
    return re.sub(r'[^a-zñ0-9]', '', ''.join(c for c in w if unicodedata.category(c) != 'Mn'))

# ---------- números hablados -> cifras (solo para mostrar) ----------
U = {'cero':0,'un':1,'uno':1,'una':1,'dos':2,'tres':3,'cuatro':4,'cinco':5,'seis':6,'siete':7,'ocho':8,'nueve':9,
     'diez':10,'once':11,'doce':12,'trece':13,'catorce':14,'quince':15,'dieciseis':16,'diecisiete':17,'dieciocho':18,
     'diecinueve':19,'veinte':20,'veintiun':21,'veintiuno':21,'veintidos':22,'veintitres':23,'veinticuatro':24,
     'veinticinco':25,'veintiseis':26,'veintisiete':27,'veintiocho':28,'veintinueve':29}
D = {'treinta':30,'cuarenta':40,'cincuenta':50,'sesenta':60,'setenta':70,'ochenta':80,'noventa':90}
C = {'cien':100,'ciento':100,'doscientos':200,'trescientos':300,'cuatrocientos':400,'quinientos':500,
     'seiscientos':600,'setecientos':700,'ochocientos':800,'novecientos':900}
def isnum(w): return w in U or w in D or w in C or w in ('mil', 'millon', 'millones')
def parse(ws, raw=None):
    """ws: lista normalizada desde i; raw: tokens originales (para cortar en la puntuación)"""
    tot, cur, i, used, last = 0, 0, 0, 0, None
    while i < len(ws):
        w = ws[i]
        if w in U:
            if last in ('U', 'D'): break
            cur += U[w]; last = 'U'
        elif w in D:
            if last in ('U', 'D'): break
            cur += D[w]; last = 'D'
            if i + 2 < len(ws) and ws[i+1] == 'y' and ws[i+2] in U and U[ws[i+2]] < 10 and not (raw and re.search(r'[,.:;?!]$', raw[i])):
                cur += U[ws[i+2]]; i += 2; last = 'U'
        elif w in C:
            if last in ('U', 'D', 'C'): break
            cur += C[w]; last = 'C'
        elif w == 'mil': cur = (cur or 1) * 1000; tot += cur; cur = 0; last = 'M'
        elif w in ('millon', 'millones'): cur = (cur or 1) * 1000000; tot += cur; cur = 0; last = 'M'
        else: break
        i += 1; used = i
        if raw and i - 1 < len(raw) and re.search(r'[,.:;?!]$', raw[i-1]): break
    return (tot + cur, used) if used else (None, 0)
def fmt(v):
    s = f'{v:,}'.replace(',', '.')
    return s
def display(raw):
    toks = raw.split(' ')
    out, i = [], 0
    while i < len(toks):
        n = [nrm(t) for t in toks[i:i+8]]
        # «la a/be/ce/de» -> letra de opción
        if n[0] == 'la' and len(n) > 1 and n[1] in ('a', 'be', 'ce', 'de') and re.match(r'^(a|be|ce|de)[\.,:;]?$', toks[i+1].lower()):
            L = {'a':'A','be':'B','ce':'C','de':'D'}[n[1]]
            out.append(toks[i] + ' ' + L + re.sub(r'^[a-zA-Z]+', '', toks[i+1])); i += 2; continue
        if n[0] == 'bajo' and len(n) > 1 and n[1] == 'cero':
            out += toks[i:i+2]; i += 2; continue
        if n[0] == 'paso' and len(n) > 1 and n[1] == 'uno':
            out.append(toks[i]); out.append('1' + re.sub(r'^[^\W\d_]+', '', toks[i+1])); i += 2; continue
        neg = n[0] == 'menos' and len(n) > 1 and isnum(n[1]) and not (len(out) and re.search(r'\d$', out[-1]))
        j = 1 if neg else 0
        if isnum(n[j]) and not (n[j] in ('un','una','uno') and not (len(n) > j+1 and n[j+1] in ('mil','millon'))):
            v, k = parse(n[j:], toks[i+j:i+8])
            k += j
            tail = re.sub(r'^.*?([\.,:;?!»]*)$', r'\1', toks[i+k-1])
            s = ('−' if neg else '') + fmt(v)
            # decimales: «coma cinco»
            if k < len(n) and n[k] == 'coma' and k+1 < len(n) and isnum(n[k+1]):
                v2, k2 = parse(n[k+1:], toks[i+k+1:i+8])
                s += ',' + str(v2); k += 1 + k2
                tail = re.sub(r'^.*?([\.,:;?!»]*)$', r'\1', toks[i+k-1])
            if k + 1 < len(n) + 1 and i + k + 1 < len(toks) + 1 and k + 1 <= len(n) and n[k:k+2] == ['por', 'ciento']:
                s += ' %'; k += 2
                tail = re.sub(r'^.*?([\.,:;?!»]*)$', r'\1', toks[i+k-1])
            out.append(s + tail); i += k; continue
        out.append(toks[i]); i += 1
    s = ' '.join(out)
    s = s.replace('Alex Erre Mate', 'AlexRMate').replace('Saber 11 de Matemáticas', 'Saber 11 de Matemáticas')
    s = re.sub(r'(\d) menos menos (\d[\d.]*(?:,\d+)?)([,.:;]?)', r'\1 − (−\2)\3', s)
    s = re.sub(r'(\d) menos −(\d[\d.]*(?:,\d+)?)([,.:;]?)', r'\1 − (−\2)\3', s)
    s = re.sub(r'(\d) − −(\d[\d.]*(?:,\d+)?)([,.:;]?)', r'\1 − (−\2)\3', s)
    s = re.sub(r'(\d) menos (\d)', r'\1 − \2', s)
    s = re.sub(r'(\d) más (\d)', r'\1 + \2', s)
    return s


UN = ['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciseis','diecisiete','dieciocho','diecinueve','veinte','veintiuno','veintidos','veintitres','veinticuatro','veinticinco','veintiseis','veintisiete','veintiocho','veintinueve']
DE = {3:'treinta',4:'cuarenta',5:'cincuenta',6:'sesenta',7:'setenta',8:'ochenta',9:'noventa'}
CE = {1:'ciento',2:'doscientos',3:'trescientos',4:'cuatrocientos',5:'quinientos',6:'seiscientos',7:'setecientos',8:'ochocientos',9:'novecientos'}
def n2w(n):
    if n < 30: return [UN[n]]
    if n < 100: return [DE[n//10]] + (['y', UN[n%10]] if n % 10 else [])
    if n < 1000:
        if n == 100: return ['cien']
        return [CE[n//100]] + (n2w(n % 100) if n % 100 else [])
    if n < 1000000:
        k, r = divmod(n, 1000)
        return ([] if k == 1 else n2w(k)) + ['mil'] + (n2w(r) if r else [])
    k, r = divmod(n, 1000000)
    return (['un', 'millon'] if k == 1 else n2w(k) + ['millones']) + (n2w(r) if r else [])
def numwords(w):
    m = re.fullmatch(r'([−-]?)(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?(%?)[\.,:;?!]*', w)
    if not m: return None
    out = (['menos'] if m.group(1) else []) + n2w(int(m.group(2).replace('.', '')))
    if m.group(3): out += ['coma'] + n2w(int(m.group(3)))
    if m.group(4): out += ['por', 'ciento']
    return out

# ---------- guion y transcripción ----------
raw = open(g_txt).read().strip()
toks = raw.split()                       # tokens con puntuación
S = [nrm(t) for t in toks]
segs = TS['segs']
Tw, Tseg = [], []
def tnorm(t):
    r = []
    for w in t.split():
        nw = numwords(w)
        if nw: r += nw; continue
        x = nrm(w)
        if not x: continue
        r.append(x)
    return r
for si, (a, b, t) in enumerate(segs):
    for w in tnorm(t): Tw.append(w); Tseg.append(si)
sm = difflib.SequenceMatcher(None, Tw, S, autojunk=False)
t2s = {}
for blk in sm.get_matching_blocks():
    for k in range(blk.size): t2s[blk.a + k] = blk.b + k
# primer token de guion de cada segmento
first = []
for si in range(len(segs)):
    idx = [t2s[k] for k in range(len(Tw)) if Tseg[k] == si and k in t2s]
    first.append(min(idx) if idx else None)
# rellenar huecos y forzar monotonía
bounds = [0]
for si in range(1, len(segs)):
    f = first[si]
    lastv = max([b for b in bounds if b is not None] or [0])
    if f is None or f <= lastv: f = None
    bounds.append(f)
for si in range(len(bounds)):
    if bounds[si] is None:
        # interpolar por tiempo entre vecinos
        prv = max(k for k in range(si) if bounds[k] is not None)
        nxt = next((k for k in range(si+1, len(bounds)) if bounds[k] is not None), None)
        hi = bounds[nxt] if nxt is not None else len(toks)
        ta, tb = segs[prv][0], (segs[nxt][0] if nxt is not None else segs[-1][1])
        bounds[si] = int(bounds[prv] + (hi - bounds[prv]) * (segs[si][0] - ta) / max(.01, tb - ta))
bounds.append(len(toks))

# ---------- pausas por energía ----------
sr = 16000
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', au, '-ac', '1', '-ar', str(sr), '-f', 's16le', '-'],
                                 capture_output=True).stdout, np.int16).astype(np.float32) / 32768
hop = 160
rms = np.sqrt(np.convolve(x ** 2, np.ones(hop) / hop, 'same')[::hop] + 1e-12)
db = 20 * np.log10(rms + 1e-9)
thr = np.percentile(db, 95) - 32
low = db < thr
pauses = []
i = 0
while i < len(low):
    if low[i]:
        j = i
        while j < len(low) and low[j]: j += 1
        if (j - i) * 0.01 >= 0.07: pauses.append(((i + j) / 2 * 0.01, (j - i) * 0.01))
        i = j
    else: i += 1
pm = np.array([p[0] for p in pauses]) if pauses else np.array([0.0])

# ---------- tiempos por token ----------
words = [None] * len(toks)
for si, (a, b, _) in enumerate(segs):
    w0, w1 = bounds[si], bounds[si + 1]
    if w1 <= w0: continue
    L = [len(re.sub(r'[^\wáéíóúñü]', '', toks[k])) + 1.0 for k in range(w0, w1)]
    # pausa extra estimada tras puntuación
    for k in range(w0, w1 - 1):
        if re.search(r'[\.\?\!:;]$', toks[k]): L[k - w0] += 6
        elif re.search(r',$', toks[k]): L[k - w0] += 3
    cum = np.concatenate([[0], np.cumsum(L)]) / sum(L)
    anchors = [(0, a), (len(L), b)]
    for k in range(w0, w1 - 1):
        if re.search(r'[\.\?\!:;,]$', toks[k]):
            exp = a + cum[k - w0 + 1] * (b - a)
            c = pm[(pm > a + .2) & (pm < b - .2)]
            if len(c):
                p = c[np.argmin(abs(c - exp))]
                tol = 1.4 if not toks[k].endswith(',') else .7
                if abs(p - exp) < tol: anchors.append((k - w0 + 1, p))
    anchors.sort()
    # monotonía
    fa = [anchors[0]]
    for q in anchors[1:]:
        if q[1] > fa[-1][1] + .05 and q[0] > fa[-1][0]: fa.append(q)
    if fa[-1][0] != len(L): fa[-1] = (len(L), b)
    for (i0, ta), (i1, tb) in zip(fa, fa[1:]):
        cc = np.concatenate([[0], np.cumsum(L[i0:i1])]); cc /= cc[-1]
        # descontar la pausa al final de una frase (aprox 0,25 s)
        tb2 = tb - (.18 if i1 < len(L) else 0)
        for k in range(i0, i1):
            words[w0 + k] = [toks[w0 + k], round(ta + cc[k - i0] * (tb2 - ta), 3), round(ta + cc[k - i0 + 1] * (tb2 - ta), 3)]
# huecos
for k in range(len(words)):
    if words[k] is None:
        prev = words[k - 1][2] if k else 0
        words[k] = [toks[k], prev, prev + .3]

# ---------- frases ----------
sents, cur = [], []
for k, w in enumerate(words):
    cur.append(k)
    if re.search(r'[\.\?\!:]$', w[0]) or k == len(words) - 1:
        r = ' '.join(words[q][0] for q in cur)
        sents.append({'raw': r, 'es': display(r), 't0': words[cur[0]][1], 't1': words[cur[-1]][2], 'w0': cur[0], 'w1': cur[-1]})
        cur = []
json.dump({'words': words, 'sents': sents, 'pauses': len(pauses)}, open(out, 'w'), ensure_ascii=False, indent=0)
for i, s in enumerate(sents): print(i, s['t0'], s['t1'], s['es'])
