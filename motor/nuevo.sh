#!/bin/bash
# Prepara la carpeta de un video: transcribe, alinea y copia la plantilla.
# Uso: bash motor/nuevo.sh NN guion.txt audio.mp3   (desde la raíz del repo)
set -e
M="$(cd "$(dirname "$0")" && pwd)"; R="$(dirname "$M")"
NN=$1; G=$2; AU=$3; D="$R/videos/$NN"
mkdir -p "$D"
python3 -I "$M/ts.py" "$AU" "$D/ts.json"
python3 -I "$M/align.py" "$G" "$D/ts.json" "$AU" "$D/al.json"
python3 -I "$M/mkdata.py" "$D"
cp "$R/plantilla/index.html" "$D/"
[ -f "$D/video.js" ] || cp "$R/plantilla/video.js" "$D/"
echo "Listo: $D (edita video.js)"
