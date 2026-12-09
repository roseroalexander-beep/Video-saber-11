#!/bin/bash
# peli.sh NN hoja.jpg columnas t1 t2 … → solo la película (mitad de abajo), ampliada, en los instantes pedidos. Con «-z» en vez de columnas: solo la zona de arriba.
cd "$(dirname "$0")/../.." || exit 1; N=$1; O=$2; C=$3; shift 3; Z="crop=1080:930:0:985"; [ "${C:0:1}" = "z" ] && { Z="crop=1080:985:0:0"; C=${C:1}; }
rm -rf videos/$N/shots; timeout 570 python3 motor/render.py videos/$N shots "$@" 2>&1 | tail -3; R=$(( ($# + C - 1) / C ))
ffmpeg -v error -y -pattern_type glob -i "videos/$N/shots/s_*.jpg" -vf "$Z,scale=480:-1,tile=${C}x${R}:padding=4" -frames:v 1 "$O"
