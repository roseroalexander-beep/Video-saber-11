#!/bin/bash
# arma.sh NN → une videos/NN/video.src.js con arriba.js (la zona de la matemática) en video.js
D="$(cd "$(dirname "$0")/../../videos/$1" && pwd)"; python3 -I - "$D" <<'P'
import sys; d=sys.argv[1]+'/'; open(d+'video.js','w').write(open(d+'video.src.js').read().replace('/*ARRIBA*/',open(d+'arriba.js').read()))
P
