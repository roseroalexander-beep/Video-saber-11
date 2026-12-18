#!/usr/bin/env python3
"""efectos.py · Sonidos de la película y de la matemática.
   Película: grabaciones reales CC0 (bus, pájaros, pasos, viento, perro, teclado…) recortadas, con distancia, sala y lado.
   Matemática: notas en el mismo acorde de la música. Más alto = número mayor; una suma sube; un resultado resuelve; un error cae."""
import subprocess, numpy as np
from scipy.signal import butter, sosfilt, sosfiltfilt
from musica import SR, Muestrario, pon, eco, sala, ESC
def fil(x, lo=None, hi=None, o=2):
    if lo: x = sosfilt(butter(o, lo, 'high', fs=SR, output='sos'), x, axis=0)
    if hi and hi < SR / 2 - 100: x = sosfilt(butter(o, hi, 'low', fs=SR, output='sos'), x, axis=0)
    return x
def orilla(x, a=.005, b=.05):
    x = x.copy(); n, m = min(len(x), int(a * SR)), min(len(x), int(b * SR)); x[:n] *= np.linspace(0, 1, n)[:, None]; x[-m:] *= np.linspace(1, 0, m)[:, None]; return x
def ruido(r, d): return np.stack([r.normal(0, 1, int(d * SR)) for _ in (0, 1)], 1)
class Efectos:
    def __init__(s, S, sem=5): s.S = S; s.r = np.random.default_rng(sem); s.M = {}; s.usa = set()
    def real(s, k, a=0., b=None, tono=1., lo=None, hi=None, ent=.005, sal=.06, niv=.12):
        """trozo de una grabación real: a–b en segundos, con otro tono si hace falta"""
        s.usa.add(k)
        if k not in s.M: r = subprocess.run(['ffmpeg', '-v', 'error', '-i', s.S.I['fx'][k]['f'], '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout; s.M[k] = np.frombuffer(r, np.float32).reshape(-1, 2).copy()
        x = s.M[k][int(a * SR):int(b * SR) if b else None]
        if tono != 1: i = np.arange(int(len(x) / tono) - 1) * tono; x = np.stack([np.interp(i, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1)
        x = orilla(fil(x - x.mean(0), lo, hi), ent, sal); n = min(len(x) - 1, int(.15 * SR)); e = np.sqrt(np.convolve((x ** 2).mean(1), np.ones(n) / n, 'valid')[::100].max() + 1e-9); return x * (niv / e)
    def largo(s, k, dur, a=.3, b=None, **q):
        """grabación repetida con empalmes para ambientes"""
        x = s.real(k, a, b, ent=.4, sal=.4, **q); c = int(.4 * SR); y = np.zeros((int(dur * SR) + len(x), 2)); i = 0
        while i < dur * SR: z = x if s.r.random() < .5 else x[:, ::-1]; y[i:i + len(x)] += z; i += len(x) - c
        return y[:int(dur * SR)]
    def lejos(s, x, d): return fil(x, None, 14000 / (1 + 1.6 * d)) / (1 + d)
    # ------------------------------ ambientes: el aire del lugar ------------------------------
    def ambiente(s, k, dur):
        r = s.r; t = np.arange(int(dur * SR)) / SR; n = len(t); Y = np.zeros((n, 2)); ond = lambda f, g=.3: (1 - g + g * np.sin(2 * np.pi * f * t + r.random() * 6))[:, None]; rumor = lambda f, g: fil(ruido(r, dur)[:n], 35, f) * g * ond(.11)
        if k == 'ciudad': Y += rumor(260, .10) + s.largo('wind', dur, 1.6, 5.5, hi=900) * .16 + s.lejos(s.largo('birds_1', dur), 3) * .9
        if k == 'avenida': Y += rumor(420, .16) + s.largo('car_engine_1', dur, 3, 9, tono=.72, hi=1400) * .45 + s.largo('car_engine_2', dur, 2, 9, tono=.6, hi=900)[:, ::-1] * .4
        if k == 'parque': Y += s.largo('birds_1', dur) * .75 + fil(ruido(r, dur)[:n], 1800, 6500) * .006 * ond(.23, .6) + rumor(180, .03)
        if k == 'cabina': Y += rumor(160, .05) + (np.sin(2 * np.pi * 120 * t) * .0012)[:, None]
        if k == 'barrio': Y += rumor(220, .05) + s.largo('wind', dur, 1.6, 5.5, hi=700) * .14 + s.lejos(s.largo('chicken_3', dur), 2.2) * .7 + s.lejos(s.largo('birds_1', dur), 4) * .8
        if k == 'noche':
            g = np.zeros(n)
            for f, v in ((4150, .010), (4480, .007)): g += np.sin(2 * np.pi * f * t) * v * np.clip(np.sin(2 * np.pi * 17 * t), 0, 1) * (np.sin(2 * np.pi * (.9 + .13 * v * 100) * t + f) > -.1)
            Y += rumor(150, .06) + np.stack([g, np.roll(g, 900)], 1)
        if k == 'lluvia':   # llovizna: soplo húmedo y gotas sueltas que pegan en lámina y hojas (Reto 9, video 10)
            c = (r.random(n) > .9992) * r.normal(0, 1, n); Y += fil(ruido(r, dur)[:n], 900, 8000) * .018 * ond(.17, .4) + fil(np.stack([c, np.roll(c, 37)], 1), 1200, 7000) * .35
        if k == 'aguacero':   # aguacero: cortina densa, golpeteo en el zinc y retumbo grave
            c = (r.random(n) > .985) * r.normal(0, 1, n); Y += fil(ruido(r, dur)[:n], 300, 9500) * .07 * ond(.09, .25) + fil(np.stack([c, np.roll(c, 53)], 1), 900, 5000) * .22 + fil(ruido(r, dur)[:n], 30, 220) * .05
        if k == 'ventarron': Y += s.largo('wind', dur, 1.5, 5, tono=1.0) * .9 + s.largo('wind', dur, 1.2, 5, tono=1.35)[:, ::-1] * .5
        oleaje = lambda f, g, p=2: np.clip(.5 + .5 * np.sin(2 * np.pi * f * t + r.random() * 6) + g * np.sin(2 * np.pi * f * 1.7 * t + r.random() * 6), .05, 1.4)[:, None] ** p
        fuera = lambda: s.largo('wind', dur, 1.5, 4.6, tono=.92) * .55 * ond(.17, .45) + s.largo('wind', dur, 1.3, 4.4, tono=1.25)[:, ::-1] * .3 * ond(.09, .5) + s.largo('rain', dur, .5, 18, lo=900, hi=7500) * .30 + fil(ruido(r, dur)[:n], 60, 420) * .16 * oleaje(.21, .3) + s.largo('river_1', dur, .3, 9, hi=2600) * .30 * oleaje(.16, .35)
        if k == 'tormenta': Y += fuera()
        if k == 'sala_tormenta': Y += fil(fuera(), 60, 620) * .7 + s.largo('rain_1', dur, .3, 9.4, lo=500, hi=3200) * .10 + (np.sin(2 * np.pi * 120 * t) * .003 + np.sin(2 * np.pi * 180 * t) * .0012)[:, None]   # la tormenta detrás del vidrio y los equipos encendidos
        if k == 'mar_calma': Y += fil(ruido(r, dur)[:n], 180, 1900) * .06 * oleaje(.11, .25, 3) + s.largo('river_1', dur, .3, 9, hi=1500) * .12 * oleaje(.09, .3) + s.largo('wind', dur, 1.6, 4.6, hi=700) * .07
        if k == 'artico': Y += s.largo('wind', dur, 1.5, 4.6, tono=1.08, hi=1800) * .42 * ond(.12, .45) + s.largo('wind', dur, 1.4, 4.4, tono=1.6)[:, ::-1] * .12 * ond(.07, .6) + fil(ruido(r, dur)[:n], 2600, 7000) * .004 * ond(.2, .7)
        if k == 'estadio':   # multitud en un estadio de noche: muchas voces en bandas de ruido que respiran a destiempo (Reto 12, video 03)
            Y += fil(ruido(r, dur)[:n], 300, 2600) * .045 * ond(.06, .35) + fil(ruido(r, dur)[:n], 500, 1500) * .03 * ond(.23, .5) + rumor(120, .04)
        if k == 'laboratorio': Y += rumor(240, .04) + fil(ruido(r, dur)[:n], 300, 2200) * .006 + (np.sin(2 * np.pi * 120 * t) * .0016)[:, None]
        return orilla(Y, min(.5, dur / 4), min(.6, dur / 4))
    # ------------------------------ sucesos de la película ------------------------------
    PUNTO = {'carrera', 'paso', 'puerta', 'ventana_golpe', 'ventana_cierra', 'metal', 'tictac', 'perro', 'gallina', 'latido', 'rele', 'boton', 'papel', 'pito', 'trueno', 'cable', 'nieve', 'puerta_acero', 'caja'}
    def suceso(s, e):
        """el golpe del sonido cae en el instante exacto de la imagen"""
        x = s.hace(e)
        if e['k'] in s.PUNTO: v = np.convolve(np.abs(x).max(1), np.ones(90) / 90, 'same'); i = max(0, int(np.argmax(v > .35 * v.max())) - 260); x = x[i:].copy(); n = min(len(x), 130); x[:n] *= np.linspace(0, 1, n)[:, None]
        return x
    def hace(s, e):
        k = e['k']; r = s.r; D = e.get('dur', 1.5)
        if k == 'bus': d = e.get('dur', 2.6); n = int(d * SR); t = np.arange(n) / SR; x = s.largo('car_engine_2', d + .3, 1.5, 9, tono=.52, hi=2600)[:n] + .7 * s.largo('car_engine_3', d + .3, 2.5, 7, tono=.45, hi=900)[:n]; u = (t / d - .45) * 3; v = 1 / (1 + (u * 1.5) ** 2); do = np.cumsum(1 - .045 * np.tanh(u * 2)); x = np.stack([np.interp(do, np.arange(n), x[:, c]) for c in (0, 1)], 1); a = (np.tanh(u * 1.4) * e.get('dir', 1) + 1) * np.pi / 4; return orilla(x * v[:, None] * np.stack([np.cos(a), np.sin(a)], 1) * 1.5, .15, .3)
        if k == 'freno_aire': n = int(.8 * SR); t = np.arange(n) / SR; return orilla(fil(ruido(r, .8)[:n], 1500, 7000) * (np.exp(-t * 5) * .05)[:, None], .01, .2)
        if k == 'pito': return s.lejos(s.real('car_horn', .38, .95), 1.2)
        if k == 'gallo': return s.lejos(s.real('rooster_2', 1.3, 3.6), 2.5) * 2
        if k == 'campana': n = int(5 * SR); t = np.arange(n) / SR; y = sum(a * np.sin(2 * np.pi * 294 * f * t + f) * np.exp(-t * d) for f, a, d in ((.5, .5, .5), (1, 1, .7), (1.19, .7, .9), (1.5, .5, 1.1), (2, .8, 1.3), (2.51, .35, 1.9), (3.01, .25, 2.6), (4.1, .15, 4))); return s.lejos(orilla(np.stack([y, y], 1), .004, 1) * .05, 1.6) * 1.8
        if k == 'paloma': n = int(.75 * SR); t = np.arange(n) / SR; f = 300 + 70 * np.sin(np.pi * t / .75) + 14 * np.sin(2 * np.pi * 26 * t); y = (np.sin(2 * np.pi * np.cumsum(f) / SR) + .25 * np.sin(4 * np.pi * np.cumsum(f) / SR)) * np.sin(np.pi * t / .75) ** 1.3 * (.65 + .35 * np.sin(2 * np.pi * 26 * t)); return fil(np.stack([y, y], 1) * .08, 150, 1500)
        if k == 'aleteo': a = e.get('a', .4); return s.real('birds_2', a, a + e.get('dur', 1.0), lo=250, ent=.03, sal=.3)
        if k == 'carrera': o = [.1, .55, 1.2, 1.85][int(r.integers(4))]; return s.real('footsteps_running_1', o - .02, o + .2, tono=.94 + .12 * r.random(), lo=90)
        if k == 'paso': o = [.55, 1.15, 1.7, 2.3, 2.85][int(r.integers(5))]; return s.real('footsteps_wood', o - .03, o + .28, tono=1.12 + .14 * r.random(), lo=110, hi=6000)
        if k == 'puerta': return s.real('door_slam_2', .7, 1.7)
        if k == 'ventana_golpe': return s.real('door_slam_3', 2.75, 4.2, tono=1.15)
        if k == 'ventana_tiembla': return np.concatenate([s.S.golpe('madera', .5 + .3 * r.random(), j)[:int(.09 * SR)] * (1 - .2 * j) for j in range(4)]) * .6
        if k == 'ventana_cierra': return s.real('door_slam_1', 5.0, 6.0, tono=1.1) * .9
        if k == 'metal': return fil(s.real('impact_3', .02, .5, tono=1.5 + .5 * r.random()), 500)
        if k == 'herramienta': return np.concatenate([s.real('keys_2', 3.35 + .02 * j, 3.45 + .02 * j, tono=1.2) * .7 for j in range(5)])
        if k == 'teclado': a = e.get('a', .1); return s.real('typing_keyboard_2', a, a + D, lo=180)
        if k == 'tictac': a = [.22, 1.22, 2.22][int(e.get('i', 0)) % 3]; return s.real('ticking_2', a, a + .35, tono=1 if int(e.get('i', 0)) % 2 else .9)
        if k == 'microfono': n = int(.5 * SR); t = np.arange(n) / SR; y = np.sin(2 * np.pi * 95 * t) * np.exp(-t * 22) * .5 + np.sin(2 * np.pi * 2350 * t) * np.exp(-((t - .25) / .12) ** 2) * .012; return orilla(np.stack([y, y], 1))
        if k == 'papel': return s.real(['paper_2', 'paper_3'][int(r.integers(2))], 0, None, tono=.85 + .35 * r.random(), lo=500)
        if k == 'papel_arruga': return s.real('paper_1', .4, .4 + min(D, 2.2), lo=400)
        if k == 'perro': a = e.get('a', .28); return s.real('dog_1', a, a + e.get('dur', 1.1))
        if k == 'perro_lejos': return s.lejos(s.real('dog_bark', .15, 1.5), 2.4) * 2
        if k == 'gallina': return s.real('chicken_2', .1, 1.5)
        if k == 'latido': x = s.real('heartbeat', .02, .8, hi=320); return (x + .7 * fil(np.tanh(x * 9) / 5, 110, 500)) * .6
        if k == 'rele': return s.real('mouse_click_3', .1, .3, tono=.6)
        if k == 'boton': return np.concatenate([s.real('mouse_click_3', .1, .24, tono=.5), np.zeros((300, 2))]) + 0
        if k == 'agarre': n = int(.35 * SR); t = np.arange(n) / SR; y = fil(ruido(r, .35)[:n], 250, 3200) * (np.exp(-t * 26) * .10)[:, None] + (np.sin(2 * np.pi * np.cumsum(np.linspace(150, 70, n)) / SR) * np.exp(-t * 16) * .22)[:, None]; return orilla(y, .002)
        if k == 'palmada': n = int(.22 * SR); t = np.arange(n) / SR; return orilla(fil(ruido(r, .22)[:n], 700, 5200) * ((np.exp(-t * 60) + .35 * np.exp(-t * 18)) * .13)[:, None], .001, .05)
        if k == 'aire': return s.real('whoosh_1', 0, None, tono=.9 + .3 * r.random(), hi=5200)
        if k == 'aire_hondo': return s.real('whoosh_deep', .1, 2.6)
        if k == 'apaga': n = int(1.6 * SR); t = np.arange(n) / SR; y = np.sin(2 * np.pi * np.cumsum(70 + 180 * np.exp(-t * 4)) / SR) * np.exp(-t * 2.2) * .22; return orilla(np.stack([y, y], 1), .01, .3)
        if k == 'enciende': n = int(.5 * SR); t = np.arange(n) / SR; y = (np.sin(2 * np.pi * 880 * t) * (t < .09) + np.sin(2 * np.pi * 1320 * t) * ((t >= .11) & (t < .24))) * .05; return orilla(fil(np.stack([y, y], 1), None, 5000), .004, .1)
        # mar y tormenta
        if k == 'trueno': c = int(e.get('i', 0)) % 2; x = s.real('thunder_2', 1.5, 7.6, tono=.95 + .12 * r.random(), lo=45, sal=2.2) if c else s.real('thunder', 1.3, 6.6, tono=.9 + .15 * r.random(), lo=45, sal=2.); return s.lejos(x, e.get('d', 1)) * 1.6
        if k == 'ola': n = int(2.4 * SR); t = np.arange(n) / SR; g = np.where(t < .55, (t / .55) ** 2.2, np.exp(-(t - .55) * 2.1)); y = fil(ruido(r, 2.4)[:n], 110, 2300) * (g * .12)[:, None] + fil(ruido(r, 2.4)[:n], 45, 200) * (g * .25)[:, None]; pon(y, s.real('water_splash_1', 1.0, 2.6, tono=.8 + .2 * r.random(), lo=200, sal=.6), .46, .8, float(r.uniform(-.4, .4))); return orilla(y, .05, .5)
        if k == 'motor_barco': n = int(D * SR); t = np.arange(n) / SR; x = s.largo('car_engine_2', D + .3, 1.5, 9, tono=.46, hi=1300)[:n] + .5 * s.largo('car_engine_3', D + .3, 2.5, 7, tono=.4, hi=700)[:n]; return orilla(x * (.72 + .28 * np.sin(2 * np.pi * 6.4 * t) ** 3)[:, None] * np.linspace(.8, 1.15, n)[:, None], .25, .45)
        if k == 'sirena':   # sirena comunitaria: sube, sostiene y baja; dos bocinas con eco de montaña
            n = int(D * SR); t = np.arange(n) / SR; sube = np.clip(t / 1.3, 0, 1); baja = np.clip((D - t) / 1.6, 0, 1); f = 180 + 440 * (sube ** .7) * (.55 + .45 * baja) + 6 * np.sin(2 * np.pi * 5.5 * t); ph = 2 * np.pi * np.cumsum(f) / SR; y = sum(np.sin(h * ph) / h ** 1.1 for h in (1, 2, 3, 4, 5, 6)); g = np.clip(t / .25, 0, 1) * baja; y = y * g * .05; e = np.zeros_like(y); d = int(.42 * SR); e[d:] += .35 * y[:-d]; d2 = int(.9 * SR); e[d2:] += .18 * y[:-d2]; return s.lejos(fil(np.stack([y + e, np.roll(y, 220) + e], 1), 120, 5200), 1.4) * 1.6
        if k == 'bocina_barco': n = int(D * SR); t = np.arange(n) / SR; y = sum(a * np.sin(2 * np.pi * f * h * t + h) / h ** .8 for f, a in ((98, 1), (123.5, .8)) for h in (1, 2, 3, 4, 5)); g = np.clip(t / .18, 0, 1) * np.clip((D - t) / .5, 0, 1); return s.lejos(fil(np.stack([y, np.roll(y, 300)], 1) * g[:, None] * .04, 70, 1500), 1.5) * 1.8
        if k == 'radar': n = int(.9 * SR); t = np.arange(n) / SR; y = np.sin(2 * np.pi * (1046 * t - 30 * t * t)) * np.exp(-t * 6.5) * np.clip(t / .006, 0, 1) * .05; return orilla(np.stack([y, np.roll(y, 500) * .8], 1), .004, .2)
        if k == 'crujido': a = e.get('a', .05); return s.real('door_creak', a, a + D, tono=.42, hi=1500, ent=.1, sal=.3)
        if k == 'bengala': return s.lejos(s.real('fire_1', .1, 3.2, tono=1.25, lo=160, ent=.02, sal=1.), 1.2) * 1.6
        if k == 'rafaga': return s.real('wind', 1.2, 4.6, tono=1. + .2 * r.random(), ent=.3, sal=.8)
        if k == 'cable': x = fil(s.real('impact_3', .02, 1.2, tono=.62), 120) ; y = np.zeros((int(1.5 * SR), 2)); pon(y, x, 0, 1); pon(y, s.real('door_creak', .1, .9, tono=.6, hi=2200, sal=.3), .12, .5); return orilla(y, .003, .3)
        # nieve, avión y laboratorio
        if k == 'nieve': o = [.2, 1.18, 1.98, 2.72, 3.5, 4.2, 4.95][int(r.integers(7))]; return s.real('footsteps_gravel', o, o + .36, tono=.82 + .12 * r.random(), lo=150, hi=5200)
        if k == 'helices': n = int(D * SR); t = np.arange(n) / SR; x = s.largo('airplane_2', D + .3, 2.6, 7.2, hi=1800)[:n]; return orilla(x * (.7 + .3 * np.sin(2 * np.pi * 19 * t))[:, None], .4, .6)
        if k == 'avion_pasa': return s.real('airplane_2', .8, .8 + min(8.6, e.get('dur', 8.6)), ent=.6, sal=min(1.5, e.get('dur', 8.6) * .3))
        if k == 'puerta_acero': y = np.zeros((int(2.6 * SR), 2)); pon(y, s.real('impact_2', 0, 1.2, tono=.9, sal=.5), 0, .8); pon(y, fil(s.real('impact_3', .02, 1.4, tono=.7), 90), 0, .6); pon(y, s.real('door_creak', .05, 2., tono=.36, hi=1100, ent=.2, sal=.5), .25, .5); return orilla(y, .003, .4)
        if k == 'aire_frio': n = int(2.2 * SR); t = np.arange(n) / SR; return orilla(fil(ruido(r, 2.2)[:n], 700, 6200) * ((1 - np.exp(-t * 14)) * np.exp(-t * 1.7) * .05)[:, None], .02, .5)
        if k == 'lapiz':
            y = np.zeros((int((D + .3) * SR), 2)); u = 0.
            while u < D: m = int((.07 + .09 * r.random()) * SR); pon(y, fil(ruido(r, m / SR + .01)[:m], 1700, 6500) * np.sin(np.linspace(0, np.pi, m))[:, None] ** .6 * .05, u, .6 + .4 * r.random()); u += m / SR + .03 + .07 * r.random()
            return y
        if k == 'resbala': n = int(D * SR); t = np.arange(n) / SR; return orilla(fil(ruido(r, D)[:n], 450, 3600) * (np.sin(np.pi * np.clip(t / D, 0, 1) ** .7) * .07 * (.75 + .25 * np.sin(2 * np.pi * 23 * t)))[:, None], .03, .2)
        if k == 'hz':   # nota pura de frecuencia exacta: f en hercios. Por encima de 20.000 Hz no suena nada
            n = int(D * SR); t = np.arange(n) / SR; f = float(e.get('f', 440)); arm = [(1, 1.), (2, .28), (3, .12), (4, .05)] if f < 1500 else [(1, 1.)]
            y = sum(a * np.sin(2 * np.pi * f * h * t) for h, a in arm if f * h < 19000) if f < 19000 else np.zeros(n)
            y = y * np.minimum(1, t / .012) * np.exp(-t * e.get('cae', 2.2)) * .16 * (1 if f > 90 else 1.7) / (1 + max(0, f - 2500) / 2600); return orilla(np.stack([y, y], 1), .01, .12)
        if k == 'caja': return s.real('door_slam_2', .72, 1.3, tono=1.35, lo=120)
        if k == 'riego': return s.real('pouring_1', .1, min(2.7, .1 + D), tono=1.1, lo=350, ent=.15, sal=.5)
        # ---- tren eléctrico (Reto 9): el banco no trae trenes reales, se sintetizan con la física del sonido ----
        if k == 'tren':   # rodar: zumbido del motor que sube con la velocidad, golpes de las juntas de riel (cada 18 m) y retumbo; v0 → v1 km/h en dur s
            d = e.get('dur', 3.); n = int(d * SR); t = np.arange(n) / SR; v = np.interp(t, [0, d], [e.get('v0', 60), e.get('v1', 60)]) / 3.6; f = 90 + 11 * v; ph = 2 * np.pi * np.cumsum(f) / SR
            mo = (np.sin(ph) * .5 + np.sin(2 * ph + .3) * .3 + np.sin(3.02 * ph) * .14 + np.sin(5.1 * ph) * .05) * (.008 + .0022 * v); ru = fil(ruido(r, d)[:n], 30, 240)[:, 0] * (.02 + .006 * v)
            cl_ = np.zeros(n); x = 0.; kk = 0
            for i in range(1, n):
                x += v[i] / SR
                if x >= 18 and v[i] > .5:
                    x -= 18
                    for dt in (0, 2.5 / max(v[i], 1), 15. / max(v[i], 1), 17.5 / max(v[i], 1)):
                        j = i + int(dt * SR)
                        if j < n - 2000: cl_[j:j + 2000] += np.exp(-np.arange(2000) / 180) * np.sin(np.arange(2000) * (2 * np.pi * (140 + 40 * r.random()) / SR)) * (.05 + .004 * v[i])
            y = mo + ru + fil(np.stack([cl_, cl_], 1), 60, 3000)[:, 0]; return orilla(np.stack([y, np.roll(y, 40)], 1), .3, .5)
        if k == 'chirrido':   # chirrido de frenos: parciales agudos que tiemblan, con ruido de roce
            d = e.get('dur', 2.); n = int(d * SR); t = np.arange(n) / SR; y = np.zeros(n)
            for f0, a in ((2650, .5), (3310, .35), (4120, .2), (5530, .1)): y += a * np.sin(2 * np.pi * np.cumsum(f0 * (1 + .006 * np.sin(2 * np.pi * (5 + 3 * r.random()) * t) + .003 * np.sin(2 * np.pi * 13 * t))) / SR) * (.6 + .4 * np.sin(2 * np.pi * (2.3 + r.random()) * t + a * 7)) ** 2
            y = y * .022 + fil(ruido(r, d)[:n], 1800, 7000)[:, 0] * .012; g = np.minimum(1, t / .25) * np.minimum(1, (d - t) / .5); y *= g; return np.stack([y, np.roll(y, 70)], 1)
        if k == 'chispa':   # arco del pantógrafo: chasquidos eléctricos y zumbido
            d = e.get('dur', .5); n = int(d * SR); t = np.arange(n) / SR; c = (r.random(n) > .9965) * r.normal(0, 1, n); y = fil(np.stack([c, c], 1), 1500, 9000)[:, 0] * .5 + np.sign(np.sin(2 * np.pi * 120 * t)) * .01 * np.exp(-t * 3); y *= np.exp(-t * 2.5); return orilla(np.stack([y, np.roll(y, 25)], 1), .002, .08)
        if k == 'zumbido':   # el tren se enciende: transformador que despierta
            d = e.get('dur', 1.6); n = int(d * SR); t = np.arange(n) / SR; a = np.minimum(1, t / .7); y = (np.sin(2 * np.pi * 100 * t) * .6 + np.sin(2 * np.pi * 200 * t) * .3 + np.sin(2 * np.pi * 300 * t) * .12) * .02 * a * (1 + .1 * np.sin(2 * np.pi * 3 * t)); y += fil(ruido(r, d)[:n], 3000, 9000)[:, 0] * .002 * a; return orilla(np.stack([y, y], 1), .01, .3)
        if k == 'desliza':   # algo metálico que resbala por la consola, con golpecitos
            d = e.get('dur', 1.2); n = int(d * SR); t = np.arange(n) / SR; y = fil(ruido(r, d)[:n], 700, 3200)[:, 0] * .03 * (.7 + .3 * np.sin(2 * np.pi * 23 * t)); for_ = [int(q * SR) for q in np.sort(r.random(5)) * d]
            for j in for_: y[j:j + 900] += np.exp(-np.arange(min(900, n - j)) / 120) * np.sin(np.arange(min(900, n - j)) * 2 * np.pi * 900 / SR) * .05
            return orilla(np.stack([y, np.roll(y, 30)], 1), .02, .15)
        if k == 'cinta':   # cinta adhesiva que se despega o se pega
            d = .32; n = int(d * SR); t = np.arange(n) / SR; y = fil(ruido(r, d)[:n], 1200, 6000)[:, 0] * (np.abs(np.sin(2 * np.pi * 61 * t)) ** 3) * .08 * np.minimum(1, (d - t) / .1); return orilla(np.stack([y, y], 1), .005, .05)
        # ---- silos y aguacero (Reto 9, video 10): sintetizados ----
        if k == 'grano':   # maíz que cae por el tubo al silo: granizo seco de granos sobre metal
            d = e.get('dur', 2.); n = int(d * SR); t = np.arange(n) / SR; c = (r.random(n) > .985) * r.normal(0, 1, n) * (.5 + r.random(n)); y = fil(np.stack([c, np.roll(c, 23)], 1), 1800, 9000) * .25 + fil(ruido(r, d)[:n], 2500, 9000) * .012; g = np.minimum(1, t / .2) * np.minimum(1, (d - t) / .4); return y * g[:, None]
        if k == 'motor':   # motor pequeño del sinfín: zumbido grave con armónicos y traqueteo
            d = e.get('dur', 3.); n = int(d * SR); t = np.arange(n) / SR; f = 29 * (1 + .04 * np.minimum(1, t / .6)); ph = 2 * np.pi * np.cumsum(f) / SR; y = (np.sin(ph) * .5 + np.sin(2 * ph) * .35 + np.sin(3 * ph + .4) * .2 + np.sin(6 * ph) * .06) * .03 + fil(ruido(r, d)[:n], 80, 900)[:, 0] * .01 * (1 + np.sin(ph * 2)); g = np.minimum(1, t / .3) * np.minimum(1, (d - t) / .4); y = y * g; return np.stack([y, np.roll(y, 50)], 1)
        if k == 'gota':   # una gota gorda que pega en el sombrero
            n = int(.25 * SR); t = np.arange(n) / SR; y = np.sin(2 * np.pi * np.cumsum(1400 * np.exp(-t * 18) + 500) / SR) * np.exp(-t * 30) * .25 + fil(ruido(r, .25)[:n], 2000, 8000)[:, 0] * np.exp(-t * 80) * .1; return orilla(np.stack([y, y], 1), .001, .05)
        if k in s.S.I['fx']: return s.real(k, e.get('a', 0), e.get('b'), tono=e.get('tono', 1))
        raise SystemExit('efectos: no existe el sonido ' + k)
class Matematica:
    """sonidos afinados con la música"""
    def __init__(s, M): s.M, s.S = M, M.S
    def esc(s, t, lo, hi): A = s.M.en(t); e = ESC['M' if A[5] == 'M' else 'm']; return [m for m in range(lo, hi + 1) if (m - s.M.ton) % 12 in e]
    def toca(s, D, e):
        t, k, v = e['t'], e['k'], e.get('v', 1); A = s.M.en(t); n = lambda ins, m, d=.4, u=.55, dt=0., g=.4, p=0., rel=.7: pon(D, s.S.nota(ins, m, d, u, 0, rel, False), t + dt, g * v, p); ac = lambda lo, hi: sorted({c + 12 * o for c in A[4] for o in range(2, 9) if lo <= c + 12 * o <= hi}); P = s.esc(t, 58, 98)
        if k == 'dato': n('arpa', ac(60, 76)[0], g=.45); n('arpa', ac(66, 84)[-1], dt=.07, g=.35)
        elif k == 'valor':   # más alto suena el número mayor
            u = (e['x'] - e['lo']) / (e['hi'] - e['lo']); Z = s.esc(t, 60, 88); m = Z[int(round(np.clip(u, 0, 1) * (len(Z) - 1)))]; n('vibrafono', m, .8, .6, g=.5, rel=1.2); n('marimba', m, .3, .5, g=.35)
        elif k == 'cuenta':   # n objetos: n notas que suben
            for j in range(e['n']): n('marimba', P[min(len(P) - 1, int(j * e.get('sube', .6)))], .12, .4, j * e.get('paso', .035), .24, -.5 + j / e['n'], .2)
        elif k == 'opera': pon(D, s.S.golpe('madera', .5, 1), t, .35 * v); n('violines_pizz', ac(60, 72)[0], .2, .5, g=.36); n('violines_pizz', ac(64, 79)[-1], .2, .5, .13, .36)
        elif k == 'parcial': n('vibrafono', ac(62, 74)[-1], .7, .55, g=.45, rel=1.); n('vibrafono', ac(70, 86)[-1], .7, .55, .09, .4, rel=1.)
        elif k == 'suma': [n('arpa', m, .5, .55, j * .07, .42, -.3 + .15 * j, 1.) for j, m in enumerate(ac(60, 84)[:5])]
        elif k == 'resultado': [n('arpa', m, .8, .6, j * .05, .4, -.4 + .2 * j, 1.4) for j, m in enumerate(ac(58, 82)[:6])]; n('vibrafono', ac(72, 86)[-1], 1.2, .6, .28, .5, rel=1.6); n('campanitas', ac(84, 98)[0], 1., .5, .3, .5, .2, 1.4)
        elif k == 'opcion': pon(D, s.S.golpe('madera', .5, 2 + e.get('i', 0)), t, .4 * v); n('violines_pizz', P[2 + 2 * e.get('i', 0)], .25, .55, g=.42)
        elif k == 'error': b = A[3] + 12; n('chelos_pizz', b + 6, .2, .6, g=.5); n('chelos_pizz', b + 1, .3, .6, .13, .55); n('clarinete', b + 13 if b + 13 > 50 else 52, .3, .4, .13, .2)
        elif k == 'descarta': n('violines_pizz', P[6], .15, .5, g=.36); n('violines_pizz', P[3], .15, .5, .11, .36); n('chelos_pizz', A[3] + 12, .3, .5, .22, .4)
        elif k == 'acierto': g = s.M.g[:4]; E = ESC['M']; Z = [s.M.ton + 12 + E[x % 5] + 12 * (x // 5) for x in (*g[:3], 5)]; [n('vibrafono', m + 12 * (m < 65), .6, .65, j * .12, .5, 0, 1.2) for j, m in enumerate(Z)]; n('campanitas', max(80, Z[-1] + 12), 1.2, .6, .36, .7, .2, 1.6); [n('arpa', m, .8, .6, .36 + j * .03, .35, rel=1.4) for j, m in enumerate(ac(58, 80)[:5])]
        elif k == 'onda':   # la altura de la onda es el volumen del sonido
            d = e.get('dur', 1.6); N = int(d * SR); x = np.arange(N) / SR; a = e['alto']; y = np.sin(2 * np.pi * (s.f(A[3] + 24)) * x) * (.5 + .5 * np.sin(2 * np.pi * e.get('vel', 2.2) * x - 1.57)) * a * .10; y += .3 * np.sin(2 * np.pi * s.f(A[3] + 36) * x) * a * .05; pon(D, orilla(np.stack([y, y], 1), .1, .3), t, v)
        elif k == 'salta': [n('marimba', P[(3 + 5 * j) % 11], .15, .55, j * e.get('paso', .13), .4, -.6 + 1.2 * j / max(1, e['n'] - 1), .25) for j in range(e['n'])]
        elif k == 'luces': [n('campanitas', max(79, P[(j * 3) % len(P)]), .5, .35, j * e.get('paso', .06), .3, -.6 + 1.2 * ((j * 7) % 10) / 10, .9) for j in range(e['n'])]
        elif k == 'aparece': pon(D, s.M.fx.real('paper_2', 0, None, tono=1.25, lo=900), t, .16 * v)
        elif k == 'invita': n('kalimba', ac(62, 82)[-2], .5, .5, g=.45); n('kalimba', ac(62, 82)[-1], .5, .5, .1, .45)
        else: raise SystemExit('matemática: no existe ' + k)
    f = staticmethod(lambda m: 440 * 2 ** ((m - 69) / 12))
