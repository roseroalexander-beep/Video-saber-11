import sys; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
H = Hoja('videos/09', 143.6, 'La miel de los tres apiarios', 'andina', 909)
H.esc([(0, 'humor', .5), (6.2, 'amanecer', .45), (8.4, 'calma', .45), (13.2, 'trabajo', .42), (19.3, 'urgencia', .4), (21.8, 'calma', .42), (35.9, 'duda', .45), (49.19, 'duda', .3, dict(capas=[])), (50.96, 'razona', .5), (62.5, 'descubre', .55), (68.2, 'razona', .5), (74.9, 'descubre', .5), (80.4, 'humor', .5), (88.3, 'tension', .45), (94.3, 'tension', .45), (100.1, 'humor', .55), (108.9, 'alivio', .5), (113.8, 'humor', .5), (116.4, 'triunfo', .55), (118.1, 'razona', .45), (131.7, 'cierre', .5)])
H.acentos([(6.25, 'cortina', .45), (62.53, 'sube', .5), (67.3, 'brillo', .55), (73.4, 'brillo', .55), (88.83, 'golpe', .4), (97.2, 'cae', .4), (104.23, 'golpe', .35), (110.81, 'sube_golpe', .5), (116.49, 'sube_golpe', .6), (117.25, 'brillo', .5)])
H.vacio(49.19, 50.9, .25)
H.amb(5.0, 50.9, 'parque', .45); H.amb(50.96, 62.4, 'cabina', .35); H.amb(62.5, 94.2, 'parque', .45); H.amb(94.31, 97.1, 'cabina', .35); H.amb(97.2, 143.6, 'parque', .45)
H.cortes([6.25, 8.4, 13.29, 19.38, 21.82, 29.0, 32.23, 35.95, 40.73, 44.54, 50.96, 62.53, 68.27, 74.96, 80.48, 88.3, 91.0, 94.31, 97.2, 100.15, 103.93, 108.92, 113.8, 116.49, 121.91, 126.47, 131.76, 138.0], .14)
# zumbidos de abejas: suben cuando la cámara está cerca de las colmenas o de la abeja
for a, b, v in ((5.0, 21.8, .12), (21.8, 35.9, .2), (62.5, 68.2, .14), (74.9, 80.4, .2), (102.4, 116.4, .18)):
    t = a
    while t < b: H.pel(t, 'zumbido', v, 0, dur=min(2.0, b - t)); t += 2.0
H.pasos(9.0, 13.2, .55, .25, pan=.4); H.pel(11.5, 'papel', .2, .4)
H.pel(14.0, 'aire', .25, -.3); H.pel(15.5, 'aire', .25, -.3)
H.pasos(22.0, 35.0, .8, .15, pan=-.3)
for i in range(10): H.pel(36.3 + i * .45, 'boton', .14, .3)
H.pasos(38.6, 43.6, .55, .2, pan=-.2); H.pel(44.2, 'palmada', .3, 0)
H.pel(51.2, 'agarre', .3, -.2); [H.pel(53.4 + i * 1.8, 'metal', .2, -.2) for i in range(4)]
H.pel(80.6, 'palmada', .35, 0); H.pel(81.0, 'laugh_1', .15, .2, a=0, b=.8)
for i in range(6): H.pel(91.2 + i * .35, 'boton', .14, .3)
H.pel(94.5, 'metal', .25, -.2); H.pel(97.3, 'papel', .25, 0); H.pel(99.1, 'agarre', .25, 0)
H.pel(105.0, 'laugh_1', .12, -.4, a=0, b=.8); H.pel(109.3, 'papel', .35, 0); H.pel(110.5, 'papel', .3, 0); H.pel(112.3, 'papel', .35, 0)
H.pel(114.5, 'laugh_crowd', .1, 0, a=0, b=1.4); H.pel(117.5, 'palmada', .3, 0); H.pel(117.9, 'palmada', .3, 0); H.pel(121.0, 'aire', .2, .4); H.pel(121.3, 'laugh_1', .2, .3, a=0, b=1.2)
# la matemática
H.mat(.4, 'opera'); H.mat(.8, 'error'); H.mat(1.4, 'opera'); H.mat(2.1, 'dato'); H.mat(2.9, 'error')
H.mat(13.7, 'cuenta', .5, n=7, paso=.1); H.mat(15.5, 'error'); H.mat(16.5, 'dato')
H.mat(22.0, 'aparece'); H.mat(24.7, 'dato'); H.mat(27.63, 'dato'); H.mat(29.6, 'dato'); H.mat(30.68, 'dato'); H.mat(32.96, 'dato'); H.mat(34.42, 'dato')
H.opc([41.87, 43.63, 44.54, 45.64])
for t in (53.34, 55.1, 58.0): H.mat(t, 'opera'); H.mat(t + .5, 'resultado', .6)
H.mat(60.6, 'acierto', .7)
H.mat(68.6, 'dato'); H.mat(71.6, 'opera'); H.mat(73.5, 'acierto', .9)
H.mat(75.9, 'cuenta', .5, n=2, paso=.1); H.mat(76.4, 'cuenta', .5, n=4, paso=.1); H.mat(77.3, 'cuenta', .5, n=6, paso=.1); H.mat(78.5, 'acierto', .6); H.mat(79.2, 'error')
H.mat(84.4, 'opera'); H.mat(88.83, 'error'); H.mat(91.1, 'opera'); H.mat(93.0, 'error')
H.mat(94.6, 'aparece'); H.mat(95.5, 'aparece'); H.mat(97.4, 'error'); H.mat(98.2, 'error')
H.mat(109.5, 'descarta'); H.mat(110.7, 'resultado', .7); H.mat(112.6, 'acierto', .7)
H.mat(117.25, 'acierto', 1); H.mat(118.1, 'descarta'); H.mat(120.3, 'error'); H.mat(121.91, 'descarta'); H.mat(122.9, 'error'); H.mat(126.47, 'descarta'); H.mat(129.6, 'error')
H.mat(131.9, 'invita'); H.mat(135.2, 'invita'); H.mat(139.8, 'invita')
H.guarda()
