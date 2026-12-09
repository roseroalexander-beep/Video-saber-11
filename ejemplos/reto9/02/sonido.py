import sys; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
H = Hoja('videos/02', 132.2, 'La tabla del maquinista', 'andina', 902)
H.esc([(0, 'tension', .62), (5.34, 'amanecer', .42), (9.3, 'amanecer', .5), (14.8, 'urgencia', .45), (21.2, 'ajetreo', .5), (30.2, 'intriga', .45), (36.4, 'duda', .45), (47.08, 'duda', .3, dict(capas=[])), (48.74, 'razona', .5), (56.0, 'razona', .55), (61.9, 'razona', .58), (67.0, 'descubre', .66), (72.2, 'misterio', .45), (79.88, 'ajetreo', .5), (83.3, 'tension', .6), (86.0, 'amenaza', .64), (88.4, 'humor', .5), (92.4, 'tension', .45), (95.35, 'calma', .4), (97.9, 'humor', .36), (103.15, 'triunfo', .55), (120.5, 'cierre', .55)])
H.acentos([(5.3, 'cortina', .5), (21.2, 'sube', .4), (67.0, 'sube_golpe', .6), (72.2, 'cae', .4), (83.7, 'golpe', .6), (86.3, 'golpe', .5), (91.0, 'golpe', .5), (103.15, 'brillo', .6), (120.5, 'brillo', .5)])
H.vacio(47.1, 48.7, .25)
H.amb(5.4, 21.1, 'parque', .5); H.amb(21.2, 30.1, 'parque', .7); H.amb(30.2, 67.0, 'cabina', .8); H.amb(71.6, 132.0, 'cabina', .7); H.amb(103.1, 132.0, 'parque', .45)
H.cortes([2.55, 5.38, 8.72, 9.32, 11.29, 12.45, 14.75, 16.32, 21.15, 25.3, 28.08, 30.2, 33.0, 36.37, 40.3, 44.1, 48.74, 52.6, 55.96, 59.6, 63.5, 67.0, 71.6, 75.48, 77.8, 79.8, 80.85, 82.0, 83.55, 84.9, 87.9, 91.0, 93.09, 95.29, 97.82, 99.6, 103.09, 106.4, 109.68, 112.4, 115.27, 120.46, 124.0, 128.3], .16)
# gancho: el tren frena junto a la señal y el termo vuela
H.pel(0.0, 'tren', .7, -.4, dur=5.4, v0=48, v1=34); H.pel(0.05, 'chirrido', .55, -.2, dur=5.3); H.pel(1.55, 'aire', .6, .5); H.pel(2.7, 'desliza', .6, -.2, dur=1.6); H.pel(4.6, 'agarre', .6, .3)
# amanecer en la sabana: gallo lejano, vaca, el tren despierta
H.pel(6.3, 'gallo', .5, -.6); H.pel(9.0, 'cow_3', .25, .7, a=0, b=2.2); H.pel(10.95, 'boton', .5); H.pel(11.3, 'zumbido', .55, 0, dur=2.2); H.pel(11.45, 'chispa', .6, .3, dur=.5); H.pel(11.6, 'enciende', .5); H.pel(12.0, 'freno_aire', .35, -.3)
[H.pel(14.85 + i, 'tictac', .45, .3, i=i) for i in range(6)]; H.pel(16.6, 'papel', .4, -.2); H.pel(18.1, 'papel', .3, -.3)
H.pasos(21.3, 25.0, .32, .5, k='carrera', pan=-.5); H.pel(25.4, 'papel', .45, .1); H.pel(27.6, 'papel_arruga', .35, 0, dur=.6)
[H.pel(30.6 + i * .7, 'papel', .16, .3) for i in range(6)]; H.pel(36.8, 'cow_3', .35, .6, a=0, b=2.4); H.pel(40.5, 'pouring_2', .45, -.2, a=.3, b=6.8)
H.pel(49.0, 'freno_aire', .5, 0); H.pel(50.6, 'metal', .35); H.pel(52.7, 'chispa', .6, .2, dur=.6); H.pel(56.1, 'freno_aire', .45, .1); H.pel(56.5, 'metal', .3, .2); H.pel(60.0, 'papel', .2, .3); H.pel(63.6, 'birds_1', .25, -.4, a=2, b=6)
H.pel(67.0, 'tren', .55, 0, dur=4.6, v0=100, v1=0); H.pel(67.7, 'chirrido', .4, 0, dur=3.6); [H.pel(67.8 + i * .55, 'rele', .5, -.6 + .25 * i) for i in range(6)]
H.pel(73.9, 'cinta', .6, -.2); H.pel(74.4, 'cinta', .4, -.2); H.pel(78.2, 'agarre', .2)
H.pel(79.9, 'freno_aire', .45, -.3); H.pel(80.0, 'tren', .5, -.2, dur=.9, v0=0, v1=12); H.pel(80.9, 'tren', .65, 0, dur=2.8, v0=60, v1=60); H.pel(83.7, 'tren', .6, 0, dur=9.7, v0=60, v1=0); H.pel(83.75, 'chirrido', .55, 0, dur=9.4); H.pel(83.65, 'metal', .5, -.2)
H.pel(86.3, 'aire', .7, -.7); H.pel(88.45, 'desliza', .7, -.3, dur=1.7); H.pel(90.2, 'agarre', .6, .3); H.pel(93.3, 'freno_aire', .6, 0); H.pel(93.5, 'cow_3', .55, .5, a=0, b=2.6)
H.pel(98.2, 'cinta', .55, -.2); H.pel(99.2, 'cinta', .45, -.2); H.pel(100.9, 'agarre', .4); H.pel(101.6, 'drinking_1', .35, -.1, a=0, b=1.2)
H.pel(106.9, 'glass_clink_1', .25, 0, a=0, b=.8); H.pel(107.2, 'laugh_1', .2, .2, a=0, b=1.4); H.pel(110.0, 'cow_3', .3, .4, a=0, b=2.2); H.pel(112.7, 'rele', .5, -.3); H.pel(113.0, 'tren', .5, 0, dur=7.5, v0=0, v1=40); H.pel(121.0, 'tren', .35, .4, dur=6, v0=40, v1=60); H.pel(126.0, 'gallo', .35, -.5)
# la matemática
H.mat(.3, 'dato'); H.mat(1.0, 'parcial'); H.mat(3.0, 'error'); H.mat(15.2, 'valor', .7, x=10, lo=0, hi=12); H.mat(18.0, 'cuenta', .7, n=3, paso=.15); H.mat(18.9, 'error'); H.mat(23.3, 'opera'); H.mat(26.8, 'dato'); H.mat(28.3, 'dato')
H.mat(31.6, 'valor', .7, x=20, lo=0, hi=100); H.mat(32.0, 'valor', .7, x=60, lo=0, hi=100); H.mat(32.55, 'valor', .7, x=100, lo=0, hi=100); H.mat(34.3, 'aparece'); H.opc(tO := [37.51, 40.39, 42.61, 44.17])
for a, b, c in ((49.85, 54.2, 54.9), (57.2, 58.7, 60.35), (63.0, 64.4, 65.65)): H.mat(a, 'dato'); H.mat(b, 'opera'); H.mat(c, 'resultado')
H.mat(50.7, 'parcial'); H.mat(51.6, 'parcial'); H.mat(76.2, 'acierto', .6); H.mat(77.3, 'cuenta', .6, n=3, paso=.1); H.mat(78.45, 'valor', .7, x=60, lo=0, hi=500); H.mat(79.0, 'valor', .7, x=100, lo=0, hi=500)
H.mat(84.1, 'dato'); H.mat(84.7, 'valor', .7, x=60, lo=0, hi=200); H.mat(86.3, 'parcial'); H.mat(88.1, 'valor', .7, x=180, lo=0, hi=200); H.mat(93.4, 'opera'); H.mat(94.3, 'resultado'); H.mat(98.2, 'error'); H.mat(99.5, 'cuenta', .7, n=3, paso=.2); H.mat(100.4, 'acierto', .7)
H.mat(103.8, 'acierto', 1); H.mat(104.8, 'descarta'); H.mat(106.6, 'opera'); H.mat(108.8, 'error'); H.mat(109.8, 'descarta'); H.mat(112.5, 'opera'); H.mat(113.9, 'error'); H.mat(115.4, 'descarta'); H.mat(117.5, 'parcial'); H.mat(118.9, 'resultado'); H.mat(120.6, 'invita'); H.mat(121.4, 'invita'); H.mat(123.8, 'invita'); H.mat(128.4, 'invita')
H.guarda()
