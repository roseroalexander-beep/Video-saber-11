import sys, json; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
A = json.load(open('videos/06/al.json')); S = [x['t0'] for x in A['sents']]; W = A['words']
def pal(p, desde=0):
    import unicodedata, re
    n = lambda w: re.sub(r'[^a-zñ0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
    for w in W:
        if n(w[0]).startswith(p) and w[1] >= desde - .05: return w[1]
    return desde
H = Hoja('videos/06', 160.6, 'El último papel', 'laboratorio', 1606)
T = lambda i: S[i]
H.esc([(0, 'intriga', .42), (5.0, 'misterio', .34), (T(2), 'triunfo', .38), (T(4), 'trabajo', .38), (T(7), 'humor', .42), (T(9), 'duda', .38), (T(18), 'duda', .0, dict(capas=[])),
       (T(19), 'razona', .42), (T(23), 'descubre', .45), (T(28), 'descubre', .42), (T(31), 'calma', .38), (T(34), 'humor', .48), (T(37), 'tension', .42), (T(38), 'triunfo', .52),
       (T(40), 'humor', .45), (T(41), 'razona', .42), (T(48), 'cierre', .5)])
H.acentos([(5.0, 'cortina', .4), (T(27), 'brillo', .5), (T(30) + 2, 'sube', .45), (T(36), 'sube_golpe', .45), (T(37) + 3.4, 'brillo', .6), (T(41) + .6, 'brillo', .55)])
H.vacio(T(18), T(18) + 1.5, .2); H.vacio(T(37) + 2.8, T(37) + 3.4, .1)
for a, b, k, v in [(0, T(4), 'mar_calma', .24), (T(4), T(31), 'ciudad', .16), (T(31), T(34), 'mar_calma', .24), (T(34), T(41), 'ciudad', .16), (T(41), 160.6, 'mar_calma', .24)]: H.amb(a, b, k, v)
H.cortes([T(2), T(3), T(4), T(6), T(7), T(10), 43.3, T(14), T(16), T(19), T(23), T(25), T(27), T(28), T(31), T(34), T(36), T(37), T(38), T(40), T(41), T(44), T(46), T(48)], .14)
for k in range(5): H.pel(T(4) + 1.2 + k * .5, 'papel', .3, -.2 + k * .1)
for k, tk in enumerate([25.7, 26.9, 28.1, 29.3, 31.6]): H.pel(tk, 'papel', .25, -.4 + k * .2)
H.pel(T(8), 'palmada', .3, 0)
for k in range(4): H.pel(pal(['cuatro', 'tres', 'dos', 'un'][k], T(26) - .2), 'papel', .3, -.3 + k * .2)

H.pel(T(35) + .3, 'agarre', .3, -.2); H.pel(T(36) + .2, 'pito', .3, .2)
for k in range(5): H.pel(T(37) + .4 + k * .2, 'papel', .3, -.4 + k * .2)
H.pel(T(37) + 3.4, 'campana', .4, .3)
for k in range(10): H.pel(T(37) + 3.6 + k * .2, 'palmada', .2, -.5 + k * .1)
H.pel(T(41) + .4, 'bocina_barco', .35, 0); H.pel(T(41) + 1.5, 'motor_barco', .25, 0)
for k in range(12): H.pel(T(41) + .8 + k * .25, 'palmada', .18, -.5 + k * .08)
H.mat(5.4, 'aparece', .6)
for k in range(5): H.mat(5.8 + k * .5, 'dato', .35)
H.mat(T(9), 'aparece'); H.opc([T(10), T(12), T(14), T(16)])
H.mat(T(19), 'aparece'); H.mat(pal('uno', T(22)), 'cuenta', .6, n=5)
H.mat(T(23), 'aparece')
for k in range(4): H.mat(pal(['cuatro', 'tres', 'dos', 'un'][k], T(26) - .1 + k * .3), 'parcial', .45)
H.mat(T(27) - .2, 'opera', .6); H.mat(T(27) + .3, 'resultado', .8)
H.mat(T(28), 'aparece'); H.mat(pal('quinto', T(30)), 'dato'); H.mat(T(30) + 2, 'acierto', .6)
H.mat(T(35) + .3, 'aparece', .5); H.mat(T(36) + .2, 'error', .6); H.mat(pal('uno', T(39)), 'resultado', .6)
H.mat(T(41) + .6, 'acierto', 1); H.mat(T(42), 'error'); H.mat(T(43), 'descarta'); H.mat(T(44), 'error'); H.mat(T(45), 'descarta'); H.mat(T(46), 'error'); H.mat(T(47), 'descarta')
H.mat(T(48), 'invita', .6)
H.guarda()
