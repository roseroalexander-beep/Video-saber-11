#!/bin/bash
# Render en 2 procesos intercalados; se puede reanudar (salta cuadros hechos).
# Uso: bash motor/rend.sh videos/NN [segundos_max=530]
M="$(cd "$(dirname "$0")" && pwd)"
D="$(cd "$1" && pwd)"; MAX=${2:-530}
cd "$D"
python3 "$M/render.py" . frames 0 2 > r0.log 2>&1 & P0=$!
python3 "$M/render.py" . frames 1 2 > r1.log 2>&1 & P1=$!
S=0
while kill -0 $P0 2>/dev/null || kill -0 $P1 2>/dev/null; do
  sleep 10; S=$((S+10))
  if [ $S -ge $MAX ]; then kill $P0 $P1 2>/dev/null; echo "pausa por tiempo: vuelve a correrlo para seguir"; break; fi
done
echo "cuadros: $(ls frames 2>/dev/null | wc -l)"; cat r0.log r1.log | tail -2
