#!/usr/bin/env python3
"""avance.py DIR --accion T [--lugar T | --maqueta CARPETA I0] --suspenso T [--rehacer]
   Arma las imágenes del recuadro de la portada viva (DIR/caja) desde los cuadros ya renderizados (DIR/frames, 30 cuadros por segundo):
     a_00…a_44  el lugar: 1,5 s desde T (o desde el cuadro I0 de la maqueta viva, que no tiene subtítulos)
     b_00…b_44  la acción: 1,5 s desde T
     c.jpg      el suspenso: un cuadro, el instante decisivo (justo antes del resultado)
     d0.jpg     la película en t = 5,0: el recuadro crece hasta ella y el video sigue sin corte
   Con --rehacer borra los cuadros 0–149 (la portada) para que motor/rend.sh los vuelva a hacer con las imágenes nuevas.
   Recorte: la franja de la película sin la cinta del español ni el inglés (y = 1040 a 1645 en la 3D)."""
import sys, os, argparse
from PIL import Image
ap = argparse.ArgumentParser(); ap.add_argument('dir'); ap.add_argument('--accion', type=float, required=True); ap.add_argument('--suspenso', type=float, required=True)
ap.add_argument('--lugar', type=float); ap.add_argument('--maqueta', nargs=2); ap.add_argument('--fps', type=float, default=30); ap.add_argument('--y', type=int, default=1040)
ap.add_argument('--rehacer', action='store_true'); a = ap.parse_args()
F = os.path.join(a.dir, 'frames'); C = os.path.join(a.dir, 'caja'); os.makedirs(C, exist_ok=True)
def cuadro(t): return Image.open(os.path.join(F, f'f{int(round(t * a.fps)) + 1:05d}.jpg'))   # render.py guarda el instante i/30 como f{i+1}
peli = lambda im: im.crop((0, a.y, 1080, a.y + 605))
if a.maqueta:
    md, i0 = a.maqueta[0], int(a.maqueta[1])
    for k in range(45): Image.open(os.path.join(md, f'd_{i0 + k:05d}.jpg')).crop((0, 150, 1080, 755)).save(f'{C}/a_{k:02d}.jpg', quality=92)
else:
    if a.lugar is None: sys.exit('falta --lugar o --maqueta')
    for k in range(45): peli(cuadro(a.lugar + k / a.fps)).save(f'{C}/a_{k:02d}.jpg', quality=92)
for k in range(45): peli(cuadro(a.accion + k / a.fps)).save(f'{C}/b_{k:02d}.jpg', quality=92)
peli(cuadro(a.suspenso)).save(f'{C}/c.jpg', quality=94)
cuadro(5.0).crop((0, 975, 1080, 1920)).save(f'{C}/d0.jpg', quality=94)
if a.rehacer:
    n = 0
    for i in range(int(5 * a.fps)):
        f = os.path.join(F, f'f{i + 1:05d}.jpg')
        if os.path.exists(f): os.remove(f); n += 1
    print(f'borrados {n} cuadros de la portada: corre otra vez motor/rend.sh {a.dir}')
print('caja lista en', C)
