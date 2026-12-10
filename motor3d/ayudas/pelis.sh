#!/bin/bash
# pelis.sh archivo.mp4 [paso=2.2] [columnas=8] → /tmp/pe.jpg: hoja solo con la película (mitad de abajo) del MP4 terminado.
# Sirve para ver cuerpos sin cabeza, letreros cortados y personajes en el borde, que en la hoja completa se escapan.
P=${2:-2.2}; C=${3:-8}; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"); N=$(python3 -I -c "import math;print(math.ceil(($D-4.6)/$P/$C))")
ffmpeg -v error -y -ss 4.8 -i "$1" -vf "fps=1/$P:round=up,crop=1080:930:0:990,scale=250:-1,tile=${C}x$N" -frames:v 1 /tmp/pe.jpg && echo /tmp/pe.jpg
