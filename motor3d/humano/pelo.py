"""pelo.py · cabello que crece hebra por hebra desde el cuero cabelludo (dic-2026)
Estilos: corto, lado, melena, suelto, cola, recogido, rizado, afro, bob. Cada hebra sale de su raíz, sigue un peinado, cae por su peso y no atraviesa la cabeza.
Unidades: dm en el espacio del cuerpo (igual que rostro.py)."""
import numpy as np
from scipy.spatial import cKDTree
from rostro import LM, N, sua, normales
ESTILOS = {
  # n hebras, puntos, largo arriba/lados/nuca (cm), volumen (cm), caída, rizo (amplitud cm, vueltas), mechones, ancho (media cinta, mm)
  'corto':    dict(n=17000, m=8,  arriba=4.4, lados=1.6, nuca=1.0, vol=.5, cae=.05, riz=(.10, .8), mec=1100, une=.55, ancho=.14),
  'lado':     dict(n=15000, m=9,  arriba=7.0, lados=2.6, nuca=1.6, vol=.9, cae=.10, riz=(.14, .9), mec=700, une=.55, ancho=.13),
  'melena':   dict(n=12000, m=13, arriba=29, lados=25, nuca=23, vol=2.1, cae=.34, riz=(.35, 1.5), mec=420, une=.62, ancho=.21),
  'suelto':   dict(n=13000, m=18, arriba=43, lados=39, nuca=36, vol=2.1, cae=.34, riz=(.55, 2.3), mec=380, une=.64, ancho=.21),
  'bob':      dict(n=12000, m=12, arriba=20, lados=15, nuca=11, vol=2.0, cae=.34, riz=(.12, .8), mec=420, une=.55, ancho=.21),
  'cola':     dict(n=13000, m=18, arriba=44, lados=42, nuca=40, vol=.35, cae=.3, riz=(.35, 2.), mec=360, une=.5, ancho=.16),
  'recogido': dict(n=13000, m=18, arriba=30, lados=28, nuca=26, vol=.4, cae=0, riz=(.1, 1), mec=360, une=.5, ancho=.16),
  'rizado':   dict(n=12000, m=16, arriba=9.5, lados=7, nuca=5, vol=2.0, cae=.10, riz=(.55, 3.2), mec=900, une=.9, ancho=.16),
  'afro':     dict(n=13000, m=14, arriba=6, lados=4, nuca=3, vol=1.0, cae=0, riz=(.32, 3.6), mec=1500, une=.8, ancho=.15) }
u_ = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)

def zona(Z, hombre=False, entradas=0., frente=0.):
    """dónde nace el pelo, 0–1 por vértice de la piel (sobre la cabeza media, en cm)"""
    g = Z.M.g[:N]; L = Z.M.g[LM]; y, z, x = g[:, 1], g[:, 2], g[:, 0]; c = np.array([0, 6., .6]); f = np.degrees(np.arctan2(np.abs(x), z - c[2])); yc = L[19:25, 1].mean(); H0 = yc + .84 * (yc - L[33, 1]) + frente
    pf = [0, 14, 30, 42, 52, 60, 66, 72]; ph = np.array([0, -.10, -.55 + .9 * entradas, -1.5 + 1.3 * entradas, -2.8 + .7 * entradas, -4.3, -5.9, -7.6]) + H0 - (.45 if hombre else 1.25); hy = np.interp(f, pf + [78, 84, 92, 100, 108, 122, 140, 160, 180], np.r_[ph, .4, .2, .8, 2.0, .8, -3.2, -5.6, -6.6, -6.4]); d = y - hy; w = sua(-.55, 1.0, d)
    uv = Z.uvv[:N]; ore = ((uv[:, 0] < .108) | (uv[:, 0] > .892)) & (uv[:, 1] > .43) & (uv[:, 1] < .705) & (np.arange(N) < 9409); w[ore] = 0; w[(y < -8)] = 0; return w, d

def crece(Z, E, P, V=None):
    """P: cabeza ya puesta en el cuerpo (dm). Devuelve puntos (n, m, 3), tono y sombra por hebra"""
    est = E['peinado']; S = dict(ESTILOS[est], **(E.get('pelo_ajuste') or {})); r = np.random.RandomState(E['semilla'] + 100); hombre = E['sexo'] != 'm'; w, d = zona(Z, hombre, E['entradas'], E['linea']); T = Z.tp[Z.tp.max(1) < N]; A = np.linalg.norm(np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]), axis=1) * np.clip(w[T].mean(1), 0, 1) ** .8; n, m = int(S['n'] * E['pelo_densidad']), S['m']; k = r.choice(len(T), n, p=A / A.sum()); a, b = r.rand(2, n); f = a + b > 1; a[f], b[f] = 1 - a[f], 1 - b[f]; B = np.c_[1 - a - b, a, b]; bar = lambda Q: (Q[T[k]] * (B[..., None] if Q.ndim > 1 else B)).sum(1)
    K = 10.; Nn = normales(P, Z.tp)[:N]; cab = P[:N] * K; R0, nr, g = bar(P) * K, u_(bar(Nn)), bar(Z.M.g); kw = bar(w); hl = bar(d)                                   # todo en cm del cuerpo
    s = np.arange(N); s = s[Z.X[:, 1] > -20]; tr = cKDTree(cab[s]); Ns = Nn[s]; Cs = cab[s]; ojo = (P[21451:22221].mean(0) + P[23021:23791].mean(0)) / 2 * K; cen = ojo + [0, 2.2, -8.2]; alt = cab[:9409, 1].max(); q = R0 - cen; arr = sua(1.2, 6.5, q[:, 1]); atr = sua(2., -5., q[:, 2]); bajo = sua(-1.5, -7, q[:, 1]); lar = S['arriba'] * arr + (1 - arr) * (S['lados'] * (1 - atr * bajo) + S['nuca'] * atr * bajo); pat = sua(2.5, 0, q[:, 1]) * sua(-3, 0, q[:, 2]); lar = np.where(est in ('corto', 'lado'), lar * (1 - .72 * pat), lar) * (.80 + .30 * r.rand(n)) * E['pelo_largo']; sx = np.where(R0[:, 0] - cen[0] - E['raya'] > 0, 1., -1.)
    cerca = np.clip(1 - hl / 1.6, 0, 1); fr = sua(2, 6, q[:, 2])                                         # junto a la línea del pelo las hebras son más cortas y finas
    dn = lambda v, no: v - no * (v * no).sum(1, keepdims=True); ex, ey, ez = np.eye(3); D0 = np.zeros((n, 3)); capa = r.rand(n); nuq = q[:, 2].copy()
    if est in ('corto', 'afro'): D0 = nr * (.50 + .12 * arr)[:, None] + ez * (.55 * arr)[:, None] + ex * (.45 * arr * E['lado'])[:, None] - ey * (.95 * (1 - arr))[:, None] - ez * (.35 * (1 - arr))[:, None]; D0 = D0 if est == 'corto' else nr.copy()
    elif est == 'lado': D0 = nr * .55 + ex * (1.05 * arr * E['lado'])[:, None] + ez * (.25 * arr - .55 * (1 - arr))[:, None] - ey * (.75 * (1 - arr))[:, None]
    elif est in ('melena', 'suelto', 'bob'): D0 = nr * (.35 + .45 * arr)[:, None] + ex * (sx * (.9 * arr + .15))[:, None] - ez * (.55 * fr * arr + .12)[:, None] - ey * (.5 * (1 - arr))[:, None]
    elif est in ('cola', 'recogido'): D0 = nr * .2
    else: D0 = nr * .9 - ey * .15
    D0 = u_(u_(D0) + r.randn(n, 3) * (.10 if est not in ('corto', 'lado') else .16)); pun = cen + (np.array([0, 3.4, -9.6]) if est == 'cola' else np.array([0, 1.0, -9.8])); ds = lar / (m - 1); X = np.zeros((n, m, 3)); X[:, 0] = R0 - nr * .05; d_ = D0.copy(); p = X[:, 0].copy(); gra = np.array([0, -1., 0])
    if est in ('cola', 'recogido'):                                                                       # peinado hacia un punto y, de ahí, la cola o el moño
        dist = np.linalg.norm(pun - R0, axis=1); m1 = 11; tt = np.linspace(0, 1, m1); X1 = np.zeros((n, m1, 3)); an = r.rand(n) * 2 * np.pi; ra = .9 * np.sqrt(r.rand(n)); fin = pun + np.c_[ra * np.cos(an), ra * np.sin(an), 0 * an]; med = (R0 + fin) / 2
        for j, t in enumerate(tt): X1[:, j] = R0 * (1 - t) + fin * t
        for it in range(14):
            X1[:, 1:-1] = .5 * X1[:, 1:-1] + .25 * (X1[:, :-2] + X1[:, 2:])
            q1 = X1[:, 1:-1].reshape(-1, 3); _, i = tr.query(q1); sd = ((q1 - Cs[i]) * Ns[i]).sum(1); ma = np.repeat(.14 + S['vol'] * capa, m1 - 2) * np.tile(np.sin(np.pi * tt[1:-1]) ** .45, n); q1 = q1 + Ns[i] * np.maximum(0, ma - sd)[:, None]; X1[:, 1:-1] = q1.reshape(n, m1 - 2, 3)
        m2 = m - m1; X2 = np.zeros((n, m2, 3))
        if est == 'cola':
            L2 = 25 * E['pelo_largo'] * (.72 + .34 * r.rand(n)); p = fin.copy(); d_ = u_(np.array([0, .10, -1.]) + r.randn(n, 3) * .07)
            for j in range(m2): d_ = u_(d_ * .62 + gra * .52 + np.array([0, 0, -.02])); p = p + d_ * (L2 / m2)[:, None]; p[:, 2] = np.minimum(p[:, 2], cen[2] - 8.2 + .10 * (p[:, 1] - pun[1]) * 0); e = p - (fin.mean(0) * [1, 0, 1] + [0, 1, 0] * p); anc = 1 + 1.25 * np.sin(np.pi * min(1, (j + 1) / m2 * .8 + .1)); X2[:, j] = np.c_[cen[0] + (p[:, 0] - cen[0]) * anc, p[:, 1], p[:, 2].mean() + (p[:, 2] - p[:, 2].mean()) * anc]
        else:
            c0 = pun + [0, .2, -1.9]; th = r.rand(n) * 2 * np.pi; inc = r.randn(n) * .5
            for j in range(m2): a_ = th + (j / (m2 - 1)) * 3.6; rr = 2.7 * (.8 + .2 * capa); X2[:, j] = c0 + np.c_[rr * np.cos(a_), rr * np.sin(a_), rr * .62 * np.sin(a_ * 1.0 + inc) * .7 - .3]
            X2[:, 0] = X2[:, 0] * .5 + fin * .5
        X = np.concatenate([X1, X2], 1)
    else:
        for j in range(1, m):
            t = j / (m - 1); _, i = tr.query(p); no = Ns[i]
            if est in ('melena', 'suelto', 'bob'):
                q = p - cen; baja = sua(5.5, 1.0, q[:, 1]); obj = u_(dn(ex * (sx * (.95 - .55 * baja))[:, None] - ez * (.22 * sua(1, 7, q[:, 2]))[:, None], no) + gra * (.35 + 1.6 * baja)[:, None]); d_ = u_(d_ * .52 + obj * .62)
                if est == 'suelto': b_ = sua(-7, -13, q[:, 1]); ad = nuq > 3.2; d_ = d_ + ez * (np.where(ad, .42, -.50) * b_)[:, None] - ex * (np.sign(q[:, 0]) * .20 * b_ * (np.abs(q[:, 0]) > 7))[:, None]
                fuera = sua(-2, -8, q[:, 1]); d_ = d_ - ez * (.10 * sua(-1, -4, nuq))[:, None]; d_ = u_(d_ + gra * (.6 * fuera)[:, None] - ex * (np.sign(q[:, 0]) * .10 * fuera)[:, None])
            elif est in ('corto', 'lado'): d_ = u_(d_ * .9 + dn(d_, no) * .55 + gra * S['cae'] * (1 + t) + ex * (.10 * arr * E['lado'] * sua(6.5, 3.5, np.abs(p[:, 0] - cen[0])))[:, None] + gra * (.60 * sua(4.8, 8.2, np.abs(p[:, 0] - cen[0])))[:, None])
            else: d_ = u_(d_ * .9 + nr * .12 + gra * S['cae'] * (.5 + 1.5 * t))
            p = p + d_ * ds[:, None]; _, i = tr.query(p); sd = ((p - Cs[i]) * Ns[i]).sum(1); ma = .10 + S['vol'] * (.25 + .75 * capa) * sua(0, .28, t) * (1 - .55 * cerca * (1 - t)) if est in ('melena', 'suelto', 'bob') else .06 + .3 * S['vol'] * capa * t; p = p + Ns[i] * np.maximum(0, ma - sd)[:, None]; X[:, j] = p
            d_ = u_(X[:, j] - X[:, j - 1]) * .7 + d_ * .3
    if E['flequillo'] > 0:                                                                              # capul: las hebras del frente caen sobre la frente, hasta encima de las cejas
        q = R0 - cen; fz = np.nonzero((hl < 3.4) & (q[:, 2] > 4.2) & (np.abs(q[:, 0]) < 5.6) & (r.rand(n) < .92 * min(1, E['flequillo'] * 1.4)))[0]; mm = X.shape[1]; cej = P[[LM[i] for i in range(17, 27)], 1].mean() * K; L = (R0[fz, 1] - cej) * 1.22 * (.82 + .26 * r.rand(len(fz))) * E['flequillo'] ** (.75 if est in ('corto', 'lado') else .25) + .4; jov = est in ('corto', 'lado'); sx_ = np.clip((q[fz, 0] - E['raya'] * .3) / 3.2, -1, 1) + (2.6 * E['lado'] if jov else 0); p = R0[fz].copy(); d_ = u_(nr[fz] * .75 + ez * .35 + ex * (sx_ * .10)[:, None] + r.randn(len(fz), 3) * .06); X[fz, 0] = p; cp = capa[fz]
        for j in range(1, mm):
            d_ = u_(d_ * .72 + gra * .42 + ex * (.07 * sx_)[:, None]); p = p + d_ * (L / (mm - 1))[:, None]; _, i = tr.query(p); sd = ((p - Cs[i]) * Ns[i]).sum(1); p = p + Ns[i] * np.maximum(0, .16 + .75 * cp * np.sin(np.pi * min(.75, j / mm)) - sd)[:, None]; X[fz, j] = p
        cerca[fz] = np.minimum(cerca[fz], .25); fle = np.zeros(n, bool); fle[fz] = True
    else: fle = np.zeros(n, bool)
    # mechones: cada hebra se acerca a su guía hacia la punta; rizo propio de cada mechón
    M_ = S['mec']; gi = r.choice(n, M_, replace=False); ro = R0.copy(); _, c = cKDTree(ro[gi]).query(ro); G = X[gi][c]; mm = X.shape[1]; t = np.linspace(0, 1, mm)[None, :, None]; un = S['une'] * E['mechones'] * np.clip(t * 1.5, 0, 1) ** 1.1 * (.65 + .5 * r.rand(n))[:, None, None]; un = np.clip(un, 0, .93) * np.where(fle, .12, 1.)[:, None, None]; X = X * (1 - un) + (G + (X[:, :1] - G[:, :1]) * (1 - .55 * t)) * un; am, vu = S['riz']; am *= E['rizo']; fa = r.rand(M_)[c] * 6.28; mk = (.7 + .6 * r.rand(M_))[c]; ta = u_(np.gradient(X, axis=1)); e1 = u_(np.cross(ta, np.array([.3, .2, 1.]))); e2 = np.cross(ta, e1); an = 6.283 * vu * mk[:, None] * np.linspace(0, 1, mm)[None] + fa[:, None] + .35 * r.randn(n)[:, None]; en = np.clip(t[..., 0] * 1.5 - .12, 0, 1) * am * mk[:, None] * np.where(fle, .22, 1.)[:, None]; X = X + e1 * (np.cos(an) * en)[..., None] + e2 * (np.sin(an) * en)[..., None]; suel = (r.rand(n) < .045) & ~fle; su = suel[:, None, None] * t ** 1.3; X += su * r.randn(n, 1, 3) * (.9 if est not in ('corto', 'lado', 'afro') else .25); X += r.randn(n, 1, 3) * .05 * t + np.cumsum(r.randn(n, mm, 3), axis=1) * .012 * (1 if est in ('corto', 'lado') else 1.6)
    # nada atraviesa la piel ni tapa los ojos
    q1 = X[:, 1:].reshape(-1, 3); _, i = tr.query(q1); sd = ((q1 - Cs[i]) * Ns[i]).sum(1); dd = np.linalg.norm(q1 - Cs[i], axis=1); q1 = q1 + Ns[i] * (np.maximum(0, .05 - sd) * (dd < 3))[:, None]; X[:, 1:] = q1.reshape(n, mm - 1, 3)
    if V is not None and est == 'suelto':                                                               # se apoya en hombros, pecho y espalda sin entrar en la tela
        Vb = V[0] * K; nb = V[1]; h = np.nonzero((Vb[:, 1] < ojo[1] - 12) & (Vb[:, 1] > ojo[1] - 62) & (np.abs(Vb[:, 0] - cen[0]) < 24))[0]; tb = cKDTree(Vb[h])
        for it in range(5):
            q1 = X.reshape(-1, 3); z_ = q1[:, 1] < ojo[1] - 12.5; dd, i = tb.query(q1[z_]); sd = ((q1[z_] - Vb[h][i]) * nb[h][i]).sum(1); em = np.maximum(0, E['tela'] + .9 * np.repeat(capa, mm)[z_] - sd) * (dd < 9); q1[z_] += nb[h][i] * (em * .8)[:, None]; X = q1.reshape(n, mm, 3)
            if it < 4: X[:, 3:-1] = .5 * X[:, 3:-1] + .25 * (X[:, 2:-2] + X[:, 4:])
        g_ = np.diff(X, axis=1); ho = (g_[..., 1] > -.42 * np.linalg.norm(g_, axis=2)) & (X[:, 1:, 1] < ojo[1] - 12.5) & (np.abs(X[:, 1:, 0] - cen[0]) > 6.5); k_ = np.where(ho.any(1), np.argmax(ho, 1), mm)                # la punta que se acuesta sobre el hombro se corta: nada de pelos erizados
        for j in range(1, mm): X[:, j] = np.where((j > k_)[:, None], X[:, j - 1] + (X[:, j] - X[:, j - 1]) * .04, X[:, j])
    if V is not None and est in ('melena', 'cola'):                                              # y cae sobre los hombros, no dentro de ellos
        Vb = V[0] * K; nb = V[1]; h = np.nonzero((Vb[:, 1] < ojo[1] - 13) & (Vb[:, 1] > ojo[1] - 60))[0]; tb = cKDTree(Vb[h]); dd, i = tb.query(X.reshape(-1, 3)); sd = ((X.reshape(-1, 3) - Vb[h][i]) * nb[h][i]).sum(1).reshape(n, mm); toca = (sd < E['tela']) & (dd.reshape(n, mm) < 9) & (X[..., 1] < ojo[1] - 12); pr = np.where(toca.any(1), np.argmax(toca, 1), mm); tf = np.clip(pr + .7 - (3.0 * (mk - .7) / .6 + 1.6 * r.rand(n) ** 2), 2, mm) / mm
        for e in np.nonzero(pr < mm)[0]:                                                                # la hebra termina donde se apoya
            q = np.linspace(0, tf[e] * (mm - 1), mm); X[e] = np.stack([np.interp(q, np.arange(mm), X[e, :, c_]) for c_ in range(3)], 1)
    if est in ('melena', 'suelto', 'bob'): y_ = X[..., 1] - ojo[1]; x_ = np.abs(X[..., 0] - cen[0]); fr_ = X[..., 2] > cen[2] + 1.5; malo = (fr_ & (((y_ < -8.5) & (y_ > -14) & (x_ < 6.6)) | ((y_ <= -14) & (y_ > -20) & (x_ < 5.4)))).any(1) if est == 'suelto' else (fr_ & (y_ < -8.5) & (x_ < 6.2)).any(1); capa = np.where(malo, -1, capa); o_ = np.argsort(-capa)[:(~malo).sum()]; n = len(o_); capa = np.maximum(capa, 0); X, c, capa, cerca = X[o_], c[o_], capa[o_], cerca[o_]          # de afuera hacia adentro: se dibuja más rápido
    su1 = suel[o_] if est in ('melena', 'suelto', 'bob') else suel; alfa = np.clip(1 - (.30 if est in ('corto', 'lado') else .62) * np.clip(cerca * 1.5, 0, 1) - .45 * su1, .25, 1); tono = np.clip(1 + .13 * r.randn(M_)[c] + .12 * r.randn(n), .55, 1.6) * (1 + .5 * np.clip(cerca * 1.4, 0, 1)); fino = 1 - .62 * cerca; som = .55 + .45 * capa if est in ('melena', 'suelto', 'bob') else .8 + .2 * capa
    q = X[:, 0] - cen; sien = sua(3.5, 6.5, np.abs(q[:, 0])) * sua(4.5, .5, q[:, 1]); can = np.maximum(.8 * np.clip((E['canas'] - .45) * 1.6, 0, 1), (r.rand(n) < np.clip(E['canas'] * (1 + 1.1 * sien * (1 - E['canas'])), 0, 1)) * (.75 + .25 * r.rand(n)))                  # las canas empiezan por las sienes
    return X / K, tono, fino * S['ancho'] * .001 * (.75 + .5 * r.rand(n)), som, w, alfa, can
