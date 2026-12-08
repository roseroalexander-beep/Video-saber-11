#!/usr/bin/env python3
"""musica.py · Compositor AlexRMate: música original para cada video, con instrumentos reales del banco.
   Cada video tiene su propio tema (una melodía corta que sale de su semilla) y ese tema cambia con la emoción de cada escena.
   Los cambios caen exactamente en los cortes, la melodía solo suena cuando el narrador calla y todo queda escrito en acordes que usan los sonidos de la matemática."""
import json, os, zlib
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt
SR = 44100; B = os.environ.get('BANCO', os.path.expanduser('~/.banco_sonido'))
GAN = dict(violines=.9, violas=.85, chelos=.95, bajo=1.0, violines_corto=.7, violas_corto=.7, chelos_corto=.85, violines_pizz=.7, chelos_pizz=.95, bajo_pizz=1.0, flauta=.7, clarinete=.75, arpa=.85, piano=.8, corno=.7, cuerda_pulsada=.7, ocarina=.65, quena=.7, marimba=.8, vibrafono=.7, campanitas=.35, kalimba=.6, copas=.6, violines_trem=.75, chelos_trem=.85)
class Muestrario:
    def __init__(s, sem=1): s.I = json.load(open(B + '/indice.json')); s.M = {}; s.r = np.random.default_rng(sem)
    def cruda(s, q):
        if q['f'] not in s.M:
            x = np.load(f"{B}/m/{q['f']}.npy").astype(np.float32); n = int(.2 * SR); e = np.convolve((x ** 2).mean(1), np.ones(n) / n, 'valid')[::200] if len(x) > n else np.array([(x ** 2).mean()]); s.M[q['f']] = x * (.12 / np.sqrt(e.max() + 1e-9))
        return s.M[q['f']]
    def nota(s, ins, midi, dur, vel=.7, ata=0., rel=.25, sigue=True):
        """una nota: elige la muestra más cercana, la afina y la sostiene lo que haga falta"""
        L = s.I['ins'][ins]; vm = max(q['v'] for q in L); q = min(L, key=lambda q: abs(q['midi'] - midi) * 3 + abs(q['v'] - (1 + (vm - 1) * vel)) + s.r.random() * .3); x = s.cruda(q); k = 2 ** ((midi - q['midi'] - q['cent'] / 100) / 12); n = int((dur + rel) * SR); largo = int(len(x) / k)
        if n > largo - 2000 and sigue and largo > SR * 1.2:   # sostener con empalmes suaves
            a, b = int(len(x) * .3), int(len(x) * .72); c = min(int(.25 * SR), (b - a) // 3); y = [x[:b]]; w = np.linspace(0, 1, c)[:, None]
            while sum(map(len, y)) < n * k + SR * .5: y[-1] = y[-1].copy(); y[-1][-c:] = y[-1][-c:] * np.sqrt(1 - w) + x[a:a + c] * np.sqrt(w); y.append(x[a + c:b])
            x = np.concatenate(y)
        m = min(n, int(len(x) / k) - 1); i = np.arange(m) * k; y = np.stack([np.interp(i, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1)
        if ata: h = min(m, int(ata * SR)); y[:h] *= np.sin(np.linspace(0, np.pi / 2, h))[:, None]
        h = min(m, int(rel * SR)); y[-h:] *= (np.cos(np.linspace(0, np.pi, h)) * .5 + .5)[:, None]; return y * (.25 + .75 * vel) * GAN.get(ins, .8)
    def golpe(s, k, vel=.7, i=None, sub=None):
        L = s.I['per'][k]; L = [q for q in L if not sub or sub in q['nom']] or L; q = L[i % len(L)] if i is not None else L[int(s.r.integers(len(L)))]; return s.cruda(q) * vel
def eco(seg, sem, brillo=5200, seco=.02):
    """sala de conciertos hecha con código"""
    r = np.random.default_rng(sem); n = int(seg * 1.15 * SR); t = np.arange(n) / SR; y = []
    for c in (0, 1): x = r.normal(0, 1, n); g = sosfilt(butter(2, brillo, 'low', fs=SR, output='sos'), x) * np.exp(-6.9 * t / seg) + .5 * sosfilt(butter(2, 900, 'low', fs=SR, output='sos'), x) * np.exp(-6.9 * t / (seg * 1.25)); g[:int(seco * SR)] = 0; y.append(sosfilt(butter(2, 160, 'high', fs=SR, output='sos'), g))
    y = np.stack(y, 1); return y / np.sqrt((y ** 2).sum(0)).mean()
def sala(x, ir, mando): return x + mando * np.stack([fftconvolve(x[:, c], ir[:, c])[:len(x)] for c in (0, 1)], 1)
def pon(D, x, t, g=1., pan=0.):
    i = int(round(t * SR)); 
    if i < 0: x = x[-i:]; i = 0
    m = min(len(x), len(D) - i)
    if m <= 0: return
    a = (pan + 1) * np.pi / 4; D[i:i + m, 0] += x[:m, 0] * g * np.cos(a) * 1.414; D[i:i + m, 1] += x[:m, 1] * g * np.sin(a) * 1.414
# ------------------------------ lenguaje ------------------------------
Q = dict(M=(0, 4, 7), m=(0, 3, 7), M7=(0, 4, 7, 11), m7=(0, 3, 7, 10), M9=(0, 4, 7, 14), m9=(0, 3, 7, 14), s2=(0, 2, 7), s4=(0, 5, 7), d7=(0, 4, 7, 10), dm=(0, 3, 6), M6=(0, 4, 7, 9))
# emoción: progresiones (semitonos sobre la tónica + tipo), compás por minuto, escala de la melodía, capas
EMO = {
  'intriga': dict(p=[[(0, 'm9'), (8, 'M7'), (5, 'm7'), (7, 's4')]], bpm=96, esc='m', capas=['trem', 'pulso_pizz', 'arpa_suelta'], mel='clarinete'),
  'amanecer': dict(p=[[(0, 'M9'), (5, 'M7'), (9, 'm7'), (7, 's4')], [(0, 's2'), (9, 'm7'), (5, 'M9'), (7, 'M')]], bpm=76, esc='M', capas=['cuerdas', 'arpa', 'campo'], mel='quena'),
  'ajetreo': dict(p=[[(0, 'm'), (10, 'M'), (8, 'M'), (10, 'M')]], bpm=118, esc='m', capas=['rasgueo', 'bajo_pizz', 'cajon', 'cuerdas_cortas'], mel='violines_corto'),
  'calma': dict(p=[[(0, 'M9'), (5, 'M6')], [(5, 'M7'), (0, 'M9')]], bpm=72, esc='M', capas=['cuerdas', 'kalimba'], mel='ocarina'),
  'urgencia': dict(p=[[(0, 'm'), (8, 'M'), (3, 'M'), (10, 'M')], [(0, 'm'), (5, 'm'), (8, 'M'), (7, 'M')]], bpm=124, esc='m', capas=['ostinato', 'bajo_largo', 'tambor', 'semillas'], mel='corno'),
  'trabajo': dict(p=[[(0, 'm7'), (5, 'd7'), (0, 'm7'), (10, 'M')], [(0, 'm7'), (3, 'M7'), (5, 'd7'), (10, 'M')]], bpm=104, esc='d', capas=['rasgueo', 'bajo_pizz', 'semillas', 'marimba'], mel='flauta'),
  'duda': dict(p=[[(0, 'm9'), (1, 'M7'), (0, 'm9'), (8, 'M7')], [(5, 'm9'), (0, 'm9'), (1, 'M7'), (7, 's4')]], bpm=84, esc='m', capas=['cuerdas_bajas', 'pizz_reloj', 'vibra'], mel='clarinete'),
  'tension': dict(p=[[(0, 'm'), (1, 'M'), (0, 'm'), (1, 'M')], [(0, 'm9'), (6, 'dm'), (8, 'M7'), (7, 'd7')]], bpm=112, esc='m', capas=['trem', 'ostinato', 'latido'], mel='corno'),
  'razona': dict(p=[[(0, 'M9'), (9, 'm7'), (5, 'M7'), (7, 's4')], [(9, 'm7'), (5, 'M7'), (0, 'M9'), (7, 's4')]], bpm=100, esc='M', capas=['marimba', 'bajo_pizz', 'cuerdas', 'semillas'], mel='vibrafono'),
  'descubre': dict(p=[[(5, 'M9'), (7, 's4'), (0, 'M9'), (0, 'M')], [(8, 'M7'), (10, 'M'), (0, 'M9'), (0, 'M')]], bpm=92, esc='M', capas=['cuerdas', 'corno_suave', 'arpa', 'bajo_largo'], mel='violines'),
  'misterio': dict(p=[[(0, 'm9'), (6, 'dm'), (0, 'm9'), (8, 'M7')]], bpm=66, esc='m', capas=['copas', 'vibra', 'cuerdas_bajas'], mel='flauta'),
  'amenaza': dict(p=[[(0, 'm'), (1, 'M7')], [(0, 'm'), (11, 'dm')]], bpm=100, esc='m', capas=['trem', 'latido', 'cuerdas_bajas'], mel='clarinete'),
  'alivio': dict(p=[[(8, 'M7'), (10, 'M'), (0, 'M9'), (5, 'M6')]], bpm=80, esc='M', capas=['cuerdas', 'piano', 'arpa_suelta'], mel='flauta'),
  'triunfo': dict(p=[[(0, 'M'), (5, 'M'), (9, 'm'), (7, 'M')], [(0, 'M'), (7, 'M'), (9, 'm'), (5, 'M')]], bpm=112, esc='M', capas=['rasgueo', 'bajo_pizz', 'cajon', 'cuerdas', 'semillas', 'arpa'], mel='quena'),
  'humor': dict(p=[[(0, 'M6'), (9, 'm7'), (2, 'm7'), (7, 'd7')], [(0, 'M6'), (5, 'M6'), (2, 'd7'), (7, 'd7')]], bpm=116, esc='M', capas=['bajo_pizz', 'pulso_pizz', 'marimba', 'semillas'], mel='clarinete'),
  'cierre': dict(p=[[(0, 'M9'), (5, 'M7'), (7, 's4'), (0, 'M')]], bpm=104, esc='M', capas=['rasgueo', 'bajo_pizz', 'cajon', 'cuerdas', 'arpa'], mel='quena') }
ESC = dict(M=[0, 2, 4, 7, 9], m=[0, 3, 5, 7, 10], d=[0, 2, 3, 5, 7, 9, 10])
PAL = dict(andina={}, orquesta=dict(quena='flauta', ocarina='clarinete', rasgueo='arpa', cajon='tambor'), selva=dict(rasgueo='marimba', quena='ocarina'), laboratorio=dict(rasgueo='marimba', cajon='semillas', quena='vibrafono', arpa='vibra'))
def tema(sem):
    """el tema del video: ocho notas cantables, con un solo salto grande y el punto alto después de la mitad"""
    r = np.random.default_rng(sem); R = [[1, .5, .5, 1, 1, .5, .5, 3], [1.5, .5, 1, 1, 1, .5, .5, 2], [.5, .5, 1, 2, .5, .5, 1, 2], [1, 1, .5, .5, 1, 1.5, .5, 2]]; mejor = None
    for _ in range(600):
        g = [int(r.choice([0, 2, 3]))]
        for _ in range(7): g.append(int(np.clip(g[-1] + r.choice([-2, -1, -1, 0, 1, 1, 2, 3], p=[.08, .22, .14, .06, .2, .16, .08, .06]), -2, 7)))
        d = np.diff(g); p = int(np.argmax(g)); s = -abs(p - 4.6) * .8 - (np.abs(d) > 2).sum() * .6 + ((np.abs(d) > 1).sum() in (1, 2)) * 1.5 - (d == 0).sum() * .7 + (g[-1] in (0, 5)) * 2.5 + (max(g) - min(g) in (4, 5, 6)) * 1.5 + (d[0] > 0) * .5 + r.random() * .8 - (np.sign(d[1:]) != np.sign(d[:-1])).sum() * .12
        if mejor is None or s > mejor[0]: mejor = (s, g)
    return mejor[1], R[int(r.integers(len(R)))]
class Musica:
    def __init__(s, plan, dur, voz=()):
        s.P = plan; s.N = int(dur * SR) + SR; s.dur = dur; s.sem = plan.get('semilla') or zlib.crc32(plan.get('nombre', 'x').encode()) % 99991; s.S = Muestrario(s.sem); s.r = np.random.default_rng(s.sem); s.ton = plan.get('tono', 50 + int(s.r.integers(0, 6))); s.g, s.ri = tema(s.sem); s.voz = [list(v) for v in voz]; s.D = {k: np.zeros((s.N, 2), np.float32) for k in ('cuerdas', 'pulso', 'ritmo', 'melodia')}; s.acordes = []; s.pal = PAL[plan.get('paleta', 'andina')]; s.cal = None
        for i, e in enumerate(plan['escenas']): s.escena(i, e)
        for g in plan.get('acentos', []): s.acento(g)
        s.frases()
    # acordes con movimiento mínimo entre voces
    def voces(s, ra, tp):
        n = [(s.ton + ra + x) % 12 for x in Q[tp]]; base = s.cal or [62, 66, 69]; c = []
        for b in base: c.append(min((p + 12 * o for p in n for o in range(3, 7) if 55 <= p + 12 * o <= 76), key=lambda m: abs(m - b) + (4 if m in c else 0) + (2.5 if m % 12 == n[0] else 0)))
        if len({x % 12 for x in c}) < 3: c = sorted({min((p + 12 * o for o in range(3, 7)), key=lambda m: abs(m - 65)) for p in n[1:]})[:3]; c += [c[0] + 12] * (3 - len(c))
        s.cal = sorted(c); b = s.ton + ra; b = b - 12 * round((b - 43) / 12); return s.cal, b, n
    def escena(s, i, e):
        E = EMO[e['emocion']]; a, b = e['a'], e['b']; f = e.get('fuerza', .6); pr = E['p'][e.get('prog', i) % len(E['p'])]; bpm = e.get('bpm', E['bpm']); nc = max(1, round((b - a) * bpm / 240)); neg = (b - a) / (nc * 4); k = max(1, round(len(pr) / nc)) if nc < len(pr) else 1; cap = [s.pal.get(c, c) for c in e.get('capas', E['capas'])]; e['neg'] = neg; ult = i == len(s.P['escenas']) - 1
        ch = []; m = max(nc, 2 if b - a > 3.4 else 1); L = (b - a) / m; sel = pr if m >= len(pr) else [pr[0], *pr[-(m - 1):]] if m > 1 else [pr[0]]
        for j in range(m): ra, tp = sel[j % len(sel)] if not (ult and j == m - 1) else (0, 'M9'); v, bj, cl = s.voces(ra, tp); ch.append((a + j * L, L, v, bj, cl)); s.acordes.append((a + j * L, a + (j + 1) * L, v, bj, cl, E['esc']))
        s.ult = ult
        for c in cap: getattr(s, 'c_' + c)(ch, neg, f, e)
    def vel(s, f, x=.0): return float(np.clip(f * .75 + .2 + x + s.r.normal(0, .04), .12, 1))
    def h(s, g=.006): return float(s.r.normal(0, g))
    # ------------------------------ capas ------------------------------
    def c_cuerdas(s, ch, neg, f, e):
        for j, (t, L, v, b, n) in enumerate(ch):
            fin = s.ult and j == len(ch) - 1; l = L + (2.2 if fin else .12)
            for ins, m, p, g in (('violines', v[2] + (12 if f > .75 and v[2] < 69 else 0), -.35, .5), ('violines', v[1], .15, .42), ('violas', v[0], .3, .5), ('chelos', b + 12 if b < 45 else b, .4, .6)): pon(s.D['cuerdas'], s.S.nota(ins, m, l, s.vel(f, -.1), .35 if f < .7 else .16, .7), t + s.h(.012) - .06, g * (.45 + .55 * f), p)
    def c_cuerdas_bajas(s, ch, neg, f, e):
        for t, L, v, b, n in ch:
            for ins, m, p, g in (('violas', v[0] - (12 if v[0] > 64 else 0), .25, .5), ('chelos', b + 12, -.2, .55), ('bajo', b, .1, .45)): pon(s.D['cuerdas'], s.S.nota(ins, m, L + .1, s.vel(f, -.2), .5, .9), t - .08, g * (.4 + .6 * f), p)
    def c_bajo_largo(s, ch, neg, f, e):
        for t, L, v, b, n in ch: pon(s.D['cuerdas'], s.S.nota('bajo', b, L, s.vel(f), .08, .4), t, .55 * (.5 + .5 * f)); pon(s.D['cuerdas'], s.S.nota('chelos', b + 12, L, s.vel(f), .1, .4), t, .4 * (.5 + .5 * f), .2)
    def c_corno_suave(s, ch, neg, f, e):
        for t, L, v, b, n in ch: pon(s.D['cuerdas'], s.S.nota('corno', v[0] if v[0] < 66 else v[0] - 12, L + .1, s.vel(f, -.15), .25, .6), t, .3 * f, -.15); pon(s.D['cuerdas'], s.S.nota('corno', b + 12, L + .1, s.vel(f, -.15), .25, .6), t, .28 * f, -.25)
    def c_trem(s, ch, neg, f, e):
        for j, (t, L, v, b, n) in enumerate(ch):
            for ins, m, p, g in (('violines_trem', v[2], -.4, .3), ('violines_trem', v[1], .35, .26), ('chelos_trem', b + 12, .2, .45)):
                x = s.S.nota(ins, m, L + .05, s.vel(f, -.1), .5, .5); x *= np.linspace(.55, 1.15, len(x))[:, None] if f > .5 else 1; pon(s.D['cuerdas'], x, t - .04, g * (.4 + .6 * f), p)
    def c_copas(s, ch, neg, f, e):
        for t, L, v, b, n in ch:
            for m, p in ((v[0] + 12, -.5), (v[2] + 12, .5)): pon(s.D['cuerdas'], s.S.nota('copas', m, L + .4, .5, .6, 1.2), t, .3 * (.5 + .5 * f), p)
    def arp(s, ch, neg, f, ins, g, paso, reg, dens=1., canal='pulso', rel=.8):
        for t, L, v, b, n in ch:
            q = int(round(L / (neg * paso))); C = sorted({p + 12 * o for p in n for o in range(2, 9) if reg[0] <= p + 12 * o <= reg[1]}); pos = len(C) // 3; d = 1
            for k in range(q):
                if s.r.random() < dens or k == 0: pon(s.D[canal], s.S.nota(ins, C[pos], neg * paso * 1.2, s.vel(f, .08 if k % 4 == 0 else -.12), 0, rel, False), t + k * neg * paso + s.h(), g, .5 * np.sin(k * 1.3))
                pos += d * int(s.r.choice([1, 1, 2])); 
                if pos >= len(C) - 1: pos = len(C) - 1; d = -1
                if pos <= 0: pos = 0; d = 1
    def c_arpa(s, ch, neg, f, e): s.arp(ch, neg, f, 'arpa', .4 * (.5 + .5 * f), .5, (50, 81), .85)
    def c_arpa_suelta(s, ch, neg, f, e): s.arp(ch, neg, f, 'arpa', .36, 1, (50, 79), .6)
    def c_kalimba(s, ch, neg, f, e): s.arp(ch, neg, f, 'kalimba', .34, 1, (62, 82), .7)
    def c_marimba(s, ch, neg, f, e):
        for t, L, v, b, n in ch:
            q = int(round(L / (neg * .5))); P = [0, 2, 1, 2, 0, 2, 1, 2] if s.sem % 2 else [0, 1, 2, 1, 2, 1, 0, 1]
            for k in range(q): pon(s.D['pulso'], s.S.nota('marimba', v[P[k % 8]] - (12 if v[2] > 70 else 0), neg * .5, s.vel(f, .1 if k % 4 == 0 else -.18), 0, .35, False), t + k * neg * .5 + s.h(.004), .34 * (.55 + .45 * f), .35 if k % 2 else -.25)
    def c_piano(s, ch, neg, f, e):
        for t, L, v, b, n in ch:
            for k, m in enumerate([b + 12, *v]): pon(s.D['pulso'], s.S.nota('piano', m, L, s.vel(f, -.1), 0, .9, False), t + k * .022, .34, -.2 + .12 * k)
            if L > neg * 2.5: pon(s.D['pulso'], s.S.nota('piano', v[2] + 12, neg * 2, s.vel(f, -.2), 0, .9, False), t + neg * 2, .24, .25)
    def c_vibra(s, ch, neg, f, e):
        for t, L, v, b, n in ch:
            for k in range(0, int(round(L / neg)), 2): pon(s.D['pulso'], s.S.nota('vibrafono', v[(k // 2 + 1) % 3] + 12 * (k % 4 == 2), neg * 2, s.vel(f, -.15), 0, 1.4, False), t + k * neg + s.h(), .3, .4 * (-1) ** (k // 2))
    def c_pulso_pizz(s, ch, neg, f, e):
        for t, L, v, b, n in ch:
            for k in range(int(round(L / neg))): pon(s.D['pulso'], s.S.nota('chelos_pizz', b + 12 + (7 if k % 4 == 2 else 0), neg * .6, s.vel(f, .1 if k % 4 == 0 else -.15), 0, .4, False), t + k * neg + s.h(), .45 * (.5 + .5 * f), .15)
    def c_pizz_reloj(s, ch, neg, f, e):
        for t, L, v, b, n in ch:
            for k in range(int(round(L / neg))): m = (v[k % 3] + 12, -.4) if k % 2 else (v[(k + 1) % 3], .4); pon(s.D['pulso'], s.S.nota('violines_pizz', m[0] if m[0] < 80 else m[0] - 12, neg * .4, s.vel(f, -.1), 0, .25, False), t + k * neg + s.h(.003), .26, m[1]); 
            pon(s.D['pulso'], s.S.nota('chelos_pizz', b + 12, neg, s.vel(f), 0, .5, False), t, .42, .1)
    def c_bajo_pizz(s, ch, neg, f, e):
        for t, L, v, b, n in ch:
            q = int(round(L / neg)); R = [(0, 0), (1.5, 0), (2, 7), (3.5, 0)] if f > .55 else [(0, 0), (2, 7)]
            for c in range(0, q, 4):
                for d, iv in R:
                    if c + d < q: pon(s.D['pulso'], s.S.nota('bajo_pizz', b + (iv if b + iv < 52 else iv - 12), neg * .8, s.vel(f, .08), 0, .3, False), t + (c + d) * neg + s.h(.004), .62 * (.6 + .4 * f))
    def c_ostinato(s, ch, neg, f, e):
        for t, L, v, b, n in ch:
            for k in range(int(round(L / (neg * .5)))): ac = k % 8 in (0, 3, 6); m = b + 12 + (12 if k % 8 == 3 else 7 if k % 8 == 6 else 0); pon(s.D['pulso'], s.S.nota('chelos_corto', m, neg * .3, s.vel(f, .14 if ac else -.2), 0, .16, False), t + k * neg * .5 + s.h(.004), .55 * (.5 + .5 * f), .2); (k % 2 == 0 and f > .5) and pon(s.D['pulso'], s.S.nota('violas_corto', v[(k // 2) % 3], neg * .3, s.vel(f, -.12), 0, .16, False), t + k * neg * .5 + s.h(.004), .34 * f, -.3)
    def c_cuerdas_cortas(s, ch, neg, f, e):
        for t, L, v, b, n in ch:
            for c in range(0, int(round(L / neg)), 4):
                for d in (0, .75, 1.5, 2.5, 3.25):
                    if (c + d) * neg < L: [pon(s.D['pulso'], s.S.nota('violines_corto', m, neg * .25, s.vel(f, -.05), 0, .15, False), t + (c + d) * neg + s.h(.004), .2, p) for m, p in ((v[1], -.3), (v[2], .3))]
    def c_rasgueo(s, ch, neg, f, e):
        """cuerda pulsada que rasguea como un charango"""
        pat = [(0, 1, 1), (1, .6, 1), (1.5, .75, -1), (2, .9, 1), (2.75, .5, -1), (3, .7, 1), (3.5, .6, -1)] if f > .5 else [(0, .9, 1), (1.5, .55, -1), (2, .7, 1), (3.5, .45, -1)]
        for t, L, v, b, n in ch:
            c4 = [m if m < 74 else m - 12 for m in (v[0], v[1], v[2], v[0] + 12)]
            for c in range(0, int(round(L / neg)), 4):
                for d, g, u in pat:
                    if (c + d) * neg > L - .05: continue
                    for k, m in enumerate(sorted(c4)[::u]): pon(s.D['pulso'], s.S.nota('cuerda_pulsada', m, neg * .7, s.vel(f, -.1) * g, 0, .3, False), t + (c + d) * neg + k * .011 + s.h(.004), .23 * (.6 + .4 * f), -.35 + .12 * k)
    # percusión
    def c_cajon(s, ch, neg, f, e):
        for t, L, v, b, n in ch:
            for c in range(0, int(round(L / neg)), 4):
                for d, k, g in ((0, 0, .9), (1, 6, .5), (1.5, 0, .6), (2, 0, .55), (2.5, 8, .35), (3, 6, .7), (3.5, 8, .4)):
                    if (c + d) * neg < L - .05: pon(s.D['ritmo'], s.S.golpe('cajon', g * s.vel(f), k), t + (c + d) * neg + s.h(.005), .5 * (.5 + .5 * f), .05)
    def c_tambor(s, ch, neg, f, e):
        for t, L, v, b, n in ch:
            for k in range(int(round(L / (neg * .5)))):
                if k % 8 in (0, 3, 4, 6): pon(s.D['ritmo'], s.S.golpe('tambor_mano', (1 if k % 8 in (0, 6) else .55) * s.vel(f), None, 'Hit_' if k % 8 == 0 else 'Hand'), t + k * neg * .5 + s.h(.005), .5 * (.4 + .6 * f), -.1)
    def c_semillas(s, ch, neg, f, e):
        for t, L, v, b, n in ch:
            for k in range(int(round(L / (neg * .5)))): pon(s.D['ritmo'], s.S.golpe('semillas', (.8 if k % 2 == 0 else .45) * s.vel(f), k % 4)[:int(.3 * SR)], t + k * neg * .5 + s.h(.005), .13 * (.5 + .5 * f), .4)
    def c_latido(s, ch, neg, f, e):
        a, b = ch[0][0], ch[-1][0] + ch[-1][1]; t = a
        while t < b - .1: u = (t - a) / (b - a); [pon(s.D['ritmo'], s.S.golpe('bombo', g * (.5 + .5 * f), 0), t + d, .85 * (.6 + .4 * u)) for d, g in ((0, 1), (.22, .55))]; t += 1.05 - .35 * u * f
    def c_campo(s, ch, neg, f, e): pass
    # ------------------------------ acentos en los momentos clave ------------------------------
    def en(s, t): return max((c for c in s.acordes if c[0] <= t + .01), key=lambda c: c[0], default=s.acordes[0])
    def acento(s, g):
        t, k, f = g['t'], g['tipo'], g.get('fuerza', .7); A = s.en(t + .02)
        if k == 'sube': x = s.S.golpe('platillo_sube', 1, 1 if g.get('largo', 2) < 3 else 0); e = np.convolve((x ** 2).mean(1), np.ones(2000), 'same'); p = int(np.argmax(e)); m = min(p, int(g.get('largo', 2) * SR)); y = x[p - m:p + int(.9 * SR)].copy(); y[:m] *= (np.linspace(0, 1, m) ** 1.6)[:, None]; y[m:] *= np.linspace(1, 0, len(y) - m)[:, None]; pon(s.D['ritmo'], y, t - m / SR, .42 * f)
        if k in ('golpe', 'sube_golpe'): pon(s.D['ritmo'], s.S.golpe('bombo', 1, 3), t, 1.0 * f); [pon(s.D['cuerdas'], s.S.nota(i, m, .25, .9, 0, .5, False), t, .5 * f, p) for i, m, p in (('chelos_corto', A[3] + 12, .2), ('chelos_corto', A[3] + 19, -.1), ('violas_corto', A[2][0], -.3))]
        if k == 'brillo': n = sorted({p + 12 * o for p in A[4] for o in range(4, 8) if 60 <= p + 12 * o <= 96}); [pon(s.D['melodia'], s.S.nota('arpa', m, .5, .5 + .03 * j, 0, 1.2, False), t - .05 + j * .045, .3 * f, -.5 + j / len(n)) for j, m in enumerate(n)]
        if k == 'cae': n = sorted({p + 12 * o for p in (A[4][0], (A[4][0] + 1) % 12, (A[4][0] + 6) % 12) for o in range(3, 6)})[::-1]; [pon(s.D['melodia'], s.S.nota('chelos_pizz', m if m < 62 else m - 12, .2, .6, 0, .4, False), t + j * .11, .42 * f, .2) for j, m in enumerate(n[:5])]
        if k == 'cortina': pon(s.D['melodia'], s.S.golpe('cortina', 1, 0), t, .16 * f, .3)
    # ------------------------------ melodía: contesta al narrador ------------------------------
    def frases(s):
        V = sorted(s.voz); H = []; c = 0.
        for a, b in V:
            if a - c > .46: H.append((c + .04, a - .02))
            c = max(c, b)
        H.append((c + .05, s.dur - .2)); C = sorted({e['a'] for e in s.P['escenas']}); H = [(max(a, x), min(b, y)) for a, b in H for x, y in zip(C, C[1:] + [s.dur]) if min(b, y) - max(a, x) > .4] if not V else H; s.huecos = H; k = 0
        for a, b in H:
            e = next((e for e in s.P['escenas'] if e['a'] <= (a + b) / 2 < e['b']), None)
            if not e or e.get('sin_melodia'): continue
            E = EMO[e['emocion']]; neg = e['neg']; ins = s.pal.get(E['mel'], E['mel']); esc = ESC[E['esc']] if E['esc'] != 'd' else ESC['m']; paso = neg * .5; t = e['a'] + np.ceil((a - e['a']) / paso - .25) * paso; i = 0 if b - a > 1.6 else (k * 3) % 5; k += 1; n = 0
            while i < 8 and t < b - .12 and (n < 4 or b - a > 1.6):
                d = s.ri[i] * neg * (.5 if b - a < 1.6 else 1); g = s.g[i]; m = s.ton + 12 + esc[g % len(esc)] + 12 * (g // len(esc)); A = s.en(t)
                if d > neg * .9 and m % 12 not in A[4]: m = min((p + 12 * o for p in A[4] for o in range(4, 8)), key=lambda q: abs(q - m) + (.3 if q < m else 0))
                m += 12 if ins in ('flauta', 'violines_corto', 'vibrafono', 'ocarina', 'quena') and m < 67 else 0; m -= 12 if ins in ('corno', 'clarinete') and m > 72 else 0; u = b - t; pon(s.D['melodia'], s.S.nota(ins, m, min(d * .95, u + .25), .62, .03, .35, ins not in ('vibrafono', 'violines_corto')), t + s.h(.006), .5, .12); t += d; i += 1; n += 1
    def mezcla(s):
        """cuatro capas ya con su sala: se entregan por separado para que la mezcla cuide la voz"""
        g, c = eco(2.4, s.sem, 4200), eco(1.1, s.sem + 1, 6000); return {'cuerdas': sala(s.D['cuerdas'], g, .55), 'pulso': sala(s.D['pulso'], g, .28), 'ritmo': sala(s.D['ritmo'], c, .25), 'melodia': sala(s.D['melodia'], g, .5)}
