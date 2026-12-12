import sys; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
H = Hoja('videos/NN', 134.5, 'La rana dorada', 'selva', 1002)
H.esc([(0, 'intriga', .45), (7.72, 'misterio', .42), (10.99, 'calma', .4), (15.55, 'trabajo', .42), (18.62, 'urgencia', .4), (21.83, 'descubre', .42), (24.43, 'razona', .42), (33.42, 'duda', .42), (39.84, 'humor', .48),
       (47.12, 'duda', .3, dict(capas=[])), (49.28, 'razona', .48), (55.98, 'calma', .42), (61.82, 'razona', .45), (67.48, 'tension', .42), (75.68, 'triunfo', .5), (79.6, 'descubre', .45), (86.45, 'tension', .4),
       (89.55, 'tension', .35), (91.49, 'duda', .36), (97.13, 'humor', .5), (102.6, 'humor', .0, dict(capas=[])), (103.84, 'triunfo', .55), (106.37, 'razona', .45), (117.33, 'alivio', .45), (122.02, 'cierre', .5)])
H.acentos([(7.72, 'cortina', .45), (28.8, 'brillo', .45), (74.19, 'brillo', .5), (77.6, 'sube', .5), (90.14, 'cae', .45), (100.58, 'golpe', .4), (103.9, 'sube_golpe', .6), (104.73, 'brillo', .5)])
H.vacio(47.12, 49.3, .25); H.vacio(102.6, 103.85, .12)
for a, b, k, v in [(5.0, 67.48, 'lluvia', .42), (67.48, 79.6, 'aguacero', .38), (79.6, 134.5, 'lluvia', .4)]: H.amb(a, b, k, v)
H.cortes([7.72, 10.99, 13.0, 15.55, 18.62, 21.83, 24.43, 28.74, 33.42, 39.84, 43.4, 49.28, 55.98, 61.82, 67.48, 75.68, 79.6, 86.45, 89.55, 91.49, 97.13, 102.6, 103.84, 106.37, 110.93, 117.33, 122.02, 127.4], .14)
# la selva: trueno lejano, aves, ranas del charco
H.pel(8.1, 'trueno', .22, -.3); H.pel(9.2, 'birds_1', .14, .4, a=0, b=2.0); H.pel(128.2, 'trueno', .18, .3); H.pel(122.6, 'birds_2', .16, -.3, a=0, b=2.4)
for t, k in [(29.0, 'frog_1'), (30.6, 'frog_2'), (32.3, 'frog_3'), (80.0, 'frog_2'), (82.6, 'frog_1'), (85.0, 'frog_3'), (117.6, 'frog_1'), (119.9, 'frog_2'), (12.2, 'frog_3'), (22.4, 'frog_1')]: H.pel(t, k, .2, -.3)
# Daira llega con la caja bajo la lluvia
H.pasos(5.0, 7.0, .5, .25, pan=.3); H.pel(7.2, 'caja', .35, .2); H.pasos(8.0, 9.4, .5, .2, pan=.2)
# medir, anotar, la radio
H.pel(11.3, 'papel', .22, 0); H.pel(13.4, 'gota', .2, 0); H.pel(14.6, 'gota', .18, 0)
for t in (15.9, 16.7, 17.5, 50.0, 51.1, 52.3, 53.5): H.pel(t, 'lapiz', .22, -.2)
H.pel(16.2, 'caja', .2, .3); H.pel(17.4, 'caja', .2, .3)
H.pel(18.75, 'rele', .3, -.2); H.pel(18.95, 'static_1', .2, -.2, a=0, b=1.6); H.pel(25.3, 'metal', .2, .2); H.pel(26.5, 'metal', .15, .2)
H.pel(33.6, 'rele', .15, -.2)
# la rana se escapa: ocho brincos y Daira detrás
for i in range(8): H.pel(41.2 + i * .82, 'pop_2', .16, .2 - i * .06)
H.pel(41.0, 'boing_1', .15, .3); H.pasos(44.6, 46.3, .42, .24, pan=-.1); H.pel(46.95, 'whoosh_fast', .2, -.2)
# la devuelve; otra pequeña vuelve al charco
H.pel(52.2, 'caja', .25, .2); H.pel(59.05, 'water_splash_1', .22, -.3); H.pel(59.35, 'bubble_1', .15, -.3)
H.pel(62.5, 'caja', .25, .2); H.pel(66.8, 'caja', .22, .2); H.pasos(62.2, 64.4, .5, .15, pan=-.3)
H.pel(67.6, 'papel', .25, 0); H.pel(73.7, 'agarre', .25, -.1)
# turno: la radio y las 20 cajas
H.pel(75.75, 'rele', .3, .1); H.pel(76.0, 'static_2', .22, .1, a=0, b=1.4)
for i in range(10): H.pel(76.96 + i * .175, 'caja', .2, .3)
for t in (78.9, 79.2, 79.5): H.pel(t, 'palmada', .25, .3)
# la cuenta de Daira, cámara lenta con la radio
H.pel(87.0, 'lapiz', .2, .2); H.pel(88.0, 'lapiz', .2, .2); H.pel(89.6, 'whoosh_deep', .25, 0); H.pel(90.1, 'agarre', .25, 0)
H.pel(93.5, 'frog_2', .16, -.2); H.pel(94.95, 'hit_1', .12, -.2)
# el humor: discuten, la rana salta a la gorra y vota; Daira se ríe
H.pel(97.4, 'papel', .2, 0); H.pel(99.62, 'boing_2', .3, -.1); H.pel(100.55, 'pop', .25, -.1); H.pel(102.25, 'cartoon_1', .18, -.1)
H.pel(103.95, 'laugh_2', .3, .2, a=0, b=2.3)
H.pel(107.95, 'pop_2', .15, -.3); H.pel(108.45, 'water_splash_2', .2, -.3)
H.pel(111.0, 'rele', .25, -.1); H.pel(111.2, 'static_3', .18, -.1, a=0, b=1.2)
H.pel(122.3, 'palmada', .2, 0)
# la matemática
H.mat(5.2, 'aparece'); H.mat(7.9, 'aparece'); H.mat(11.1, 'aparece')
for i in range(4): H.mat(15.7 + i * .45, 'dato', .5)
H.mat(18.7, 'aparece'); H.mat(21.9, 'dato'); H.mat(24.6, 'aparece'); H.mat(26.9, 'dato'); H.mat(28.8, 'resultado'); H.mat(30.8, 'dato'); H.mat(31.5, 'dato')
H.mat(33.5, 'aparece'); H.opc(list((39.9, 41.55, 43.12, 45.0)))
H.mat(49.4, 'aparece'); H.mat(52.4, 'dato'); H.mat(53.03, 'resultado'); H.mat(54.13, 'opera'); H.mat(54.9, 'resultado', .6)
H.mat(56.1, 'aparece'); H.mat(57.5, 'dato'); H.mat(59.07, 'opera'); H.mat(61.88, 'resultado'); H.mat(64.63, 'resultado')
H.mat(67.6, 'aparece'); H.mat(69.13, 'dato'); H.mat(71.61, 'opera'); H.mat(74.19, 'resultado'); H.mat(74.5, 'acierto', .6)
H.mat(79.45, 'aparece'); H.mat(79.9, 'dato'); H.mat(83.37, 'dato')
for i in range(2): H.mat(84.45 + i * .3, 'suma', .6, i=i)
H.mat(85.15, 'acierto', .5)
H.mat(86.6, 'aparece'); H.mat(88.73, 'dato'); H.mat(90.14, 'error'); H.mat(91.0, 'error', .5)
H.mat(91.6, 'aparece'); H.mat(93.17, 'error'); H.mat(95.6, 'error', .5); H.mat(97.4, 'aparece')
H.mat(104.73, 'acierto', 1); H.mat(106.57, 'descarta'); H.mat(108.72, 'error'); H.mat(111.12, 'descarta'); H.mat(112.56, 'error'); H.mat(117.63, 'descarta'); H.mat(120.05, 'error')
H.mat(122.3, 'invita'); H.mat(125.5, 'invita'); H.mat(130.9, 'invita')
H.guarda()
