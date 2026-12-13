import sys; sys.path.insert(0, 'motor/sonido'); from hoja import Hoja
H = Hoja('videos/NN', 123.3, 'El teatro de sombras', 'orquesta', 1004)
H.esc([(0, 'intriga', .45), (7.87, 'misterio', .42), (13.22, 'calma', .4), (17.46, 'trabajo', .4), (24.56, 'urgencia', .42), (27.33, 'tension', .4), (30.94, 'duda', .42), (34.14, 'intriga', .42),
       (42.32, 'duda', .3, dict(capas=[])), (44.2, 'razona', .48), (53.77, 'descubre', .45), (59.37, 'razona', .45), (64.85, 'trabajo', .45), (74.22, 'triunfo', .5), (78.07, 'tension', .4), (81.3, 'tension', .35), (83.44, 'duda', .4),
       (87.88, 'humor', .5), (89.3, 'humor', .0, dict(capas=[])), (90.2, 'humor', .55), (92.98, 'triunfo', .55), (96.42, 'razona', .45), (107.21, 'alivio', .45), (112.08, 'cierre', .5)])
H.acentos([(7.87, 'cortina', .45), (23.11, 'brillo', .4), (58.3, 'brillo', .45), (69.0, 'sube', .45), (75.7, 'sube', .5), (86.65, 'cae', .45), (89.42, 'golpe', .4), (93.72, 'sube_golpe', .6), (94.5, 'brillo', .5)])
H.vacio(42.32, 44.2, .25); H.vacio(89.3, 90.2, .12)
for a, b, k, v in [(5.0, 117.5, 'noche', .38), (117.5, 123.3, 'noche', .42)]: H.amb(a, b, k, v)
H.cortes([7.87, 13.22, 17.46, 24.56, 27.33, 30.94, 34.14, 39.9, 44.2, 53.77, 59.37, 64.85, 74.22, 78.07, 80.86, 83.44, 87.88, 92.98, 96.42, 99.44, 107.21, 112.08, 117.5], .14)
# la noche en Java: grillos, el público, el gamelán
H.pel(8.2, 'birds_3', .1, .3, a=0, b=1.5); H.pel(24.8, 'restaurant_1', .1, 0, a=0, b=2.4); H.pel(34.3, 'restaurant_2', .1, 0, a=0, b=2.6)
for t, k in [(9.0, 'gong_1'), (18.0, 'temple_bell_1'), (60.0, 'gong_2'), (75.0, 'gong_1'), (93.2, 'gong_3'), (107.4, 'gong_2'), (109.2, 'temple_bell_2'), (117.8, 'gong_1')]: H.pel(t, k, .22, .3)
# la llama, la mecha, la cinta, el cuero del títere
H.pel(27.6, 'fire_1', .14, 0, a=0, b=2.5); H.pel(45.6, 'fire_2', .16, 0, a=0, b=3.0); H.pel(46.0, 'chispa', .2, 0)
H.pel(54.0, 'agarre', .2, -.2); H.pel(56.0, 'agarre', .18, -.2)
for t in (13.6, 62.0, 75.4, 93.4, 107.6): H.pel(t, 'crujido', .18, .1)
H.pel(81.2, 'whoosh_deep', .22, -.1); H.pel(81.6, 'crujido', .2, -.1)
# el enanito y la risa del público
H.pel(88.15, 'slide_whistle_3', .22, 0); H.pel(90.3, 'laugh_crowd', .35, 0, a=0, b=2.6)
H.pel(94.0, 'crowd_cheer', .2, 0, a=0, b=2.0); H.pel(96.6, 'laugh_2', .22, -.2, a=0, b=1.8); H.pel(97.2, 'palmada', .2, .2)
H.pel(107.6, 'applause', .25, 0, a=0, b=3.5); H.pel(113.0, 'applause', .28, 0, a=0, b=4.0)
# la matemática
H.mat(5.2, 'aparece'); H.mat(8.1, 'aparece'); H.mat(13.4, 'aparece')
for t in (15.58, 18.17, 20.67, 23.11): H.mat(t, 'dato')
H.mat(24.8, 'aparece'); H.mat(26.25, 'dato'); H.mat(29.56, 'dato', .5)
H.mat(31.1, 'aparece'); H.opc([34.2, 36.45, 38.33, 39.95])
H.mat(44.4, 'aparece'); H.mat(46.02, 'dato'); H.mat(47.42, 'dato', .5); H.mat(50.73, 'opera'); H.mat(54.76, 'opera'); H.mat(55.86, 'resultado'); H.mat(56.53, 'opera'); H.mat(58.3, 'acierto', .6)
H.mat(59.6, 'aparece'); H.mat(62.34, 'opera'); H.mat(63.73, 'resultado')
H.mat(65.1, 'aparece'); H.mat(66.85, 'opera'); H.mat(68.97, 'resultado'); H.mat(70.45, 'dato'); H.mat(72.41, 'resultado'); H.mat(73.4, 'acierto', .6)
H.mat(78.3, 'aparece'); H.mat(83.98, 'opera'); H.mat(86.65, 'error'); H.mat(87.1, 'error', .5)
H.mat(88.3, 'aparece'); H.mat(93.72, 'acierto', 1); H.mat(96.61, 'descarta'); H.mat(97.9, 'error'); H.mat(99.64, 'descarta'); H.mat(105.69, 'error'); H.mat(107.56, 'descarta'); H.mat(110.48, 'error')
H.mat(112.3, 'invita'); H.mat(115.5, 'invita'); H.mat(120.0, 'invita')
H.guarda()
