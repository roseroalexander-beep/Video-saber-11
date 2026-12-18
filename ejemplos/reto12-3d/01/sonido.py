import sys, json; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
A = json.load(open('videos/01/al.json')); S = [x['t0'] for x in A['sents']]; W = A['words']
def pal(p, desde=0):
    import unicodedata, re
    n = lambda w: re.sub(r'[^a-zñ0-9]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower()) if unicodedata.category(c) != 'Mn'))
    for w in W:
        if n(w[0]).startswith(p) and w[1] >= desde - .05: return w[1]
    return desde
tSec = pal('seco', S[40]); tCam = tSec + .25; tRis = tCam + 1.8; tAbu = S[40] + .15; t20 = pal('veinte', S[33])
CORTES = [S[2], S[3], 17.4, S[4], S[5], S[6], 35.6, S[12], S[13], S[15], S[17], S[19], S[22], S[24], S[26], S[29], S[32], 93.9, S[34], S[35], S[36], S[37], S[38], S[40], tRis, S[42], S[43], S[45], 130.6, S[47], S[49], 147.2]
H = Hoja('videos/01', 155.4, 'El pueblo de la lluvia', 'selva', 1201)
H.esc([(0, 'intriga', .45), (5.0, 'misterio', .38), (S[2], 'calma', .4), (S[3], 'urgencia', .38), (S[4], 'tension', .36), (S[5], 'razona', .4),
       (S[6], 'amanecer', .42), (35.6, 'alivio', .48), (38.6, 'duda', .35), (S[12], 'humor', .45), (S[13], 'duda', .38), (S[17], 'intriga', .38),
       (S[21], 'duda', .0, dict(capas=[])), (S[22] - .3, 'razona', .45), (S[26], 'trabajo', .42), (S[29], 'descubre', .45), (S[32], 'urgencia', .52),
       (S[34], 'urgencia', .42), (S[35], 'humor', .48), (S[37], 'duda', .36), (S[38], 'alivio', .4), (S[40], 'humor', .5), (tCam, 'humor', .0, dict(capas=[])), (tRis, 'humor', .58),
       (S[42], 'triunfo', .5), (S[43], 'razona', .42), (S[47], 'calma', .4), (S[49], 'cierre', .5)])
H.acentos([(5.0, 'cortina', .4), (S[32], 'sube', .45), (t20, 'golpe', .45), (pal('empinado', S[34]), 'brillo', .5), (tCam - .05, 'golpe', .4), (tRis, 'sube_golpe', .5), (S[41], 'brillo', .6)])
H.vacio(S[21], S[21] + 1.6, .2); H.vacio(tCam + .05, tRis - .05, .12)
for a, b, k, v in [(0, 5.0, 'lluvia', .3), (5.0, S[2], 'lluvia', .5), (S[2], S[4], 'lluvia', .42), (S[4], S[5], 'aguacero', .42), (S[5], S[6], 'lluvia', .4),
                   (S[6], 33.6, 'lluvia', .36), (33.6, 35.5, 'aguacero', .45), (35.5, 39.3, 'parque', .35), (39.3, S[12], 'lluvia', .4), (S[12], S[13], 'aguacero', .4), (S[13], S[26], 'sala_tormenta', .3),
                   (S[26], S[29], 'aguacero', .4), (S[29], S[32], 'sala_tormenta', .3), (S[32], S[34], 'aguacero', .55), (S[34], S[35], 'aguacero', .4),
                   (S[35], S[38], 'sala_tormenta', .28), (S[38], S[40], 'parque', .35), (S[40], S[42], 'sala_tormenta', .26), (S[42], S[43], 'aguacero', .35), (S[43], S[47], 'sala_tormenta', .26), (S[47], S[49], 'noche', .4), (S[49], 155.4, 'lluvia', .3)]: H.amb(a, b, k, v)
H.cortes(CORTES, .14)
# película: la canoa, Dayana bajo la lluvia, el pluviómetro
for t in (10.2, 11.0, 11.8, 12.6): H.pel(t, 'water_splash_1', .16, -.2)
H.pasos(S[3] + .1, 20.0, .5, .25, pan=-.3); H.pel(18.0, 'tictac', .25, 0); H.pel(19.0, 'tictac', .25, 0)
H.pel(22.0, 'water_splash_1', .2, .2); H.pel(27.0, 'gota', .35, .3); H.pel(27.3, 'gota', .3, .3); H.pel(27.6, 'gota', .3, .3)
H.pel(30.0, 'gallo', .3, .3)
for t in (pal('cero', 29.9), pal('diez', 32), pal('cuarenta', 33.8)): H.pel(t + .1, 'lapiz', .2, -.2)
H.pel(34.0, 'trueno', .22, 0, d=2)
H.pel(35.9, 'birds_1', .2, .3, a=0, b=2.4); H.pasos(35.7, 37.0, .5, .22, pan=.4)
for t in (36.1, 36.5, 36.9, 37.3): H.pel(t, 'agarre', .25, .3)
for t in (38.4, 38.8, 39.2): H.pel(t, 'agarre', .25, .3)
H.pasos(38.2, 39.35, .5, .2, pan=.5); H.pel(39.6, 'trueno', .25, 0, d=3)
H.pasos(S[12], S[12] + 1.7, .26, .3, k='carrera', pan=-.3); H.pel(S[12] + 1.9, 'water_splash_1', .3, 0)
H.pel(S[13] + .4, 'papel', .35, -.2); H.pel(47.5, 'lapiz', .2, .3); H.pel(51.0, 'lapiz', .2, .3)
H.pel(S[17] + .3, 'static_1', .22, .2, a=0, b=1.6); H.pel(57.1, 'agarre', .25, .2)
H.pel(66.0, 'lapiz', .2, .3); H.pel(70.2, 'lapiz', .2, .3); H.pel(S[26] + .3, 'river_1', .25, 0, a=0, b=4)
H.pel(S[29] + .5, 'boton', .35, .3); H.pel(S[29] + .8, 'static_2', .2, .2, a=0, b=1.4); H.pel(88.3, 'static_3', .18, .3, a=0, b=1.2)
H.pel(S[32] + .2, 'trueno', .4, 0, d=2); H.pel(93.5, 'gota', .4, 0); H.pel(94.2, 'gota', .35, 0)
H.pasos(S[34] - .2, S[35] + .3, .55, .22, pan=.4); H.pel(S[35] + .3, 'papel', .35, -.2)
H.pel(tAbu, 'puerta', .3, -.4); H.pasos(tAbu, tAbu + 1.2, .55, .2, pan=-.3); H.pel(tCam - .35, 'whoosh_fast', .3, 0); H.pel(tCam, 'pop', .35, 0)
H.pel(tRis + .05, 'laugh_2', .32, .1, a=0, b=2.0)
H.pel(S[42] + .2, 'caja', .35, .2); H.pel(S[42] + .65, 'water_splash_1', .35, .2); H.pel(S[42] + 1.0, 'palmada', .25, .2)
H.pel(S[43] + .5, 'lapiz', .35, 0); H.pel(S[44] + .6, 'lapiz', .3, 0); H.pel(S[46] + .3, 'lapiz', .3, 0); H.pel(S[46] + 2.5, 'lapiz', .25, 0)
for t in (S[47] + .4, S[47] + 1.4, S[47] + 2.4, S[47] + 3.4, S[47] + 4.4): H.pel(t, 'water_splash_1', .14, .2)
H.pel(S[49] + .2, 'perro_lejos', .18, .4)
# matemática
H.mat(5.2, 'aparece'); H.mat(S[3] + .6, 'aparece', .6); H.mat(S[5] + .3, 'aparece', .6)
for i, t in enumerate((pal('cero', 29.9), pal('diez', 32), pal('cuarenta', 33.8), pal('sesenta', 35.6), pal('sesenta', 37.6), pal('noventa', 39.5))): H.mat(t, 'valor', .7, x=i, lo=0, hi=5)
H.mat(S[12], 'aparece'); H.opc([S[13], S[15], S[17], S[19]])
H.mat(S[22], 'aparece'); H.mat(pal('toda', S[23]), 'dato'); H.mat(pal('final', S[25]), 'opera')
H.mat(S[26], 'aparece')
for t in (pal('diez', S[28]), pal('treinta', S[28] + .5), pal('veinte', S[28] + 1), pal('cero', S[28] + 1.5), pal('treinta', S[28] + 2)): H.mat(t, 'parcial', .6)
H.mat(S[29], 'aparece')
for t in (pal('cinco', S[31]), pal('diez', S[31] + .3), pal('veinte', S[31] + .6), pal('cero', S[31] + 1), pal('doce', S[31] + 1.3)): H.mat(t, 'resultado', .6)
H.mat(S[34] + .3, 'aparece'); H.mat(S[35] + .3, 'aparece'); H.mat(S[36] + .2, 'dato')
H.mat(S[38], 'opera'); H.mat(S[39], 'resultado', .6)
H.mat(S[41], 'acierto', 1); H.mat(S[43], 'error'); H.mat(S[44], 'descarta'); H.mat(S[45], 'error'); H.mat(S[46], 'descarta'); H.mat(S[47], 'error'); H.mat(S[48], 'descarta')
H.mat(S[49], 'invita', .6)
H.guarda()
