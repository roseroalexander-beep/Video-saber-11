import sys; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
H = Hoja('videos/NN', 125.4, 'La comida del acuario', 'orquesta', 1001)
H.esc([(0, 'humor', .5), (6.33, 'amanecer', .42), (9.4, 'ajetreo', .42), (11.69, 'urgencia', .4), (16.06, 'calma', .38), (22.12, 'descubre', .4), (27.31, 'duda', .42), (31.08, 'ajetreo', .4), (36.76, 'humor', .45), (43.28, 'duda', .3, dict(capas=[])), (44.67, 'razona', .48), (52.68, 'trabajo', .45), (64.22, 'descubre', .5), (67.19, 'trabajo', .48), (74.72, 'urgencia', .45), (77.47, 'alivio', .48), (80.19, 'humor', .5), (85.6, 'tension', .4), (87.75, 'tension', .35), (91.13, 'humor', .55), (93.4, 'humor', .0, dict(capas=[])), (94.6, 'humor', .6), (95.13, 'triunfo', .55), (97.07, 'razona', .45), (113.49, 'cierre', .5)])
H.acentos([(6.33, 'cortina', .45), (64.22, 'sube', .5), (66.4, 'brillo', .55), (89.93, 'cae', .45), (93.63, 'golpe', .4), (95.13, 'sube_golpe', .6), (95.93, 'brillo', .5)])
H.vacio(43.28, 44.6, .25); H.vacio(93.45, 94.55, .12)
for a, b, k, v in [(5.0, 6.33, 'mar_calma', .35), (6.33, 11.69, 'parque', .42), (11.69, 17.2, 'cabina', .35), (17.2, 22.12, 'mar_calma', .4), (27.31, 36.76, 'cabina', .35), (36.76, 43.28, 'mar_calma', .4), (44.67, 56.64, 'cabina', .35), (56.64, 59.06, 'mar_calma', .38), (59.06, 61.75, 'cabina', .35), (64.22, 76.0, 'cabina', .35), (76.0, 113.49, 'mar_calma', .38), (113.49, 117.4, 'parque', .45), (117.4, 125.4, 'mar_calma', .35)]: H.amb(a, b, k, v)
H.cortes([6.33, 9.4, 11.69, 13.34, 16.06, 17.2, 19.81, 22.12, 24.93, 27.31, 31.08, 36.76, 44.67, 48.3, 50.75, 52.68, 54.47, 56.64, 59.06, 61.75, 64.22, 67.19, 74.72, 76.0, 77.47, 80.19, 83.31, 85.6, 87.75, 89.95, 91.13, 93.4, 94.6, 96.0, 97.0, 99.18, 104.02, 108.17, 113.49, 117.4], .14)
# piscina, plaza y gaviotas
H.pel(5.1, 'aleteo', .25, .3); H.pel(5.6, 'aleteo', .22, .4); H.pel(6.6, 'birds_2', .22, -.2, a=0, b=2.4); H.pel(17.4, 'water_splash_1', .18, -.3); H.pel(20.0, 'aleteo', .22, .3)
for t in (22.3, 23.1, 24.0, 25.2, 26.3, 62.0, 63.2): H.pel(t, 'bubble_1' if t % 2 < 1 else 'bubble_2', .22, 0)
# cocina: hoja, reloj, puerta, la caja de pescado
H.pel(12.3, 'agarre', .35, .2); H.pel(12.5, 'papel', .25, .2)
for t in (13.4, 14.4, 15.4, 27.5, 28.5, 29.5, 74.8, 75.8): H.pel(t, 'tictac', .3, -.3)
H.pel(16.15, 'papel', .25, .1); H.pel(31.15, 'puerta', .3, .5); H.pasos(31.3, 34.3, .55, .2, pan=.3); H.pel(34.5, 'caja', .4, .2)
# la nutria hace malabares con la piedra
for i in range(6): H.pel(37.6 + i * .8, 'agarre', .14, -.1)
H.pel(42.85, 'slide_whistle_1', .2, 0)
# paso 1 y paso 2: baldes y pescados
for i, t in enumerate((44.9, 45.3, 45.7, 46.1)): H.pel(t, 'caja', .25, -.3 + .2 * i)
H.pel(48.5, 'agarre', .3, .2)
for a, b in ((54.47, 56.4), (59.06, 61.5)):
    t = a + .4
    while t < b: H.pel(t, 'agarre', .2, -.1); t += .7
H.pel(56.8, 'aleteo', .25, .2); H.pel(57.4, 'aleteo', .2, .3)
H.pel(64.4, 'lapiz', .25, .2); H.pel(65.3, 'lapiz', .22, .2)
# turno: la báscula
for t in (68.39, 70.0, 71.48, 73.35): H.pel(t - .5, 'caja', .3, -.3); H.pel(t + .25, 'beep_1', .22, -.3)
# Nuria sale con el carrito y alimenta a las nutrias
H.pel(75.95, 'puerta', .25, -.3); H.pel(76.1, 'desliza', .3, -.2); H.pasos(76.0, 77.4, .5, .18)
H.pel(78.6, 'water_splash_1', .2, -.2); H.pel(78.1, 'eating_1', .18, -.2); H.pel(80.4, 'water_splash_2', .18, -.2)
# Pau y el balde más grande
H.pel(80.4, 'papel', .2, .2); H.pel(84.0, 'caja', .35, .2); H.pel(84.9, 'sparkle_1', .18, .2); H.pel(85.8, 'agarre', .25, .1)
H.pel(87.95, 'whoosh_1', .2, .2); H.pel(88.45, 'pop', .18, .2)
# el león marino sale del agua, muy digno, y se lleva el balde
H.pel(91.35, 'water_splash_3', .45, .3)
for t in (91.95, 92.35, 92.75, 93.15): H.pel(t, 'palmada', .22, .3)
H.pel(93.65, 'metal', .35, .3); H.pel(94.15, 'water_splash_1', .5, .3)
H.pel(94.65, 'laugh_2', .3, -.3, a=0, b=2.2); for_ = [H.pel(96.05 + i * .3, 'aleteo', .25, .3) for i in range(3)]; H.pel(96.1, 'birds_1', .18, .3, a=0, b=1.5)
H.pel(97.2, 'papel', .25, 0)
# descartes: las nutrias tiran del mismo pescado, la hoja arrugada, el balde correcto
H.pel(99.5, 'water_splash_1', .2, -.2); H.pel(101.6, 'water_splash_2', .18, -.2); H.pel(102.6, 'eating_2', .2, -.2)
H.pel(104.1, 'papel_arruga', .35, .2, dur=.8); H.pel(106.0, 'whoosh_fast', .2, .1); H.pel(106.85, 'caja', .3, 0); H.pel(107.05, 'palmada', .3, -.2); H.pel(107.35, 'palmada', .28, -.2)
for t in (109.3, 111.0, 112.7): H.pel(t, 'water_splash_2', .2, -.2)
H.pasos(108.5, 112.5, .6, .15, pan=.3)
# cierre: se abren las puertas, entra el público; gaviotas y el león marino saluda
H.pel(113.5, 'campana', .3, .3); H.pel(113.7, 'desliza', .3, .3); H.pel(114.6, 'crowd_cheer', .12, .3, a=0, b=2.5); H.pel(117.6, 'birds_3', .2, 0, a=0, b=2.5); H.pel(118.6, 'water_splash_1', .2, 0)
# la matemática
H.mat(5.2, 'aparece'); H.mat(6.5, 'dato'); H.mat(10.3, 'aparece')
for i in range(4): H.mat(13.4 + i * .25, 'dato', .5)
for t in (17.2, 19.81, 22.12, 24.93): H.mat(t, 'dato')
H.mat(27.4, 'aparece'); H.opc([31.08, 33.84, 36.76, 39.99])
H.mat(44.8, 'aparece'); H.mat(48.7, 'dato'); H.mat(49.98, 'opera'); H.mat(50.75, 'resultado')
for a, r in ((54.97, 55.74), (57.22, 58.52), (59.91, 60.73), (62.25, 63.2)): H.mat(a, 'opera'); H.mat(r, 'resultado')
for i in range(4): H.mat(65.0 + i * .35, 'dato', .6)
H.mat(66.5, 'acierto', .7)
for i in range(4): H.mat(74.8 + i * .23, 'suma', .7, i=i)
H.mat(75.8, 'resultado'); H.mat(78.41, 'acierto', .6)
H.mat(80.6, 'aparece'); H.mat(84.43, 'error', .5); H.mat(88.05, 'error'); H.mat(89.93, 'error')
H.mat(91.4, 'opera'); H.mat(91.9, 'resultado'); H.mat(93.75, 'aparece', .6)
H.mat(95.93, 'acierto', 1); H.mat(99.18, 'descarta'); H.mat(101.5, 'error'); H.mat(104.02, 'descarta'); H.mat(106.8, 'error'); H.mat(108.17, 'descarta'); H.mat(111.06, 'error'); H.mat(112.3, 'acierto', .6)
H.mat(113.6, 'invita'); H.mat(116.5, 'invita'); H.mat(121.3, 'invita')
H.guarda()
