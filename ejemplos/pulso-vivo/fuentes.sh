#!/bin/bash
# Baja las dos letras del estilo (OFL, repositorio google/fonts): Caveat (letra a mano de la tableta) y Fredoka (tarjetas y sellos de la ronda).
D="$(cd "$(dirname "$0")" && pwd)"; mkdir -p "$D/fonts" "$D/maqueta"
G=https://raw.githubusercontent.com/google/fonts/main/ofl
[ -f "$D/fonts/Caveat.ttf" ] || curl -sSfL -o "$D/fonts/Caveat.ttf" "$G/caveat/Caveat%5Bwght%5D.ttf"
[ -f "$D/fonts/Fredoka.ttf" ] || curl -sSfL -o "$D/fonts/Fredoka.ttf" "$G/fredoka/Fredoka%5Bwdth,wght%5D.ttf"
cp "$D/fonts/Fredoka.ttf" "$D/maqueta/Fredoka.ttf"; echo "letras listas"
