#!/usr/bin/env python3
"""mezcla.py DIR voz.wav [--salida mix.wav] · Banda sonora completa de un video, con la voz siempre por encima.
   DIR/sonido.json = la hoja de sonido: música (escenas y emociones), ambientes, sucesos de la película y sonidos de la matemática.
   La música baja sola cuando habla el narrador, se le abre un hueco en la zona de las palabras (700–4500 Hz) y un vigilante revisa cada décima de segundo."""
import sys, os, json, subprocess
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scipy.signal import butter, sosfiltfilt, sosfilt, lfilter
from musica import SR, Musica, pon, eco, sala
from efectos import Efectos, Matematica, fil, orilla
K1 = ([1.5308412300498355, -2.6509799951547297, 1.1690790799215869], [1., -1.6636551132560204, .7125954280732254]); K2 = ([1., -2., 1.], [1., -1.9891696736297957, .9891990357870394])
def kpond(x): return lfilter(*K2, lfilter(*K1, x, axis=0), axis=0)
def lufs(x, msk=None):
    """sonoridad con la norma ITU-R BS.1770 (bloques de 0,4 s)"""
    y = kpond(x); n = int(.4 * SR); h = n // 4; c = np.cumsum(np.vstack([[0, 0], y ** 2]), 0); e = (c[n::h] - c[:-n:h]).sum(1) / n
    if msk is not None: e = e[[msk[i * h:i * h + n].mean() > .6 for i in range(len(e))]]
    e = e[e > 10 ** (-7 + .0691)]; e = e[e > e.mean() * .1] if len(e) else e; return -.691 + 10 * np.log10(e.mean()) if len(e) else -99.
def suave(g, a, b):
    """sube rápido (a) y suelta lento (b), por bloques de 5 ms"""
    y = np.empty_like(g); v = g[0]; ka, kb = np.exp(-.005 / a), np.exp(-.005 / b)
    for i, x in enumerate(g): k = ka if x < v else kb; v = k * v + (1 - k) * x; y[i] = v
    return y
db = lambda x: 10 ** (x / 20)
NIV = dict(voz=-16., cuerdas=-30., pulso=-30., ritmo=-32., melodia=-28., ambiente=-34., pelicula=-29., mate=-28.); MUS = ('cuerdas', 'pulso', 'ritmo', 'melodia')   # niveles de partida en LUFS, sin voz encima
BAJA = dict(cuerdas=-10., pulso=-10., ritmo=-10., melodia=-14., ambiente=-7., pelicula=-5., mate=-5.)                 # cuánto baja cada capa mientras se habla
def main():
    d, voz = sys.argv[1], sys.argv[2]; sal = sys.argv[sys.argv.index('--salida') + 1] if '--salida' in sys.argv else d + '/mix.wav'; H = json.load(open(d + '/sonido.json')); DUR = H['dur']; N = int(DUR * SR)
    v = np.zeros(10, np.float32) if voz == '-' else np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(H.get('off', 0)), '-i', voz, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32); V = np.zeros((N, 2)); V[:min(N, len(v))] = v[:N, None]; V = fil(V, 65)
    # cuándo habla de verdad (de la propia voz)
    b = int(.005 * SR); e = np.sqrt(np.array([(V[i:i + b, 0] ** 2).mean() for i in range(0, N, b)])); ref = np.percentile(e[e > 1e-4], 92) if (e > 1e-4).any() else 9.; act = (e > ref * .045).astype(float); k = int(.075 / .005); act = np.convolve(act, np.ones(2 * k + 1), 'same') > 0; hab = np.repeat(act, b)[:N]; V *= db(NIV['voz'] - lufs(V, hab))
    seg = []; i = 0
    while i < len(act):
        if act[i]: j = i; i = next((q for q in range(i, len(act)) if not act[q]), len(act)); seg.append([j * .005, i * .005])
        else: i += 1
    act = act.copy(); [act.__setitem__(slice(int(round(a[1] / .005)), int(round(b_[0] / .005))), True) for a, b_ in zip(seg, seg[1:]) if b_[0] - a[1] < .42]   # las pausas muy cortas no mueven la música
    M = Musica(H['musica'], DUR, seg); M.fx = F = Efectos(M.S, M.sem); X = Matematica(M); C = {k: x[:N] for k, x in M.mezcla().items()}; amb, pel, mat = (np.zeros((N, 2)) for _ in range(3)); bar = np.zeros((N, 2))
    for a in H.get('ambientes', []): pon(amb, F.ambiente(a['k'], a['b'] - a['a'] + .5), a['a'] - .25, a.get('v', 1))
    for q in H.get('pelicula', []): pon(pel, F.suceso(q), q['t'], q.get('v', 1), q.get('pan', 0))
    for q in H.get('mate', []): X.toca(mat, q)
    for q in H.get('parlante', []):   # música que sale de un aparato dentro de la historia
        z = Musica(dict(escenas=[dict(a=0, b=q['b'] - q['a'], emocion='triunfo', fuerza=.8, sin_melodia=True)], semilla=M.sem + 7, tono=M.ton), q['b'] - q['a'] + .5); y = sum(z.D.values())[:int((q['b'] - q['a']) * SR)]; pon(pel, orilla(np.tanh(fil(y, 350, 3200, 3) * 3) * .10, .15, .3), q['a'], q.get('v', 1), q.get('pan', -.3))
    sc = eco(.9, 3, 5200); C['pelicula'] = sala(pel, sc, .16); C['mate'] = sala(mat, eco(1.7, 8, 6500), .4); C['ambiente'] = amb
    for k in C: l = lufs(C[k]); C[k] = C[k] * db(min(30, NIV[k] + H.get('niveles', {}).get(k, 0) - l)) if l > -90 else C[k]
    # cada escena suena con la fuerza que pide su emoción, sin escenas perdidas ni escenas que griten
    G1 = np.ones(N // 441 + 1); tot = sum(C[k] for k in MUS)
    for q in H['musica']['escenas']: i, j = int(q['a'] * SR), min(N, int(q['b'] * SR)); z = tot[i:j] if j - i > SR else tot[max(0, i - SR // 2):j + SR // 2]; G1[i // 441:j // 441 + 1] = db(np.clip(H.get('musica_lufs', -22.5) + 9 * (q.get('fuerza', .6) - .6) - lufs(z), -14, 14))
    G1 = np.convolve(np.pad(G1, 15, 'edge'), np.ones(31) / 31, 'same')[15:-15]; G1 = np.interp(np.arange(N), np.arange(len(G1)) * 441, G1)[:, None]
    for k in MUS: C[k] = C[k] * G1
    for k in ('pulso', 'ritmo', 'pelicula'): g0 = fil(C[k], None, 170); C[k] = C[k] + .5 * fil(np.tanh(g0 * 14) / 14, 190, 800)   # los graves también se oyen en el parlante del celular
    for a, b1, g in H.get('vacios', []):   # el mundo se detiene: música y ambiente se apagan
        e1 = np.ones(N); i, j = int(a * SR), int(b1 * SR); r = int(.12 * SR); e1[i:j] = g; e1[max(0, i - r):i] = np.linspace(1, g, min(r, i)); e1[j:j + r] = np.linspace(g, 1, len(e1[j:j + r]))
        for k in ('cuerdas', 'pulso', 'ritmo', 'melodia', 'ambiente'): C[k] = C[k] * e1[:, None]
    # la voz manda: bajada con anticipo y hueco en la zona de las palabras
    an = np.concatenate([act[int(.12 / .005):], np.zeros(int(.12 / .005), bool)]) | act; banda = butter(2, [700, 4500], 'band', fs=SR, output='sos')
    for k in C: g = suave(np.where(an, db(BAJA[k]), 1.), .05, .24); G = np.interp(np.arange(N), np.arange(len(g)) * b, g); y = C[k]; m = sosfiltfilt(banda, y, axis=0); h = 1 - G if k in ('cuerdas', 'pulso', 'melodia') else (1 - G) * .5; C[k] = (y - m * (h * .62)[:, None]) * G[:, None]
    # vigilante: en la zona de las palabras el fondo queda siempre por debajo del margen
    P = lambda x: np.convolve((sosfilt(banda, x, axis=0) ** 2).sum(1), np.ones(int(.12 * SR)) / (.12 * SR), 'same')[::b]; pv = P(V); fon = sum(C.values()); marg = H.get('margen', 16.); r = 10 * np.log10((pv + 1e-9) / (P(fon) + 1e-9)); falta = np.where(act[:len(r)] & (pv > np.percentile(pv, 45)), np.clip(marg - r, 0, 18), 0); g = suave(db(-falta), .03, .25); G = np.interp(np.arange(N), np.arange(len(g)) * b, g)[:, None]; fon = fon * G
    Y = V + fon; l = lufs(Y); Y *= db(H.get('lufs', -15.) - l); os_ = np.abs(Y).max(1); lim = db(-1.6); g = np.minimum(1, lim / (os_ + 1e-9)); w = int(.004 * SR); gm = -np.array([np.max(-g[max(0, i - w):i + w]) for i in range(0, N, w)]) if os_.max() > lim else np.ones(N // w + 1); Y *= np.interp(np.arange(N), np.arange(len(gm)) * w, np.convolve(np.pad(gm, 4, 'edge'), np.ones(5) / 5, 'same')[4:-4])[:, None]; Y = np.clip(Y, -db(-1.2), db(-1.2)); Y[-int(.3 * SR):] *= np.linspace(1, 0, int(.3 * SR))[:, None]
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-ar', '48000', '-c:a', 'pcm_s16le', sal], input=Y.astype(np.float32).tobytes(), check=True)
    if '--capas' in sys.argv:
        for k in C: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', f'{d}/capa_{k}.wav'], input=(C[k] * G).astype(np.float32).tobytes(), check=True)
        np.save(d + '/fondo.npy', fon.astype(np.float16)); np.save(d + '/voz.npy', V[:, 0].astype(np.float16)); json.dump(dict(huecos=M.huecos, tono=M.ton, tema=M.g, ritmo=M.ri, acordes=[[a, b_, [int(x) for x in c], int(q)] for a, b_, c, q, *_ in M.acordes]), open(d + '/musica_hecha.json', 'w'))
    cal = np.repeat(~act, b)[:N]; print(f'mezcla lista · {DUR} s · total {lufs(Y):.1f} LUFS · voz {lufs(V, hab):.1f} · fondo mientras habla {lufs(fon, hab):.1f} ({lufs(V, hab) - lufs(fon, hab):.1f} LU por debajo) · fondo en los silencios {lufs(fon, cal):.1f} · pico {20 * np.log10(np.abs(Y).max()):.1f} dB'); rr = 10 * np.log10((pv + 1e-9) / (P(fon) + 1e-9))[act[:len(pv)] & (pv > np.percentile(pv, 45))]; len(rr) and print(f'zona de las palabras: la voz queda {np.median(rr):.0f} dB por encima (mínimo del 5 %: {np.percentile(rr, 5):.0f} dB)'); json.dump([dict(id=k, **{q: F.S.I['fx'][k][q] for q in ('titulo', 'autor', 'fuente', 'licencia')}) for k in sorted(F.usa)], open(d + '/sonidos_usados.json', 'w'), ensure_ascii=False, indent=1)
main()
