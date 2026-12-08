#!/bin/bash
# Prepara la película 3D (una vez por chat, después de motor/setup.sh).
# Uso: bash motor3d/setup3d.sh
#  1. instala three y esbuild (npm) y arma motor3d/p3d.js (se carga con <script>, funciona desde file://)
#  2. descarga el modelo con movimientos grabados (Xbot, ejemplos de three.js en GitHub) y lo guarda en base64
#     en motor3d/modelos/xbot.js. El modelo NO se sube al repositorio.
set -e
D="$(cd "$(dirname "$0")" && pwd)"; cd "$D"
npm install --silent --no-audit --no-fund >/dev/null 2>&1
npx esbuild fuente/entrada.js --bundle --format=iife --minify --log-level=warning --outfile=p3d.js
mkdir -p modelos
if [ ! -f modelos/xbot.js ]; then
  curl -sSL -o modelos/Xbot.glb https://raw.githubusercontent.com/mrdoob/three.js/r170/examples/models/gltf/Xbot.glb
  python3 -I -c "import base64,sys; d=open('modelos/Xbot.glb','rb').read(); open('modelos/xbot.js','w').write('window.P3D_MODELOS=Object.assign(window.P3D_MODELOS||{},{xbot:\"'+base64.b64encode(d).decode()+'\"});')"
fi
# personas con rostro real (MakeHuman, CC0): solo se bajan los datos, sin instalar ni ejecutar el paquete
mkdir -p datos; R=https://raw.githubusercontent.com
if [ ! -d datos/ara3d-data ]; then T=$(mktemp -d); (cd "$T" && npm pack --silent --ignore-scripts ara3d-data@1.3.0 >/dev/null && tar xzf ara3d-data-1.3.0.tgz); mv "$T/package" datos/ara3d-data; fi
for k in rig weights; do [ -f datos/$k.mixamo.json ] || curl -sSfL -o datos/$k.mixamo.json $R/makehumancommunity/mpfb2/master/src/mpfb/data/rigs/standard/$k.mixamo.json; done
[ -f datos/base.obj ] || curl -sSfL -o datos/base.obj $R/makehumancommunity/makehuman/master/makehuman/data/3dobjs/base.obj
echo "Película 3D lista: $D/p3d.js + modelos/xbot.js"
