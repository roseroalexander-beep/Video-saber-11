import sys, json; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
A = json.load(open('videos/NN/al.json')); S = [x['t0'] for x in A['sents']]; W = A['words']
def pal(p, desde=0):
    import unicodedata, re
    n = lambda w: re.sub(r'[^a-zñ0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
    for w in W:
        if n(w[0]).startswith(p) and w[1] >= desde - .05: return w[1]
    return desde
H = Hoja('videos/NN', 155.4, 'El pueblo de la lluvia', 'selva', 1201)
H.esc([(0, 'intriga', .45), (5.0, 'misterio', .38), (9.87, 'calma', .38), (13.14, 'urgencia', .38), (20.27, 'tension', .36), (23.19, 'razona', .4),
       (29.93, 'amanecer', .4), (35.67, 'alivio', .45), (38.4, 'duda', .35), (42.47, 'humor', .45), (45.17, 'duda', .38), (54.31, 'intriga', .38),
       (62.71, 'duda', .0, dict(capas=[])), (64.29, 'razona', .45), (74.12, 'trabajo', .42), (82.3, 'descubre', .45), (91.31, 'urgencia', .5),
       (97.34, 'urgencia', .4), (100.92, 'humor', .45), (107.78, 'duda', .36), (114.11, 'humor', .0, dict(capas=[])), (114.95, 'humor', .58),
       (117.86, 'triunfo', .5), (123.32, 'razona', .42), (134.38, 'calma', .4), (141.28, 'cierre', .5)])
H.acentos([(5.0, 'cortina', .4), (91.31, 'sube', .45), (pal('veinte', 94), 'golpe', .45), (pal('empinado', 97), 'brillo', .5), (116.4, 'sube_golpe', .5), (S[41], 'brillo', .6)])
H.vacio(62.71, 64.29, .2); H.vacio(114.11, 114.95, .15)
for a, b, k, v in [(0, 5.0, 'lluvia', .3), (5.0, 9.87, 'lluvia', .5), (9.87, 20.27, 'lluvia', .42), (20.27, 23.19, 'aguacero', .42), (23.19, 29.93, 'lluvia', .4),
                   (29.93, 35.67, 'lluvia', .4), (35.67, 38.4, 'parque', .35), (38.4, 42.47, 'lluvia', .38), (42.47, 45.17, 'aguacero', .4), (45.17, 74.12, 'sala_tormenta', .3),
                   (74.12, 82.3, 'aguacero', .4), (82.3, 91.31, 'sala_tormenta', .3), (91.31, 97.34, 'aguacero', .55), (97.34, 100.92, 'aguacero', .4),
                   (100.92, 117.86, 'sala_tormenta', .28), (117.86, 123.32, 'aguacero', .35), (123.32, 134.38, 'sala_tormenta', .26), (134.38, 141.28, 'noche', .4), (141.28, 155.4, 'lluvia', .3)]: H.amb(a, b, k, v)
H.cortes([9.87, 13.14, 20.27, 23.19, 29.93, 35.67, 42.47, 45.17, 54.31, 64.29, 74.12, 82.3, 91.31, 97.34, 100.92, 107.78, 114.11, 117.86, 123.32, 128.5, 134.38, 141.28], .14)
# película
H.pasos(13.3, 16.2, .5, .25, pan=-.3); H.pel(16.6, 'papel', .25, -.2)
H.pel(22.0, 'water_splash_1', .2, .2); H.pel(26.85, 'gota', .35, .3); H.pel(27.35, 'gota', .3, .3); H.pel(27.85, 'gota', .3, .3)
H.pel(30.0, 'gallo', .3, .3)
for i, t in enumerate((pal('cero', 29.9), pal('diez', 32), pal('cuarenta', 33.8))): H.pel(t + .1, 'lapiz', .2, -.2)
H.pel(35.9, 'birds_1', .2, .3, a=0, b=2.4); H.pasos(35.9, 36.7, .5, .22, pan=.4)
for t in (36.9, 37.3, 37.7): H.pel(t, 'agarre', .3, .3)
for t in (39.35, 39.75, 40.15): H.pel(t, 'agarre', .25, .3)
H.pasos(39.9, 40.9, .5, .2, pan=.5); H.pel(41.0, 'trueno', .25, 0, d=3)
H.pasos(42.5, 44.1, .26, .3, k='carrera', pan=-.3); H.pel(44.35, 'water_splash_1', .3, 0)
H.pel(45.9, 'papel', .35, -.2); H.pel(47.5, 'lapiz', .2, .3); H.pel(51.0, 'lapiz', .2, .3)
H.pel(55.6, 'microfono', .3, .2); H.pel(56.4, 'zumbido', .2, .2, dur=1.0)
H.pel(66.0, 'lapiz', .2, .3); H.pel(70.2, 'lapiz', .2, .3); H.pel(77.0, 'river_1', .25, 0, a=0, b=4)
H.pel(84.0, 'boton', .35, .3); H.pel(88.3, 'microfono', .3, .3)
H.pel(91.6, 'trueno', .4, 0, d=2); H.pel(93.5, 'gota', .4, 0); H.pel(94.2, 'gota', .35, 0)
H.pasos(97.4, 100.8, .55, .22, pan=.4); H.pel(101.2, 'papel', .35, -.2)
H.pel(104.5, 'pito', .12, .3)
H.pel(114.2, 'puerta', .35, -.4); H.pasos(114.2, 115.6, .55, .2, pan=-.3); H.pel(116.4, 'agarre', .4, 0)
H.pel(119.4, 'caja', .35, .2); H.pel(120.6, 'water_splash_1', .35, .2); H.pel(121.6, 'caja', .3, .2)
H.pel(123.8, 'lapiz', .35, 0); H.pel(125.7, 'lapiz', .3, 0); H.pel(129.0, 'lapiz', .3, 0); H.pel(131.0, 'lapiz', .25, 0)
H.pel(141.4, 'perro_lejos', .2, .4)
# matemática
H.mat(5.2, 'aparece'); H.mat(S[3] + .6, 'aparece', .6); H.mat(S[5] + .3, 'aparece', .6)
for i, t in enumerate((pal('cero', 29.9), pal('diez', 32), pal('cuarenta', 33.8), pal('sesenta', 35.6), pal('sesenta', 37.6), pal('noventa', 39.5))): H.mat(t, 'valor', .7, x=i, lo=0, hi=5)
H.mat(S[12], 'aparece'); H.opc([S[13], S[15], S[17], S[19]])
H.mat(S[22], 'aparece'); H.mat(pal('toda', S[23]), 'dato'); H.mat(pal('final', S[25]), 'opera')
H.mat(S[26], 'aparece')
for t in (pal('diez', S[28]), pal('treinta', S[28] + .5), pal('veinte', S[28] + 1), pal('cero', S[28] + 1.5), pal('treinta', S[28] + 2)): H.mat(t, 'parcial', .6)
H.mat(S[29], 'aparece')
for t in (pal('cinco', S[31]), pal('diez', S[31] + .3), pal('veinte', S[31] + .6), pal('cero', S[31] + 1), pal('doce', S[31] + 1.3)): H.mat(t, 'resultado', .6)
H.mat(S[38], 'opera'); H.mat(S[39], 'resultado', .6)
H.mat(S[41], 'acierto', 1); H.mat(S[43], 'error'); H.mat(S[44], 'descarta'); H.mat(S[45], 'error'); H.mat(S[46], 'descarta'); H.mat(S[47], 'error'); H.mat(S[48], 'descarta')
H.mat(S[49], 'invita', .6)
H.guarda()
