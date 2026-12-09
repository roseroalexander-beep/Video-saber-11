#!/bin/bash
# Render en varios procesos; se puede reanudar (salta cuadros hechos) y revive al proceso que se caiga.
# Uso: bash motor/rend.sh videos/NN [segundos_max=530] [procesos=2]
M="$(cd "$(dirname "$0")" && pwd)"
D="$(cd "$1" && pwd)"; MAX=${2:-530}; NP=${3:-2}
cd "$D"; mkdir -p frames bloques
declare -A P; declare -A FIN; R=0; T0=$(date +%s)
lanza() { python3 "$M/render.py" . cola > r$1.log 2>&1 & P[$1]=$!; }
for k in $(seq 0 $((NP-1))); do lanza $k; FIN[$k]=0; done
while :; do
  sleep 5; V=0
  for k in "${!P[@]}"; do
    [ "${FIN[$k]}" = 1 ] && continue
    if kill -0 ${P[$k]} 2>/dev/null; then V=1; continue; fi
    if wait ${P[$k]}; then FIN[$k]=1; else R=$((R+1)); cp r$k.log cae$R.log; [ $R -gt 40 ] && { echo "demasiadas caídas: mira r$k.log"; break 2; }; lanza $k; V=1; fi
  done
  [ $V = 0 ] && break
  if [ $(( $(date +%s) - T0 )) -ge $MAX ]; then kill ${P[@]} 2>/dev/null; sleep 1; echo "pausa por tiempo: vuelve a correrlo para seguir"; break; fi
done
echo "cuadros: $(ls frames/*.jpg 2>/dev/null | wc -l) · caídas revividas: $R"; tail -qn 1 r*.log
