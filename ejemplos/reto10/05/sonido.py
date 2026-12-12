import sys; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
H = Hoja('videos/NN', 105.0, 'El aire del buceo', 'orquesta', 1005)
H.esc([(0, 'intriga', .45), (7.6, 'amanecer', .42), (10.26, 'calma', .4), (16.42, 'trabajo', .4), (21.83, 'descubre', .45), (28.34, 'duda', .42), (30.98, 'humor', .45), (36.38, 'duda', .3, dict(capas=[])),
       (38.12, 'razona', .48), (46.08, 'trabajo', .45), (50.59, 'razona', .45), (56.91, 'triunfo', .5), (61.2, 'alivio', .45), (65.55, 'tension', .4), (71.6, 'tension', .35), (73.6, 'amenaza', .4),
       (77.99, 'humor', .5), (80.9, 'humor', .0, dict(capas=[])), (81.6, 'humor', .5), (82.85, 'triunfo', .55), (84.9, 'calma', .42), (91.5, 'alivio', .45), (95.86, 'cierre', .5)])
H.acentos([(7.6, 'cortina', .45), (15.2, 'brillo', .4), (27.2, 'sube', .4), (45.0, 'brillo', .45), (55.6, 'brillo', .5), (59.75, 'sube', .5), (69.94, 'cae', .45), (75.88, 'cae', .5), (80.14, 'golpe', .35), (83.4, 'sube_golpe', .6), (83.82, 'brillo', .5)])
H.vacio(36.38, 38.1, .25); H.vacio(80.9, 81.6, .12)
for a, b, k, v in [(5.0, 7.6, 'mar_calma', .3), (7.6, 10.26, 'mar_calma', .45), (10.26, 91.5, 'mar_calma', .22), (91.5, 105.0, 'mar_calma', .45)]: H.amb(a, b, k, v)
H.cortes([7.6, 10.26, 13.68, 16.42, 21.83, 28.34, 30.98, 38.12, 46.08, 50.59, 56.91, 59.6, 61.2, 65.55, 71.6, 73.6, 77.99, 82.85, 84.9, 88.0, 91.5, 95.86], .14)
# respiración por el regulador y burbujas
for t in (5.3, 6.5, 11.0, 14.2, 17.5, 20.6, 29.0, 47.0, 48.0, 49.0, 52.0, 66.0, 74.5, 86.0):
    H.pel(t, 'breathing_1' if int(t) % 2 else 'breathing_2', .16, 0, a=0, b=1.0); H.pel(t + 1.0, 'bubble_1' if int(t) % 2 else 'bubble_2', .2, .1)
H.pel(8.0, 'water_splash_1', .2, .3); H.pel(8.4, 'birds_1', .1, -.3, a=0, b=1.5)
H.pel(12.6, 'metal', .15, -.1); H.pel(51.3, 'metal', .15, -.1); H.pel(58.5, 'ticking_1', .15, 0, a=0, b=1.5); H.pel(59.8, 'beep_2', .18, 0)
H.pel(32.0, 'sparkle_1', .15, -.2); H.pel(71.7, 'whoosh_deep', .22, -.2); H.pel(75.9, 'heartbeat', .2, 0, a=0, b=2.0)
H.pel(80.2, 'cartoon_2', .2, .2); H.pel(80.5, 'pop_1', .15, .2); H.pel(80.8, 'pop_2', .15, .2); H.pel(81.7, 'boing_1', .18, .2)
H.pel(91.8, 'water_splash_2', .3, .2); H.pel(92.3, 'water_splash_1', .25, -.1); H.pel(93.3, 'laugh_3', .25, .2, a=0, b=1.8); H.pel(96.2, 'birds_2', .14, -.2, a=0, b=2.4)
# la matemática
H.mat(5.2, 'aparece'); H.mat(7.8, 'aparece'); H.mat(10.4, 'aparece'); H.mat(14.38, 'dato'); H.mat(19.0, 'dato'); H.mat(23.28, 'dato'); H.mat(27.2, 'dato')
H.mat(28.5, 'aparece'); H.opc([31.04, 32.59, 34.07, 35.8])
H.mat(38.3, 'aparece'); H.mat(42.42, 'opera'); H.mat(44.54, 'resultado'); H.mat(46.3, 'aparece'); H.mat(47.85, 'opera'); H.mat(48.87, 'resultado')
H.mat(50.8, 'aparece'); H.mat(53.88, 'opera'); H.mat(55.6, 'resultado'); H.mat(56.0, 'acierto', .6)
H.mat(61.4, 'aparece'); H.mat(65.8, 'aparece'); H.mat(68.3, 'opera'); H.mat(69.94, 'error'); H.mat(71.9, 'dato'); H.mat(72.39, 'error', .5); H.mat(75.88, 'error')
H.mat(78.3, 'aparece'); H.mat(83.4, 'acierto', 1); H.mat(85.03, 'descarta'); H.mat(86.5, 'error'); H.mat(88.15, 'descarta'); H.mat(89.9, 'error'); H.mat(91.75, 'descarta'); H.mat(93.4, 'error')
H.mat(96.1, 'invita'); H.mat(98.6, 'invita'); H.mat(101.2, 'invita')
H.guarda()
