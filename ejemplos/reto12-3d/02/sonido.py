import sys, json; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
A = json.load(open('videos/02/al.json')); S = [x['t0'] for x in A['sents']]; W = A['words']
def pal(p, desde=0):
    import unicodedata, re
    n = lambda w: re.sub(r'[^a-zñ0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
    for w in W:
        if n(w[0]).startswith(p) and w[1] >= desde - .05: return w[1]
    return desde
H = Hoja('videos/02', 153.3, 'La campana del lunes', 'andina', 1202)
T = lambda i: S[i]
H.esc([(0, 'intriga', .45), (5.0, 'misterio', .36), (T(2), 'trabajo', .4), (T(4), 'calma', .38), (14.4, 'urgencia', .38), (T(5), 'calma', .38), (T(7), 'trabajo', .42),
       (T(9), 'duda', .38), (T(10), 'trabajo', .4), (T(18), 'duda', .0, dict(capas=[])), (T(19), 'razona', .45), (T(24), 'trabajo', .42), (T(27), 'descubre', .45),
       (T(30), 'triunfo', .45), (T(33), 'intriga', .4), (T(34), 'tension', .42), (T(36), 'duda', .36), (T(37), 'humor', .5), (T(38), 'humor', .4),
       (T(39), 'triunfo', .52), (T(41), 'razona', .42), (T(43), 'alivio', .45), (T(48), 'descubre', .45), (T(52), 'cierre', .5)])
tG = pal('golpea', 97); tO = pal('olla', 99)
H.acentos([(5.0, 'cortina', .4), (T(30), 'sube', .45), (pal('setenta', T(32)), 'brillo', .5), (tG + .05, 'golpe', .5), (T(39), 'brillo', .6), (T(46) + 1, 'sube_golpe', .45)])
H.vacio(T(18), T(18) + 1.5, .2); H.vacio(tG + .5, tG + 2.2, .1)
for a, b, k, v in [(0, T(2), 'parque', .25), (T(2), T(43), 'laboratorio', .18), (T(43), 153.3, 'parque', .3)]: H.amb(a, b, k, v)
H.cortes([T(2), T(3), T(4), pal('lunes', T(4)), T(5), T(7) - .3, T(8), T(9), T(10), T(19), T(24), T(27), T(30), T(33), T(34), T(36), T(37), T(38), T(39), T(43), T(45), T(45) + 3.1, T(48), T(52)], .14)
# película
H.pel(T(2) + .2, 'enciende', .3, .2); H.pel(T(3), 'chispa', .3, .2); H.pel(T(4) + .5, 'herramienta', .2, -.2); H.pel(15.6, 'lapiz', .3, .3); H.pel(T(5) + .4, 'papel', .3, .2)
H.pasos(T(7) + .1, T(7) + 2.2, .5, .25, pan=-.3); H.pel(T(7) + 2.6, 'metal', .3, .2); H.pel(T(7) + 3.4, 'metal', .25, .3)
for k in range(4): H.pel(T(10) + .3 + k * 1.26, 'aire', .18, .1)
H.pel(48.2, 'metal', .3, .1); H.pel(T(23), 'caja', .2, 0)
for k in range(5): H.pel(T(24) + .5 + k * .8, 'metal', .22, .3)
H.pel(64.6, 'herramienta', .3, .2); H.pel(66.8, 'chispa', .35, .2)
for k in range(15): H.pel(T(31) + k * .14, 'caja', .12, -.4 + k * .055)
H.pel(T(32) + 2.6, 'metal', .3, 0); H.pel(T(32) + 2.75, 'metal', .3, .1); H.pel(T(32) + 2.9, 'metal', .3, .2)
H.pel(88.8, 'aire', .3, .3); H.pel(89.4, 'metal', .35, .4); H.pel(89.6, 'metal', .3, .4); H.pel(89.8, 'metal', .3, .4)
H.pel(T(36) + .5, 'crujido', .25, 0); H.pel(tG + .05, 'metal', .7, 0); H.pel(tO + .1, 'caja', .3, .3)
H.pasos(103.0, 105.3, .5, .25, pan=.4)
H.pel(T(39) + .4, 'cable', .3, 0); H.pel(T(39) + 2.5, 'campana', .45, 0)
H.pel(T(43) + .5, 'cable', .25, 0); H.pasos(T(45), T(45) + 2.4, .32, .2, k='carrera', pan=-.3)
for k in range(5): H.pel(T(45) + 3.3 + k * 1.5, 'campana', .38, 0)
H.pel(T(48) + .4, 'agarre', .2, 0)
H.pel(T(52) + .5, 'palmada', .3, -.2); H.pel(T(52) + 1.1, 'palmada', .3, .2); H.pel(149.0, 'campana', .35, 0)
# matemática
H.mat(5.2, 'aparece'); H.mat(T(2) + .3, 'aparece', .6); H.mat(T(5), 'aparece', .6); H.mat(pal('cobre', T(6)), 'dato'); H.mat(pal('estano', T(6)), 'dato')
H.mat(pal('sesenta', T(7)), 'cuenta', .6, n=8); H.mat(pal('dieciocho', T(7)), 'cuenta', .6, n=6)
H.mat(T(9), 'aparece'); H.opc([T(10), T(12), T(14), T(16)])
H.mat(T(19), 'aparece'); H.mat(pal('dieciocho', T(21)), 'opera'); H.mat(T(22), 'error', .6)
H.mat(T(24), 'aparece'); H.mat(pal('entre', T(26)), 'opera'); H.mat(pal('quince', T(26)), 'resultado', .7)
H.mat(T(27), 'aparece'); H.mat(pal('sesenta', T(29)), 'suma'); H.mat(pal('setenta', T(29)), 'resultado', .8)
H.mat(T(33) + .3, 'aparece', .6); H.mat(T(35), 'suma'); H.mat(T(36), 'error', .7)
H.mat(T(39), 'acierto', 1); H.mat(T(41), 'error'); H.mat(T(42), 'descarta'); H.mat(T(43), 'error'); H.mat(T(44), 'descarta'); H.mat(T(45), 'error'); H.mat(T(46), 'descarta')
H.mat(T(49), 'opera', .6); H.mat(T(50), 'resultado', .7); H.mat(T(52), 'invita', .6)
H.guarda()
