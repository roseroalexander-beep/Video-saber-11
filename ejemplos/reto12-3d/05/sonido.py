import sys, json; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
A = json.load(open('videos/05/al.json')); S = [x['t0'] for x in A['sents']]; W = A['words']
def pal(p, desde=0):
    import unicodedata, re
    n = lambda w: re.sub(r'[^a-zñ0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
    for w in W:
        if n(w[0]).startswith(p) and w[1] >= desde - .05: return w[1]
    return desde
H = Hoja('videos/05', 155.4, 'El diez que se fue a la caneca', 'selva', 1505)
T = lambda i: S[i]
import math
tJ = T(3) + .45; tE = tJ + (2.5 + math.sqrt(6.25 + 19.6 * 10.33)) / 9.8; tS = tE - 1.43
H.esc([(0, 'intriga', .42), (5.0, 'tension', .38), (T(2), 'triunfo', .38), (T(3), 'tension', .4), (T(4), 'humor', .38), (T(5), 'trabajo', .36), (T(7), 'tension', .38),
       (T(9), 'duda', .38), (T(18), 'duda', .0, dict(capas=[])), (T(19), 'razona', .42), (T(27), 'descubre', .45), (T(30), 'descubre', .42), (T(32), 'triunfo', .4),
       (T(34), 'humor', .5), (T(37), 'tension', .42), (T(39), 'alivio', .45), (T(40), 'triunfo', .52), (T(41), 'razona', .4), (T(47), 'cierre', .5)])
H.acentos([(5.0, 'cortina', .4), (tS + 1.43, 'golpe', .5), (T(29), 'brillo', .5), (T(34) + 2, 'sube_golpe', .45), (T(38), 'golpe', .45), (T(40), 'brillo', .6)])
H.vacio(T(18), T(18) + 1.5, .2); H.vacio(tS + .9, tS + 1.43, .1)
for a, b, k, v in [(0, 155.4, 'estadio', .16)]: H.amb(a, b, k, v)
H.cortes([T(2), T(3), tJ + .2, tE + .2, T(4), T(5), T(6), T(7), T(9), 48.41, T(16), T(19), T(22), 72.04, 77.5, T(27), T(30), T(32), T(34), 104.0, T(37), T(39), T(40), T(43), T(45), T(47)], .14)
# película
for k in range(6): H.pel(T(2) + .3 + k * .5, 'palmada', .14, -.6 + k * .24)
H.pel(tS - .1, 'agarre', .3, -.3); H.pel(tS + .5, 'aire', .3, -.2); H.pel(tS + 1.43, 'water_splash_1', .6, -.2); H.pel(tS + 2.2, 'gota', .25, -.2)
for k in range(10): H.pel(T(4) + .2 + k * .25, 'palmada', .16, .4)
H.pasos(T(6) + .2, T(6) + 4, .5, .2, pan=.4)
import itertools
for tk in [pal('seis', T(8)), pal('siete', T(8) + 1), pal('seis', T(8) + 2), pal('siete', T(8) + 3), pal('seis', T(8) + 4.5), pal('siete', T(8) + 5.5)]: H.pel(tk, 'papel', .3, 0)
H.pel(T(12) + .5, 'lapiz', .25, .2)
for k in range(5): H.pel(T(16) + .3 + k * .33, 'boton', .14, 0)
H.pel(pal('diez', T(23)), 'papel', .45, .2)
for k in range(8): H.pel(T(27) + .3 + k * .5, 'palmada', .14, -.5 + k * .14)
H.pel(T(34) + 2, 'aire', .35, 0)
for k in range(10): H.pel(T(35) + .2 + k * .55, 'palmada', .2, 0)
H.pel(T(37) + 1.1, 'aire', .3, .2); H.pel(T(38) + .3, 'crujido', .35, .3); H.pel(pal('caneca', T(38)) + .35, 'metal', .4, .4)
H.pel(T(40) + .2, 'campana', .45, 0)
for k in range(16): H.pel(T(40) + .5 + k * .3, 'palmada', .2, -.7 + k * .09)
# matemática
H.mat(5.4, 'aparece', .6); H.mat(pal('sesenta', T(4)), 'dato'); H.mat(T(5), 'aparece', .5); H.mat(T(6) + .3, 'opera', .5)
for tk in [pal('seis', T(8)), pal('siete', T(8) + 1), pal('seis', T(8) + 2), pal('siete', T(8) + 3), pal('seis', T(8) + 4.5), pal('siete', T(8) + 5.5)]: H.mat(tk + .05, 'dato', .4)
H.mat(T(9) + .3, 'aparece'); H.opc([T(10), T(12), T(14), T(16)])
H.mat(T(19), 'aparece'); H.mat(T(21), 'cuenta', .6, n=6)
H.mat(T(22), 'aparece'); H.mat(pal('diez', T(23)) + .2, 'dato', .6); H.mat(pal('abajo', T(25)), 'descarta'); H.mat(pal('arriba', T(25)), 'descarta'); H.mat(T(26), 'parcial', .6)
H.mat(T(27), 'aparece'); H.mat(T(28) + 1, 'suma'); H.mat(T(29), 'resultado', .8)
H.mat(pal('medio', T(33)), 'acierto', .6); H.mat(pal('setenta', T(36)), 'error', .7); H.mat(T(38) + .3, 'descarta', .7); H.mat(T(39), 'resultado', .6)
H.mat(T(40) + .3, 'acierto', 1); H.mat(T(41), 'error'); H.mat(T(42), 'descarta'); H.mat(T(43), 'error'); H.mat(T(44), 'descarta'); H.mat(T(45), 'error'); H.mat(T(46), 'descarta')
H.mat(T(47), 'invita', .6)
H.guarda()
