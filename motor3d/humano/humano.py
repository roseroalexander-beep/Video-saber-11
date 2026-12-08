#!/usr/bin/env python3
"""humano.py reparto.json salida.js [--tex 1024]  → personas reales para la película 3D

Arma cada persona con la malla y las formas de MakeHuman (CC0): rostro con frente, cuencas, nariz, pómulos, labios y mandíbula propios,
ojos, pestañas, cejas, dientes y cabello de mechones, ropa y calzado con textura, y los gestos como formas mezclables.
La malla sale unida al mismo esqueleto de los movimientos grabados (nombres mixamorig), con las proporciones de cada persona.

reparto.json: { "veronica": { "sexo": "m", "edad": 34, "origen": {"cau": .5, "asi": .35, "afr": .15}, "pelo": "ponytail01", "color": "#1b1310", … }, … }
Ver VALORES abajo. Los datos (npm ara3d-data y el esqueleto de mpfb2) los trae setup3d.sh a motor3d/datos/."""
import json, gzip, struct, sys, os, base64, io, hashlib
import numpy as np
from scipy.spatial import cKDTree
from PIL import Image, ImageFilter, ImageDraw
AQ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQ); DT = os.environ.get('HUM_DATOS', os.path.join(AQ, '..', 'datos')); A = os.path.join(DT, 'ara3d-data', 'assets') + '/'
VALORES = dict(sexo='h', edad=30, origen={'cau': .5, 'asi': .35, 'afr': .15}, musculo=.5, peso=.5, altura=.5, proporcion=.6, rostro={}, semilla=1, variacion=.35, piel=None, tono=1.0, ojos='darkbrown', ceja='eyebrow001', pestana='eyelashes02',
               pelo='short02', color='#1d1512', barba=None, nacimiento=.9, hombro_ini=-.1, labial=None, labial_fuerza=.55, rubor=0, ceja_fuerza=.85, ropa=None, ropa_color=None, zapatos='shoes02', zapatos_color=None, sombrero=None,
               # rostro real (rostro.py): caracter = fuerza de sexo, edad y origen; variacion = cuánto se aparta del promedio; rasgos = fuerza del diccionario «rostro»
               real=True, caracter=1.2, rasgos=1.0, cabeza=1.0, croma=.84, ojeras=.2, lunares=3, pecas=0, barba_fuerza=1.0, barba_largo=1.0, ceja_grosor=1.0, ceja_densidad=1.0, pestana_largo=1.0, pestana_densidad=1.0, iris_r=.0059,
               # cabello hebra por hebra (pelo.py): corto, lado, melena, suelto, bob, cola, recogido, rizado, afro. Con None se usa la malla de «pelo»
               peinado=None, pelo_densidad=1.0, pelo_largo=1.0, rizo=1.0, gafas=None, gafas_color='#2a211c', aretes=None, raya=1.2, flequillo=0., lado=1.0, entradas=.3, linea=0., raices=.85, mechones=1.0, canas=0., arrugas=0., armonia=1.0, tela=1.5, pelo_ajuste=None)
# gestos que se guardan como formas: nombre → unidades de MakeHuman
UNI = {'parpadoI': {'eye-left-closure': 1}, 'parpadoD': {'eye-right-closure': 1}, 'ojosAbiertos': {'eye-left-opened-up': 1, 'eye-right-opened-up': 1}, 'ojosFinos': {'eye-left-slit': 1, 'eye-right-slit': 1},
       'cejasArriba': {'eyebrows-left-up': 1, 'eyebrows-right-up': 1}, 'cejasAbajo': {'eyebrows-left-down': 1, 'eyebrows-right-down': 1}, 'cejasPena': {'eyebrows-left-inner-up': 1, 'eyebrows-right-inner-up': 1}, 'cejasFuera': {'eyebrows-left-extern-up': 1, 'eyebrows-right-extern-up': 1},
       'abre': {'mouth-open': 1}, 'sonrie': {'mouth-corner-puller': 1}, 'sonrieDientes': {'mouth-upward-retraction': .8}, 'triste': {'mouth-depression': 1}, 'estira': {'mouth-retraction': 1}, 'o': {'mouth-pursing': 1}, 'u': {'mouth-protusion': 1}, 'aprieta': {'mouth-compression': 1},
       'labioAbajo': {'mouth-depression-retraction': 1}, 'separa': {'mouth-parling': 1}, 'sube': {'mouth-elevation': 1}, 'narizArriba': {'nose-left-elevation': 1, 'nose-right-elevation': 1}, 'narizAbre': {'nose-left-dilatation': 1, 'nose-right-dilatation': 1}}
TY = {'Uint32Array': '<u4', 'Float32Array': '<f4', 'Uint8Array': 'u1', 'Uint16Array': '<u2', 'Int16Array': '<i2'}

def pack(f):
    b = gzip.decompress(open(f, 'rb').read()); n = struct.unpack('<I', b[4:8])[0]; h = json.loads(b[8:8 + n]); o = 8 + n
    return h['meta'], {a['name']: np.frombuffer(b, TY[a['type']], a['length'], o + a['offset']) for a in h['arrays']}

class Datos:
    def __init__(s):
        s.cat = json.load(open(A + 'catalog.json')); s.tm, s.td = pack(A + 'targets.pack'); s.bm, s.bd = pack(A + 'base.pack'); s.P = s.bd['positions'].reshape(-1, 3).astype(float)
        s.rig = json.load(open(os.path.join(DT, 'rig.mixamo.json')))['bones']; w = json.load(open(os.path.join(DT, 'weights.mixamo.json')))['weights']; s.hue = list(s.rig); s.W = np.zeros((len(s.P), len(s.hue)), np.float32)
        for k, L in w.items():
            if k in s.rig:
                a = np.array(L); s.W[a[:, 0].astype(int), s.hue.index(k)] = a[:, 1]
        s.W /= np.maximum(s.W.sum(1, keepdims=True), 1e-6); s.cubo = {}; g = None
        for l in open(os.path.join(DT, 'base.obj')):
            if l.startswith('g '): g = l.split()[1]
            elif l.startswith('f ') and g.startswith('joint-'): s.cubo.setdefault(g, set()).update(int(q.split('/')[0]) - 1 for q in l.split()[1:])
            elif l.startswith('f ') and not hasattr(s, '_'): pass
        s.fv = s.bd['faceVerts'].reshape(-1, 4); s.fu = s.bd['faceUVs'].reshape(-1, 4); s.uv = s.bd['uvs'].reshape(-1, 2)
    def tgt(s, k):
        a, n, e = s.tm['targets'][k]; i = np.cumsum(s.td['idx'][a:a + n].astype(np.int64)); f = lambda c: np.cumsum((s.td[c + 'lo'][a:a + n].astype(np.uint16) | (s.td[c + 'hi'][a:a + n].astype(np.uint16) << 8)).astype(np.int16).astype(np.int64)).astype(np.int16).astype(float) * e
        return i, np.stack([f('x'), f('y'), f('z')], 1)
    def suma(s, V, k, w):
        if abs(w) < 1e-4 or k not in s.tm['targets']: return
        i, d = s.tgt(k); np.add.at(V, i, d * w)

def macro(E):
    g = {'m': 0., 'h': 1.}.get(E['sexo'], E['sexo']); a = E['edad']; a = (a - 1) / 48 if a < 25 else .5 + (a - 25) / 130; a = min(1, max(0, a))
    if a < .5: yo = max(0, (a - .1875) * 3.2); ed = {'child': 1 - yo, 'young': yo, 'old': 0}
    else: ed = {'child': 0, 'old': a * 2 - 1, 'young': 2 - a * 2}
    tri = lambda v, n: {'min' + n: max(0, 1 - 2 * v), 'average' + n: 1 - abs(2 * v - 1), 'max' + n: max(0, 2 * v - 1)}
    o = E['origen']; t = sum(o.values()); R = {'caucasian': o.get('cau', 0) / t, 'asian': o.get('asi', 0) / t, 'african': o.get('afr', 0) / t}; G = {'male': g, 'female': 1 - g}; M = tri(E['musculo'], 'muscle'); K = tri(E['peso'], 'weight'); h, p = E['altura'], E['proporcion']; L = []
    for gn, gv in G.items():
        for en, ev in ed.items():
            for r, rv in R.items(): L.append((f'macrodetails/{r}-{gn}-{en}', gv * ev * rv))
            for mn, mv in M.items():
                for kn, kv in K.items():
                    w = gv * ev * mv * kv; L.append((f'macrodetails/universal-{gn}-{en}-{mn}-{kn}', w)); L.append((f'macrodetails/height/{gn}-{en}-{mn}-{kn}-' + ('maxheight' if h > .5 else 'minheight'), w * abs(2 * h - 1))); L.append((f'macrodetails/proportions/{gn}-{en}-{mn}-{kn}-' + ('idealproportions' if p > .5 else 'uncommonproportions'), w * abs(2 * p - 1)))
    return L, R, G, ed

def rostro(E, D):
    """rasgos propios de cada persona: los que pida la ficha y una variación suave con semilla (simétrica)"""
    r = np.random.RandomState(E['semilla']); v = E['variacion']; L = []
    def par(n, a, b, w): L.append((n + '-' + (b if w > 0 else a), abs(w)))
    P = [('nose/nose-hump', 'decr', 'incr', .5), ('nose/nose-width1', 'decr', 'incr', .5), ('nose/nose-width3', 'decr', 'incr', .5), ('nose/nose-point-width', 'decr', 'incr', .5), ('nose/nose-point', 'down', 'up', .45), ('nose/nose-volume', 'decr', 'incr', .4), ('nose/nose-scale-vert', 'decr', 'incr', .4), ('nose/nose-scale-depth', 'decr', 'incr', .4), ('nose/nose-curve', 'concave', 'convex', .4),
         ('mouth/mouth-scale-horiz', 'decr', 'incr', .4), ('mouth/mouth-upperlip-volume', 'decr', 'incr', .4), ('mouth/mouth-lowerlip-volume', 'decr', 'incr', .4), ('mouth/mouth-cupidsbow', 'decr', 'incr', .4), ('chin/chin-width', 'decr', 'incr', .5), ('chin/chin-height', 'decr', 'incr', .4), ('chin/chin-prominent', 'decr', 'incr', .4), ('chin/chin-bones', 'decr', 'incr', .5), ('forehead/forehead-scale-vert', 'decr', 'incr', .3), ('forehead/forehead-nubian', 'decr', 'incr', .25), ('eyebrows/eyebrows-trans', 'down', 'up', .4), ('eyebrows/eyebrows-angle', 'down', 'up', .4), ('head/head-scale-horiz', 'decr', 'incr', .3), ('head/head-scale-vert', 'decr', 'incr', .25), ('head/head-fat', 'decr', 'incr', .35)]
    for n, a, b, k in P: par(n, a, b, float(np.clip(r.randn(), -1.6, 1.6)) * k * v * 1.4)
    for n, a, b, k in [('cheek-bones', 'decr', 'incr', .6), ('cheek-volume', 'decr', 'incr', .5), ('cheek-inner', 'decr', 'incr', .4)]:
        w = float(r.randn()) * k * v
        for s in 'lr': par(f'cheek/{s}-{n}', a, b, w)
    for n, a, b, k in [('eye-scale', 'decr', 'incr', .35), ('eye-corner1', 'down', 'up', .4), ('eye-corner2', 'down', 'up', .4), ('eye-height2', 'decr', 'incr', .35), ('eye-bag', 'decr', 'incr', .4), ('eye-trans', 'in', 'out', .25)]:
        w = float(r.randn()) * k * v
        for s in 'lr': par(f'eyes/{s}-{n}', a, b, w)
    f = ['oval', 'round', 'square', 'diamond', 'triangular', 'rectangular', 'invertedtriangular']; L.append(('head/head-' + f[r.randint(len(f))], .5 * v))
    for k, w in E['rostro'].items():
        if k in D.tm['targets']: L.append((k, w)); continue
        for s in ('l-', 'r-', ''):                                   # «nose/nose-hump»: 0.6 → -incr; −0.6 → -decr
            c, n = k.split('/'); b = f'{c}/{s}{n}'
            for x, y in (('incr', 'decr'), ('up', 'down'), ('out', 'in'), ('forward', 'backward'), ('convex', 'concave')):
                q = f'{b}-{x if w > 0 else y}'
                if q in D.tm['targets']: L.append((q, abs(w))); break
            else: continue
            if s == '': break
    return L

def cuerpo(D, E):
    V = D.P.copy(); L, R, G, ed = macro(E)
    for k, w in L + rostro(E, D): D.suma(V, k, w)
    return V, R, G, ed
def ajusta(V, q, m, dV=None):
    """posición de una prenda, el pelo o los ojos a partir de la malla del cuerpo"""
    r = q['refs'].reshape(-1, 3); w = q['weights'].reshape(-1, 3); e = np.array([abs(V[q_[0]][i] - V[q_[1]][i]) / q_[2] if q_ else 1. for i, q_ in enumerate(m['scale'] or [None] * 3)])
    p = (V[r] * w[..., None]).sum(1) + q['offsets'].reshape(-1, 3) * e; d = None if dV is None else (dV[r] * w[..., None]).sum(1); return p, d
def caras(q):
    n = q['faceSizes'].astype(int); fv, fu = q['faceVerts'].astype(int), q['faceUVs'].astype(int); o = np.arange(len(n)) * 4 if len(fv) == 4 * len(n) else np.concatenate([[0], np.cumsum(n)]).astype(int)
    return [(fv[a:a + k], fu[a:a + k]) for a, k in zip(o, n)]
def tri(F):
    T, U = [], []
    for v, u in F:
        for j in range(1, len(v) - 1): T.append((v[0], v[j], v[j + 1])); U.append((u[0], u[j], u[j + 1]))
    return np.array(T), np.array(U)
def normales(V, T):
    n = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]); N = np.zeros_like(V)
    for k in range(3): np.add.at(N, T[:, k], n)
    return N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
def malla(V, T, U, uv, W, M=None, N0=None):
    """une vértice + uv → atributos; V en dm. M = {nombre: delta de posición por vértice}"""
    par = np.stack([T.ravel(), U.ravel()], 1); u, inv = np.unique(par, axis=0, return_inverse=True); inv = inv.ravel(); N = normales(V, T) if N0 is None else N0; vi = u[:, 0]
    o = np.argsort(-W[vi], axis=1)[:, :4]; w = np.take_along_axis(W[vi], o, 1); w = w / np.maximum(w.sum(1, keepdims=True), 1e-6); wi = np.round(w * 255).astype(int); wi[:, 0] += 255 - wi.sum(1)
    R = dict(p=(V[vi] * .1).astype('<f4'), n=N[vi].astype('<f4'), u=uv[u[:, 1]].astype('<f4'), i=inv.astype('<u4'), s=o.astype('u1'), w=wi.astype('u1')); F = []
    for k, d in (M or {}).items():
        if np.abs(d[vi]).max() < 1e-3: continue
        N1 = normales(V + d, T); F.append((k, (d[vi] * .1).astype('<f4'), (N1 - N)[vi].astype('<f4')))
    R['f'] = F; return R

# ------------------------------ texturas ------------------------------
def im(f): return Image.open(A + 'textures/' + f)
def hexa(c): c = c.lstrip('#'); return np.array([int(c[i:i + 2], 16) for i in (0, 2, 4)]) / 255
def piel(E, R, G, ed, D, V):
    g = 'male' if G['male'] > .5 else 'female'; E0 = 'old' if ed['old'] > .62 else 'middleage' if ed['old'] > .18 else 'young'
    if isinstance(E['piel'], str): return im(f"skin_{E['piel']}.jpg").convert('RGB')
    p = E['piel'] or {}; S = None; t = 0
    for r, k in (('caucasian', 'cau'), ('asian', 'asi'), ('african', 'afr')):
        w = p.get(k, R[r]) if p else R[r]
        if w <= .01: continue
        a = np.asarray(im(f'skin_{E0}_{r}_{g}.jpg').convert('RGB').resize((2048, 2048)), np.float32) / 255; S = w * np.log(a + .02) if S is None else S + w * np.log(a + .02); t += w
    S = np.exp(S / t) - .02; S = np.clip(S, 0, 1) ** (1 / E['tono'] if E['tono'] > 0 else 1)
    if E['real']: l = (S @ np.array([.3, .59, .11], np.float32))[..., None]; S = (l + (S - l) * E['croma']) * (np.array([.965, 1.012, 1.03], np.float32) if E['sexo'] != 'm' else 1)            # piel menos anaranjada: el color cálido lo pone la luz
    return Image.fromarray((np.clip(S, 0, 1) * 255).astype('u1'))
def tinte(f, color, fu=1.0, res=None, plano=.0):
    """tiñe pelo o cejas: conserva la luz de cada mechón. plano 0–1 quita las manchas grandes de la textura (mechas, raíces oscuras)"""
    i = im(f).convert('RGBA'); i = i.resize((res, res), Image.LANCZOS) if res else i; a = np.asarray(i, np.float32) / 255; c = hexa(color); L = a[..., :3].mean(-1); A_ = a[..., 3]; m = A_ > .4; q = np.median(L[m]) if m.any() else .5; k = np.maximum(L, 4e-3) / max(q, .02)
    if plano:
        n = 256; s = lambda x, o: np.asarray(Image.fromarray(x.astype(np.float32), 'F').resize(o, Image.BILINEAR)); P0 = Image.fromarray((np.clip(k / 4, 0, 1) * A_ * 255).astype('u1')).resize((n, n), Image.BOX).filter(ImageFilter.GaussianBlur(5)); P1 = Image.fromarray((A_ * 255).astype('u1')).resize((n, n), Image.BOX).filter(ImageFilter.GaussianBlur(5)); B_ = np.asarray(P0, np.float32) / np.maximum(np.asarray(P1, np.float32), 4) * 4; B_ = np.maximum(s(B_, (L.shape[1], L.shape[0])), .06); k = k / B_ ** plano
    k = np.clip(k ** fu, .22, 2.4)[..., None]; return Image.fromarray((np.clip(np.concatenate([c * k, a[..., 3:]], -1), 0, 1) * 255).astype('u1'), 'RGBA')
def relieve(i):
    a = np.asarray(i.convert('L'), np.float32); a = a / max(np.percentile(a, 98), 1); return Image.fromarray((np.clip(a, 0, 1) * 255).astype('u1'))
def uri(i, t, q=90, png=False):
    if max(i.size) > t: i = i.resize((t, round(t * i.size[1] / i.size[0])), Image.LANCZOS)
    b = io.BytesIO(); i.save(b, 'PNG') if png else i.convert('RGB').save(b, 'JPEG', quality=q); return ('data:image/png;base64,' if png else 'data:image/jpeg;base64,') + base64.b64encode(b.getvalue()).decode()
def islas(T, U, nu, Wp, hue):
    """islas de la tela en la textura y a qué parte del cuerpo pertenecen (arriba o abajo)"""
    p = np.arange(nu)
    def f(x):
        while p[x] != x: p[x] = p[p[x]]; x = p[x]
        return x
    for a, b, c in U: p[f(a)] = f(b); p[f(b)] = f(c)
    r = np.array([f(a) for a, *_ in U]); pie = [i for i, h in enumerate(hue) if any(k in h for k in ('UpLeg', 'Leg', 'Foot', 'Toe'))]; w = Wp[T].mean(1)[:, pie].sum(1); R = {}
    ro = Wp[T].mean(1)[:, [i for i, h in enumerate(hue) if h.endswith(('LeftLeg', 'RightLeg'))]].sum(1)
    for k in np.unique(r): R[k] = w[r == k].mean() > .4 and ro[r == k].max() > .3   # los bolsillos de una chaqueta larga no son pantalón
    return r, R
def estampa(n, w, h, c, c2):
    g = np.ones((h, w, 3)) * hexa(c); x = np.arange(w)[None, :, None]; y = np.arange(h)[:, None, None]; d = hexa(c2 or '#ffffff'); k = w / 2048
    if n == 'rayas': g = np.where((y / k % 56) < 20, d, g)
    if n == 'rayasV': g = np.where((x / k % 36) < 5, d, g)
    if n == 'cuadros': a = (((x / k) % 88) < 34).astype(float) + (((y / k) % 88) < 34); g = g * (1 - .42 * a) + d * .42 * a; g = np.where(((x / k % 88) > 58) & ((x / k % 88) < 62) | ((y / k % 88) > 58) & ((y / k % 88) < 62), g * .55 + .45, g)
    return np.broadcast_to(g, (h, w, 3))
def tejido(w, h, f=1.0):
    r = np.random.RandomState(3); x = np.arange(w)[None, :]; y = np.arange(h)[:, None]; a = 1 + f * (.035 * np.sin(x * 1.57) * np.sin(y * 1.57) + .03 * r.randn(h, w)); n = np.asarray(Image.fromarray((r.rand(h // 64, w // 64) * 255).astype('u1')).resize((w, h), Image.BICUBIC), np.float32) / 255; return (a * (.94 + .12 * n))[..., None]
def ropa_tex(c, col, T, Uq, uv, Wp, hue):
    """textura de la prenda. ropa_color: '#hex' (todo) o { arriba, abajo, estampa, color2 }: tela propia que conserva pliegues y costuras"""
    m = c['material']; i = im(m['diffuse']).convert('RGB').resize((2048, 2048)); a = np.asarray(i, np.float32) / 255
    if isinstance(col, str): col = dict(arriba=col, abajo=col)
    if not col or not m.get('dye'): return i
    W = H = 2048; dy = np.asarray(im(m['dye']).convert('RGB').resize((W, H)), np.float32) / 255; L = dy.mean(-1, keepdims=True); Ls = np.asarray(Image.fromarray((L[..., 0] * 255).astype('u1')).filter(ImageFilter.GaussianBlur(3)), np.float32)[..., None] / 255; r, R = islas(T, Uq, len(uv), Wp, hue); M = {}
    for q, ab in (('arriba', False), ('abajo', True)):
        g = Image.new('L', (W, H), 0); d = ImageDraw.Draw(g)
        for t, k in zip(Uq, r):
            if R[k] == ab: d.polygon([(uv[j][0] * W, (1 - uv[j][1]) * H) for j in t], fill=255, outline=255)
        M[q] = np.asarray(g.filter(ImageFilter.MaxFilter(9)), np.float32)[..., None] / 255
    for q in ('arriba', 'abajo'):
        if not col.get(q): continue
        k = M[q]; sel = L[k[..., 0] > .5]; me = np.median(sel) if len(sel) else .7; luz = np.clip((Ls if q == 'arriba' and col.get('lisa', True) else L) / max(me, .05), .55, 1.45) if q == 'abajo' or not col.get('lisa', True) else 1.0
        g = (estampa(col.get('estampa'), W, H, col[q], col.get('color2')) if q == 'arriba' else np.ones((H, W, 3)) * hexa(col[q])) * tejido(W, H) * luz; a = a * (1 - k) + np.clip(g, 0, 1) * k
    return Image.fromarray((np.clip(a, 0, 1) * 255).astype('u1'))
def suaviza(Wp, T, n=3):
    """pesos de la ropa sin saltos (evita picos en hombros y cadera)"""
    E = np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]); E = np.concatenate([E, E[:, ::-1]]); g = np.bincount(E[:, 0], minlength=len(Wp))[:, None]
    for _ in range(n):
        S = np.zeros_like(Wp); np.add.at(S, E[:, 0], Wp[E[:, 1]]); Wp = .5 * Wp + .5 * S / np.maximum(g, 1)
    return Wp
def mascara(D, T, U, v, n=2048, bl=3):
    """pinta un valor por vértice sobre la textura de la piel (0–1)"""
    g = Image.new('L', (n, n), 0); d = ImageDraw.Draw(g); q = v[T]; o = np.argsort(q.mean(1))
    for k in o:
        m = q[k].mean()
        if m > .02: d.polygon([(D.uv[j][0] * n, (1 - D.uv[j][1]) * n) for j in U[k]], fill=int(255 * min(1, m)), outline=int(255 * min(1, m)))
    return np.asarray(g.filter(ImageFilter.GaussianBlur(bl)), np.float32)[..., None] / 255
def mueve(D, *ks):
    v = np.zeros(len(D.P))
    for k in ks: i, d = D.tgt(k); v[i] = np.maximum(v[i], np.linalg.norm(d, axis=1))
    return v / max(v.max(), 1e-6)
def maquilla(E, sk, D, V, T, U, ph=None):
    """labial, rubor, barba y nacimiento del pelo sobre la piel, en su lugar real del rostro"""
    a = np.asarray(sk.convert('RGB').resize((2048, 2048)), np.float32) / 255
    if ph is not None and E['nacimiento']:
        cab = np.nonzero(D.W[:, D.hue.index('mixamorig:Head')] > .3)[0]; cab = cab[cab < 13380]; d = np.full(len(V), 9.); ph = ph[ph[:, 1] > V[cab, 1].min()]
        for i in range(0, len(cab), 800): d[cab[i:i + 800]] = np.sqrt(((V[cab[i:i + 800], None] - ph[None]) ** 2).sum(-1)).min(1)
        oj = V[cab, 1].max(); fr = np.clip((V[:, 1] - (oj - 1.02)) / .12, 0, 1); ore = 1 - np.clip((np.abs(V[:, 0]) - .9 * np.percentile(np.abs(V[cab, 0]), 93)) / .05, 0, 1) * np.clip((oj - 1.0 - V[:, 1]) / .1, 0, 1); v = np.clip(1.0 - (d - .035) / .085, 0, 1) * ore * np.maximum(fr, np.clip((-V[:, 2] + np.median(V[cab, 2])) / .2, 0, 1)); m = mascara(D, T, U, v, bl=11)[..., 0]; n = 2048; r = np.random.RandomState(E['semilla'] + 5); g = Image.new('L', (n, n), 0); q = ImageDraw.Draw(g); ys, xs = np.nonzero((m > .06) & (m < .97)); k = r.randint(len(ys), size=min(60000, len(ys) * 2))
        for i in k:
            if r.rand() < m[ys[i], xs[i]] ** 1.7: an = np.pi / 2 + r.randn() * .3 + (xs[i] / n - .5) * .6; l = 5 + 8 * r.rand(); q.line((xs[i], ys[i], xs[i] - l * np.cos(an), ys[i] - l * np.sin(an)), fill=int(50 + 110 * r.rand()), width=1)
        h = np.asarray(g.filter(ImageFilter.GaussianBlur(.7)), np.float32)[..., None] / 255 * E['nacimiento']; b = (np.clip(m * 1.1 - .1, 0, 1) ** 1.6)[..., None] * .72 * E['nacimiento']; c = hexa(E['color']) * .9; a = a * (1 - b) + c * b; a = a * (1 - h) + c * h
    if E['labial']:
        m = np.clip(mascara(D, T, U, np.clip(mueve(D, 'mouth/mouth-lowerlip-volume-incr', 'mouth/mouth-upperlip-volume-incr') * 1.7 - .35, 0, 1), bl=4), 0, 1) * E['labial_fuerza']; L = a.mean(-1, keepdims=True); c = hexa(E['labial']); a = a * (1 - m) + np.clip(c * (L / max(c.mean(), .05)) * .5 + c * .5, 0, 1) * m
    if E['rubor']:
        m = mascara(D, T, U, np.clip(mueve(D, 'cheek/l-cheek-volume-incr', 'cheek/r-cheek-volume-incr') * 1.2 - .2, 0, 1), bl=40) * E['rubor']; a = a * (1 - m) + a * np.array([1.06, .74, .72]) * m
    if E['barba']:
        tipo = E['barba']; l0 = mueve(D, 'mouth/mouth-lowerlip-volume-incr', 'mouth/mouth-upperlip-volume-incr'); Vr = V - np.average(V, axis=0, weights=np.where(l0 > .6, 1, 0)); v = np.zeros(len(V)); y, z, x = Vr[:, 1], Vr[:, 2], np.abs(Vr[:, 0]); cab = D.W[:, D.hue.index('mixamorig:Head')]; lab = np.clip(l0 * 2.4 - .25, 0, 1)
        at = np.clip((-z - .3) / .75, 0, 1); lim = -.05 + .66 * at ** 1.4; qui = np.clip((lim - y) / .1, 0, 1) * np.clip((y + .78 - .28 * at) / .16, 0, 1) * np.clip((z + 1.16) / .1, 0, 1); big = np.clip((y - .04) / .05, 0, 1) * np.clip((.235 - y) / .06, 0, 1) * np.clip((.3 - x) / .12, 0, 1) * np.clip((z + .34) / .1, 0, 1)
        can = np.clip(big + np.clip((.1 - y) / .06, 0, 1) * np.clip((y + .62) / .1, 0, 1) * np.clip((.3 - x) / .12, 0, 1) * np.clip((z + .5) / .1, 0, 1), 0, 1)
        v = {'sombra': qui + big, 'completa': qui + big, 'bigote': big, 'candado': can}[tipo]; v = np.clip(v, 0, 1) * (1 - lab) * np.clip(cab * 2, 0, 1); m = mascara(D, T, U, v, bl=9)[..., 0]; n = 2048; r = np.random.RandomState(E['semilla']); g = Image.new('L', (n, n), 0); d = ImageDraw.Draw(g); ys, xs = np.nonzero(m > .08); N = {'sombra': 60000, 'bigote': 24000, 'candado': 42000}.get(tipo, 110000); k = r.randint(len(ys), size=min(N, len(ys) * 3)); lar = 2.5 if tipo == 'sombra' else 12
        for i in k:
            if r.rand() < m[ys[i], xs[i]]: an = np.pi / 2 + r.randn() * .35; d.line((xs[i], ys[i], xs[i] + lar * np.cos(an), ys[i] + lar * np.sin(an)), fill=int(110 + 145 * r.rand()), width=1 if tipo == 'sombra' else 2)
        h = np.asarray(g.filter(ImageFilter.GaussianBlur(.6)), np.float32)[..., None] / 255 * (.2 if tipo == 'sombra' else .92); b = m[..., None] * (.3 if tipo == 'sombra' else .5); c = hexa(E['color']) * (.9 + .25 * r.rand(n, n, 1)); a = a * (1 - b) + (a * .45 + c * .25) * b; a = a * (1 - h) + c * h
    return Image.fromarray((np.clip(a, 0, 1) * 255).astype('u1'))

# menores de 18: ropa cubierta y propia de su edad, sin maquillaje. El programa no acepta otra
ROPA_MENORES = ('female_casualsuit01', 'male_casualsuit01', 'male_casualsuit02', 'male_casualsuit03', 'male_casualsuit04', 'male_casualsuit05', 'male_casualsuit06', 'male_worksuit01')
def segun_edad(E0):
    """lo que cambia con los años cuando la ficha no lo dice: canas, arrugas, entradas, peso, cabello, ojeras, cejas"""
    a = E0.get('edad', VALORES['edad']); h = E0.get('sexo', 'h') != 'm'
    if a < 18:
        if E0.get('ropa') not in (None,) + ROPA_MENORES: raise SystemExit(f"«{E0['ropa']}» no es ropa para {a} años. Usa una de: {', '.join(ROPA_MENORES)}")
        E0 = dict(E0, labial=None, rubor=min(.25, E0.get('rubor', .15)), barba=None, ropa=E0.get('ropa') or 'male_casualsuit04')
    t = lambda x, y: float(np.interp(a, x, y)); d = dict(arrugas=t([28, 36, 48, 62, 78], [0, .10, .40, .70, .92]), canas=t([32, 42, 52, 62, 74], [0, .07, .30, .68, .95]) * (1 if h else .85), ojeras=t([8, 18, 40, 65], [0, .15, .30, .35]), lunares=int(t([8, 25, 60], [1, 3, 7])), croma=t([8, 25, 50, 75], [.86, .84, .82, .78]),
             entradas=(t([16, 28, 50, 70], [0, .3, .9, 1.3]) if h else .2), linea=(t([8, 15, 35, 55, 72], [-1.2, -1.1, -.35, .3, .9]) if h else t([8, 14, 60], [-.8, -.5, -.3])), pelo_densidad=t([8, 30, 60, 78], [1, 1, .92, .78]), musculo=t([8, 22, 45, 72], [.45, .5, .48, .34]), peso=t([8, 25, 48, 75], [.46, .46, .52, .50]), pestana_densidad=t([30, 70], [1, .65]), pestana_largo=t([8, 30, 70], [1.1, 1, .75]), caracter=1.2)
    R = {}                                                                                            # con los años crecen orejas y nariz, se afinan los labios y se abolsan los ojos
    if a > 40: k = min(1.2, (a - 40) / 32); R = {'ears/ear-scale': .20 * k, 'nose/nose-scale-vert': .05 * k, 'nose/nose-point-width': .10 * k, 'mouth/mouth-upperlip-volume': -.75 * k, 'mouth/mouth-lowerlip-volume': -.5 * k, 'eyes/eye-bag': .12 * k, 'eyes/eye-height2': -.10 * k, 'cheek/cheek-volume': .05 * k}
    if a > 40 and not h: k = min(1.2, (a - 40) / 32); R.update({'eyebrows/eyebrows-trans': .55 * k, 'eyebrows/eyebrows-angle': .3 * k, 'eyes/eye-scale': .25 * k, 'chin/chin-width': -.35 * k, 'head/head-fat': -.25 * k})
    if a < 13: k = min(1, (13 - a) / 5); R = {'cheek/cheek-volume': .12 * k, 'nose/nose-scale-depth': -.25 * k, 'chin/chin-prominent': -.2 * k, 'chin/chin-width': -.8 * k, 'neck/neck-scale-horiz': -.55 * k, 'neck/neck-scale-depth': -.35 * k, 'mouth/mouth-scale-horiz': -.5 * k, 'mouth/mouth-upperlip-volume': -.45 * k, 'mouth/mouth-lowerlip-volume': -.45 * k, 'eyes/eye-scale': .65 * k}
    if 13 <= a < 18: R = {'neck/neck-scale-horiz': -.3, 'eyes/eye-scale': .2, 'chin/chin-width': -.25}
    ar = E0.get('armonia', 1.0)                                                                       # todos se ven bien: en adultos, rasgos que favorecen; en niños y adolescentes solo salud y simetría, nada más
    if a >= 18 and ar > 0:
        F = {'eyes/eye-scale': .28, 'cheek/cheek-bones': .35, 'nose/nose-width3': -.25, 'nose/nose-point-width': -.2, 'mouth/mouth-upperlip-volume': .28, 'mouth/mouth-lowerlip-volume': .22, 'chin/chin-width': -.28, 'eyebrows/eyebrows-angle': .25} if not h else {'chin/chin-bones': .45, 'chin/chin-prominent': .3, 'cheek/cheek-bones': .4, 'cheek/cheek-volume': -.25, 'nose/nose-width3': -.2, 'eyes/eye-scale': .12, 'eyebrows/eyebrows-trans': -.2}
        for k_, v_ in F.items(): R[k_] = R.get(k_, 0) + v_ * ar * (1 - .35 * min(1, max(0, a - 40) / 35))
        d['entradas'] *= 1 - .5 * ar; d['linea'] *= 1 - .4 * ar if d['linea'] > 0 else 1; d['ojeras'] *= 1 - .55 * ar; d['arrugas'] *= 1 - .30 * ar; d['musculo'] += .06 * ar; d['peso'] -= .05 * ar
    if 'proporcion' not in E0: d['proporcion'] = .6 + (.25 * ar if a >= 18 else 0)
    r = dict(R, **(E0.get('rostro') or {})); return dict(d, **E0, rostro=r) if 'rostro' not in E0 else dict(d, **dict(E0, rostro=r))
def persona(D, nom, E0, tex=2048):
    E0 = segun_edad(E0) if E0.get('real', True) else E0; E = dict(VALORES, **E0); V, R, G, ed = cuerpo(D, E) if not E['real'] else cuerpo(D, dict(E, variacion=0)); cab = None
    if E['real']:
        import rostro as RO
        if not hasattr(D, 'ro'): D.ro = RO.Rostro(D, sys.modules[__name__])
        V0 = cuerpo(D, dict(E, variacion=0, rostro={}))[0]; Pc, _ = D.ro.forma(E, V, V0)
    cat = {k: {x['id']: x for x in D.cat[k]} for k in ('eyes', 'eyebrows', 'eyelashes', 'hair', 'outfits', 'shoes', 'hats')}
    reg = list(R.items()); U = {}
    for k, uni in UNI.items():
        d = np.zeros_like(V)
        for u, w in uni.items():
            for rr, rv in reg: D.suma(d, f'expression/units/{rr}/{u}', w * rv)
        U[k] = d
    y0 = min(V[list(D.cubo['joint-ground'])][:, 1].mean(), 1e9); V[:, 1] -= y0; J = {}
    for k, b in D.rig.items():
        h = b['head']; t = b['tail']; f = lambda q: V[list(D.cubo[q['cube_name']])].mean(0) if q['strategy'] == 'CUBE' else V[q['vertex_indices']].mean(0) if q['strategy'] == 'MEAN' else V[q['vertex_index']]
        J[k.split(':')[1]] = [(f(h) * .1).round(5).tolist(), (f(t) * .1).round(5).tolist()]
    # hombros: lo que está antes de la articulación se queda con la clavícula, para que el brazo al bajar no infle la manga
    W = D.W.copy(); f = lambda q: (lambda x: x * x * (3 - 2 * x))(np.clip(q, 0, 1))
    for L in ('Left', 'Right'):
        ia, ih = D.hue.index(f'mixamorig:{L}Arm'), D.hue.index(f'mixamorig:{L}Shoulder'); a, b = np.array(J[L + 'Arm'][0]) * 10, np.array(J[L + 'ForeArm'][0]) * 10; t = (V - a) @ ((b - a) / np.linalg.norm(b - a)); k = W[:, ia] * (1 - f((t - E['hombro_ini']) / .95)); W[:, ia] -= k; W[:, ih] += k
    if E['real']: V, Pc = D.ro.une(E, V, Pc)
    # cuerpo visible (lo que tapan la ropa y los zapatos se quita)
    cuerpo_n = 13380; tapa = np.zeros(len(V), bool); PZ = []; nb = int((D.fv.max(1) < cuerpo_n).sum()); fb = D.fv.max(1) < cuerpo_n
    tela = []
    def pieza(tipo, f, mat, M=False, **x):
        m, q = pack(A + f); p, _ = ajusta(V, q, m); T, Uq = tri(caras(q))
        if tipo == 'zapatos' and tela and tela[0][:, 1].min() < 1.6:                                     # la media y la caña quedan debajo del pantalón, sin asomarse por la tela
            b = tela[0][tela[0][:, 1] < tela[0][:, 1].min() + 1.2]; h = np.array([b[k, 1].min() if len(k) else 99 for k in cKDTree(b[:, [0, 2]]).query_ball_point(p[:, [0, 2]], .45)]); k = ~(p[:, 1] > h + .14)[T].all(1); T, Uq = T[k], Uq[k]
        r = q['refs'].reshape(-1, 3); w = q['weights'].reshape(-1, 3); Wp = (W[r] * w[..., None]).sum(1); Wp = np.maximum(Wp, 0); Wp /= np.maximum(Wp.sum(1, keepdims=True), 1e-6); Wp = suaviza(Wp, T) if tipo == 'ropa' else Wp; mat = mat(T, Uq, q['uvs'].reshape(-1, 2), Wp) if callable(mat) else mat
        F = {k: (d[r] * w[..., None]).sum(1) for k, d in U.items()} if M else None
        if len(q['deleteVerts']): tapa[q['deleteVerts']] = True
        PZ.append((tipo, malla(p, T, Uq, q['uvs'].reshape(-1, 2), Wp, F), mat, x)); tela.append(p) if tipo == 'ropa' else None; return p
    c = cat['outfits'].get(E['ropa'])
    if c: pieza('ropa', c['file'], lambda T, Uq, uv, Wp: dict(map=uri(ropa_tex(c, E['ropa_color'], T, Uq, uv, Wp, D.hue), tex), normal=uri(im(c['material']['normal']), tex) if c['material'].get('normal') else None, rug=c['material']['roughness'], doble=True, mask=c['material']['alpha'] != 'opaque'))
    c = cat['shoes'].get(E['zapatos'])
    if c: pieza('zapatos', c['file'], dict(map=uri(im(c['material']['diffuse']), 1024), rug=.5, color=E['zapatos_color']))
    c = cat['hats'].get(E['sombrero'])
    if c: pieza('sombrero', c['file'], dict(map=uri(im(c['material']['diffuse']), 1024), rug=.8))
    sk = piel(E, R, G, ed, D, V); vis = fb & ~tapa[D.fv].all(1); T, Uq = tri(list(zip(D.fv[vis], D.fu[vis]))); T0, U0 = tri(list(zip(D.fv[fb], D.fu[fb]))); hp = cat['hair'].get(E['pelo']); ph = None
    if hp: m_, q_ = pack(A + hp['file']); ph, _ = ajusta(V, q_, m_)
    if E['real']:
        cab = D.ro.arma(E, V, Pc, W, sk, ed, tex, D.hue, normales(V, T0)); k = D.ro.deja(T); N0 = normales(V, T0); PZ.insert(0, ('piel', malla(V, T[k], Uq[k], D.uv, W, None, N0), dict(map=uri(sk, 1024, 92), rug=.52), {}))
    else:
      sk = maquilla(E, sk, D, V, T0, U0, ph); N0 = normales(V, T0)
      PZ.insert(0, ('piel', malla(V, T, Uq, D.uv, W, U, N0), dict(map=uri(sk, tex, 93), rug=.52), {}))
    if not E['real']:
      pieza('ojos', D.cat['eyeMesh'], dict(map=uri(im(cat['eyes'][E['ojos']]['material']['diffuse']), 1024, png=True), rug=.08), True)
      pieza('dientes', D.cat['teeth'][0]['file'], dict(map=uri(im('teeth_teeth_base.png'), 512), rug=.35), True); pieza('lengua', D.cat['tongue']['file'], dict(map=uri(im('tongue_tongue01.jpg'), 256), rug=.5), True)
      c = cat['eyelashes'][E['pestana']]; pieza('pestanas', c['file'], dict(map=uri(im(c['material']['diffuse']), 1024, png=True), fino=.95 if E['sexo'] == 'm' else .6, rug=.9), True)
      cc = hexa(E['color']); oc = '#%02x%02x%02x' % tuple(int(255 * x) for x in np.clip(cc * .8, 0, 1)); c = cat['eyebrows'][E['ceja']]; pieza('cejas', c['file'], dict(map=uri(tinte(c['material']['diffuse'], oc, fu=.4, res=1024), 1024, png=True), fino=E['ceja_fuerza'], rug=.9), True)
    c = cat['hair'].get(E['pelo']) if not (E['real'] and E['peinado']) else None
    if c: tp = tinte(c['material']['diffuse'], E['color'], .45 if E['pelo'] == 'afro01' else .9, plano=0 if E['pelo'] == 'afro01' else .8); pieza('pelo', c['file'], dict(map=uri(tp, tex, png=True), relieve=uri(relieve(tinte(c['material']['diffuse'], '#707070', .8, plano=.9)), 1024), alfa=True, rug=.6, doble=True))
    return dict(nombre=nom, huesos=D.hue, juntas=J, alto=float(V[:13380, 1].max() * .1), piezas=PZ, edad=E['edad'], cabeza=cab)

def b64(a): return base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
def escribe(L, sal):
    R = {}
    for p in L: R[p['nombre']] = dict(huesos=[h.split(':')[1] for h in p['huesos']], juntas=p['juntas'], alto=p['alto'], edad=p['edad'], cabeza=p['cabeza'], piezas=[dict(tipo=t, mat=m, **{k: b64(v) for k, v in q.items() if k != 'f'}, f=[[k, b64(a), b64(b)] for k, a, b in q['f']], **x) for t, q, m, x in p['piezas']])
    open(sal, 'w').write('window.P3D_HUMANOS=Object.assign(window.P3D_HUMANOS||{},' + json.dumps(R) + ');')
if __name__ == '__main__':
    tex = int(sys.argv[sys.argv.index('--tex') + 1]) if '--tex' in sys.argv else 2048; D = Datos(); rep = json.load(open(sys.argv[1])); L = [persona(D, k, e, tex) for k, e in rep.items()]; escribe(L, sys.argv[2])
    for p in L: print(p['nombre'], 'alto %.2f m' % p['alto'], {t: len(q['p']) for t, q, *_ in p['piezas']}, 'gestos', len(p['piezas'][0][1]['f']))
    print('%.1f MB' % (os.path.getsize(sys.argv[2]) / 1e6))
