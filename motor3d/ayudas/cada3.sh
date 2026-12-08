#!/bin/bash
# cada3.sh NN dur [desde=5.5] [paso=3] → /tmp/c3_1.jpg, /tmp/c3_2.jpg…: un cuadro cada 3 s, 18 por hoja.
# Se mira antes de renderizar: si arriba y abajo muestran la misma información, se rehace el plano.
A="$(cd "$(dirname "$0")" && pwd)"; N=$1; D=$2; P=${4:-3}
T=($(python3 -I -c "
t=${3:-5.5}
while t<$D-4: print(round(t,2)); t+=$P")); rm -f /tmp/c3_*.jpg; k=1
for ((i=0;i<${#T[@]};i+=18)); do bash "$A/ver.sh" "$N" /tmp/c3_$k.jpg 6 400 "${T[@]:i:18}"; k=$((k+1)); done; ls /tmp/c3_*.jpg
