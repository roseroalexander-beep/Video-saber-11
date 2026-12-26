import sys, json; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
A = json.load(open('videos/09/al.json')); S = [x['t0'] for x in A['sents']]; E = [x['t1'] for x in A['sents']]; W = A['words']
def pal(p, desde=0):
    import unicodedata, re
    n = lambda w: re.sub(r'[^a-zñ0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
    for w in W:
        if n(w[0]).startswith(p) and w[1] >= desde - .05: return w[1]
    return desde
DUR = 118.2
H = Hoja('videos/09', DUR, 'La rueda no toca el suelo', 'orquesta', 1909)
T = lambda i: S[i]
tPasa = pal('pasa', T(35))
H.esc([(0, 'intriga', .42), (5.0, 'duda', .36), (T(2), 'descubre', .42), (T(4), 'trabajo', .38), (T(6), 'razona', .38), (T(8), 'duda', .38), (T(17), 'duda', .0, dict(capas=[])),
       (T(18), 'razona', .42), (T(26), 'descubre', .45), (T(29), 'triunfo', .42), (T(32), 'humor', .45), (T(35), 'tension', .45), (tPasa + .3, 'humor', .5), (T(37), 'triunfo', .5), (T(38), 'razona', .4), (T(45), 'cierre', .5)])
H.acentos([(5.0, 'cortina', .4), (T(28), 'brillo', .5), (T(31), 'brillo', .45), (T(34), 'golpe', .45), (tPasa, 'sube_golpe', .5), (T(37), 'brillo', .6)])
H.vacio(T(17), T(17) + 1.5, .2)
for a, b, k, v in [(T(2), T(4), 'parque', .22), (T(4), T(8), 'parque', .16), (T(9), T(17) - .5, 'parque', .14), (T(18), T(29), 'parque', .12), (T(29), T(32), 'parque', .16),
                   (T(32), T(37), 'parque', .2), (T(37), T(45), 'parque', .18), (T(45), DUR, 'parque', .14)]: H.amb(a, b, k, v)
cortes = [T(2), T(3), T(4), T(5), T(6), T(7), T(8), T(9), T(13), T(18), T(21), T(26), T(29), T(32), T(34), T(35), T(36), T(37), T(38), T(40), T(42), T(45)]
H.cortes(cortes, .14)
# película
H.pel(T(2) + .3, 'birds_1', .25, -.3); H.pel(T(3) + .4, 'metal', .3, .2); H.pel(T(3) + 1.6, 'crujido', .22, -.2)
H.pel(T(4) + .6, 'enciende', .22, -.4); H.pel(T(4) + 2.4, 'metal', .3, .3)
H.pel(T(5) + .5, 'crujido', .25, .2); H.pel(T(5) + 2.5, 'aire', .2, .3)
H.pel(T(7) + .4, 'lapiz', .3, -.2); H.pel(T(7) + 1.2, 'lapiz', .3, -.2)
H.pel(T(8) + .3, 'metal', .3, 0); H.pel(T(13) + .3, 'birds_1', .25, .3)
H.pel(T(18) + .4, 'aire', .2, 0); H.pel(T(21) + .4, 'aire', .3, -.2); H.pel(T(26) + .5, 'metal', .25, 0)
H.pel(T(32) + .3, 'footsteps_gravel', .3, .4); H.pel(T(33) + .3, 'palmada', .2, .2)
H.pel(T(34) + .4, 'aire', .25, 0); H.pel(T(35) + .2, 'crujido', .3, .1); H.pel(tPasa - .2, 'aire', .45, -.4); H.pel(tPasa + .2, 'metal', .35, .3)
H.pel(T(36) + .3, 'palmada', .3, -.3); [H.pel(T(36) + 1.5 + k * .35, 'paso', .25, .3) for k in range(4)]
H.pel(T(37) + .3, 'birds_1', .3, -.2); H.pel(T(40) + .3, 'aire', .3, .2); H.pel(T(42) + .5, 'crujido', .25, 0)
H.pel(T(45) + .3, 'palmada', .4, 0)
# matemática
H.mat(5.3, 'aparece', .5); H.mat(6.3, 'error', .6)
H.mat(T(2) + .6, 'aparece', .5); H.mat(pal('cien', T(3)) - .1, 'dato'); H.mat(T(4) + .3, 'aparece', .5)
H.mat(pal('vueltas', T(5)) - .2, 'dato'); H.mat(T(6) + .3, 'aparece'); H.mat(pal('sesenta', T(6)) - .2, 'dato'); H.mat(pal('cuatro', T(6) + 1.2) - .2, 'dato'); H.mat(pal('minutos', T(6)) - .2, 'dato')
H.mat(T(7) + .3, 'aparece'); H.mat(T(8) + .3, 'aparece'); H.opc([T(9), T(11), T(13), T(15)])
H.mat(T(18) + .3, 'aparece'); H.mat(T(20), 'dato'); H.mat(T(20) + 1.2, 'dato')
H.mat(T(21) + .3, 'aparece'); H.mat(T(22) + .5, 'opera'); H.mat(T(23) + .6, 'parcial'); H.mat(T(24) + .2, 'opera'); H.mat(T(25), 'resultado')
H.mat(T(26) + .3, 'aparece'); H.mat(T(27), 'opera'); H.mat(T(28) + .6, 'parcial'); H.mat(pal('treinta', T(28) + 2) - .1, 'resultado')
H.mat(T(30) + .5, 'parcial', .6); H.mat(pal('treinta', T(30) + 1.5), 'parcial', .6); H.mat(pal('cuatro', T(31) + .6), 'resultado', .6)
H.mat(T(33), 'opera'); H.mat(pal('radio', T(33)), 'dato'); H.mat(T(34), 'error', .6); H.mat(tPasa + .3, 'error', .7); H.mat(tPasa + .72, 'acierto', .5)
H.mat(T(36) + .3, 'aparece'); H.mat(T(37) + .4, 'acierto'); H.mat(T(38), 'descarta'); H.mat(T(40), 'descarta'); H.mat(T(42), 'descarta'); H.mat(T(44), 'resultado', .5)
H.mat(T(45), 'invita')
H.guarda()
