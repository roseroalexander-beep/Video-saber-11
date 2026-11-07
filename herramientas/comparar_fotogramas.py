"""Compara dos carpetas de fotogramas f#####.jpg (por ejemplo, el original y el regenerado desde la plantilla).
Uso: python3 comparar_fotogramas.py <carpeta_A> <carpeta_B>  -> idénticos (hash) y, si difieren, PSNR."""
import sys, hashlib, math
from pathlib import Path
from PIL import Image
import numpy as np
A,B=Path(sys.argv[1]),Path(sys.argv[2])
fa={p.name for p in A.glob("f*.jpg")}; fb={p.name for p in B.glob("f*.jpg")}; comunes=sorted(fa&fb)
iguales=0; difs=[]
for n in comunes:
    if hashlib.md5((A/n).read_bytes()).digest()==hashlib.md5((B/n).read_bytes()).digest(): iguales+=1
    else:
        x=np.asarray(Image.open(A/n).convert("RGB"),float); y=np.asarray(Image.open(B/n).convert("RGB"),float)
        mse=((x-y)**2).mean(); difs.append((n,99.0 if mse==0 else 10*math.log10(255**2/mse),float(np.abs(x-y).max())))
print(f"comparados {len(comunes)} | solo en A {len(fa-fb)} | solo en B {len(fb-fa)} | idénticos byte a byte {iguales} | distintos {len(difs)}")
if difs:
    ps=[d[1] for d in difs]; print(f"PSNR de los distintos: mín {min(ps):.1f} dB, media {sum(ps)/len(ps):.1f} dB; peor fotograma {min(difs,key=lambda d:d[1])}")
