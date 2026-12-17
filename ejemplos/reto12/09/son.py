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
tTurno = T(30); tTurno1 = E[30] + .4
H.esc([(0, 'intriga', .42), (5.0, 'descubre', .38), (T(4), 'trabajo', .38), (T(8), 'duda', .38), (T(17), 'duda', .0, dict(capas=[])), (T(18), 'razona', .42), (T(26), 'descubre', .45),
       (T(29), 'triunfo', .42), (T(32), 'humor', .45), (T(35), 'tension', .45), (T(36), 'alivio', .45), (T(37), 'triunfo', .52), (T(38), 'razona', .4), (T(45), 'cierre', .5)])
H.acentos([(5.0, 'cortina', .4), (T(25), 'brillo', .5), (pal('treinta', T(28)), 'brillo', .55), (T(35), 'golpe', .5), (T(37), 'brillo', .6)])
H.vacio(T(17), T(17) + 1.2, .2)
for a, b, k, v in [(5, T(4), 'parque', .22), (T(5), T(8), 'parque', .18), (T(8), T(17), 'parque', .2), (T(18), T(32), 'parque', .14), (T(32), T(37), 'parque', .2), (T(37), T(45), 'ventarron', .12), (T(45), DUR, 'parque', .18)]: H.amb(a, b, k, v)
H.cortes([T(3), T(4), T(5), T(6), T(7), T(8), T(10), T(18), T(21), T(26), T(29), tTurno1, T(32), T(34), T(36), T(37), T(42), T(45)], .12)
# película (el oro suena a campanita cuando lo cruza la luz)
H.pel(5.2, 'campana', .3, 0); H.pel(T(3) + .6, 'papel', .3, .3); H.pel(T(4) + .3, 'campana', .3, -.2); H.pel(T(5) + .4, 'zumbido', .2, .3)
for k in range(5): H.pel(T(6) + .5 + k * .8, 'aire', .12, -.4 + k * .2)
H.pel(T(7) + .2, 'papel', .35, 0); H.pasos(T(8) + .1, T(8) + 4.8, .55, .22, pan=.4)
H.pel(T(18) + .7, 'campana', .35, 0); H.pel(T(21) + .5, 'metal', .25, .2); H.pel(T(26) + .4, 'campana', .3, 0)
H.pel(pal('treinta', tTurno) - .2, 'campana', .4, -.1); H.pel(pal('treinta', tTurno + 1) - .2, 'campana', .4, .2)
H.pel(T(31) + .5, 'puerta', .3, .3); H.pasos(tTurno1 + .2, tTurno1 + 3, .5, .2, pan=.3)
for k in range(4): H.pel(T(33) + k * .55, 'boton', .2, -.2)
H.pel(pal('agacha', T(35)), 'crujido', .3, 0); H.pel(pal('cabina', T(35) + 1), 'aire', .45, 0); H.pel(pal('cabina', T(35) + 1) + .3, 'metal', .3, .2)
H.pasos(T(36) + 1, T(36) + 3.5, .45, .25, pan=.3)
H.pel(T(37) + .3, 'campana', .45, 0); H.pel(T(42) + .5, 'birds_1', .25, -.3)
# matemática
H.mat(5.05, 'aparece', .5); H.mat(6.0, 'error', .6)
H.mat(8.2, 'aparece', .5); H.mat(F := T(5) + .3, 'opera', .5)
H.mat(pal('sesenta', T(6)) - .2, 'dato'); H.mat(pal('cuatro', pal('sesenta', T(6)) + 1), 'dato'); H.mat(pal('minutos', T(6)) - .4, 'dato')
H.mat(T(7) + .6, 'aparece', .5); H.mat(T(8) + .8, 'aparece'); H.opc([T(9), T(11), T(13), T(15)])
H.mat(pal('sesenta', T(20)) - .2, 'dato'); H.mat(pal('cuatro', T(20) + 1), 'dato')
H.mat(T(22), 'opera'); H.mat(T(23), 'parcial'); H.mat(T(24) + .2, 'resultado', .7)
H.mat(T(27), 'opera'); H.mat(T(28), 'parcial'); H.mat(pal('treinta', T(28)), 'resultado')
H.mat(tTurno1 + .1, 'aparece'); H.mat(tTurno1 + 1.4, 'dato', .5); H.mat(tTurno1 + 2, 'dato', .5)
H.mat(T(33), 'opera'); H.mat(T(34), 'parcial'); H.mat(T(35) + .4, 'error'); H.mat(pal('cuatro', T(35) + 1) - .2, 'acierto', .6)
H.mat(T(37) + .4, 'acierto'); H.mat(T(38), 'descarta'); H.mat(T(40), 'descarta'); H.mat(T(42), 'descarta')
H.mat(T(45), 'invita')
H.guarda()
