import sys, json; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
A = json.load(open('videos/04/al.json')); S = [x['t0'] for x in A['sents']]; W = A['words']
def pal(p, desde=0):
    import unicodedata, re
    n = lambda w: re.sub(r'[^a-zñ0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
    for w in W:
        if n(w[0]).startswith(p) and w[1] >= desde - .05: return w[1]
    return desde
H = Hoja('videos/04', 146.4, 'La cata de Bitaco', 'orquesta', 1404)
T = lambda i: S[i]
H.esc([(0, 'intriga', .42), (5.0, 'calma', .36), (T(3), 'trabajo', .36), (T(5), 'calma', .34), (T(8), 'humor', .4), (T(10), 'duda', .38), (T(11), 'calma', .34),
       (T(18), 'duda', .36), (T(19), 'duda', .0, dict(capas=[])), (T(20), 'razona', .42), (T(27), 'descubre', .45), (T(32), 'descubre', .42), (T(35), 'humor', .48),
       (T(37), 'tension', .45), (T(38), 'humor', .5), (T(40), 'triunfo', .5), (T(41), 'razona', .4), (T(47), 'cierre', .5)])
H.acentos([(5.0, 'cortina', .4), (T(22) + 1.6, 'brillo', .45), (T(26), 'sube_golpe', .45), (T(33), 'sube', .45), (T(37), 'sube_golpe', .5), (T(40) + .6, 'brillo', .55)])
H.vacio(T(19), T(19) + 1.5, .2); H.vacio(T(37) - .4, T(37), .1)
for a, b, k, v in [(0, T(3), 'parque', .26), (T(3), T(11), 'barrio', .12), (T(11), 43.6, 'parque', .26), (43.6, T(27), 'barrio', .12), (T(27), 82.9, 'parque', .22), (82.9, T(40), 'barrio', .12), (T(40), 146.4, 'parque', .26)]: H.amb(a, b, k, v)
H.cortes([T(2), T(3), T(4), T(5), T(6), 23.6, T(8), T(10), T(11), 43.6, 48.1, T(17), T(20), T(23), 72.0, T(27), 82.9, T(32), T(34), T(35), T(36), T(37), T(39), T(40), T(41), 119.5, T(45), T(47), 139.0], .14)
# película
H.pel(T(3) + 1.0, 'riego', .18, -.2)
for k in range(6): H.pel(24.0 + k * .55, 'lapiz', .14, -.2)
H.pasos(T(4) + .1, T(4) + 3.6, .52, .2, pan=.3); H.pel(T(4) + 3.7, 'caja', .3, .3)
for k in range(8): H.pel(23.6 + k * .5, 'tictac', .16, -.3)
H.pasos(T(8), T(8) + 2.2, .5, .22, pan=.4); H.pel(T(9) + .2, 'palmada', .2, .3)
for k in range(9): H.pel(43.8 + k * .45, 'boton', .1, .2)
for k in range(6): H.pel(48.4 + k * .6, 'agarre', .14, .3)
H.pel(T(17) + .6, 'aire', .22, 0)
for k in range(6): H.pel(T(20) + .7 + k * .16, 'gota', .22, .2)
for k in range(8): H.pel(T(23) + .5 + k * .35, 'tictac', .18, -.3)
H.pel(T(35) + .4, 'agarre', .3, .3); H.pel(T(36) + .6, 'aire', .3, .3); H.pel(T(36) + 2.3, 'gota', .3, .3)
H.pel(T(37) + .1, 'crujido', .4, .3); H.pel(T(37) + .25, 'paso', .3, .3); H.pel(T(38), 'aire', .45, .3); H.pel(T(38) + .5, 'pito', .3, .3)
H.pel(T(39) + .8, 'water_splash_1', .25, 0); H.pel(T(39) + 2.4, 'gota', .3, .2)
H.pel(T(40) + .5, 'caja', .45, .3); H.pel(T(40) + .55, 'palmada', .3, .3)
H.pel(T(41) + .3, 'enciende', .35, .2); H.pel(T(41) + 1.1, 'motor', .3, .2)
H.pel(T(45) + .6, 'aire', .2, .3); H.pel(T(47) + 1.0, 'birds_1', .25, 0)
# matemática
H.mat(5.6, 'aparece', .6); H.mat(T(5) + .4, 'dato', .6); H.mat(pal('veinte', T(7)), 'aparece', .6); H.mat(T(7) + 2.5, 'dato')
H.mat(T(9) + .3, 'aparece', .5); H.mat(T(10) + .2, 'dato', .6)
H.opc([T(11), T(13), T(15), T(17)])
H.mat(T(20) + .6, 'aparece'); H.mat(pal('uno', T(21)), 'opera'); H.mat(T(22) + 1.6, 'resultado', .7)
H.mat(T(23), 'aparece'); H.mat(pal('cincuenta', T(24)), 'resultado', .6); H.mat(T(25) + .4, 'dato'); H.mat(T(26), 'error', .7)
H.mat(T(27), 'aparece'); H.mat(pal('sesenta', T(29)), 'parcial'); H.mat(pal('treinta', T(30)), 'parcial'); H.mat(pal('dieciseis', T(30)), 'parcial'); H.mat(T(31) + .2, 'dato')
H.mat(T(34) + 1.2, 'resultado', .6); H.mat(pal('cuarenta', T(36)), 'dato'); H.mat(pal('cincuenta', T(37)), 'resultado', .6); H.mat(T(38), 'error', .7)
H.mat(T(40) + .3, 'acierto', 1); H.mat(T(42), 'error'); H.mat(T(43) - .7, 'descarta'); H.mat(T(44), 'error'); H.mat(T(45) - .7, 'descarta'); H.mat(T(46), 'error'); H.mat(T(46) + 3.7, 'descarta')
H.mat(T(47), 'invita', .6)
H.guarda()
