import sys; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
H = Hoja('videos/NN', 137.0, 'Los tejidos de seda', 'andina', 1006)
H.esc([(0, 'intriga', .45), (7.9, 'amanecer', .42), (14.1, 'calma', .42), (23.4, 'trabajo', .4), (30.8, 'descubre', .42), (34.4, 'duda', .42), (37.0, 'razona', .4), (58.69, 'duda', .3, dict(capas=[])),
       (61.0, 'razona', .46), (65.2, 'trabajo', .45), (73.4, 'razona', .45), (82.0, 'triunfo', .5), (86.6, 'alivio', .45), (93.3, 'humor', .42), (101.6, 'tension', .4), (104.8, 'humor', .0, dict(capas=[])), (105.6, 'humor', .5),
       (111.57, 'triunfo', .55), (113.5, 'calma', .42), (121.4, 'alivio', .45), (124.2, 'cierre', .5)])
H.acentos([(7.9, 'cortina', .45), (22.6, 'brillo', .4), (30.0, 'sube', .4), (72.2, 'brillo', .45), (80.9, 'brillo', .5), (84.65, 'sube', .5), (103.1, 'cae', .5), (110.4, 'golpe', .35), (112.0, 'sube_golpe', .6), (112.5, 'brillo', .5)])
H.vacio(58.69, 60.9, .25); H.vacio(104.8, 105.6, .12)
for a, b, k, v in [(0, 14.1, 'parque', .35), (14.1, 111.57, 'cabina', .12), (111.57, 137.0, 'parque', .35)]: H.amb(a, b, k, v)
H.cortes([7.92, 14.14, 19.9, 23.45, 30.79, 34.43, 44.0, 51.35, 61.0, 65.21, 73.41, 81.98, 86.65, 93.28, 101.62, 104.78, 107.9, 111.57, 117.66, 124.23], .14)
# el telar: el batán golpea cada 1,7 s mientras Aurora teje
for t0 in (14.5, 16.2, 17.9, 19.6, 21.3, 52.0, 53.7, 55.4, 57.1, 74.0, 75.7, 77.4, 79.1, 95.0, 96.7, 98.4):
    H.pel(t0 + 1.2, 'door_knock_1' if int(t0) % 2 else 'door_knock_3', .1, -.2)
H.pel(1.5, 'birds_1', .14, -.3, a=0, b=2.0); H.pel(9.5, 'footsteps_wood', .14, .1, a=0, b=3.0); H.pel(27.9, 'paper_1', .18, .1); H.pel(66.5, 'lapiz', .14, .1, a=0, b=2.5); H.pel(74.5, 'ticking_1', .12, 0, a=0, b=2.0)
H.pel(84.6, 'pop_1', .15, .1); H.pel(85.5, 'pop_2', .15, .1); H.pel(87.3, 'desliza', .15, -.1); H.pel(95.6, 'lapiz', .16, .1, a=0, b=3.0); H.pel(102.6, 'whoosh_deep', .2, .1); H.pel(103.0, 'pop_3', .18, .1)
H.pel(108.1, 'laugh_2', .2, .1, a=0, b=1.8); H.pel(109.0, 'cartoon_1', .18, -.1); H.pel(110.5, 'boing_1', .16, .2); H.pel(110.9, 'dog_bark', .14, .2)
H.pel(118.0, 'laugh_3', .2, .1, a=0, b=1.8); H.pel(125.0, 'birds_2', .14, -.2, a=0, b=2.4)
# la matemática
H.mat(5.2, 'aparece'); H.mat(6.0, 'acierto', .5); H.mat(8.1, 'aparece'); H.mat(14.4, 'aparece')
for x in (17.18, 18.36, 21.16, 22.1, 24.64, 26.46): H.mat(x, 'dato')
H.mat(28.3, 'error', .4); H.mat(31.37, 'aparece'); H.mat(32.65, 'aparece'); H.mat(34.6, 'aparece'); H.opc([37.01, 44.0, 51.35, 55.19])
H.mat(61.2, 'aparece'); H.mat(62.9, 'opera'); H.mat(63.8, 'opera'); H.mat(65.4, 'aparece'); H.mat(66.93, 'dato'); H.mat(67.93, 'dato'); H.mat(69.02, 'dato'); H.mat(70.4, 'resultado')
H.mat(73.6, 'aparece'); H.mat(74.95, 'dato'); H.mat(75.99, 'dato'); H.mat(76.99, 'dato'); H.mat(80.0, 'resultado'); H.mat(80.3, 'acierto', .6)
H.mat(86.9, 'aparece'); H.mat(87.66, 'opera'); H.mat(88.75, 'resultado'); H.mat(90.14, 'opera'); H.mat(91.47, 'resultado'); H.mat(92.0, 'acierto', .6)
H.mat(93.5, 'aparece'); H.mat(94.93, 'error', .4); H.mat(95.7, 'opera'); H.mat(98.21, 'opera'); H.mat(103.12, 'error'); H.mat(105.7, 'aparece'); H.mat(108.3, 'dato')
H.mat(112.48, 'acierto', 1); H.mat(113.6, 'descarta'); H.mat(114.8, 'error'); H.mat(117.8, 'descarta'); H.mat(119.2, 'error'); H.mat(121.5, 'descarta'); H.mat(122.4, 'error')
H.mat(124.4, 'invita'); H.mat(127.5, 'invita'); H.mat(133.0, 'invita')
H.guarda()
