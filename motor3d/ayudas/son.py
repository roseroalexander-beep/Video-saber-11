"""son.py · hoja de sonido en pocas líneas. En videos/NN/son.py:
   import sys; sys.path.insert(0, 'motor3d/ayudas'); from son import hoja
   hoja('videos/NN', 'nombre', 'andina', escenas='0 intriga .6 | 5 humor .5 | …', acentos='5 golpe .5 | …', ambientes='0 parque .7 | …', pelicula='7.2 perro .5 pan=-.3 dur=1 | …', mate='4.9 error .8 | 27.5 valor .45 x=4 lo=0 hi=9 | …', vacios=[(55.3, 56.8, .35)])
   Las escenas y los ambientes duran hasta el siguiente; «-» en la emoción = silencio casi total (misterio sin capas). pasos(a, b, cada, k, v, p0, p1) genera pisadas."""
import json, re
def _p(s): return [x.split() for x in s.replace('\n', '|').split('|') if x.strip()]
def _x(L):
    o = {}
    for q in L:
        k, v = q.split('=')
        o[k] = float(v)
        if k in ('i', 'n'): o[k] = int(o[k])
    return o
def pasos(a, b, cada, k='paso', v=.3, p0=-.4, p1=.4):
    n = int((b - a) / cada) + 1
    return ' | '.join(f'{a + i * cada:.2f} {k} {v} pan={p0 + (p1 - p0) * i / max(1, n - 1):.2f}' for i in range(n))
def _revisa(H):
    """Antes de escribir sonido.json: cada efecto debe existir (película: Efectos.hace o el banco; matemática: Efectos.toca) y traer sus datos obligatorios (p. ej. onda necesita alto=)."""
    import os
    try: src = open('motor/sonido/efectos.py').read()
    except OSError: return
    def tipos(fn):
        i = src.find(f'    def {fn}('); j = src.find('\n    def ', i + 1); T = {}
        ks = []
        for l in src[i:j if j > 0 else None].split('\n'):
            nk = re.findall(r"k == '(\w+)'", l) + [k for g in re.findall(r"k in \(([^)]*)\)", l) for k in re.findall(r"'(\w+)'", g)]
            if nk: ks = nk; [T.setdefault(k, set()) for k in ks]
            for k in ks: T[k] |= set(re.findall(r"e\['(\w+)'\]", l))   # los datos obligatorios pueden venir en las líneas siguientes
        return T
    P, Mt = tipos('hace'), tipos('toca')
    try: fx = set(json.load(open(os.path.expanduser('~/.banco_sonido/indice.json')))['fx'])
    except Exception: fx = None
    mal = []
    for q in H['pelicula']:
        if q['k'] in P: falta = P[q['k']] - set(q)
        elif fx is None or q['k'] in fx: falta = set()
        else: mal.append(f"{q['t']} {q['k']}: no existe en la película"); continue
        if falta: mal.append(f"{q['t']} {q['k']}: falta {', '.join(sorted(falta))}=")
    for q in H['mate']:
        if q['k'] not in Mt: mal.append(f"{q['t']} {q['k']}: no existe en la matemática"); continue
        falta = Mt[q['k']] - set(q)
        if falta: mal.append(f"{q['t']} {q['k']}: falta {', '.join(sorted(falta))}=")
    if mal: raise SystemExit('hoja de sonido con errores (no se escribe sonido.json):\n  ' + '\n  '.join(mal))
def hoja(d, nombre, paleta, escenas, acentos, ambientes, pelicula, mate, vacios=(), dur=None):
    if dur is None: dur = float(re.search(r'dur: ([\d.]+)', open(d + '/video.src.js').read()).group(1))
    E = _p(escenas); A = _p(ambientes); esc = []
    for i, (a, e, f, *r) in enumerate(E):
        q = dict(a=float(a), b=float(E[i + 1][0]) if i + 1 < len(E) else dur, emocion='misterio' if e == '-' else e, fuerza=float(f))
        if e == '-': q['capas'] = []
        esc.append(q)
    H = dict(dur=dur, off=0, musica=dict(nombre=nombre, paleta=paleta, escenas=esc, acentos=[dict(t=float(t), tipo=k, fuerza=float(f)) for t, k, f in _p(acentos)]),
             ambientes=[dict(a=float(a), b=float(A[i + 1][0]) if i + 1 < len(A) else dur, k=k, v=float(v)) for i, (a, k, v) in enumerate(A)],
             pelicula=sorted([dict(t=float(t), k=k, v=float(v), **{'pan': 0., **_x(r)}) for t, k, v, *r in _p(pelicula)], key=lambda q: q['t']),
             mate=sorted([dict(t=float(t), k=k, v=float(v), **_x(r)) for t, k, v, *r in _p(mate)], key=lambda q: q['t']), vacios=[list(v) for v in vacios])
    _revisa(H)
    json.dump(H, open(d + '/sonido.json', 'w'), ensure_ascii=False, indent=1); print(d, len(esc), 'escenas ·', len(H['pelicula']), 'sonidos de película ·', len(H['mate']), 'de matemática')
