import sys; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
H = Hoja('videos/05', 141.0, 'Dos sillas en el cine', 'orquesta', 905)
H.esc([(0, 'humor', .5), (9.1, 'ajetreo', .42), (14.0, 'humor', .45), (21.0, 'duda', .42), (23.9, 'intriga', .45), (29.8, 'humor', .45), (34.85, 'duda', .45), (58.7, 'duda', .3, dict(capas=[])), (60.37, 'razona', .5), (70.6, 'descubre', .55), (75.7, 'razona', .5), (81.25, 'descubre', .5), (85.1, 'humor', .55), (91.05, 'intriga', .45), (98.3, 'misterio', .4), (101.6, 'humor', .5), (107.9, 'tension', .42), (109.3, 'humor', .55), (112.2, 'triunfo', .55), (113.7, 'razona', .45), (130.0, 'cierre', .5)])
H.acentos([(9.1, 'cortina', .45), (98.3, 'cae', .5), (89.15, 'golpe', .5), (107.98, 'brillo', .5), (112.26, 'sube_golpe', .6), (112.9, 'brillo', .5)])
H.vacio(58.75, 60.3, .25)
H.amb(5.0, 9.1, 'cabina', .45); H.amb(9.1, 23.85, 'ciudad', .3); H.amb(9.1, 23.85, 'cabina', .4); H.amb(23.9, 29.8, 'cabina', .4); H.amb(29.85, 34.8, 'ciudad', .3); H.amb(34.85, 130.0, 'cabina', .38)
H.cortes([9.16, 11.69, 14.07, 18.68, 21.05, 23.91, 29.85, 34.89, 38.95, 43.4, 48.25, 53.71, 60.37, 64.41, 70.63, 75.75, 81.3, 85.18, 91.11, 96.55, 98.31, 101.67, 103.29, 104.42, 106.22, 109.31, 110.96, 112.59, 119.38, 121.48, 126.09, 130.07, 133.4, 137.4], .14)
# gancho: el balde pasa en la oscuridad
H.pel(5.6, 'papel_arruga', .3, .2, dur=.6); H.pel(6.9, 'papel_arruga', .3, -.1, dur=.6); H.pel(8.1, 'agarre', .3, -.3)
# vestíbulo: celulares, la compra, el balde
H.pel(14.6, 'boton', .25, -.3); H.pel(15.0, 'boton', .25, -.3); H.pel(15.5, 'boton', .2, .3); H.pel(16.4, 'campana', .2, .2)
for i in range(6): H.pel(18.9 + i * .3, 'papel', .2, .3)
H.pel(19.9, 'agarre', .4, .3); H.pel(21.6, 'sigh_2', .2, -.2)
# Perla baja con la linterna
H.pel(24.0, 'boton', .3, .4); H.pasos(24.1, 29.6, .62, .22, pan=.4)
H.pel(31.2, 'laugh_1', .12, -.2, a=0, b=.8)
# Renata y Fabricio bajan; los desconocidos se sientan
H.pasos(53.8, 58.4, .5, .28, pan=.4); H.pasos(76.0, 80.4, .45, .22, pan=.1)
for t in (78.9, 79.6, 80.4): H.pel(t, 'metal', .18, 0)
# la moneda de Fabricio
H.pel(86.3, 'campana', .3, .3); H.pel(87.8, 'aire', .3, .3); H.pel(88.9, 'metal', .35, .3); H.pel(89.4, 'laugh_1', .25, .3, a=0, b=1.4)
# Perla alumbra; entran a la fila y se sientan
H.pel(91.25, 'boton', .3, .4); H.pasos(90.9, 96.2, .42, .22, pan=-.1); H.pel(95.5, 'metal', .2, .2); H.pel(96.3, 'metal', .2, -.3)
# se apagan las luces y el balde viaja
H.pel(98.35, 'apaga', .45, 0); H.pel(100.2, 'laugh_crowd', .12, 0, a=0, b=2.2)
for t in (101.95, 103.55, 104.7): H.pel(t, 'papel_arruga', .3, 0, dur=.6); H.pel(t + .45, 'agarre', .25, 0)
H.pel(106.1, 'laugh_crowd', .1, .1, a=0, b=1.8); H.pel(108.5, 'sigh_1', .3, -.3)
H.pel(109.6, 'papel', .3, -.3); H.pel(110.15, 'aire', .3, -.1); H.pel(111.0, 'laugh_1', .25, .2, a=0, b=1.2)
# la matemática
H.mat(5.3, 'aparece'); H.mat(5.9, 'dato'); H.mat(6.5, 'dato'); H.mat(7.3, 'error')
H.mat(14.6, 'dato'); H.mat(15.1, 'dato'); H.mat(18.9, 'aparece'); H.mat(21.35, 'error')
H.mat(24.3, 'cuenta', .6, n=5, paso=.15)
H.mat(27.7, 'valor', .7, x=2, lo=0, hi=5); H.mat(31.0, 'dato'); H.mat(30.05, 'parcial')
H.opc([38.95, 43.4, 48.25, 53.71])
H.mat(62.0, 'opera'); H.mat(63.4, 'resultado'); H.mat(64.6, 'opera'); H.mat(65.6, 'parcial'); H.mat(66.1, 'parcial'); H.mat(67.66, 'resultado')
for i, t in enumerate((70.93, 71.97, 72.93, 73.83)): H.mat(t, 'suma', .7, i=i)
H.mat(74.53, 'resultado'); H.mat(77.49, 'dato'); H.mat(78.4, 'valor', .7, x=4, lo=0, hi=10); H.mat(79.29, 'dato'); H.mat(80.1, 'valor', .7, x=6, lo=0, hi=10); H.mat(82.5, 'acierto', .6)
H.mat(88.9, 'error'); H.mat(89.3, 'dato'); H.mat(89.6, 'dato'); H.mat(91.3, 'aparece'); H.mat(95.0, 'parcial')
H.mat(96.75, 'cuenta', .5, n=6, paso=.15)
H.mat(98.6, 'aparece'); H.mat(101.0, 'resultado')
H.mat(112.9, 'acierto', 1); H.mat(113.73, 'descarta'); H.mat(116.5, 'error'); H.mat(119.38, 'descarta'); H.mat(121.7, 'opera'); H.mat(124.6, 'opera'); H.mat(126.09, 'descarta'); H.mat(127.0, 'error')
H.mat(130.2, 'invita'); H.mat(133.4, 'invita'); H.mat(137.4, 'invita')
H.guarda()
