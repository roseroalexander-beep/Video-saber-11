#!/bin/bash
# Prepara la carpeta de un video: transcribe, alinea y copia la plantilla.
# Uso: bash motor/nuevo.sh NN guion.txt audio.mp3 [3d|real]   (desde la raíz del repo; «3d» = película 3D · «real» = película realista con rostros de primer plano)
set -e
M="$(cd "$(dirname "$0")" && pwd)"; R="$(dirname "$M")"
NN=$1; G=$2; AU=$3; D="$R/videos/$NN"
mkdir -p "$D"
python3 -I "$M/ts.py" "$AU" "$D/ts.json"
python3 -I "$M/align.py" "$G" "$D/ts.json" "$AU" "$D/al.json"
python3 -I "$M/mkdata.py" "$D"
if [ "$4" = "3d" ]; then   # película 3D (motor3d): bash motor3d/setup3d.sh una vez por chat
  cp "$R/plantilla/index3d.html" "$D/index.html"; [ -f "$D/video.js" ] || cp "$R/plantilla/video3d.js" "$D/video.js"
elif [ "$4" = "real" ]; then   # película realista (motor3d/REALISMO.md)
  cp "$R/plantilla/index_real.html" "$D/index.html"; [ -f "$D/video.js" ] || cp "$R/plantilla/video_real.js" "$D/video.js"; [ -f "$D/personas.json" ] || cp "$R/plantilla/personas.json" "$D/"
  echo "Arma las personas: python3 motor3d/humano/humano.py videos/$NN/personas.json videos/$NN/personas.js"
else
  cp "$R/plantilla/index.html" "$D/"; [ -f "$D/video.js" ] || cp "$R/plantilla/video.js" "$D/"
fi
echo "Listo: $D (edita video.js)"
