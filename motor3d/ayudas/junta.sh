#!/bin/bash
# junta.sh NN → une videos/NN/partes/{a,b,c,d}.js en videos/NN/video.js y comprueba la sintaxis.
# Las marcas //@COM3D (dentro de b.js) y //@COMZ (dentro de d.js) se reemplazan por com3d.js y comz.js.
A="$(cd "$(dirname "$0")" && pwd)"; V="$A/../../videos/$1"
python3 -I - "$A" "$V" <<'P'
import sys
a,v=sys.argv[1:]; s=''.join(open(f'{v}/partes/{k}.js').read() for k in 'abcd')
for m,f in (('//@COM3D\n','com3d.js'),('//@COMZ\n','comz.js')): s=s.replace(m,open(f'{a}/{f}').read())
open(f'{v}/video.js','w').write(s)
P
node --check "$V/video.js" && echo ok
