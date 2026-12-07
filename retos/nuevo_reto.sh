#!/usr/bin/env bash
# Crea la carpeta de trabajo de un reto: bash retos/nuevo_reto.sh 11 ../reto11
set -e; N=${1:?número del reto}; D=${2:?carpeta de trabajo}; B="$(cd "$(dirname "$0")/.." && pwd)"
[ -f "$B/motor3d/p3d.js" ] || { echo "Falta preparar el motor 3D: bash motor3d/setup3d.sh"; exit 1; }
[ -e "$D" ] && { echo "Ya existe $D: no lo toco"; exit 1; }
mkdir -p "$D"/{codigo,docs,recursos,build,salida}; cp "$B"/retos/codigo/* "$B"/retos/plantilla/* "$D/codigo/"; ln -s "$B/motor3d" "$D/motor3d"
echo "Reto $N en $D. Faltan por escribir en codigo/: datos.py, verificar.py, graficas.py, clase.py y las escenas (ver retos/LEEME.md)"
