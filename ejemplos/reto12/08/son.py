import sys, json; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
A = json.load(open('videos/08/al.json')); S = [x['t0'] for x in A['sents']]; E = [x['t1'] for x in A['sents']]; W = A['words']
def pal(p, desde=0):
    import unicodedata, re
    n = lambda w: re.sub(r'[^a-zñ0-9θ]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
    for w in W:
        if n(w[0]).startswith(p) and w[1] >= desde - .05: return w[1]
    return desde
DUR = 155.9
H = Hoja('videos/08', DUR, '¿Coseno, seno… o lo que falta?', 'orquesta', 1808)
T = lambda i: S[i]
tTurno = T(31) - .1; tTurno1 = E[31] + .3
H.esc([(0, 'intriga', .42), (5.0, 'duda', .36), (T(2), 'descubre', .4), (T(4), 'trabajo', .38), (T(7), 'tension', .38), (T(9), 'duda', .38), (T(18), 'duda', .0, dict(capas=[])),
       (T(19), 'razona', .42), (T(28), 'descubre', .45), (T(30), 'triunfo', .42), (T(34), 'humor', .42), (T(36), 'tension', .45), (T(38), 'humor', .5), (T(41), 'triunfo', .5), (T(42), 'razona', .4), (T(48), 'cierre', .5)])
H.acentos([(5.0, 'cortina', .4), (T(29), 'brillo', .5), (T(33), 'golpe', .45), (T(37), 'golpe', .5), (T(38) + .1, 'sube_golpe', .5), (T(41), 'brillo', .6)])
H.vacio(T(18), T(18) + 1.5, .2)
for a, b, k, v in [(T(2), T(4), 'mar_calma', .22), (T(5), T(8), 'ciudad', .18), (T(9), T(14) - 1, 'mar_calma', .2), (T(19), T(30), 'mar_calma', .14), (tTurno, T(34), 'ciudad', .16),
                   (T(35), T(39), 'mar_calma', .2), (T(41), T(44) - .5, 'mar_calma', .22), (T(48), DUR, 'ciudad', .18)]: H.amb(a, b, k, v)
cortes = [T(2), T(3), T(4), T(5), T(7), T(8), T(9), T(14) - 1, T(19), T(22), T(24), T(26), T(28), tTurno, tTurno1, T(34), T(35), T(36), T(37), T(39), T(41), T(44) - .5, T(46), T(48)]
H.cortes(cortes, .14)
for c in cortes: H.pel(c + .05, 'papel', .16, -.3)   # el rasero tira cada cartel
# película
H.pel(T(2) + .4, 'birds_1', .25, -.3); H.pel(T(3) + .3, 'water_splash_1', .18, .5)
H.pel(T(4) + 2.0, 'agarre', .35, .2); H.pel(T(4) + 2.2, 'metal', .3, .2)
H.pel(T(6) + .2, 'enciende', .25, -.5)
H.pel(T(7) + .3, 'metal', .35, 0); H.pel(T(7) + .5, 'crujido', .3, -.2); H.pel(T(7) + 1.0, 'birds_1', .3, .3)
H.pel(T(8) + 3.0, 'gota', .2, -.3); H.pel(T(9) + .4, 'aire', .2, .2); H.pel(T(14) - .5, 'gota', .2, .3)
H.pel(T(19) + .3, 'metal', .3, 0); H.pel(T(19) + 2.5, 'crujido', .25, .2)
H.pel(T(22) + .4, 'birds_1', .25, -.2)
H.pel(tTurno + .3, 'metal', .3, 0); [H.pel(pal('cubre', T(31)) - .2 + k * .5, 'papel', .3, -.3 + k * .3) for k in range(3)]
H.pel(T(33), 'puerta', .45, 0); H.pel(T(33) + .3, 'enciende', .2, -.5)
H.pel(T(34) + .4, 'lapiz', .3, -.2); H.pel(T(34) + 1.0, 'lapiz', .3, -.2)
H.pel(T(36) + .2, 'aire', .35, 0); H.pel(T(36) + .9, 'aire', .35, .1)
H.pel(T(38) + .1, 'water_splash_1', .45, .4); [H.pel(T(38) + 1 + k * .55, 'pito', .45, .5) for k in range(3)]
H.pel(T(39) + .3, 'microfono', .35, .2)
H.pel(T(41) + .2, 'metal', .3, 0); H.pel(T(41) + 1.0, 'crujido', .25, 0); H.pel(T(41) + 2.5, 'birds_1', .3, -.3)
H.pel(T(44) + .3, 'palmada', .45, 0)
for k in range(3): H.pel(T(46) + .3 + k * .3, 'papel', .25, -.4 + k * .4)
# matemática
H.mat(5.3, 'aparece', .5); H.mat(6.3, 'error', .6)
H.mat(7.6, 'aparece', .5); H.mat(8.2, 'aparece', .4); H.mat(T(4) + .8, 'aparece', .4)
H.mat(T(5) + .1, 'aparece', .5); H.mat(pal('treinta', T(5)) - .2, 'dato')
H.mat(T(7) + .4, 'opera', .5); H.mat(pal('theta', T(7)) - .3, 'dato', .6)
H.mat(pal('separacion', T(8)) - .2, 'aparece')
H.mat(T(9) + .6, 'aparece'); H.opc([T(10), T(12), T(14), T(16)])
H.mat(T(19) + .5, 'aparece'); H.mat(T(20) + .3, 'aparece', .5); H.mat(T(21), 'dato'); H.mat(T(22) + 1, 'dato'); H.mat(T(23), 'parcial')
H.mat(T(25), 'opera'); H.mat(pal('sesenta', T(25)) - .2, 'parcial')
H.mat(T(27) + .3, 'dato'); H.mat(T(28) + .4, 'opera'); H.mat(T(29), 'resultado')
H.mat(tTurno1 + .1, 'parcial', .6); H.mat(T(32) + .4, 'opera', .6); H.mat(T(33), 'resultado', .6)
H.mat(T(34) + 1, 'error', .6); H.mat(T(35) + .5, 'dato'); H.mat(T(37), 'error'); H.mat(T(38) + .2, 'error', .7); H.mat(T(40) + .4, 'aparece')
H.mat(T(41) + .4, 'acierto'); H.mat(T(42), 'descarta'); H.mat(T(44), 'descarta'); H.mat(T(46), 'descarta')
H.mat(T(48), 'invita')
H.guarda()
