"""rostro.py · cabeza real para primeros planos (dic-2026)
Forma y gestos: ICT-FaceKit (MIT, © 2020 USC Institute for Creative Technologies), salidos de escaneos de personas.
Se une al cuerpo, el pelo y la ropa de MakeHuman (CC0) con registro.npz, que guarda qué punto de una cabeza corresponde a cuál de la otra.
Cada persona sale con: rostro propio, 53 gestos (los mismos nombres de ARKit), ojos, dientes, encías, lengua, pestañas y cejas pelo por pelo,
piel de 2048 con poros, labios, barba y cuatro mapas de arrugas que aparecen con el gesto.
Los datos (datos/ict.npz) los prepara setup3d.sh."""
import os, sys, json, numpy as np, cv2
from PIL import Image
AQ = os.path.dirname(os.path.abspath(__file__)); N = 11248                                   # vértices de piel visibles de la cabeza ICT (los demás son el interior)
LM = [1225, 1888, 1052, 367, 1719, 1722, 2199, 1447, 966, 3661, 4390, 3927, 3924, 2608, 3272, 4088, 3443, 268, 493, 1914, 2044, 1401, 3615, 4240, 4114, 2734, 2509, 978, 4527, 4942, 4857, 1140, 2075, 1147, 4269, 3360, 1507, 1542, 1537, 1528, 1518, 1511, 3742, 3751, 3756, 3721, 3725, 3732, 5708, 5695, 2081, 0, 4275, 6200, 6213, 6346, 6461, 5518, 5957, 5841, 5702, 5711, 5533, 6216, 6207, 6470, 5517, 5966]
sua = lambda a, b, x: (lambda q: q * q * (3 - 2 * q))(np.clip((x - a) / (b - a), 0, 1))
IRIS = dict(darkbrown=('#1a0f09', '#40291b'), brown=('#2a170d', '#5f4029'), lightbrown=('#38210f', '#70492c'), hazel=('#35281a', '#645438'), green=('#2b3524', '#66724c'), blue=('#24384c', '#7898b0'), grey=('#3a4248', '#8e989c'))

class ICT:
    def __init__(s, f):
        z = np.load(f); s.g = z['g'].astype(float); s.I = z['i'] * z['si'][:, None, None].astype(float); s.E = z['e'] * z['se'][:, None, None].astype(float); s.en = [str(x) for x in z['en']]; s.fv, s.fu, s.fm, s.uv, s.mats = z['fv'], z['fu'], z['fm'], z['uv'].astype(float), [str(x) for x in z['mats']]
    def tri(s, mats):
        m = np.isin(s.fm, [s.mats.index(k) for k in mats]); f, u = s.fv[m], s.fu[m]; q = f[:, 3] >= 0; return np.concatenate([f[:, :3], f[q][:, [0, 2, 3]]]), np.concatenate([u[:, :3], u[q][:, [0, 2, 3]]])

def normales(V, T):
    n = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]]); R = np.zeros_like(V)
    for k in range(3): np.add.at(R, T[:, k], n)
    return R / np.maximum(np.linalg.norm(R, axis=1, keepdims=True), 1e-9)
def seme(A, B, k=None):
    """semejanza A → B (k fija la escala)"""
    a, b = A.mean(0), B.mean(0); U, S, Vt = np.linalg.svd((A - a).T @ (B - b)); R = (U @ Vt).T; k = S.sum() / ((A - a) ** 2).sum() if k is None else k; return lambda P: k * (P - a) @ R.T + b
def hexa(c): c = c.lstrip('#'); return np.array([int(c[i:i + 2], 16) for i in (0, 2, 4)]) / 255
def ruido(n, esc, sem, oct=4, per=.5):
    r = np.random.RandomState(sem); S = np.zeros((n, n), np.float32); a = 1; t = 0
    for o in range(oct):
        k = max(2, int(round(esc * 2 ** o)))
        if k > n: break
        S += a * cv2.resize(r.randn(k, k).astype(np.float32), (n, n), interpolation=cv2.INTER_CUBIC); t += a * a; a *= per
    return S / np.sqrt(t)
def rellena(I, m):
    """completa los huecos de una textura con los colores vecinos"""
    I = I.astype(np.float32); pir = [(I * m[..., None], m.astype(np.float32))]
    while min(pir[-1][1].shape) > 4: a, b = pir[-1]; s = (a.shape[1] // 2, a.shape[0] // 2); pir.append((cv2.resize(a, s, interpolation=cv2.INTER_AREA), cv2.resize(b, s, interpolation=cv2.INTER_AREA)))
    R = pir[-1][0] / np.maximum(pir[-1][1], 1e-4)[..., None]
    for a, b in pir[-2::-1]: R = cv2.resize(R, (a.shape[1], a.shape[0]), interpolation=cv2.INTER_LINEAR); w = np.clip(b * 1.0001, 0, 1)[..., None]; R = np.where(w > 0, a + R * (1 - w), R)
    return R

class Rostro:
    def __init__(s, D, hum, n=2048):
        s.D, s.h, s.n = D, hum, n; s.M = M = ICT(os.path.join(os.environ.get('HUM_DATOS', os.path.join(AQ, '..', 'datos')), 'ict.npz')); r = np.load(os.path.join(AQ, 'registro.npz')); s.r = {k: r[k] for k in r.files}; s.X = s.r['X'].astype(float)
        s.F = np.arange(0, 9409, 3); s.F = s.F[s.X[s.F, 1] > -13]; s.ref = s.sup(hum.cuerpo(D, dict(hum.VALORES, sexo=.5, edad=25, variacion=0, origen={'cau': .5, 'asi': .25, 'afr': .25}))[0]); A = M.I[:, s.F].reshape(100, -1).T; s.S = np.linalg.solve(A.T @ A * 2.3 + np.eye(100), A.T * 2.3)
        s.tp, s.up = M.tri(['M_Face', 'M_BackHead']); s.uvv = np.zeros((len(M.g), 2)); t, u = M.tri(['M_Face']); s.uvv[t.ravel()] = M.uv[u.ravel()]; s.tF, s.uF = t, u
        tn = s.X[:, 1]; s.w = sua(-18.2, -11.5, tn)                                                  # 1 = forma ICT · 0 = cuello de MakeHuman
        s.mF, s.idF = s.raster(t, M.uv[u]); s.pF = s.interp(s.mF, s.idF, t, M.g)                      # mapa de la textura del rostro: triángulo, pesos y posición 3D (cm)
    # -------------------- forma --------------------
    def sup(s, V): return (V[s.r['tm']] * 10 * s.r['bm'][..., None]).sum(1)
    def delta(s, V): B = s.sup(V); Q = seme(B[s.F], s.ref[s.F])(B); return (Q - s.ref) @ s.r['R'] / s.r['s']
    def forma(s, E, V, V0):
        """V: cuerpo con sexo, edad, origen y rasgos pedidos; V0: el mismo sin los rasgos del diccionario «rostro».
        El sexo, el origen y el parecido propio salen de los escaneos (adultos); lo que la edad le hace al rostro se suma aparte, tal como cambia la cabeza de MakeHuman"""
        a = E['edad']; V25 = s.h.cuerpo(s.D, dict(E, edad=25, variacion=0, rostro={}))[0]; d25 = s.delta(V25); s.kH = s.tam(V25) / s.tam(V0); ni = float(np.clip((16 - a) / 9, 0, 1)); vi = float(np.clip((a - 25) / 50, 0, 1.3)); c = s.S @ d25[s.F].ravel(); r = np.random.RandomState(E['semilla']); c = c * (E['caracter'] * (1 - ni) + 1.0 * ni * min(1, E['caracter'])) + np.clip(r.randn(100), -1.7, 1.7) * E['variacion'] * (1 - .35 * ni) * (1 - .35 * E['armonia']); P = s.M.g + np.tensordot(c, s.M.I, 1); P = s.simetria(P, .7 * E['armonia']); d0 = s.delta(V0); d = ((d0 - d25) * (1.12 if a < 25 else (.50 if E['sexo'] == 'm' else 1.2) + .25 * (1 - E['armonia'])) + (s.delta(V) - d0) * E['rasgos']) * s.w[:, None]; return s.sigue(P, d), c
    def simetria(s, P, k):
        """acerca las dos mitades del rostro (pareja de cada punto: el más cercano a su reflejo en la cabeza media)"""
        if k <= 0: return P
        if not hasattr(s, '_par'):
            from scipy.spatial import cKDTree
            g = s.M.g; s._par = np.arange(len(g)); gr = [(0, 11248), (11248, 13294), (13294, 14062), (14062, 17039), (17039, 21451), (21451, 24591), (24591, 24999), (24999, 25047), (25047, 25351), (25351, 26719)]
            for a, b in gr: s._par[a:b] = a + cKDTree(g[a:b]).query(g[a:b] * [-1, 1, 1])[1]
            s._err = np.linalg.norm(g[s._par] * [-1, 1, 1] - g, axis=1)
        d = P - s.M.g; e = d[s._par] * [-1, 1, 1]; w = (k * .5 * (s._err < .25))[:, None]; return s.M.g + d * (1 - w) + e * w
    def tam(s, V): A, B = s.ref[s.F], s.sup(V)[s.F]; return np.sqrt(((B - B.mean(0)) ** 2).sum() / ((A - A.mean(0)) ** 2).sum())
    def sigue(s, P, d):
        """aplica a la piel un desplazamiento (cm) y hace que ojos, dientes, pestañas y bolsas interiores la sigan sin deformarse"""
        from scipy.spatial import cKDTree
        Q = P.copy(); Q[:N] += d; o = np.arange(N, len(P)); dd, i = cKDTree(P[:9409]).query(P[o], 14); g = 1 / (dd + .08) ** 2.5; Q[o] = P[o] + (d[i] * g[..., None]).sum(1) / g.sum(1, keepdims=True)
        for a, b in ((21451, 23021), (23021, 24591), (14062, 21451)): Q[a:b] = seme(P[a:b], Q[a:b])(P[a:b])
        return Q
    def une(s, E, V, P):
        """coloca la cabeza P (cm ICT) en el cuerpo V (dm) y amolda el cuerpo a ella: devuelve V nuevo y P en dm"""
        B = s.sup(V) / 10; q = s.X[:, 1] > -9; k = np.arange(N)[q]; T = seme(P[k], B[k], E['cabeza'] * .0938 * (1 / s.kH) ** .9); Q = T(P); w = s.w[:, None]; S0 = Q[:N] * w + B * (1 - w); V = V.copy(); r = s.r; ok = r['d2'] < 1.2; j = r['jm'][ok]; a = (S0[r['ti'][ok]] * r['bi'][ok][..., None]).sum(1); wj = sua(-18.2, -11.5, r['Vref'][j, 1])[:, None]; D = np.zeros_like(V); D[j] = (a - V[j]) * wj; V1 = V + D
        from scipy.spatial import cKDTree                                                             # los puntos de apoyo del pelo, sombreros y boca siguen a la cabeza
        alto = V[j][:, 1].min(); res = np.setdiff1d(np.nonzero(V[:, 1] > alto + .2)[0], j); res = res[np.abs(V[res, 0]) < 3.5]; tr = cKDTree(V[j]); d, i = tr.query(V[res], 12); g = 1 / (d + .05) ** 2; V1[res] = V[res] + (D[j][i] * g[..., None]).sum(1) / g.sum(1, keepdims=True); Q2 = Q.copy(); Q2[:N] = S0; n = normales(np.concatenate([S0, Q[N:]]), s.tp); Q2[:N] += n[:N] * .004 * (1 - w); return V1, Q2
    # -------------------- mapas sobre la textura --------------------
    def raster(s, t, q, du=0):
        n = s.n; I = np.full((n, n), -1, np.int32); W = np.zeros((n, n, 3), np.float32); P = np.stack([(q[..., 0] - du) * n - .5, (1 - q[..., 1]) * n - .5], -1)
        for k in range(len(t)):
            a, b, c = p = P[k]; x0, y0 = np.floor(p.min(0)).astype(int).clip(0, n - 1); x1, y1 = np.ceil(p.max(0)).astype(int).clip(0, n - 1); d = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
            if abs(d) < 1e-9: continue
            X, Y = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); l1 = ((X - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (Y - a[1])) / d; l2 = ((b[0] - a[0]) * (Y - a[1]) - (X - a[0]) * (b[1] - a[1])) / d; w = np.stack([1 - l1 - l2, l1, l2], -1); m = w.min(-1) > -.02; I[Y[m], X[m]] = k; W[Y[m], X[m]] = w[m]
        return W, I
    def interp(s, W, I, t, A): m = I >= 0; R = np.zeros(I.shape + A.shape[1:], np.float32); R[m] = (A[t[I[m]]] * W[m][..., None]).sum(1); return R
    def de_mh(s, S, mat, W, I, t):
        """lleva la piel del cuerpo (textura S) a la textura de la cabeza"""
        D, r = s.D, s.r; uv = np.zeros((len(s.M.g), 2)); uv[:N] = (D.uv[r['um']] * r['bm'][..., None]).sum(1); malo = (t.max(1) >= N); malo |= np.ptp(uv[t], axis=1).max(1) > .05; m = (I >= 0) & ~malo[np.maximum(I, 0)]; q = np.zeros(I.shape + (2,), np.float32); q[m] = (uv[t[I[m]]] * W[m][..., None]).sum(1); S = np.asarray(S, np.float32) / 255; o = cv2.remap(S, q[..., 0] * S.shape[1] - .5, (1 - q[..., 1]) * S.shape[0] - .5, cv2.INTER_CUBIC); return o, m
    def curva(s, ids, n=40, cerrada=False):
        p = s.uvv[ids]; p = np.concatenate([p[-1:], p, p[:2]]) if cerrada else np.concatenate([2 * p[:1] - p[1:2], p, 2 * p[-1:] - p[-2:-1]]); R = []
        for i in range(1, len(p) - 2):
            for u in np.linspace(0, 1, n, endpoint=False): a, b, c, d = p[i - 1:i + 3]; R.append(.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3))
        return np.array(R)
    def pinta(s, L, bl=0, ancho=None, val=1.0, sub=4):
        g = np.zeros((s.n, s.n), np.float32)
        for c in L:
            p = np.round(np.stack([c[:, 0] * s.n, (1 - c[:, 1]) * s.n], 1) * 16).astype(np.int32)
            if ancho is None: cv2.fillPoly(g, [p], val, cv2.LINE_AA, 4)
            else: cv2.polylines(g, [p], False, val, ancho, cv2.LINE_AA, 4)
        return cv2.GaussianBlur(g, (0, 0), bl) if bl else g
    def mascaras(s):
        if hasattr(s, '_m'): return s._m
        M, p, n = s.M, s.pF, s.n; L = M.g[LM]; g = lambda c, r, q=1: np.exp(-((p - c) ** 2 / np.array(r) ** 2).sum(-1) * q); R = {}; R['dentro'] = s.idF >= 0
        lab = s.curva([LM[i] for i in range(48, 60)], cerrada=True); R['labio'] = s.pinta([lab], 8); R['labioN'] = s.pinta([lab], 1.5)
        R['mejillas'] = g(L[[1, 31, 39]].mean(0) * [1.15, 1, 1], (2.6, 2.2, 5)) + g(L[[15, 35, 42]].mean(0) * [1.15, 1, 1], (2.6, 2.2, 5)); R['punta'] = g(L[30], (1.5, 1.3, 2)); R['menton'] = g(L[8] + [0, 1.6, 1], (1.6, 1.2, 3)); R['nariz'] = g(L[29], (1.9, 2.4, 3)) ; R['frente'] = g(L[27] + [0, 5, -1], (6, 3, 6))
        R['ojera'] = g(L[[40, 41]].mean(0) + [0, -.75, 0], (1.5, .5, 2)) + g(L[[46, 47]].mean(0) + [0, -.75, 0], (1.5, .5, 2)); R['parpado'] = g(L[[37, 38]].mean(0) + [0, .35, 0], (1.5, .5, 2)) + g(L[[43, 44]].mean(0) + [0, .35, 0], (1.5, .5, 2))
        oj = [s.curva([LM[i] for i in q], cerrada=True) for q in (range(36, 42), range(42, 48))]; R['ojoB'] = s.pinta(oj, 3.2) * .9
        vy = s.uv_x().T[::-1]; R['oreja'] = ((sua(.118, .100, s.uv_x()) + sua(.882, .900, s.uv_x())) * sua(.42, .45, vy) * sua(.715, .69, vy)).astype(np.float32); s._m = R; return R
    def uv_x(s): return np.broadcast_to((np.arange(s.n) + .5) / s.n, (s.n, s.n))
    # -------------------- piel --------------------
    def piel(s, E, S, ed):
        n, D = s.n, s.D; K = s.mascaras(); o, m = s.de_mh(S, 'M_Face', s.mF, s.idF, s.tF); e = cv2.erode(m.astype('u1'), np.ones((5, 5))) > 0; a = rellena(o, e); ux = s.uv_x(); f = a[:, ::-1]; k = np.clip(K['oreja'] * (ux < .5), 0, 1)[..., None]; a = a * (1 - k) + f * k
        bl = lambda x, q: cv2.GaussianBlur(x, (0, 0), q)
        ni = float(np.clip((17 - E['edad']) / 9, 0, 1)); vi = E['arrugas']; rf = 14 + 10 * min(1, vi); fina = a / np.maximum(bl(a, rf), .02); b = bl(a, rf); sim = .5 * (b + b[:, ::-1]); media = np.median(a[K['mejillas'] > .5], axis=0); a = (media + (sim - media) * (.55 - .30 * min(1, vi))) * np.clip(1 + (fina - 1) * (.8 - .35 * ni + .22 * min(1, vi)), .5, 1.5)        # sin sombras pintadas: la luz la pone la escena
        r = np.random.RandomState(E['semilla'] + 11); claro = float(np.clip((media.mean() - .25) / .45, 0, 1)); sg = np.array([1., .80, .74]); ro = lambda q, w: np.exp(np.log(sg)[None, None] * (q * w)[..., None]); mel = lambda q, w: np.exp(np.log([.80, .68, .55])[None, None] * (q * w)[..., None])
        man = ruido(n, 12, E['semilla'], 4, .62); man2 = ruido(n, 60, E['semilla'] + 1, 4, .7); sangre = K['mejillas'] * (.55 + .2 * man) + K['punta'] * .75 + K['menton'] * .3 + np.clip(K['oreja'], 0, 1) * .75 + K['nariz'] * .25; a = a * ro(np.clip(sangre, 0, 1.4), ((.55 if E['sexo'] == 'm' else .38) + .5 * E['rubor']) * (.45 + .55 * claro)); a = a * ro(man2, .075 * (1 - .5 * ni + .4 * vi)) * ro(man, .06 * (1 + .6 * vi)) * mel(ruido(n, 26, E['semilla'] + 2, 4, .6), .055); a = a * (1 + .022 * ruido(n, 420, E['semilla'] + 3, 3, .8))[..., None]
        a = a * np.exp(np.log([.80, .74, .78])[None, None] * (K['ojera'] * (.55 + E['ojeras']))[..., None]) * np.exp(np.log([.92, .84, .83])[None, None] * (K['parpado'] * (.35 - .25 * min(1, vi)))[..., None]); a = a * np.exp(np.log([.86, .58, .56])[None, None] * (K['ojoB'])[..., None])
        # lunares y pecas
        g = np.zeros((n, n), np.float32); ys, xs = np.nonzero((s.pF[..., 2] > 4) & K['dentro'] & (K['labio'] < .05))
        for _ in range(E['lunares']): i = r.randint(len(ys)); cv2.circle(g, (int(xs[i] * 8), int(ys[i] * 8)), int(8 * (1.5 + 2.2 * r.rand() ** 2)), float(.35 + .5 * r.rand()), -1, cv2.LINE_AA, 3)
        for _ in range(int(900 * E['pecas'])):
            i = r.randint(len(ys))
            if r.rand() < (K['mejillas'] + K['nariz'])[ys[i], xs[i]]: cv2.circle(g, (int(xs[i] * 8), int(ys[i] * 8)), int(8 * (.8 + 1.5 * r.rand())), float(.1 + .25 * r.rand()), -1, cv2.LINE_AA, 3)
        a = a * mel(bl(g, .8), 2.2)
        if vi > .25:                                                                                  # manchas de los años en sienes, pómulos y frente
            g = np.zeros((n, n), np.float32); z = np.clip(K['frente'] * .7 + K['mejillas'] + np.clip((np.abs(s.pF[..., 0]) - 5.2) / 1.5, 0, 1) * (s.pF[..., 1] > 1), 0, 1)
            for _ in range(int(75 * (vi - .2))):
                i = r.randint(len(ys))
                if r.rand() < z[ys[i], xs[i]]: q = 3 + 12 * r.rand() ** 2.2; cv2.ellipse(g, (int(xs[i] * 8), int(ys[i] * 8)), (int(8 * q), int(8 * q * (.6 + .4 * r.rand()))), r.rand() * 180, 0, 360, float(.10 + .30 * r.rand()), -1, cv2.LINE_AA, 3)
            a = a * mel(bl(g, 2.2) * (1 + .4 * ruido(n, 120, 51, 3)), 1.15)
        # poros: puntos hundidos, más grandes en nariz y mejillas
        H = np.zeros((n, n), np.float32); Q = 2 * np.clip(K['punta'] + K['nariz'] * .8 + K['mejillas'] * .7 + K['frente'] * .3 + K['menton'] * .5, 0, 1); np_ = 95000; xy = r.rand(np_, 2) * n; q = Q[xy[:, 1].astype(int), xy[:, 0].astype(int)]; ra = (.55 + .45 * q * r.rand(np_) + .35 * r.rand(np_)); pr = .18 + .38 * np.clip(q, 0, 1.4) * r.rand(np_)
        for (x, y), rr, pp in zip(xy, ra, pr): cv2.circle(H, (int(x * 16), int(y * 16)), int(rr * 16), float(-pp), -1, cv2.LINE_AA, 4)
        H = bl(H, .75) * (1 - .75 * ni + .35 * vi); poro = H.copy(); H += .05 * ruido(n, 300, 5, 3, .8) + .035 * ruido(n, 110, 6, 3, .7); u = np.stack([ruido(n, 70, 7, 2), ruido(n, 70, 8, 2)], -1); H *= (1 - .7 * K['labioN']); a = a * (1 + .16 * np.clip(poro, -1, 0))[..., None]
        if vi > .02: Hv = s.vejez(E, vi); H += Hv * 1.0; a = a * np.exp(np.array([.75, 1.1, 1.15]) * (np.clip(Hv, -1.6, .2) * .16)[..., None])
        # labios: color propio, surcos verticales y borde suave
        lb = np.clip(K['labio'] * 1.25 - .1, 0, 1); yy, xx = np.mgrid[0:n, 0:n].astype(np.float32); cx = s.uvv[LM[51]][0] * n; su = ruido(n, 8, 21, 3); ang = (xx - cx) / (1 + .0011 * np.abs(yy - (1 - s.uvv[LM[62]][1]) * n)) + 7 * su; sur = .5 * np.sin(ang * .50 + 2.2 * np.sin(ang * .093)) + .35 * np.sin(ang * .93 + 1.3 + 2 * np.sin(ang * .051)) + .25 * ruido(n, 150, 23, 3); H += K['labioN'] * ((.15 + .16 * vi) * sur)
        c0 = media * np.array([.93, .60, .58]) if claro > .25 else media * np.array([.95, .74, .74]);
        c0 = c0 * (1 - .30 * min(1, vi)) + media * .93 * .30 * min(1, vi)
        if E['labial']: c0 = c0 * (1 - E['labial_fuerza']) + hexa(E['labial']) * E['labial_fuerza']
        lc = c0[None, None] * (1 + .07 * sur[..., None]) * (1 + .05 * man2[..., None]); k = (lb * (.72 if E['labial'] else .58))[..., None]; a = a * (1 - k) + lc * k
        # barba: pelo cortado bajo la piel, en la zona real
        L = s.M.g[LM]; p = s.pF; bz = np.zeros((n, n), np.float32)
        if E['barba']:
            y, z, x = p[..., 1], p[..., 2], np.abs(p[..., 0]); cm = L[48]; qu = sua(L[33][1] + .2, L[33][1] - 1.4, y + .42 * np.clip(x - 4.2, 0, 4) * 0) ; lim = L[48][1] - .35 + .10 * np.clip(x - 2.6, 0, 9) + .085 * np.clip(x - 3.4, 0, 9) ** 2.05 + .35 * man; qui = sua(1.1, -.9, y - lim) * sua(L[8][1] - (4.6 if E['barba'] == 'sombra' else 2.3), L[8][1] - (.8 if E['barba'] == 'sombra' else .9), y - (.25 if E['barba'] == 'sombra' else .30) * x) * sua(9.6, 7.6, x) * sua(-1.5, 2.5, z); big = sua(L[51][1] - .2, L[51][1] + .05, y) * sua(L[33][1] + .1, L[33][1] - .35, y + .1 * x) * sua(3.0, 2.2, x) * (z > 5); can = sua(2.6, 2.0, x) * sua(L[33][1] - .1, L[33][1] - .5, y) * sua(L[8][1] - 1.5, L[8][1] - .4, y) * (z > 5); bz = {'sombra': np.maximum(qui, big), 'completa': np.maximum(qui, big), 'bigote': big, 'candado': np.maximum(can, big)}[E['barba']].astype(np.float32); bz = bl(bz * (1 - np.clip(K['labio'] * 1.6, 0, 1)), 7) * K['dentro'] * (.82 + .18 * np.clip(man, -1, 1)); hc = hexa(E['color']) * .55 * (1 - E['canas']) + np.array([.62, .60, .58]) * E['canas']; g = np.zeros((n, n), np.float32); ys, xs = np.nonzero(bz > .05); i = r.randint(len(ys), size=85000); i = i[r.rand(len(i)) < bz[ys[i], xs[i]]]
            for q in i: an = np.pi / 2 + .5 * r.randn(); l = 1.2 + 1.8 * r.rand(); x0, y0 = xs[q] + r.rand(), ys[q] + r.rand(); cv2.line(g, (int(x0 * 16), int(y0 * 16)), (int((x0 + l * np.cos(an)) * 16), int((y0 + l * np.sin(an)) * 16)), float(.45 + .5 * r.rand()), 1, cv2.LINE_AA, 4)
            t = (bz * .34 * E['barba_fuerza'])[..., None]; a = a * (1 - t) + (a * .50 + np.array([.045, .05, .055])) * t; t = (bl(g, .45) * .62 * E['barba_fuerza'])[..., None]; a = a * (1 - t) + hc * t; H += .12 * bl(g, .5)
        # brillo de la piel: nariz, frente y labios más húmedos
        rg = .56 - .10 * K['punta'] - .05 * K['frente'] - .04 * K['nariz'] + .03 * np.clip(K['mejillas'], 0, 1) + .035 * ruido(n, 40, 31, 4, .7) + .10 * np.clip(-poro * 2, 0, 1); rg = rg * (1 - lb) + (.36 + .05 * sur - (.08 if E['labial'] else 0)) * lb
        return np.clip(a, 0, 1), H, np.clip(rg, .2, .9), bz, media
    def arrugas(s, E):
        """cuatro alturas: R frente (cejas arriba) · G entrecejo y nariz (ceño) · B patas de gallo y bajo el ojo (sonrisa) · A surco junto a la boca"""
        n = s.n // 2; n0, s.n = s.n, n; uv, r = s.uvv, np.random.RandomState(E['semilla'] + 77); P = lambda i: uv[LM[i]]; o = []; W = lambda L, a, b: s.pinta(L, b, a); med = lambda a, b, k=.5: a * (1 - k) + b * k
        def linea(a, b, com, m=26, am=.0016): t = np.linspace(0, 1, m)[:, None]; q = a * (1 - t) + b * t; q[:, 1] += com * 4 * (t * (1 - t))[:, 0]; w = np.cumsum(r.randn(m)) * am * .35; q[:, 1] += w - np.linspace(w[0], w[-1], m); return q
        def surco(L, an, f): a = np.zeros((n, n), np.float32); [np.maximum(a, W([q], max(1, int(round(an * k))), an * .62) * v, out=a) for q, k, v in L]; b = cv2.GaussianBlur(a, (0, 0), an * 1.9); return (-a + .75 * b) * f
        ce = med(P(21), P(22)); tope = ce[1]; L = [(linea(np.array([.5 - an, tope + .035 + .030 * i]), np.array([.5 + an, tope + .035 + .030 * i + .002 * r.randn()]), .012), 1, 1 - .13 * i) for i, an in enumerate((.135, .165, .17, .15))]; L += [(linea(np.array([.5 - .14 + .1 * r.rand(), tope + .05 + .03 * i]), np.array([.5 + .02 + .12 * r.rand(), tope + .05 + .03 * i]), .008), .7, .5) for i in range(3)]; o.append(surco(L, 2.6, 1.0))
        L = [(np.stack([np.full(14, ce[0] + sg * d) + sg * .004 * np.linspace(0, 1, 14) ** 2, np.linspace(ce[1] - .030, ce[1] + .022 - .008 * q, 14)], 1), 1, v) for sg in (-1, 1) for q, (d, v) in enumerate(((.017, 1.), (.029, .55)))]; na = P(27); L += [(linea(na + [-.022, -.006 - .011 * i], na + [.022, -.006 - .011 * i], .004, 14), .8, .6 - .12 * i) for i in range(3)]; o.append(surco(L, 2.6, 1.0))
        L = []
        for a, b, sg in ((36, 39, -1), (45, 42, 1)):
            e = P(a); L += [(np.stack([e[0] + sg * np.linspace(.016, .058 + .01 * r.rand(), 14), e[1] + np.linspace(0, 1, 14) * .034 * th + .004 * np.sin(np.linspace(0, 3, 14))], 1), .9, 1 - .2 * abs(th)) for th in (-.95, -.35, .25, .85)]; q = P(b); L += [(linea(e + [sg * .004, -.013 - .011 * i], q + [0, -.016 - .010 * i], -.013), .8, .62 - .2 * i) for i in range(2)]
        o.append(surco(L, 2.0, 1.0)); L = []
        for al, co, sg in ((31, 48, -1), (35, 54, 1)): a, b = P(al) + [sg * .022, .016], P(co) + [sg * .030, .004]; t = np.linspace(0, 1, 24)[:, None]; m = med(a, b) + [sg * .022, .008]; L.append(((1 - t) ** 2 * a + 2 * t * (1 - t) * m + t * t * b, 1.2, 1.)); L.append((np.stack([b[0] + sg * (.010 + .006 * np.sin(np.linspace(0, 3.14, 14))), np.linspace(b[1] + .016, b[1] - .026, 14)], 1), 1, .45))
        o.append(surco(L, 3.4, 1.0)); s.n = n0; return np.stack(o, -1)
    def vejez(s, E, vi):
        """relieve de las arrugas que ya están en reposo: frente, ceño, ojos, nariz a boca, labio de arriba, mejillas, mentón y cuello"""
        n, uv, r = s.n, s.uvv, np.random.RandomState(E['semilla'] + 177); P = lambda i: uv[LM[i]].copy(); med = lambda a, b, k=.5: a * (1 - k) + b * k; R = np.zeros((n, n), np.float32); ap = lambda d: float(np.clip((vi - d) / .55, 0, 1))
        def li(a, b, com=0., m=34, am=.0022): t = np.linspace(0, 1, m)[:, None]; q = a * (1 - t) + b * t; d = b - a; no = np.array([-d[1], d[0]]) / max(np.hypot(*d), 1e-6); w = np.cumsum(r.randn(m)) * am * .3; w -= np.linspace(w[0], w[-1], m); return q + no * (com * 4 * (t * (1 - t))[:, 0] + w)[:, None]
        def surco(q, an, f):
            p = np.round(np.stack([q[:, 0] * n, (1 - q[:, 1]) * n], 1) * 16).astype(np.int32); m = len(p); g = np.zeros((n, n), np.float32)
            for i in range(m - 1): v = np.sin(np.pi * (i + .8) / m) ** .6; cv2.line(g, tuple(map(int, p[i])), tuple(map(int, p[i + 1])), float(v), max(1, int(round(an * (.55 + .6 * v)))), cv2.LINE_AA, 4)
            x0, y0 = (p.min(0) / 16 - an * 9).astype(int).clip(0, n); x1, y1 = (p.max(0) / 16 + an * 9).astype(int).clip(0, n); z = g[y0:y1, x0:x1]
            if z.size: R[y0:y1, x0:x1] += f * (-cv2.GaussianBlur(z, (0, 0), an * .55) * 1.35 + .75 * cv2.GaussianBlur(z, (0, 0), an * 1.9))
        ce = med(P(21), P(22)); f = ap(.0)                                                             # frente
        for i in range(6): an = .12 + .06 * r.rand(); y = ce[1] + .030 + .024 * i + .004 * r.randn(); x = .5 + .02 * r.randn(); surco(li(np.array([x - an, y]), np.array([x + an, y + .003 * r.randn()]), .007), 4.2, f * (1.0 - .11 * i) * (.7 + .4 * r.rand()))
        for sg in (-1, 1):
            for d, v in ((.015, 1.), (.027, .6)): surco(li(ce + [sg * d, -.034], ce + [sg * (d + .006), .020], sg * .002), 4.0, ap(.1) * v)
        for a, b, al, co, sg in ((36, 39, 31, 48, -1), (45, 42, 35, 54, 1)):
            e, q = P(a), P(b)                                                                          # patas de gallo, bolsa y párpado
            for th in np.linspace(-1.1, 1.0, 7): L = .035 + .032 * r.rand(); surco(li(e + [sg * .012, .006 * th], e + [sg * (.012 + L), .006 * th + L * .62 * th], .002), 2.8, ap(.0) * (.65 + .4 * r.rand()))
            for k in range(5): surco(li(e + [sg * .004, -.013 - .0095 * k], q + [-sg * .004, -.016 - .0085 * k], -sg * (.010 + .002 * k)), 2.6, ap(.05) * (.75 - .12 * k))
            surco(li(e + [sg * .012, .020], q + [0, .022], sg * .010), 3.2, ap(.1) * .7)
            a0, b0 = P(al) + [sg * .020, .020], P(co) + [sg * .030, .004]; surco(li(a0, b0, -sg * .012 * -1), 6.5, ap(-.1) * 1.5); surco(li(a0 + [sg * .016, -.012], b0 + [sg * .020, .004], sg * .010), 4.0, ap(.35) * .7)   # de la nariz a la boca
            surco(li(P(co) + [sg * .008, -.006], P(co) + [sg * .022, -.075], -sg * .004), 5.0, ap(.05) * 1.15); surco(li(P(co) + [sg * .030, -.002], P(co) + [sg * .046, -.070], -sg * .006), 3.4, ap(.4) * .6)               # de la boca al mentón
            for k in range(5): x = P(co) + [sg * (.055 + .021 * k), .055 - .012 * k]; surco(li(x, x + [sg * (.018 + .01 * r.rand()), -.085 - .03 * r.rand()], -sg * .008), 3.0, ap(.35) * (.65 - .07 * k))                            # mejilla
        for k in range(13): x = P(48)[0] + (P(54)[0] - P(48)[0]) * (k + .5 + .3 * r.randn()) / 13; y = np.interp(x, uv[[LM[i] for i in range(48, 55)], 0], uv[[LM[i] for i in range(48, 55)], 1]); surco(li(np.array([x, y + .002]), np.array([x + .10 * (x - .5), y + .022 + .012 * r.rand()]), 0, 12, .001), 2.4, ap(.3) * (.55 + .35 * r.rand()))     # labio de arriba
        my = P(8); [surco(li(my + [-.05, .050 + .004 * k], my + [.05, .050 + .004 * k], .010), 5.0, ap(.2) * .8) for k in range(1)]
        y0 = my[1]
        for k in range(5): surco(li(np.array([.22 + .03 * r.rand(), y0 - .045 - .034 * k]), np.array([.78 - .03 * r.rand(), y0 - .045 - .034 * k + .004 * r.randn()]), -.012), 5.0, ap(.1) * (.9 - .1 * k))                                        # cuello
        tr = ruido(n, 46, E['semilla'] + 9, 3, .6); y, x = np.mgrid[0:n, 0:n].astype(np.float32); cu = np.abs(np.sin((x + y * .7 + 26 * tr) * .075)) ** .35 + np.abs(np.sin((x - y * .8 - 22 * tr) * .066)) ** .35 - 1.7; return R * .85 + cu * .12 * ap(.25)                                                     # cuadrícula fina de la piel mayor
    def normal(s, H, f):
        gx = cv2.Sobel(H, cv2.CV_32F, 1, 0, ksize=3) / 8; gy = cv2.Sobel(H, cv2.CV_32F, 0, 1, ksize=3) / 8; N_ = np.stack([-gx * f, gy * f, np.ones_like(gx)], -1); N_ /= np.linalg.norm(N_, axis=-1, keepdims=True); return Image.fromarray(np.clip(N_ * 127.5 + 127.5, 0, 255).astype('u1'))
    def nuca(s, S, E, cara, zona):
        """resto de la cabeza, cuello y bolsa de la boca"""
        M = s.M; t, u = M.tri(['M_BackHead']); W, I = s.raster(t, M.uv[u], 1); o, m = s.de_mh(S, 'M_BackHead', W, I, t); m = cv2.erode(m.astype('u1'), np.ones((3, 3))) > 0; a = rellena(o, m); i = (I >= 0) & (t[np.maximum(I, 0)].max(1 if t.ndim == 1 else -1) >= N); boca = cv2.GaussianBlur(cv2.dilate(i.astype(np.float32), np.ones((3, 3))), (0, 0), 1.2)[..., None]; a = a * (1 - boca) + np.array([.42, .17, .15]) * boca; return np.clip(a, 0, 1), W, I, t
    # -------------------- pelo a pelo --------------------
    def raiz(s, uv):
        """punto de la textura del rostro → (triángulo, pesos)"""
        x = np.clip((uv[:, 0] * s.n).astype(int), 0, s.n - 1); y = np.clip(((1 - uv[:, 1]) * s.n).astype(int), 0, s.n - 1); k = s.idF[y, x]; return k, s.mF[y, x]
    def cejas(s, E, P):
        """cada pelo: raíz en un triángulo de la piel y curva en el marco de ese triángulo"""
        r = np.random.RandomState(E['semilla'] + 5); f = E['sexo'] == 'm'; G = E['ceja_grosor'] * (.82 if f else 1.12); den = int(620 * E['ceja_densidad'] * (1 - .25 * min(1, E['arrugas'])) * (1 - .30 * np.clip((15 - E['edad']) / 8, 0, 1)) * (1. if f else 1.2)); R = []
        for q, sg in (([17, 18, 19, 20, 21], -1), ([26, 25, 24, 23, 22], 1)):                      # de afuera hacia adentro
            c = s.curva([LM[i] for i in q], 40)[::-1]; L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))]; L /= L[-1]                       # 0 = adentro, 1 = cola
            for _ in range(den):
                u = r.rand() * .97
                if r.rand() > np.interp(u, [0, .12, .3, .62, 1], [.7, .95, 1., .72, .16]): continue
                v = np.clip(r.randn() * .48, -1, 1); g = .0150 * G * (np.interp(u, [0, .08, .3, .62, 1], [.62, .95, 1., .80, .30])); ctr = np.array([np.interp(u, L, c[:, 0]), np.interp(u, L, c[:, 1])]); u2 = min(1, u + .04); u1 = max(0, u - .04); ta = np.array([np.interp(u2, L, c[:, 0]) - np.interp(u1, L, c[:, 0]), np.interp(u2, L, c[:, 1]) - np.interp(u1, L, c[:, 1])]); ta /= np.linalg.norm(ta); no = np.array([-ta[1], ta[0]]); no = no if no[1] > 0 else -no; p = ctr + no * v * g + [0, -.024]
                an = np.interp(u, [0, .12, .35, 1], [1.25, .85, .42, .20]) - .55 * v * (u > .12) + .16 * r.randn(); d = ta * np.cos(an) + no * np.sin(an); R.append((p, d, (.0105 + .0050 * r.rand()) * np.interp(u, [0, .2, .7, 1], [.85, 1.05, .9, .5]), .55 + .45 * r.rand(), -.35 * v + .2 * r.randn()))
        uv = np.array([q[0] for q in R]); k, w = s.raiz(uv); ok = k >= 0; T = s.tF[np.maximum(k, 0)]; U = s.M.uv[s.uF[np.maximum(k, 0)]]; e1, e2 = P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]; d1, d2 = U[:, 1] - U[:, 0], U[:, 2] - U[:, 0]; de = d1[:, 0] * d2[:, 1] - d2[:, 0] * d1[:, 1]; Tu = (e1 * d2[:, 1:] - e2 * d1[:, 1:]) / de[:, None]; Tv = (e2 * d1[:, :1] - e1 * d2[:, :1]) / de[:, None]; Nn = np.cross(e1, e2); Nn /= np.linalg.norm(Nn, axis=1, keepdims=True); out = []
        for i in np.nonzero(ok)[0]:
            _, d, l, an, cu = R[i]; D = Tu[i] * d[0] + Tv[i] * d[1]; D3 = D * l; lg = np.linalg.norm(D3); D3 /= lg; lg = min(lg, .95); la = np.cross(Nn[i], D3); m = 4; c = []
            for j in range(m): t = j / (m - 1); c.append(D3 * lg * t + la * lg * cu * .32 * t * t + Nn[i] * (.0025 + lg * (.30 * t - .24 * t * t)))
            out.append(dict(t=T[i], w=w[i], c=np.array(c), a=.0062 * (1 - .25 * np.clip((15 - E['edad']) / 8, 0, 1)) * an * (1. if f else 1.15), k=an))
        return out
    def barba(s, E, P):
        """pelos cortos sobre la zona de la barba (s.bz); mismo formato que las cejas"""
        r = np.random.RandomState(E['semilla'] + 15); n = s.n; m = np.clip(s.bz, 0, 1) ** 1.3; m = m / m.sum(); k = r.choice(n * n, int(9000 * E['barba_fuerza']), p=m.ravel()); uv = np.c_[(k % n + r.rand(len(k))) / n, 1 - (k // n + r.rand(len(k))) / n]; t, w = s.raiz(uv); ok = t >= 0; uv, t, w = uv[ok], t[ok], w[ok]; T = s.tF[t]; p0 = (P[T] * w[..., None]).sum(1); e1, e2 = P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]; N_ = np.cross(e1, e2); N_ /= np.linalg.norm(N_, axis=1, keepdims=True); cx = P[LM[8], 0]; out = []
        big = p0[:, 1] > P[LM[48], 1] - .05; dir_ = np.c_[np.where(big, np.sign(p0[:, 0] - cx) * .55, (p0[:, 0] - cx) * .02), -np.ones(len(p0)), np.full(len(p0), .12)] + r.randn(len(p0), 3) * .22; dir_ -= N_ * (dir_ * N_).sum(1, keepdims=True); dir_ /= np.linalg.norm(dir_, axis=1, keepdims=True); L = (.42 + .42 * r.rand(len(p0))) * E['barba_largo'] * np.where(big, .8, 1.)
        for i in range(len(t)): c = [dir_[i] * L[i] * q + N_[i] * (.004 + L[i] * (.42 * q - .22 * q * q)) for q in (0, .5, 1)]; out.append(dict(t=T[i], w=w[i], c=np.array(c), a=.0078 * (.7 + .5 * r.rand())))
        return out
    def pestanas(s, E):
        r = np.random.RandomState(E['semilla'] + 9); M = s.M; t, u = M.tri(['M_EyeLashes']); uv = np.zeros((len(M.g), 2)); uv[t.ravel()] = M.uv[u.ravel()]; f = M.fv[M.fm == M.mats.index('M_EyeLashes')]; pa = {i: i for i in np.unique(f)}; R = []
        def rz(x):
            while pa[x] != x: pa[x] = pa[pa[x]]; x = pa[x]
            return x
        for q in f:
            for j in q[1:]: pa[rz(j)] = rz(q[0])
        G = {}; [G.setdefault(rz(i), []).append(i) for i in pa]; fem = E['sexo'] == 'm'; lar = E['pestana_largo'] * (.82 if fem else .58)
        for ids in G.values():
            ids = np.array(ids); q = uv[ids]; u = np.unique(q[:, 0].round(3)); v = np.unique(q[:, 1].round(3)); gr = np.full((len(v), len(u)), -1)
            for i, (a, b) in zip(ids, q): gr[np.argmin(np.abs(v - b)), np.argmin(np.abs(u - a))] = i
            if (gr < 0).any(): continue
            p = M.g[gr]; ojo = M.g[21451:22221 if p[..., 0].mean() > 0 else 22221].mean(0) if p[..., 0].mean() > 0 else M.g[23021:23791].mean(0); d0, d1 = np.linalg.norm(p[0] - ojo, axis=-1).mean(), np.linalg.norm(p[-1] - ojo, axis=-1).mean()
            if d0 > d1: gr = gr[::-1]; p = p[::-1]
            arr = p[0][:, 1].mean() > ojo[1]; m = int((26 if arr else 17) * E['pestana_densidad'] * (1 if fem else .8)); nv, nu = gr.shape
            for _ in range(m):
                x0 = r.rand() * (nu - 1); gr2 = .9 + .9 * r.rand(); in_ = r.randn() * .55; L = lar * (.65 + .45 * r.rand()) * (1 if arr else .72); c = []
                for j in range(6):
                    ty = j / 5 * L; y = min(ty * (nv - 1), nv - 1.001); x = np.clip(x0 + in_ * ty, 0, nu - 1.001); ix, iy = int(x), int(y); fx, fy = x - ix, y - iy; c.append((gr[[iy, iy, iy + 1, iy + 1], [ix, ix + 1, ix, ix + 1]], np.array([(1 - fx) * (1 - fy), fx * (1 - fy), (1 - fx) * fy, fx * fy])))
                R.append(dict(c=c, a=.0078 * gr2 * .62 * (1 if fem else .85)))
        return R
    # -------------------- ojos --------------------
    def iris(s, E, n=512):
        r = np.random.RandomState(E['semilla'] + 3); a, b = (hexa(x) for x in IRIS.get(E['ojos'], IRIS['darkbrown'])); y, x = (np.mgrid[0:n, 0:n] + .5) / n * 2 - 1; R = np.hypot(x, y); an = np.arctan2(y, x); fi = np.zeros((n, n))
        for k in range(1, 5): m = 24 * 2 ** k; v = r.rand(m); q = (an / (2 * np.pi) + .5 + .004 * k * np.sin(R * 9 * k)) * m; i = np.floor(q).astype(int); f = q - i; f = f * f * (3 - 2 * f); fi += (v[i % m] * (1 - f) + v[(i + 1) % m] * f - .5) * (.9 / k ** .5)
        co = np.exp(-((R - .50 - .03 * fi) / .07) ** 2); lu = np.clip(.42 + .62 * fi + .16 * co + .15 * (R - .6), 0, 1.2)[..., None]; c = a * (1 - lu) + b * lu; c = c * (1 + .16 * co[..., None] * np.array([1.05, .95, .75])); c *= (1 - .80 * sua(.80, 1.0, R))[..., None]; ar = (np.exp(-((R - .90) / .055) ** 2) * .55 * np.clip((E['arrugas'] - .65) / .4, 0, 1))[..., None]; c = c * (1 - ar) + np.array([.50, .52, .53]) * ar; return Image.fromarray((np.clip(c, 0, 1) * 255).astype('u1'))
    def esclera(s, E, n=1024):
        r = np.random.RandomState(E['semilla'] + 4); y, x = (np.mgrid[0:n, 0:n] + .5) / n * 2 - 1; R = np.hypot(x, y); a = np.ones((n, n, 3)) * [.80, .765, .735] * (1 - min(1, E['arrugas']) * np.array([.05, .08, .17])); a *= 1 + .045 * float(np.clip((14 - E['edad']) / 8, 0, 1)); la = sua(.35, .95, np.abs(x)); a *= np.exp(np.log([.96, .80, .76])[None, None] * la[..., None] * .75); g = np.zeros((n, n), np.float32)
        for _ in range(95):
            sg = 1 if r.rand() < .5 else -1; p = np.array([sg * (.80 + .2 * r.rand()), (r.rand() - .5) * 1.1]); d = np.array([-sg, -.25 * p[1]]); L = [p.copy()]
            for _ in range(int(14 + 22 * r.rand())):
                d += r.randn(2) * .42; d /= np.linalg.norm(d); p = p + d * .016; L.append(p.copy())
                if np.hypot(*p) < .50: break
            q = ((np.array(L) + 1) / 2 * n * 16).astype(np.int32); cv2.polylines(g, [q], False, float(.18 + .5 * r.rand() ** 2), 1 + int(r.rand() < .12), cv2.LINE_AA, 4)
        a *= np.exp(np.log([.93, .48, .42])[None, None] * cv2.GaussianBlur(g, (0, 0), .9)[..., None] * .75); a *= (1 + .03 * ruido(n, 20, 3, 4))[..., None]; return Image.fromarray((np.clip(a, 0, 1) * 255).astype('u1'))

    # -------------------- todo junto --------------------
    def arma(s, E, V, P, W, S, ed, tex, hue, NV=None):
        """P en dm (ya unida al cuerpo); W: pesos del cuerpo. Devuelve el bloque «cabeza» para humano3d.js"""
        h, M = s.h, s.M; b64, uri = h.b64, h.uri; nb = len(P); Wb = np.zeros((nb, len(hue)), np.float32); Wb[:, hue.index('mixamorig:Head')] = 1; Wn = (W[s.r['tm']] * s.r['bm'][..., None]).sum(1); k = sua(-9.5, -13.5, s.X[:, 1])[:, None]; Wb[:N] = Wb[:N] * (1 - k) + Wn * k; at = s.X[:, 2] < -9; Wb[:N][at] = np.where(s.X[at, 1:2] < -4, Wn[at], Wb[:N][at]); Wb /= Wb.sum(1, keepdims=True); o = np.argsort(-Wb, axis=1)[:, :4]; w = np.take_along_axis(Wb, o, 1); w /= w.sum(1, keepdims=True); wi = np.round(w * 255).astype(int); wi[:, 0] += 255 - wi.sum(1)
        esc = np.linalg.norm(P[21451:22221].mean(0) - P[23021:23791].mean(0)) / np.linalg.norm(M.g[21451:22221].mean(0) - M.g[23021:23791].mean(0)); ex = []; U, _, Vt = np.linalg.svd((M.g[:9409] - M.g[:9409].mean(0)).T @ (P[:9409] - P[:9409].mean(0))); R = (U @ Vt).T; cu = np.ones(nb); cu[:N] = s.w
        for n_, d in zip(M.en, M.E):
            d = d * cu[:, None]
            if n_.startswith('eyeLook'): d = d.copy(); d[21451:24591] = 0
            i = np.nonzero(np.abs(d).max(1) > .002)[0]; q = (d[i] @ R.T) * esc * .1; m = np.abs(q).max() / 32000; ex.append([n_, b64(i.astype('<u2')), b64(np.round(q / m).astype('<i2')), float(m)])
        vis = np.ones(len(M.g), bool); vis[:N] = s.X[:, 1] > -19.3; pz = []
        def parte(tipo, mats, du=0, filtro=None, **x):
            t, u = M.tri(mats); m = vis[t].all(1); m &= True if filtro is None else filtro(t); t, u = t[m], u[m]; pa = np.stack([t.ravel(), u.ravel()], 1); q, inv = np.unique(pa, axis=0, return_inverse=True); pz.append(dict(tipo=tipo, v=b64(q[:, 0].astype('<u2')), u=b64((M.uv[q[:, 1]] - [du, 0]).astype('<f4')), i=b64(inv.ravel().astype('<u4')), **x))
        parte('cara', ['M_Face']); parte('nuca', ['M_BackHead'], 1); parte('encias', ['M_GumsTongue'], 2); parte('dientes', ['M_Teeth'], 3); parte('ojoI', ['M_ScleraLeft']); parte('ojoD', ['M_ScleraRight']); parte('lagrima', ['M_LacrimalFluid'], 4); parte('oclusion', ['M_EyeOcclusion'])
        pl = None; zp = None
        if E['peinado']:
            import pelo; X, tono, an, som, zp, alf, can = pelo.crece(s, E, P, (V, NV)); q = X.min((0, 1)); e = (X.max((0, 1)) - q) / 65535; pl = dict(pei=E['peinado'], n=len(X), m=X.shape[1], o=(q * .1).tolist(), e=(e * .1).tolist(), p=b64(np.round((X - q) / e).astype('<u2')), a=b64(an.astype('<f4')), t=b64(np.clip(tono * 120, 0, 255).astype('u1')), s=b64(np.clip(som * 255, 0, 255).astype('u1')), f=b64(np.clip(alf * 255, 0, 255).astype('u1')), c=b64(np.clip(can * 255, 0, 255).astype('u1')), yc=[float(P[LM[8]][1] * .1 - .01), float(P[LM[8]][1] * .1 - .10)], h=[hue.index('mixamorig:' + k) for k in ('Head', 'Neck', 'Spine2')])
        a, H, rg, bz, media = s.piel(E, S, ed); cj = s.cejas(E, P * 10 / 1.0); wr = s.arrugas(E)
        # sombra suave bajo las cejas (densidad) y raíz del pelo
        g = np.zeros((s.n, s.n), np.float32)
        for q, sg in (([17, 18, 19, 20, 21], -1), ([22, 23, 24, 25, 26], 1)): c = s.curva([LM[i] for i in q], 30) + [0, -.024]; g = np.maximum(g, s.pinta([c], 7, int(13 * E['ceja_grosor'])))
        k = (np.clip(g, 0, 1) * .42 * E['ceja_fuerza'])[..., None]; a = a * (1 - k) + (a * .55 + (hexa(E['color']) * (1 - E['canas']) + np.array([.6, .58, .55]) * E['canas']) * .22) * k; bn, Wn_, In, tn = s.nuca(S, E, a, None)
        if zp is not None:                                                                            # raíces: el cuero cabelludo se oscurece donde nace el pelo, con un borde que se deshace
            z3 = np.zeros((len(M.g), 1)); z3[:N, 0] = zp; hc = (hexa(E['color']) * (1 - E['canas']) + np.array([.52, .50, .47]) * E['canas']) * .55; hc = hc * (1 - .25 * E['canas']) + media * .25 * E['canas']; ru_ = np.clip(ruido(s.n, 260, 41, 3, .8) * .22, -.4, .4)
            for I_, W_, i_, t_ in ((a, s.mF, s.idF, s.tF), (bn, Wn_, In, tn)):
                z = s.interp(W_, i_, t_, z3)[..., 0]; z = np.clip(sua(.35, 1.1, z + .5 * ru_ * (z > .02)), 0, 1) * E['raices']
                if E['peinado'] in ('melena', 'suelto', 'bob'): g3 = s.interp(W_, i_, t_, M.g); z = z * (1 - .85 * np.exp(-((g3[..., 0] - E['raya'] / .938 - .10 * np.sin(g3[..., 2] * 1.9) - .05 * np.sin(g3[..., 2] * 5.3)) / .10) ** 2) * (g3[..., 1] > 8) * sua(-5, -1, g3[..., 2]))
                z = cv2.GaussianBlur(z.astype(np.float32), (0, 0), 2.5)[..., None]; I_ *= 1 - z; I_ += hc * z; rg = np.maximum(rg, .9 * z[..., 0]) if I_ is a else rg
        ms = lambda x: Image.fromarray((np.clip(x, 0, 1) * 255).astype('u1'))
        tx = dict(cara=uri(ms(a), tex, 94), normal=uri(s.normal(H, 2.6), tex, 95), rug=uri(ms(rg), 1024, 90), nuca=uri(ms(bn), 1024, 90), arrugas=uri(Image.fromarray(np.clip(wr * 105 + 127.5, 0, 255).astype('u1'), 'RGBA'), 1024, png=True), iris=uri(s.iris(E), 512, 95), esclera=uri(s.esclera(E), 1024, 94))
        T_ = s.tp[vis[s.tp].all(1)]; tt = s.tp; ce = dict(n=len(cj), m=4, t=b64(np.array([c['t'] for c in cj]).astype('<u2')), w=b64(np.array([c['w'] for c in cj]).astype('<f4')), a=b64(np.array([c['a'] for c in cj]).astype('<f4') * .01), c=None); Fr = []
        def marco(L): return [c['c'] @ (lambda e, n_: np.stack([e, np.cross(n_, e), n_], 1))(*(lambda a, b: (a / np.linalg.norm(a), np.cross(a, b) / np.linalg.norm(np.cross(a, b))))(P[c['t'][1]] - P[c['t'][0]], P[c['t'][2]] - P[c['t'][0]])) * .01 for c in L]
        Fr = marco(cj)
        ce['c'] = b64(np.array(Fr).astype('<f4')); pe = s.pestanas(E); ps = dict(n=len(pe), m=6, i=b64(np.array([[q[0] for q in c['c']] for c in pe]).astype('<u2')), w=b64(np.array([[q[1] for q in c['c']] for c in pe]).astype('<f4')), a=b64(np.array([c['a'] for c in pe]).astype('<f4') * .01))
        s.bz = bz; br = None
        if E['barba'] in ('completa', 'bigote', 'candado'): L_ = s.barba(E, P * 10); br = dict(n=len(L_), m=3, t=b64(np.array([c['t'] for c in L_]).astype('<u2')), w=b64(np.array([c['w'] for c in L_]).astype('<f4')), a=b64(np.array([c['a'] for c in L_]).astype('<f4') * .01), c=b64(np.array(marco(L_)).astype('<f4')))
        s.ultima = dict(P=P, a=a, media=media); oj = []
        for a0, b0 in ((21451, 22221), (23021, 23791)):
            q = P[a0:b0]; A = np.c_[2 * q, np.ones(len(q))]; at = q[:, 2] < np.percentile(q[:, 2], 70); x = np.linalg.lstsq(A[at], (q[at] ** 2).sum(1), rcond=None)[0]; c = x[:3]; ra = np.sqrt(x[3] + c @ c); ap = q[np.argmax(np.linalg.norm(q - c, axis=1))] - c; fr = q[:, 2] > np.percentile(q[:, 2], 97); ap = q[fr].mean(0) - c; oj.append(dict(c=(c * .1).tolist(), r=float(ra * .1), eje=(ap / np.linalg.norm(ap)).tolist()))
        oc = P[25047:25351]; bl = np.zeros(nb, np.float32); t, u = M.tri(['M_EyeOcclusion']); uvo = np.zeros((nb, 2)); uvo[t.ravel()] = M.uv[u.ravel()]
        ao = np.full(nb, 255, 'u1'); ao[:len(s.r['ao'])] = s.r['ao']
        return dict(nb=nb, ao=b64(ao), p=b64((P * .1).astype('<f4')), s=b64(o.astype('u1')), w=b64(wi.astype('u1')), tn=b64(tt.astype('<u2')), ex=ex, partes=pz, tex=tx, cejas=ce, pestanas=ps, ojos=oj, color=E['color'], iris=E['iris_r'], pelo=pl, barba=br, canas=float(E['canas']), arrugas=float(E['arrugas']), gafas=E['gafas'], gafas_color=E['gafas_color'], aretes=E['aretes'], naso=(P[[LM[27], LM[28]]] * .1).tolist(), lob=s.lobulos(P), sien=s.sienes(P))
    def lobulos(s, P):
        uv = s.uvv[:9409]; R = []
        for k in (uv[:, 0] < .108, uv[:, 0] > .892): i = np.nonzero(k & (uv[:, 1] > .43) & (uv[:, 1] < .705))[0]; q = P[i]; b = q[q[:, 1] < np.percentile(q[:, 1], 9)]; c = b.mean(0); j = np.argmax(np.abs(b[:, 0] - P[:9409, 0].mean()) + .6 * b[:, 2]); R.append(((.4 * c + .6 * b[j]) * .1).tolist())
        return sorted(R, key=lambda q: -q[0])
    def sienes(s, P):
        """donde se apoyan las patas de las gafas: encima de cada oreja"""
        uv = s.uvv[:9409]; R = []
        for k in (uv[:, 0] < .108, uv[:, 0] > .892): i = np.nonzero(k & (uv[:, 1] > .43) & (uv[:, 1] < .705))[0]; q = P[i]; R.append((q[q[:, 1] > np.percentile(q[:, 1], 93)].mean(0) * .1).tolist())
        return sorted(R, key=lambda q: -q[0])
    def deja(s, T):
        """caras del cuerpo que tapa la cabeza nueva (True = se conserva)"""
        y = np.full(len(s.D.P), -99.); y[s.r['jm']] = s.r['Vref'][s.r['jm'], 1]; y0 = s.r['Vref'][:, 1]; return ~(y0[T].min(1) > -18.9)
