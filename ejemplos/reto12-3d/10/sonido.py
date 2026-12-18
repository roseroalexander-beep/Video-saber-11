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
H.esc([(0, 'intriga', .42), (5.0, 'duda', .36), (T(2), 'descubre', .45), (T(5), 'trabajo', .38), (T(8), 'triunfo', .42), (T(10), 'duda', .38), (T(19), 'duda', .0, dict(capas=[])),
       (T(20), 'razona', .42), (T(24), 'razona', .44), (T(28), 'descubre', .45), (T(32), 'triunfo', .42), (T(35), 'humor', .45), (T(40), 'duda', .4), (T(43), 'tension', .3), (T(44), 'triunfo', .5), (T(45), 'razona', .4), (T(53), 'cierre', .5)])
H.acentos([(5.0, 'cortina', .4), (T(28), 'brillo', .5), (T(31), 'brillo', .45), (T(34), 'brillo', .5), (T(38), 'golpe', .45), (T(42), 'sube_golpe', .5), (T(44), 'brillo', .6)])
H.vacio(T(19), T(19) + 1.5, .2)
for a, b, k, v in [(T(2), T(10), 'parque', .24), (T(10), T(19) - .5, 'parque', .16), (T(20), T(32), 'parque', .12), (T(32), T(43), 'parque', .16), (T(44), T(53), 'parque', .2), (T(53), DUR, 'parque', .14)]: H.amb(a, b, k, v)
cortes = [T(2), T(3), T(5), T(6), T(8), T(9), T(10), T(11), T(15), T(20), T(24), T(29), T(32), T(35), T(40), T(43), T(44), T(47), T(49), T(51), T(53)]
H.cortes(cortes, .14)
# película: el zumbido de las cigarras sube y baja con la historia
for a, d, v in [(T(3), 3.0, .35), (T(4) + 1, 3.0, .3), (T(8), 2.6, .45), (T(44) + .2, 3.0, .45), (T(47), 2.5, .3)]: H.pel(a, 'zumbido', v, 0, dur=d)
H.pel(T(2) + .3, 'birds_1', .3, -.3); H.pel(T(4) + .2, 'crujido', .25, .2); H.pel(T(4) + .9, 'crujido', .2, -.2)
H.pel(T(5) + .3, 'footsteps_gravel', .3, .2); H.pel(T(5) + 1.5, 'boton', .25, .3); H.pel(T(5) + 2.3, 'boton', .25, .3)
H.pel(T(7) + .5, 'aleteo', .3, -.3); H.pel(T(8) + .2, 'aleteo', .4, .2); H.pel(T(9) + .4, 'papel', .3, .1)
H.pel(T(10) + .5, 'aleteo', .25, 0); H.pel(T(15) + .3, 'crujido', .25, .2)
H.pel(T(24) + .5, 'aire', .2, 0); H.pel(pal('doscientos', T(28) - .5) - .1, 'aleteo', .3, 0)
H.pel(T(32) + .4, 'aire', .25, -.3); H.pel(T(34) + .3, 'birds_1', .25, .3)
H.pel(T(37) + .3, 'lapiz', .35, -.2); H.pel(T(37) + .9, 'lapiz', .35, -.2); H.pel(T(40) + .2, 'papel', .35, .2)
H.pel(T(43) + .3, 'aire_frio', .35, 0); H.pel(T(43) + 2.0, 'rafaga', .25, .3)
H.pel(T(45) + .3, 'lapiz', .35, -.2); H.pel(T(45) + .8, 'lapiz', .35, -.2); H.pel(T(49) + .3, 'aleteo', .45, .2); H.pel(T(50) + .5, 'boing_1', .3, 0)
H.pel(T(53) + .3, 'palmada', .4, 0)
# matemática
H.mat(5.3, 'aparece', .5); H.mat(6.3, 'error', .6)
H.mat(T(2) + .6, 'aparece', .5); H.mat(T(4) + .2, 'dato'); H.mat(T(5) + .3, 'aparece', .5); H.mat(pal('trece', T(7)) - .1, 'dato'); H.mat(pal('diecisiete', T(7) + .8) - .1, 'dato')
H.mat(T(8) + .3, 'aparece'); H.mat(T(9) + .3, 'dato'); H.mat(T(10) + .3, 'aparece'); H.opc([T(11), T(13), T(15), T(17)])
H.mat(T(20) + .3, 'aparece'); H.mat(T(21) + 1.0, 'parcial'); H.mat(T(21) + 2.4, 'parcial'); H.mat(T(21) + 3.6, 'parcial'); H.mat(T(23), 'parcial')
H.mat(T(24) + .3, 'aparece'); H.mat(T(25) + .4, 'dato'); H.mat(T(26), 'opera'); H.mat(T(27), 'dato'); H.mat(T(28), 'resultado')
H.mat(T(29) + .2, 'aparece'); H.mat(T(30) + .3, 'opera'); H.mat(T(31), 'resultado')
H.mat(T(36) + .2, 'opera'); H.mat(T(38), 'error', .6); H.mat(pal('trece', T(41)) + .3, 'error'); H.mat(pal('diecisiete', T(41)) + .3, 'error'); H.mat(T(42) + .2, 'error', .6)
H.mat(T(44) + .4, 'acierto'); H.mat(T(45), 'descarta'); H.mat(T(47), 'descarta'); H.mat(T(49), 'descarta'); H.mat(T(51) + .3, 'resultado', .5)
H.mat(T(53), 'invita')
H.guarda()
