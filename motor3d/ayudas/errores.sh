#!/bin/bash
# errores.sh NN dur [paso=1.5] → prueba un cuadro cada `paso` segundos, hasta el último, e imprime solo los errores de JavaScript. Se corre antes de renderizar.
cd "$(dirname "$0")/../.." || exit 1
T=$(python3 -I -c "
t=0.2
while t<$2: print(round(t,2),end=' '); t+=${3:-1.5}")
rm -rf "videos/$1/shots"; timeout 560 python3 motor/render.py "videos/$1" shots $T > /tmp/err.txt 2>&1
echo "salida: $?  cuadros: $(ls "videos/$1/shots" | wc -l) (mínimo $(echo $T | wc -w))"; grep -m3 -i "error" /tmp/err.txt | cut -c1-300; rm -rf "videos/$1/shots"
