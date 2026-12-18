import sys, json; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
A = json.load(open('videos/10/al.json')); S = [x['t0'] for x in A['sents']]; E = [x['t1'] for x in A['sents']]; W = A['words']
def pal(p, desde=0):
    import unicodedata, re
    n = lambda w: re.sub(r'[^a-zñ0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
    for w in W:
        if n(w[0]).startswith(p) and w[1] >= desde - .05: return w[1]
    return desde
DUR = 129.7
H = Hoja('videos/10', DUR, '¿Cuándo vuelven a encontrarse?', 'selva', 2010)
T = lambda i: S[i]
tTurno = T(33) - .2; tTurno1 = E[34] + .3
H.esc([(0, 'intriga', .42), (5.0, 'descubre', .4), (T(5), 'trabajo', .38), (T(8), 'triunfo', .42), (T(10), 'tension', .4), (T(19), 'duda', .0, dict(capas=[])), (T(20), 'razona', .42), (T(28), 'descubre', .48),
       (tTurno, 'triunfo', .45), (T(35), 'humor', .42), (T(40), 'tension', .42), (T(42), 'duda', .3), (T(44), 'triunfo', .55), (T(45), 'razona', .4), (T(53), 'cierre', .5)])
H.acentos([(5.0, 'cortina', .4), (T(8) + .1, 'brillo', .5), (T(10) + .1, 'sube_golpe', .5), (T(28), 'brillo', .6), (T(34), 'golpe', .45), (T(42), 'golpe', .4), (T(44), 'brillo', .6)])
H.vacio(T(19), T(19) + 1.2, .2)
for a, b, k, v in [(5, T(10), 'selva', .2), (T(13), T(19), 'selva', .14), (T(20), T(24), 'parque', .18), (T(29), T(33), 'selva', .14), (T(35), T(42), 'selva', .16), (T(44), T(51), 'selva', .22), (T(51), DUR, 'parque', .18)]: H.amb(a, b, k, v)
cortes = [T(2), T(3), T(5), T(6), T(8), T(10), T(13), T(20), T(24), T(29), tTurno, T(35), T(38) - .2, T(40), T(42), T(44), T(47), T(51), T(53)]
H.cortes(cortes, .12)
for c in cortes: H.pel(c + .02, 'boton', .16, 0)   # el mosaico del corte suena a menú
# película (sonidos de juego)
H.pel(T(2) + .2, 'campana', .35, 0)
for k in range(6): H.pel(T(4) - .3 + k * .25, 'crujido', .2, -.5 + k * .2)
H.pel(T(3) + .1, 'zumbido', .35, 0); H.pel(T(8) + .3, 'zumbido', .4, 0); H.pel(T(44) + .3, 'zumbido', .45, 0)
H.pasos(T(5), T(5) + 3, .42, .18, pan=-.2)
H.pel(palabra := pal('hannah', T(5)) - .1, 'boton', .3, .3); H.pel(pal('luisa', T(5)) - .1, 'boton', .3, .3)
H.pel(pal('trece', T(7)) - .3, 'chispa', .3, -.3); H.pel(pal('diecisiete', T(7)) - .3, 'chispa', .3, .3)
H.pel(T(9) + .3, 'campana', .3, -.3)
H.pel(T(10), 'aire', .45, 0); H.pel(T(10) + .7, 'metal', .35, 0)
for k in range(5): H.pel(T(13) + .3 + k * 1.2, 'boton', .2, .4)
for k in range(10): H.pel(pal('trece', T(21)) + k * 1.0, 'chispa', .18, -.4 + (k % 3) * .4)
H.pel(T(28) - .6, 'aire', .35, 0); H.pel(T(28), 'campana', .5, 0)
H.pel(T(29) + .3, 'boton', .3, 0); H.pel(T(31), 'chispa', .4, 0)
for k in range(17): H.pel(tTurno + .3 + k * 3 / 17, 'tictac', .12, -.3)
H.pel(tTurno + 3.3, 'campana', .5, 0)
H.pel(T(35) + .3, 'chispa', .35, 0); H.pel(T(38), 'lapiz', .35, 0); H.pel(T(38) + .5, 'lapiz', .3, 0)
H.pel(E[41] - .4, 'error' if False else 'pito', .35, 0)
H.pel(T(43) + .5, 'aire', .2, 0)
for k in range(3): H.pel(T(47) + 1 + k * .6, 'lapiz', .25, -.2)
H.pel(T(51) + .2, 'campana', .4, 0); H.pasos(T(51) + .5, T(52) + 3, .42, .16, pan=.3)
H.pel(T(53) + .2, 'boton', .35, 0)
# matemática
H.mat(5.05, 'aparece', .5); H.mat(8.0, 'error', .5)
H.mat(9.6, 'aparece', .4); H.mat(10.6, 'aparece', .4); H.mat(pal('trece', T(7)) - .1, 'dato'); H.mat(pal('diecisiete', T(7)) - .1, 'dato'); H.mat(T(8) + .2, 'aparece')
H.mat(T(10) + .2, 'aparece'); H.opc([T(11), T(13), T(15), T(17)])
H.mat(T(20), 'aparece'); H.mat(pal('trece', T(21)), 'opera', .5); H.mat(T(23), 'opera', .5)
H.mat(T(24), 'aparece'); H.mat(T(26), 'dato'); H.mat(T(27), 'opera'); H.mat(T(28), 'resultado')
H.mat(T(29), 'aparece'); H.mat(T(30), 'opera'); H.mat(T(31), 'resultado')
H.mat(T(36), 'opera'); H.mat(T(40), 'aparece', .5); H.mat(T(41), 'error'); H.mat(E[42] - .3, 'error', .6)
H.mat(T(44) + .3, 'acierto'); H.mat(T(45), 'descarta'); H.mat(T(47), 'descarta'); H.mat(T(49), 'descarta'); H.mat(T(51), 'aparece'); H.mat(T(52) + 2, 'dato', .5)
H.mat(T(53), 'invita')
H.guarda()
