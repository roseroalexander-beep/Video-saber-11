import sys, json; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
A = json.load(open('videos/07/al.json')); S = [x['t0'] for x in A['sents']]; E = [x['t1'] for x in A['sents']]; W = A['words']
def pal(p, desde=0):
    import unicodedata, re
    n = lambda w: re.sub(r'[^a-zñ0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
    for w in W:
        if n(w[0]).startswith(p) and w[1] >= desde - .05: return w[1]
    return desde
DUR = 153.0
H = Hoja('videos/07', DUR, 'Un espejo más alto que la puerta', 'orquesta', 1707)
T = lambda i: S[i]
tDelg = pal('delgado', T(4)); tTurno = pal('inclina', T(32)) - .3; tTurno1 = E[33] + .2; tQuita = T(38) + 1.0; tEsq = T(23) + 1.6
H.esc([(0, 'intriga', .42), (5.0, 'duda', .36), (T(2), 'descubre', .4), (T(3), 'humor', .4), (T(5), 'trabajo', .38), (T(7), 'humor', .42),
       (T(9), 'duda', .38), (T(18), 'duda', .0, dict(capas=[])), (T(19), 'razona', .42), (T(24), 'tension', .4), (T(27), 'descubre', .45), (T(31), 'triunfo', .45),
       (T(34), 'tension', .42), (T(37), 'humor', .5), (T(39), 'triunfo', .55), (T(40), 'razona', .4), (T(47), 'cierre', .5)])
H.acentos([(5.0, 'cortina', .4), (T(6) + 4.0, 'golpe', .45), (T(27), 'brillo', .5), (T(33), 'sube_golpe', .5), (T(35), 'golpe', .55), (tQuita, 'golpe', .45), (T(39), 'brillo', .55), (T(40), 'brillo', .6)])
H.vacio(T(18), T(18) + 1.5, .2)
for a, b, k, v in [(5, T(2), 'ciudad', .18), (T(2), T(3), 'parque', .25), (T(3), T(10), 'ciudad', .2), (T(14), T(19) - 2, 'ciudad', .18), (T(19), T(24), 'ciudad', .16),
                   (T(28), T(34), 'ciudad', .16), (T(34), T(39), 'ciudad', .18), (T(47), DUR, 'noche', .2)]: H.amb(a, b, k, v)
H.cortes([T(2), T(3), T(4), T(5), T(6), T(7), T(9), T(10), T(14), T(19), T(22), tEsq, T(24), T(25) + 3, T(28), T(31), tTurno, T(34), T(35), T(37), pal('puerta', T(37)) - .3, T(38), T(39), T(40), T(43), T(45), T(47)], .14)
# película
H.pel(T(2) + .3, 'birds_1', .25, -.4); H.pel(T(2) + .5, 'river_1', .22, .2)
H.pel(T(3) + .4, 'zumbido', .22, .6); H.pel(T(3) + 3.0, 'puerta', .25, .5)
H.pel(T(4) + .3, 'papel', .45, 0); H.pel(T(4) + .5, 'aire', .3, .2); H.pel(tDelg - .2, 'metal', .35, 0); H.pel(tDelg + 1.0, 'aire', .25, -.2); H.pel(tDelg + 1.5, 'birds_1', .3, .1)
H.pasos(T(5) + .1, T(5) + 3.9, .5, .25, pan=.2); H.pasos(T(6) + 2.2, T(6) + 4.0, .5, .25, pan=.4)
for k in range(3): H.pel(T(7) + .33 + k * .33, 'lapiz', .4, .3)
H.pel(T(8) + .2, 'crujido', .4, -.3); H.pel(T(8) + .4, 'aire', .3, .4); H.pel(T(8) + 1.3, 'metal', .25, 0)
H.pel(T(9) + .5, 'boton', .3, -.4); H.pel(T(9) + .8, 'boton', .3, .4)
H.pel(T(10) + .2, 'tictac', .25, .5); H.pel(T(12) + .2, 'tictac', .25, .5)
H.pel(T(14) + .8, 'cable', .3, -.3); H.pel(T(16) + .5, 'gota', .2, .5)
for k in range(4): H.pel(T(19) + .4 + k * .7, 'papel', .22, 0)
H.pel(T(20) + 2.0, 'chispa', .35, -.2)
H.pel(tEsq, 'aire', .3, 0); H.pel(T(24) + .1, 'tictac', .35, .3); H.pel(T(25) + 1.2, 'tictac', .3, .3); H.pasos(T(25) + 3.2, T(28) - .2, .33, .18, pan=.2)
H.pel(T(30) + .5, 'boton', .3, -.3)
H.pel(T(31) + .4, 'aire', .25, .3); H.pel(tTurno + .3, 'aire', .3, 0); H.pel(tTurno + 2.4, 'metal', .3, .2); H.pel(T(33) + .2, 'aire', .35, .1); H.pel(T(33) + 1.4, 'campana', .4, 0)
H.pel(T(34) + .1, 'aire', .35, 0); [H.pel(pal('mide', T(34)) + k * .28, 'lapiz', .3, -.2) for k in range(5)]
H.pel(T(35) + .2, 'pito', .35, 0)
H.pasos(T(37) + .1, pal('puerta', T(37)) - .4, .55, .3, pan=.3); [H.pel(pal('puerta', T(37)) + k * .5, 'gota', .25, -.2 + k * .2) for k in range(4)]
H.pel(tQuita - .1, 'agarre', .45, .3); H.pel(tQuita, 'aire', .45, .2); H.pel(T(38) + 2.4, 'aire', .25, -.3)
for k in range(8): H.pel(T(39) + 1.2 + k * .55, 'palmada', .16, -.5 + k * .14)
for k in range(10): H.pel(T(40) + .3 + k * .4, 'palmada', .14, -.3 + k * .06)
H.pel(T(43) + .5, 'chispa', .3, 0); H.pel(T(45) + 1.0, 'aire', .3, 0)
for k in range(14): H.pel(T(45) + 1.9 + k * .32, 'palmada', .2, -.6 + k * .09)
H.pel(T(47) + 1.0, 'enciende', .3, .4)
# matemática
H.mat(6.3, 'error', .6)
H.mat(T(2) + .3, 'aparece', .5); H.mat(T(3) + .6, 'aparece', .5)
H.mat(T(4) + .1, 'dato'); H.mat(tDelg - .2, 'aparece', .5)
H.mat(T(5) + .3, 'aparece', .5)
H.mat(pal('metro', T(6)) - .1, 'dato'); H.mat(pal('alto', T(6)) - .9, 'dato')
H.mat(T(7) + .2, 'aparece', .5); H.mat(pal('doblar', T(8)) - .2, 'error', .6)
H.mat(T(9), 'aparece'); H.opc([T(10), T(12), T(14), T(16)])
H.mat(T(19), 'aparece'); H.mat(T(20) + .8, 'opera', .5); H.mat(T(21) - .3, 'dato')
H.mat(T(22), 'aparece'); H.mat(pal('diagonal', T(23)) - .2, 'dato'); H.mat(T(24) + .1, 'dato', .5); H.mat(T(24) + .3, 'dato', .5)
H.mat(T(25), 'opera'); H.mat(pal('seis', T(25)) - .9, 'parcial', .6); H.mat(pal('seis', T(25)) - .1, 'parcial', .6); H.mat(T(26), 'opera'); H.mat(T(27), 'resultado')
H.mat(T(28), 'aparece'); H.mat(T(29), 'dato', .5); H.mat(T(29) + .4, 'dato', .5); H.mat(E[30] - .2, 'acierto')
H.mat(pal('altura', T(34)), 'aparece'); H.mat(T(35), 'error'); H.mat(T(36) + .2, 'acierto', .6)
H.mat(T(37) + .4, 'aparece', .5); H.mat(pal('marco', T(37)) - .1, 'error', .6); H.mat(T(39), 'acierto', .6)
H.mat(T(40) + .3, 'acierto'); H.mat(T(41), 'descarta'); H.mat(T(43), 'descarta'); H.mat(T(45), 'descarta')
H.mat(T(47), 'invita')
H.guarda()
