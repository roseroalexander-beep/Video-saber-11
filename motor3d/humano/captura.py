#!/usr/bin/env python3
"""captura.py carpeta_bvh Xbot.glb salida.js → movimientos de personas reales, largos y con su avance (base de captura de Carnegie Mellon, de uso libre)
Cada toma se lleva al esqueleto del motor con el giro de cada hueso respecto a la postura en T. Se guardan 60 posturas por segundo, la cadera con su vaivén,
el avance y el giro del cuerpo por separado, y los momentos en que cada pie está apoyado. El motor (fuente/andar3d.js) los usa para que nadie patine."""
import sys, json, base64, glob, os, numpy as np
from scipy.spatial.transform import Rotation as R
from scipy.ndimage import gaussian_filter1d as suave
FPS = 60
# nombre: (toma, desde, hasta, tipo) · desde y hasta en segundos; None = lo busca solo. tipo: 'anda' (se repite por pasos completos), 'quieto' (de pie, se repite) o 'libre' (una sola vez: llega, arranca, se agacha…)
TOMAS = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'capturas.json')))
class Bvh:
    def __init__(s, f):
        L = open(f).read().split('MOTION'); s.n, s.pa, s.off, s.ch = [], [], [], []; pila = []; fin = False; act = 0
        for l in L[0].splitlines():
            t = l.split()
            if not t: continue
            if t[0] in ('ROOT', 'JOINT'): s.n.append(t[1]); s.pa.append(pila[-1] if pila else -1); s.off.append([0, 0, 0]); s.ch.append([]); act = len(s.n) - 1; fin = False
            elif t[0] == 'End': fin = True
            elif t[0] == '{': pila.append(act if not fin else -9)
            elif t[0] == '}': fin = False; pila.pop()
            elif t[0] == 'OFFSET' and not fin: s.off[act] = [float(x) for x in t[1:4]]
            elif t[0] == 'CHANNELS': s.ch[act] = t[2:]
        m = L[1].split('\n'); i = [k for k, x in enumerate(m) if 'Frame Time' in x][0]; s.dt = float(m[i].split(':')[1]); D = np.array([[float(v) for v in x.split()] for x in m[i + 1:] if x.strip()]); s.off = np.array(s.off, float); s.N = len(D); s.q, s.t = {}, {}; c = 0; s.ix = {n: i for i, n in enumerate(s.n)}
        for j, h in enumerate(s.ch):
            k = D[:, c:c + len(h)]; c += len(h); r = [i for i, x in enumerate(h) if x.endswith('rotation')]; s.q[j] = R.from_euler(''.join(h[i][0] for i in r), k[:, r], degrees=True)
            if len(h) > 3 and j == 0: o = np.zeros((s.N, 3)); [o.__setitem__((slice(None), 'XYZ'.index(h[i][0])), k[:, i]) for i, x in enumerate(h) if x.endswith('position')]; s.t[j] = o
        s.W, s.P = [None] * len(s.n), [None] * len(s.n)
        for j, p in enumerate(s.pa):
            if p < 0: s.W[j] = s.q[j]; s.P[j] = s.t[j]
            else: s.W[j] = s.W[p] * s.q[j]; s.P[j] = s.P[p] + s.W[p].apply(s.off[j])
sys.argv, av = [sys.argv[0], sys.argv[2], sys.argv[2], os.devnull], sys.argv
def glb(f):
    import struct
    b = open(f, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + n]); N = J['nodes']; nom = [q.get('name', str(i)).replace('mixamorig:', '').replace('mixamorig', '') for i, q in enumerate(N)]; pa = [-1] * len(N); [pa.__setitem__(c, i) for i, q in enumerate(N) for c in q.get('children', [])]; W, P, E, O = {}, {}, {}, []
    def baja(i):
        p = pa[i]; q = R.from_quat(N[i].get('rotation', [0, 0, 0, 1.])); t = np.array(N[i].get('translation', [0, 0, 0.]), float); e = float(np.mean(N[i].get('scale', [1, 1, 1.])))
        if p < 0: W[i], P[i], E[i] = q, t, e
        else: W[i] = W[p] * q; P[i] = P[p] + W[p].apply(E[p] * t); E[i] = E[p] * e
        O.append(i); [baja(c) for c in N[i].get('children', [])]
    [baja(i) for i in range(len(N)) if pa[i] < 0]; return nom, pa, W, P, E, O
NOM, PA, XW, XP, XE, ORD = glb(av[2]); IX = {n: i for i, n in enumerate(NOM)}
MAPA = {'Hips': 'Hips', 'Spine': 'LowerBack', 'Spine1': 'Spine', 'Spine2': 'Spine1', 'Neck': 'Neck1', 'Head': 'Head'}
for L in ('Left', 'Right'): MAPA.update({L + k: L + k for k in ('Shoulder', 'Arm', 'ForeArm', 'Hand', 'UpLeg', 'Leg', 'Foot', 'ToeBase')})
enc = lambda a: base64.b64encode(a.tobytes()).decode()
def sigue(q):
    for k in range(1, len(q)):
        if q[k] @ q[k - 1] < 0: q[k] *= -1
    return q
def remuestrea(v, dt, T): t = np.arange(len(v)) * dt; return np.stack([np.interp(T, t, v[:, k]) for k in range(v.shape[1])], 1)
def limpia(q, dt):
    """la captura a veces pierde un marcador y el hueso salta unos cuadros: ese tramo se une con una curva"""
    q = sigue(q.copy()); n = len(q); k = max(3, int(.05 / dt)); me = np.stack([np.median(q[max(0, i - k):i + k + 1], axis=0) for i in range(n)]); me /= np.linalg.norm(me, axis=1, keepdims=True); d = 2 * np.arccos(np.clip(np.abs((q * me).sum(1)), 0, 1)); v = np.r_[0, 2 * np.arccos(np.clip(np.abs((q[1:] * q[:-1]).sum(1)), 0, 1))] / dt; malo = (d > .30) | (v > 24)
    if not malo.any(): return q
    malo = np.convolve(malo, np.ones(2 * max(2, int(.035 / dt)) + 1), 'same') > 0; b = np.flatnonzero(~malo)
    if len(b) < 10: return q
    r = np.stack([np.interp(np.arange(n), b, q[b, c]) for c in range(4)], 1); return r / np.linalg.norm(r, axis=1, keepdims=True)
def prepara(f):
    """toma completa a 60 posturas por segundo: giros en el mundo (respecto a la T), cadera en metros, avance y rumbo"""
    B = Bvh(f); T = np.arange(0, (B.N - 2) * B.dt, 1 / FPS); G = {}; s0 = 1. * FPS / 60
    for n, b in MAPA.items():
        j = B.ix[b]; q = limpia((B.W[j] * B.W[j][0].inv()).as_quat()[1:], B.dt); q = suave(remuestrea(sigue(q.copy()), B.dt, T), s0, axis=0); G[n] = R.from_quat(q)
    e = XP[IX['Hips']][1] / B.P[B.ix['Hips']][0][1]; pos = lambda n: suave(remuestrea(B.P[B.ix[n]][1:] * e, B.dt, T), s0, axis=0)
    H = pos('Hips'); pies = {L: (pos(L + 'Foot'), pos(L + 'ToeBase')) for L in ('Left', 'Right')}; fr = G['Hips'].apply([0, 0, 1.]) + G['Spine2'].apply([0, 0, 1.]); yaw = np.unwrap(np.arctan2(fr[:, 0], fr[:, 2])); yaw = suave(yaw, .45 * FPS, mode='nearest'); ruta = suave(H[:, [0, 2]], .28 * FPS, axis=0, mode='nearest')
    return dict(T=T, G=G, H=H, yaw=yaw, ruta=ruta, pies=pies, h0=B.P[B.ix['Hips']][0][1] * e)
def apoyos(M):
    """1 cuando el pie está quieto en el suelo"""
    S = {}
    for L, (a, t) in M['pies'].items():
        v = np.linalg.norm(np.gradient(t, 1 / FPS, axis=0), axis=1); y = t[:, 1] - np.percentile(t[:, 1], 4); c = (v < .38) & (y < .045); c = suave(c.astype(float), .03 * FPS) > .5; S[L] = c
    return S
def postura(M, i):
    """lo que se compara para cerrar el ciclo: postura y velocidad, sin avance ni rumbo"""
    inv = R.from_euler('y', -M['yaw'][i]); return np.concatenate([np.ravel((inv * M['G'][n][i]).as_rotvec()) for n in ('LeftUpLeg', 'RightUpLeg', 'LeftLeg', 'RightLeg', 'LeftArm', 'RightArm', 'LeftForeArm', 'RightForeArm', 'Spine2', 'Hips', 'LeftFoot', 'RightFoot')])
def ciclo(M, a, b, tipo):
    """mejor tramo que se puede repetir: empieza y termina en la misma postura"""
    n = len(M['T']); mz = int((.30 if tipo == 'anda' else 1.0) * FPS); ia, ib = max(mz, int((a or 0) * FPS)), min(n - 2, int((b or 1e9) * FPS)); X = np.stack([postura(M, i) for i in range(n)]); V = np.gradient(X, axis=0) * FPS * .12; X = np.hstack([X, V]); mejor = (1e9, ia, ib); L = (ib - ia)
    for i in range(ia, ia + max(1, int(L * (.45 if tipo == 'anda' else .25))), 2):
        js = np.arange(max(i + int(L * .5), i + FPS), ib)
        if not len(js): continue
        d = np.linalg.norm(X[js] - X[i], axis=1) - .0012 * (js - i) * (1 if tipo == 'anda' else .3); k = int(np.argmin(d)); mejor = min(mejor, (d[k], i, int(js[k])))
    return mejor[1], mejor[2], mz, np.linalg.norm(X[mejor[1]] - X[mejor[2]])
RES = {}
for nom, (toma, a, b, tipo) in TOMAS.items():
    f = glob.glob(os.path.join(av[1], '**', toma + '.bvh'), recursive=True)
    if not f: print('falta', toma); continue
    M = prepara(f[0]); i, j, mz, err = ciclo(M, a, b, tipo) if tipo != 'libre' else (int((a or 0) * FPS), min(len(M['T']) - 1, int((b or 1e9) * FPS)), 0, 0.); m = j - i; k = np.arange(i, j + 1); ap = apoyos(M)
    # rumbo: en las caminatas el cuerpo mira hacia donde avanza
    d = M['ruta'][j] - M['ruta'][i]; rumbo = np.arctan2(d[0], d[1]) if tipo == 'anda' else float(np.median(M['yaw'][k])); yw = M['yaw'] if tipo != 'anda' else M['yaw'] * 0 + rumbo; gi = R.from_euler('y', -yw[:, None]); ruta = M['ruta'] - M['ruta'][i]; c, s = np.cos(-rumbo), np.sin(-rumbo); rt = np.stack([c * ruta[:, 0] + s * ruta[:, 1], -s * ruta[:, 0] + c * ruta[:, 1]], 1)
    Hl = M['H'].copy(); dx = M['H'][:, [0, 2]] - M['ruta']; c, s = np.cos(-yw), np.sin(-yw); Hl[:, 0] = c * dx[:, 0] + s * dx[:, 1]; Hl[:, 2] = -s * dx[:, 0] + c * dx[:, 1]; Hl[:, 1] -= M['h0']
    mez = lambda u: u * u * (3 - 2 * u); w = np.zeros(m + 1); w[m - mz:] = mez(np.linspace(0, 1, mz + 1)) if mz else 0; qs = {}
    gl = {}
    for n in MAPA:
        Q = (gi * M['G'][n]); q1 = Q[k].as_quat(); q0 = Q[np.maximum(0, k - m)].as_quat(); q0 *= np.sign((q0 * q1).sum(1, keepdims=True) + 1e-12); q = q1 * (1 - w[:, None]) + q0 * w[:, None]; gl[n] = R.from_quat(q)
    # postura: la T de cada toma no coincide con la persona de pie. Se deja el vaivén y se pone el tronco derecho, con una inclinación natural al andar
    nomi = dict(Hips=2.5, Spine=2.5, Spine1=3., Spine2=3., Neck=4., Head=0.) if tipo == 'anda' else dict(Hips=1., Spine=1., Spine1=1.5, Spine2=2., Neck=2.5, Head=.5) if tipo == 'libre' else dict(Hips=0, Spine=0, Spine1=.5, Spine2=1., Neck=2., Head=1.); cor = {}
    for n, g in nomi.items(): me = gl[n].mean(); gl[n] = R.from_euler('x', g, degrees=True) * me.inv() * gl[n]
    S2 = (gi * M['G']['Spine2'])[k]
    for L in ('Left', 'Right'): rel = S2.inv() * gl[L + 'Shoulder']; gl[L + 'Shoulder'] = gl['Spine2'] * rel.mean().inv() * rel
    Hc = Hl[k] * (1 - w[:, None]) + Hl[np.maximum(0, k - m)] * w[:, None]; G = {}; q_ = {}
    for x in ORD:
        n, p = NOM[x], PA[x]; Wp = G[p] if p >= 0 else R.identity(m + 1)
        if n not in gl: G[x] = Wp * (XW[p].inv() * XW[x] if p >= 0 else XW[x]); continue
        G[x] = gl[n] * XW[x]; q_[n] = enc(np.round(sigue((Wp.inv() * G[x]).as_quat()) * 32767).astype('<i2'))
    hip = IX['Hips']; p = PA[hip]; cad = XW[p].inv().apply(XP[hip] + Hc - XP[p]) / XE[p]; av_ = rt[k, 1] if tipo == 'anda' else None; ta = {L: [] for L in ap}
    for L in ap:
        c = ap[L][k].astype(int); z = np.flatnonzero(np.diff(np.r_[0, c, 0])); pt = M['pies'][L][1][k]; z = list(z); q0 = 1
        while q0 + 1 < len(z):                                           # un ajuste mínimo del pie no es un paso: sigue siendo el mismo apoyo
            if (z[q0 + 1] - z[q0]) < .28 * FPS and np.linalg.norm(pt[min(m, z[q0 + 1])] - pt[z[q0] - 1]) < .03 and np.ptp(pt[z[q0] - 1:z[q0 + 1] + 1, 1]) < .03: del z[q0:q0 + 2]
            else: q0 += 2
        ta[L] = [[round(float(z[q]) / FPS, 3), round(float(z[q + 1] - 1) / FPS, 3)] for q in range(0, len(z), 2) if z[q + 1] - z[q] > 5]
    R0 = dict(d=round(m / FPS, 4), n=m + 1, q=q_, c=enc(cad.astype('<f4')), tipo=tipo, apoyo=ta, toma=toma, ini=round(i / FPS, 4))
    if tipo == 'anda': R0['avance'] = enc((av_ - av_[0]).astype('<f4'))
    else: yy = (M['yaw'][k] - rumbo); R0['sitio'] = enc(np.stack([rt[k, 0], rt[k, 1], yy], 1).astype('<f4'))
    RES[nom] = R0; print(f"{nom:18s} {toma:7s} {i / FPS:5.2f}–{j / FPS:5.2f} s  dura {m / FPS:5.2f}  cierre {err:.2f}" + (f"  {(av_[-1] - av_[0]) / (m / FPS):.2f} m/s  pasos {len(ta['Left'])}+{len(ta['Right'])}" if tipo == 'anda' else f"  se mueve {np.ptp(rt[k], axis=0).round(2)} m"))
open(av[3], 'w').write('window.P3D_MOV=Object.assign(window.P3D_MOV||{},' + json.dumps(RES) + ');'); print(len(RES), 'capturas', round(os.path.getsize(av[3]) / 1e6, 1), 'MB')
