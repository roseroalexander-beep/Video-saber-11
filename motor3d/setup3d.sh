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
# rostro real para primeros planos: ICT-FaceKit (MIT, USC Institute for Creative Technologies), solo datos. Queda en datos/ict.npz (17 MB)
python3 -c "import cv2, scipy" 2>/dev/null || pip install -q --break-system-packages opencv-python-headless scipy
if [ ! -f datos/ict.npz ]; then T=$(mktemp -d); git clone -q --depth 1 https://github.com/ICT-VGL/ICT-FaceKit.git "$T/ict" && python3 humano/ict_npz.py "$T/ict/FaceXModel" datos/ict.npz >/dev/null; fi
# unos 70 movimientos cotidianos (sentarse, señalar, escribir en el tablero, montar en bicicleta…): ara3d (MIT, autorizado por Alex el 8-dic-2026) los pasa al esqueleto del motor
if [ ! -f modelos/movimientos.js ]; then T=$(mktemp -d); (cd "$T" && npm pack --silent --ignore-scripts ara3d@0.26.0 >/dev/null && tar xzf ara3d-0.26.0.tgz)
  ARA3D_DATA="$D/datos/ara3d-data/assets" ARA3D_CACHE="$T/cache" node "$T/package/dist/cli.js" export --model "$D/modelos/Xbot.glb" --animations "Everyday,Emotes,Interaction,Sitting & lying,Turns,Idle & stance,Locomotion,stumble_recover,jump,hit_front,ride_bicycle,ride_motorcycle,drive_car,sit_passenger,paddle_canoe,row_boat,ladder_up,ladder_down,soccer_shoot,soccer_pass,swim_freestyle,tread_water,ride_horse,drive_pickup" --out "$T/sal" >/dev/null && python3 humano/movimientos.py "$T/sal/Xbot.glb" modelos/Xbot.glb modelos/movimientos.js >/dev/null; fi
# caminar, esperar, conversar y reírse como personas reales: captura de movimiento de Carnegie Mellon (libre, también para uso comercial). Solo se bajan las tomas de humano/capturas.json
if [ ! -f modelos/capturas.js ]; then T=$(mktemp -d); git clone -q --depth 1 --filter=blob:none --no-checkout https://github.com/una-dinosauria/cmu-mocap.git "$T/cmu"; K=$(python3 -I -c "import json; print('|'.join(sorted({v[0] for v in json.load(open('humano/capturas.json')).values()})))")
  (cd "$T/cmu" && git checkout -q HEAD -- $(git ls-tree -r --name-only HEAD | grep -E "/($K)\.bvh$") 2>/dev/null) && python3 humano/captura.py "$T/cmu/data" modelos/Xbot.glb modelos/capturas.js >/dev/null; fi
echo "Película 3D lista: $D/p3d.js + modelos/xbot.js"
