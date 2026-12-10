import sys; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
H = Hoja('videos/01', 149.4, 'Las horas de pantalla', 'laboratorio', 901)
H.esc([(0, 'intriga', .6), (5, 'tension', .5), (8.24, 'calma', .42), (14.94, 'misterio', .45), (17.56, 'urgencia', .5), (22.56, 'trabajo', .48), (29.4, 'calma', .48), (41.53, 'duda', .5), (47.03, 'duda', .42), (65.68, 'duda', .3, dict(capas=[])), (68.0, 'razona', .5), (73.11, 'razona', .55), (82.58, 'descubre', .62), (84.78, 'razona', .55), (88.56, 'descubre', .68), (90.89, 'misterio', .6), (95.34, 'amenaza', .62), (101.85, 'triunfo', .5), (103.42, 'humor', .45), (107.01, 'tension', .55), (109.97, 'urgencia', .55), (113.4, 'urgencia', .7), (115.05, 'triunfo', .6), (116.08, 'humor', .45), (118.02, 'humor', .3, dict(capas=[])), (120.4, 'humor', .5), (122.63, 'triunfo', .55), (137.4, 'cierre', .55)])
H.acentos([(5.0, 'cortina', .5), (8.2, 'brillo', .4), (22.5, 'sube', .4), (41.5, 'brillo', .4), (71.6, 'cae', .4), (82.6, 'brillo', .6), (90.9, 'sube_golpe', .5), (101.8, 'golpe', .6), (109.9, 'golpe', .5), (115.0, 'sube_golpe', .7), (122.6, 'brillo', .6), (137.4, 'brillo', .5)])
H.vacio(65.7, 67.9, .25); H.vacio(118.1, 120.3, .35)
H.amb(8.2, 12.4, 'noche', .9); H.amb(12.5, 14.9, 'cabina', .8); H.amb(14.9, 22.5, 'cabina', .9); H.amb(22.5, 90.8, 'cabina', .7); H.amb(95.3, 137.3, 'cabina', .9); H.amb(137.4, 149.2, 'noche', .9)
H.cortes([8.24, 14.94, 22.56, 29.4, 41.53, 45.72, 52.45, 56.86, 73.11, 84.78, 95.34, 101.85, 103.42, 109.97, 113.4, 116.08, 122.63, 129.83, 137.4], .16)
H.pel(5.1, 'zipper_3', .3, .3, a=.3, b=1.4); H.pel(5.75, 'papel', .6, .2); H.pel(6.6, 'papel', .35, .2)
H.pasos(15.0, 17.4, .55, .3); [H.pel(17.7 + i * .95, 'tictac', .5, .2, i=i) for i in range(3)]; H.pel(17.3, 'sigh_2', .18, .0)
H.pasos(22.7, 25.4, .55, .3); [H.pel(23.0 + i * .5, 'teclado', .0) for i in range(0)]
H.pel(27.6, 'boton', .5); H.pel(28.3, 'breathing_3', .25, 0, a=.2, b=1.4)
H.pasos(41.6, 45.4, .6, .28)
[H.pel(t, 'snore_3', .34, -.1, a=.3, b=2.1) for t in (45.9, 49.1, 57.2, 60.4, 63.4)]
[H.pel(52.7 + i * .42, 'boton', .22, .1) for i in range(9)]
[H.pel(65.8 + i * .5, 'tictac', .55, 0, i=i) for i in range(5)]
H.pel(68.1, 'snore_3', .3, -.1, a=.3, b=1.4); H.pel(70.5, 'cough_2', .5, -.1, a=.15, b=.75); H.pel(70.6, 'whoosh_fast', .4); H.pel(70.75, 'gasp_1', .35, .2); H.pel(71.5, 'agarre', .7, .1)
H.pasos(73.2, 74.5, .5, .3); H.pel(74.9, 'papel', .25); H.pel(80.6, 'agarre', .25); H.pasos(84.9, 88.5, .42, .36); [H.pel(88.7, 'teclado', .4, 0, dur=2.0)]
[H.pel(91.0 + i * .09, 'bubble_1', .16, -.6 + .13 * i, tono=1.5 - .06 * i) for i in range(10)]; H.pel(92.2, 'whoosh_deep', .3, 0, a=.2, b=1.6)
H.pel(95.4, 'teclado', .5, 0, dur=3.2, a=1.0); H.pel(99.5, 'whoosh_deep', .5, 0, a=.1, b=2.4); [H.pel(99.6 + i * .75, 'latido', .6) for i in range(3)]; H.pel(101.7, 'boton', 1.0)
H.pel(101.95, 'zipper_3', .35, .3, a=.3, b=1.6); H.pasos(103.4, 105.0, .62, .34, pan=-.3); H.pel(105.2, 'glass_clink_3', .18, -.2, a=.1, b=.6)
H.pel(107.9, 'gasp_2', .35, .2); H.pel(110.1, 'papel_arruga', .7, -.1, dur=1.1); H.pel(111.7, 'whoosh_fast', .6, .1); H.pel(112.55, 'agarre', .8, .35); H.pel(112.6, 'papel', .5, .35)
H.pel(113.5, 'teclado', .5, 0, dur=1.1, a=3); H.pel(115.06, 'campana', .7, .3); H.pel(115.2, 'zipper_3', .3, .3, a=.3, b=1.2)
H.pel(117.3, 'agarre', .3); [H.pel(t, 'snore_1', .42, .1, a=.1, b=1.5) for t in (118.4, 120.9)]; H.pel(124.9, 'papel', .3); H.pel(127.2, 'breathing_3', .25, 0, a=.2, b=1.8); H.pel(132.7, 'agarre', .3); H.pel(134.2, 'whoosh_2', .25, 0, a=.1, b=.5); H.pel(134.7, 'agarre', .5); H.pel(135.7, 'sigh_2', .3); [H.pel(137.8 + i * .28, 'rele', .35, -.5 + .09 * i) for i in range(11)]; H.pel(141.6, 'snore_1', .26, .3, a=.1, b=1.5)
H.mat(5.2, 'parcial'); H.mat(6.0, 'error'); H.mat(16.0, 'opera'); H.mat(17.6, 'dato'); H.mat(18.8, 'dato'); H.mat(20.1, 'dato'); H.mat(23.7, 'cuenta', .8, n=10, paso=.07); H.mat(25.5, 'dato'); H.mat(27.9, 'dato'); H.mat(30.3, 'cuenta', .8, n=10, paso=.12, sube=-.0 + .5); H.mat(34.0, 'valor', .8, x=8.5, lo=4, hi=9); H.mat(37.8, 'valor', .8, x=5.5, lo=4, hi=9); H.opc([47.1, 52.5, 56.9, 60.75])
H.mat(69.1, 'cuenta', .6, n=9, paso=.26, sube=.5); H.mat(71.7, 'parcial'); H.mat(73.4, 'opera'); H.mat(76.5, 'dato'); H.mat(78.5, 'valor', .8, x=7.5, lo=4, hi=9); H.mat(80.4, 'dato'); H.mat(81.4, 'valor', .8, x=8, lo=4, hi=9); H.mat(82.7, 'error'); H.mat(86.2, 'dato'); H.mat(87.9, 'descarta'); H.mat(88.95, 'resultado')
H.mat(92.5, 'luces', .6, n=8); H.mat(98.8, 'error'); H.mat(107.2, 'dato'); H.mat(107.85, 'valor', .7, x=1, lo=0, hi=4); H.mat(108.5, 'valor', .7, x=8, lo=4, hi=9); H.mat(111.3, 'descarta'); H.mat(114.4, 'resultado'); H.mat(123.3, 'acierto', 1); H.mat(124.8, 'descarta'); H.mat(126.4, 'dato'); H.mat(130.4, 'descarta'); H.mat(131.9, 'parcial'); H.mat(135.5, 'descarta'); H.mat(137.6, 'invita'); H.mat(139.3, 'invita'); H.mat(141.3, 'invita'); H.mat(146.0, 'invita')
H.guarda()
