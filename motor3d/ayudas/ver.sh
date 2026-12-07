#!/bin/bash
# ver.sh NN hoja.jpg columnas ancho t1 t2 … → hoja de contacto con los cuadros pedidos (12 a 28 por hoja)
cd "$(dirname "$0")/../.." || exit 1; N=$1; O=$2; C=$3; W=$4; shift 4
rm -rf "videos/$N/shots"; timeout 500 python3 motor/render.py "videos/$N" shots "$@" 2>&1 | tail -6
python3 motor/sheet.py "videos/$N/shots" "$O" "$C" "$W"
