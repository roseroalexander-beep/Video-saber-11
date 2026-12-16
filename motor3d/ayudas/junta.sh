#!/bin/bash
# junta.sh NN → une videos/NN/partes/{a,b,c,d}.js en videos/NN/video.js y comprueba la sintaxis.
# Marcas: //@ENERGIA (capa de energía y cámara lenta, energia.js; en b.js después de //@PEL3) · //@PEL (armazón de la película, pel.js, que trae dentro com3d.js), //@PEL2 (más piezas comunes), //@COM3D (b.js), //@CAMPO (campo3d.js: páramo, casa, gallo, tortuga) y //@COMZ / //@ZON (d.js) se reemplazan por sus archivos.
A="$(cd "$(dirname "$0")" && pwd)"; V="$A/../../videos/$1"
python3 -I - "$A" "$V" <<'P'
import sys,os
a,v=sys.argv[1:]; s=''.join(open(f'{v}/partes/{k}.js').read() for k in 'abcd')
for m,f in (('//@PEL\n','pel.js'),('//@PEL2\n','pel2.js'),('//@PEL3\n','pel3.js'),('//@TREN\n','tren3d.js'),('//@COM3D\n','com3d.js'),('//@ZON\n','zon.js'),('//@ZON2\n','zon2.js'),('//@ZON3\n','zon3.js'),('//@COMZ\n','comz.js'),('//@ENERGIA\n','energia.js')):
    if m in s and os.path.exists(f'{a}/{f}'): s=s.replace(m,open(f'{a}/{f}').read())
if '//@CAMPO\n' in s: s=s.replace('//@CAMPO\n',open(f'{a}/campo3d.js').read())   # piezas de campo del Reto 8
open(f'{v}/video.js','w').write(s)
P
node --check "$V/video.js" && echo ok
