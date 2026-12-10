import sys; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
H = Hoja('videos/03', 118.2, 'El doble de velocidad', 'andina', 903)
H.esc([(0, 'humor', .5), (7.55, 'amanecer', .45), (13.2, 'urgencia', .45), (20.1, 'intriga', .45), (27.8, 'trabajo', .5), (33.2, 'duda', .45), (43.69, 'duda', .3, dict(capas=[])), (45.53, 'razona', .5), (50.9, 'razona', .55), (56.8, 'razona', .58), (63.75, 'descubre', .66), (69.8, 'humor', .45), (74.7, 'humor', .5), (80.5, 'tension', .6), (84.7, 'humor', .55), (88.0, 'triunfo', .5), (91.9, 'humor', .4), (96.4, 'triunfo', .55), (106.9, 'cierre', .55)])
H.acentos([(7.55, 'cortina', .5), (13.2, 'sube', .4), (63.75, 'sube_golpe', .6), (69.8, 'cae', .4), (81.9, 'golpe', .5), (84.7, 'golpe', .6), (88.6, 'brillo', .5), (96.4, 'brillo', .6), (106.9, 'brillo', .5)])
H.vacio(43.7, 45.5, .25)
H.amb(5.4, 118.0, 'parque', .55)
H.cortes([7.55, 11.1, 13.21, 16.4, 20.13, 22.9, 25.44, 27.77, 30.39, 33.17, 37.66, 43.67, 45.53, 50.85, 56.79, 60.5, 63.75, 69.6, 72.27, 74.67, 78.12, 80.47, 83.78, 84.7, 88.0, 90.25, 91.87, 93.89, 96.36, 99.99, 102.0, 104.3, 106.67, 110.0, 113.6], .16)
# gancho: el tren pasa y el mantel vuela
H.pel(0.0, 'tren', .6, -.3, dur=5.4, v0=50, v1=30); H.pel(0.05, 'chirrido', .45, -.2, dur=5.3); H.pel(.5, 'aire', .6, .3); H.pel(1.2, 'zipper_3', .3, .2, a=.3, b=1.2)
H.pel(8.0, 'birds_1', .25, -.5, a=2, b=7); H.pel(12.0, 'cow_3', .2, .6, a=0, b=2.2)
H.pasos(13.3, 19.3, .55, .3, pan=-.2); H.pel(17.6, 'aire', .25, -.3)
[H.pel(20.4 + i * .5, 'metal', .3, .2) for i in range(8)]; H.pel(23.2, 'boton', .3, -.2); H.pel(25.6, 'tren', .3, -.6, dur=1.6, v0=0, v1=0); H.pel(25.6, 'zumbido', .4, -.6, dur=1.5)
H.pel(27.8, 'tren', .55, 0, dur=2.5, v0=40, v1=0); H.pel(27.95, 'chirrido', .4, 0, dur=2.3); H.pel(30.3, 'freno_aire', .5, -.2); H.pel(30.6, 'aire', .3, .3)
H.pasos(33.3, 43.5, .6, .25, pan=-.3); [H.pel(33.6 + i * .9, 'tictac', .25, -.3, i=i) for i in range(10)]
H.pasos(45.6, 50.8, .6, .25, pan=-.3); H.pasos(51.0, 56.6, .58, .3, pan=.3); H.pel(57.2, 'metal', .6, -.2); H.pel(57.6, 'metal', .4, -.2); H.pel(58.0, 'aire', .35, -.3)
H.pel(63.8, 'tren', .55, 0, dur=5.8, v0=80, v1=0); H.pel(64.5, 'chirrido', .4, 0, dur=4.9); [H.pel(64.4 + i * 1.15, 'rele', .5, -.5 + .3 * i) for i in range(4)]
H.pel(72.4, 'boton', .3); H.pel(75.8, 'metal', .5, .2); H.pel(76.2, 'metal', .3, .2); H.pel(78.25, 'zipper_3', .4, .2, a=.3, b=1.2); H.pel(78.65, 'glass_clink_1', .3, .2, a=0, b=.6); H.pel(79.0, 'papel', .3, .2)
H.pel(80.5, 'tren', .6, -.6, dur=1.45, v0=80, v1=80); H.pel(81.95, 'tren', .7, 0, dur=7.4, v0=80, v1=0); H.pel(82.0, 'chirrido', .55, 0, dur=7.2); H.pel(83.0, 'aire', .8, .4); H.pel(84.8, 'whoosh_deep', .5, .2, a=.1, b=2.0); H.pel(85.6, 'zipper_3', .5, .3, a=.2, b=1.5); H.pel(87.0, 'agarre', .4, .2)
H.pel(89.3, 'freno_aire', .7, .3); H.pel(90.3, 'cow_3', .4, .6, a=0, b=2.2); H.pel(92.6, 'zipper_3', .35, .2, a=.3, b=1.0); H.pel(94.0, 'metal', .5, .2); H.pasos(94.9, 106.4, .7, .3, k='paso', pan=.3); H.pel(95.6, 'sigh_2', .3, .2)
H.pel(108.6, 'papel', .3); H.pel(109.7, 'laugh_1', .25, 0, a=0, b=1.6); H.pel(110.2, 'laugh_crowd', .12, 0, a=0, b=2.0); H.pel(114.0, 'cow_3', .2, .5, a=0, b=2.2)
# la matemática
H.mat(.4, 'dato'); H.mat(.8, 'dato'); H.mat(1.1, 'opera'); H.mat(1.7, 'error'); H.mat(4.8, 'error'); H.mat(15.4, 'dato'); H.mat(15.9, 'error'); H.mat(17.6, 'parcial')
H.mat(21.1, 'opera'); H.mat(23.9, 'parcial'); H.mat(25.7, 'dato'); H.mat(26.5, 'dato'); H.mat(29.6, 'valor', .7, x=40, lo=0, hi=100); H.mat(32.5, 'valor', .7, x=80, lo=0, hi=100); H.mat(32.8, 'opera'); H.mat(34.1, 'dato'); H.mat(36.0, 'dato'); H.mat(36.9, 'error')
H.opc([38.71, 39.73, 40.22, 41.02])
for a, b, c in ((46.95, 48.0, 49.5), (52.4, 53.4, 55.0)): H.mat(a, 'dato'); H.mat(b, 'opera'); H.mat(c, 'resultado')
H.mat(58.2, 'dato'); H.mat(60.6, 'opera'); H.mat(61.6, 'resultado'); H.mat(72.5, 'opera'); H.mat(73.65, 'error'); H.mat(75.8, 'dato'); H.mat(77.2, 'valor', .7, x=160, lo=0, hi=320); H.mat(83.4, 'valor', .7, x=320, lo=0, hi=320); H.mat(88.6, 'opera'); H.mat(89.0, 'resultado'); H.mat(92.1, 'acierto', .6)
H.mat(97.0, 'acierto', 1); H.mat(97.7, 'descarta'); H.mat(98.6, 'error'); H.mat(100.1, 'descarta'); H.mat(101.0, 'error'); H.mat(102.1, 'descarta'); H.mat(105.2, 'parcial'); H.mat(107.0, 'invita'); H.mat(107.9, 'invita'); H.mat(110.1, 'invita'); H.mat(114.7, 'invita')
H.guarda()
