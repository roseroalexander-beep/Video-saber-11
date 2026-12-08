#!/bin/bash
# Renderiza y cierra, en orden, varios videos ya escritos. Salta lo hecho y se puede detener y relanzar.
# Uso: (setsid nohup bash motor/cadena.sh CARPETA_DEL_LOTE 04-nombre 05-nombre … > /tmp/cadena.log 2>&1 &)
#   CARPETA_DEL_LOTE tiene audios/NN.wav y recibe salida/NN-nombre.mp4. Los cuadros se borran al cerrar cada MP4.
exec 9>/tmp/cadena.lock; flock -n 9 || { echo "ya hay una cadena corriendo"; exit 0; }
M="$(cd "$(dirname "$0")" && pwd)"; cd "$M/.." || exit 1; L="$(cd "$1" && pwd)"; shift; mkdir -p "$L/salida"
while pgrep -f "motor/rend.sh videos/" > /dev/null; do sleep 5; done
for P in "$@"; do
  N=${P%%-*}; O="$L/salida/$P.mp4"; [ -s "$O" ] && { echo "$N ya está"; continue; }
  D=$(grep -oh "dur: [0-9.]*" "videos/$N/video.js" | head -1 | cut -d' ' -f2); T=$(python3 -I -c "print(round($D*30))")
  for k in 1 2 3 4 5 6; do python3 -I "$M/limpia.py" "videos/$N/frames"; F=$(ls "videos/$N/frames" 2>/dev/null | wc -l); [ "$F" -ge $((T-1)) ] && break; echo "$(date +%T) $N: $F de $T"; bash motor/rend.sh "videos/$N" 7000 >> "/tmp/rend$N.log" 2>&1; done
  F=$(ls "videos/$N/frames" | wc -l); [ "$F" -ge $((T-1)) ] || { echo "$N INCOMPLETO $F de $T"; exit 1; }
  bash motor/final.sh "videos/$N" "$L/audios/$N.wav" "$O.tmp.mp4" > "/tmp/final$N.log" 2>&1; tail -5 "/tmp/final$N.log"
  [ -s "$O.tmp.mp4" ] && mv "$O.tmp.mp4" "$O" && rm -rf "videos/$N/frames" && echo "$(date +%T) $N LISTO"
done; echo FIN
