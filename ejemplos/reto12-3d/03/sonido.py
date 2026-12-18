import sys, json; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
A = json.load(open('videos/03/al.json')); S = [x['t0'] for x in A['sents']]; W = A['words']
def pal(p, desde=0):
    import unicodedata, re
    n = lambda w: re.sub(r'[^a-zñ0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
    for w in W:
        if n(w[0]).startswith(p) and w[1] >= desde - .05: return w[1]
    return desde
H = Hoja('videos/03', 167.5, 'La final borrosa', 'andina', 1303)
T = lambda i: S[i]
tN = pal('nitido', S[42]); tMc = pal('mancha', S[39])
H.esc([(0, 'intriga', .45), (5.0, 'misterio', .34), (T(2), 'triunfo', .38), (T(4), 'trabajo', .38), (T(7), 'tension', .38), (T(9), 'urgencia', .4),
       (T(10), 'duda', .38), (T(18), 'duda', .0, dict(capas=[])), (T(20), 'razona', .42), (T(27), 'descubre', .45), (T(32), 'descubre', .42),
       (T(35), 'humor', .48), (T(39), 'humor', .42), (T(40), 'tension', .4), (T(42), 'triunfo', .52), (T(43), 'razona', .42), (T(51), 'cierre', .5)])
H.acentos([(5.0, 'cortina', .4), (T(31), 'brillo', .5), (T(34), 'sube', .45), (T(36), 'sube_golpe', .45), (tN + 2.1, 'brillo', .6)])
H.vacio(T(18), T(18) + 1.6, .2); H.vacio(tMc + 1.15, T(40) - .1, .1)
for a, b, k, v in [(0, 5, 'noche', .2), (5, T(2), 'noche', .22), (T(2), T(51), 'estadio', .22), (T(51), 167.5, 'noche', .25)]: H.amb(a, b, k, v)
H.cortes([T(2), T(3), T(4), pal('cables', T(4)), T(5), T(7), T(8), T(9), pal('fijar', T(9)) - .35, T(10), T(11), T(20), T(24), T(27), T(28), T(32), T(35), T(38), T(39), tMc + 1.1, T(40), T(42), tN + .55, T(43), T(45), T(47), T(49), T(51), T(51) + 3], .14)
# película
for k in range(6): H.pel(T(2) + .5 + k * .7, 'palmada', .14, -.5 + k * .2)
H.pel(T(3) + .4, 'microfono', .2, 0); H.pel(T(4) + .4, 'aire', .3, -.3); H.pel(T(4) + 1.4, 'boton', .3, -.2)
H.pel(T(5) + .3, 'cable', .3, .2); H.pel(T(5) + 3.0, 'cable', .22, -.2)
H.pel(T(7) + .3, 'pito', .45, .2); H.pasos(T(7) + .1, T(7) + 2.5, .5, .22, pan=.3); H.pasos(T(7) + 1.6, T(7) + 5.4, .4, .18, k='carrera', pan=-.2)
H.pel(T(8) + .4, 'aire', .25, -.2); H.pel(T(9) + .6, 'zumbido', .2, .3); H.pel(43.0, 'boton', .3, 0); H.pel(T(10) + .8, 'palmada', .12, 0)
H.pel(T(20) + .4, 'cable', .3, .3); H.pel(T(23) + .2, 'boton', .3, 0); H.pasos(T(24) + .6, T(24) + 5.1, .55, .22, pan=-.3)
H.pel(T(33) + .4, 'zumbido', .18, 0)
H.pel(T(35) + .6, 'microfono', .4, .2); H.pel(T(36), 'microfono', .45, .2); H.pel(T(38) + .3, 'boton', .45, 0); H.pel(T(38) + 1.0, 'crujido', .3, 0)
H.pasos(T(39), T(39) + .9, .25, .3, k='carrera', pan=-.3); H.pel(T(39) + 1.0, 'agarre', .5, -.2); H.pel(T(39) + 2.0, 'zumbido', .3, .3)
H.pel(T(40) + .2, 'pito', .4, -.3); H.pel(T(40) + .6, 'pito', .35, .3); H.pel(T(41) + .1, 'pito', .4, 0)
for k in range(8): H.pel(T(40) + .3 + k * .4, 'palmada', .12, -.6 + k * .17)
H.pel(T(42) + 1.2, 'boton', .4, 0); H.pel(tN + .75, 'agarre', .45, -.2)
for k in range(14): H.pel(tN + 2.1 + k * .22, 'palmada', .2, -.7 + k * .1)
H.pel(T(45) + .3, 'palmada', .3, -.2); H.pel(T(45) + .6, 'palmada', .3, .2); H.pasos(T(49) + .3, T(49) + 2.9, .5, .2, pan=-.3)
# matemática
H.mat(5.4, 'aparece', .6); H.mat(T(4) + .5, 'aparece', .6); H.mat(pal('cuatro', T(4)), 'cuenta', .6, n=4)
H.mat(T(5) + .3, 'aparece', .6); H.mat(pal('equis', T(6)), 'dato'); H.mat(pal('ye', T(6)), 'dato'); H.mat(pal('altura', T(6)), 'dato')
H.mat(pal('desde', T(7)) + .4, 'dato'); H.mat(pal('hasta', T(7)) + .4, 'dato'); H.mat(T(8) + .4, 'dato')
H.mat(T(9) + 2.4, 'aparece'); H.opc([T(11), T(13), T(15), T(17)])
H.mat(T(20), 'aparece'); H.mat(pal('tercio', T(21)), 'opera'); H.mat(T(22) + .2, 'dato'); H.mat(pal('tercio', T(22)), 'opera'); H.mat(T(23), 'resultado', .7)
H.mat(T(24), 'aparece'); H.mat(T(25), 'opera'); H.mat(pal('tres', T(26)), 'parcial'); H.mat(pal('cuatro', T(26)), 'parcial'); H.mat(pal('doce', T(26)), 'parcial')
H.mat(T(27), 'aparece'); H.mat(T(29), 'suma'); H.mat(T(30), 'opera'); H.mat(T(31), 'resultado', .8)
H.mat(T(35) + .3, 'aparece', .6); H.mat(T(37), 'opera'); H.mat(T(39) + .4, 'error', .7); H.mat(T(39) + 1.6, 'descarta', .6); H.mat(pal('trece', T(42)), 'resultado', .7)
H.mat(T(43), 'acierto', 1); H.mat(T(44), 'acierto', .5); H.mat(T(45), 'error'); H.mat(T(46), 'descarta'); H.mat(T(47), 'error'); H.mat(T(48), 'descarta'); H.mat(T(49), 'error'); H.mat(T(50), 'descarta')
H.mat(T(51), 'invita', .6)
H.guarda()
