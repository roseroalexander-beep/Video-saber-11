"""hoja.py · arma sonido.json escribiendo poco (Reto 9).
   H = Hoja('videos/NN', dur, nombre, paleta, semilla); H.esc([(t, 'emocion', fuerza[, {capas, …}]), …]) (cada escena termina donde empieza la siguiente); H.amb(a, b, k, v); H.pel(t, k, v, pan=0, **q); H.pasos(t0, t1, cada, v); H.mat(t, k, v, **q); H.opc([t0…t3]); H.acentos([(t, tipo, f)…]); H.vacio(a, b, nivel); H.guarda()"""
import json
class Hoja:
    def __init__(s, d, dur, nombre, paleta='andina', semilla=1, **k): s.d = d; s.H = dict(dur=dur, off=0, musica=dict(nombre=nombre, semilla=semilla, paleta=paleta, escenas=[], acentos=[]), ambientes=[], pelicula=[], mate=[], vacios=[], **k)
    def esc(s, L): s.H['musica']['escenas'] = [dict(a=q[0], b=L[i + 1][0] if i + 1 < len(L) else s.H['dur'], emocion=q[1], fuerza=q[2], **(q[3] if len(q) > 3 else {})) for i, q in enumerate(L)]
    def acentos(s, L): s.H['musica']['acentos'] += [dict(t=t, tipo=k, fuerza=f) for t, k, f in L]
    def amb(s, a, b, k, v=1.): s.H['ambientes'].append(dict(a=a, b=b, k=k, v=v))
    def pel(s, t, k, v=.5, pan=0., **q): s.H['pelicula'].append(dict(t=round(t, 3), k=k, v=v, pan=pan, **q))
    def pasos(s, a, b, cada=.55, v=.3, k='paso', pan=0.):
        t = a; i = 0
        while t < b: s.pel(t, k, v * (1 if i % 2 else .85), pan); t += cada; i += 1
    def cortes(s, L, v=.2): [s.pel(t - .12, 'aire', v) for t in L]
    def mat(s, t, k, v=.8, **q): s.H['mate'].append(dict(t=round(t, 3), k=k, v=v, **q))
    def opc(s, L): [s.mat(t, 'opcion', .85, i=i) for i, t in enumerate(L)]
    def vacio(s, a, b, n): s.H['vacios'].append([a, b, n])
    def guarda(s):
        s.H['pelicula'].sort(key=lambda q: q['t']); s.H['mate'].sort(key=lambda q: q['t']); m = s.H['mate']
        for a, b in zip(m, m[1:]):
            if b['t'] - a['t'] < .22: print('mate muy juntos', a['t'], a['k'], b['t'], b['k'])
        json.dump(s.H, open(s.d + '/sonido.json', 'w'), ensure_ascii=False, indent=1); print(len(s.H['musica']['escenas']), 'escenas,', len(s.H['pelicula']), 'sucesos,', len(m), 'de matemática')
