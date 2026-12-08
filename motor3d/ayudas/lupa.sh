#!/bin/bash
# lupa.sh NN paso [desde] → hojas ampliadas solo de la película ANTES de renderizar: /tmp/mNN_1.jpg … (4 × 6 cuadros). Sirve para ver manos vacías, cabezas cortadas, objetos que flotan y brillos quemados.
cd "$(dirname "$0")/../.." || exit 1; N=$1; P=$2; A=${3:-5.2}; D=$(grep -oh "dur: [0-9.]*" videos/$N/video.js | head -1 | cut -d' ' -f2)
rm -rf videos/$N/shots; T=$(python3 -I -c "
t,L=$A,[]
while t<$D-5: L.append(round(t,2)); t+=$P
print(*L)"); timeout 570 python3 motor/render.py videos/$N shots $T 2>&1 | tail -3
rm -f /tmp/m${N}_*.jpg; ffmpeg -v error -y -pattern_type glob -i "videos/$N/shots/s_*.jpg" -vf "crop=1080:900:0:980,scale=500:-1,tile=4x6:padding=4" /tmp/m${N}_%d.jpg; ls /tmp/m${N}_*.jpg
