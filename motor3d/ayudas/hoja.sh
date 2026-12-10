#!/bin/bash
# hoja.sh NN "t1 t2 …" salida.jpg [columnas=6] [ancho=320] [todo] → fotos de esos instantes y hoja solo con ellas («todo» = cuadro completo; si no, solo la película)
R="$(cd "$(dirname "$0")/../.." && pwd)"; cd "$R"; timeout 560 python3 motor/render.py videos/$1 shots $2 2>&1 | grep -v "^$" | tail -4
python3 - "$@" <<'P'
import sys
from PIL import Image, ImageDraw
n, T, o, *q = sys.argv[1:]; T = [float(x) for x in T.split()]; c = int(q[0]) if q else 6; w = int(q[1]) if len(q) > 1 else 320; todo = len(q) > 2
h = w * 1920 // 1080 if todo else w * 945 // 1080; S = Image.new('RGB', (c * w, ((len(T) + c - 1) // c) * h)); d = ImageDraw.Draw(S)
for i, t in enumerate(T):
    im = Image.open(f'videos/{n}/shots/s_{t:07.2f}.jpg'); im = (im if todo else im.crop((0, 975, 1080, 1920))).resize((w, h), Image.LANCZOS); x, y = (i % c) * w, (i // c) * h; S.paste(im, (x, y)); d.rectangle((x, y, x + 44, y + 13), fill='white'); d.text((x + 3, y + 1), str(t), fill='black')
S.save(o, quality=88)
P
