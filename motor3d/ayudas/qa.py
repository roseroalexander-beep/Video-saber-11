"""qa.py NN [hoja.jpg] → revisa todos los cuadros: los cambios bruscos deben ser solo los cortes de planos.js; avisa cuadros negros; hoja con un cuadro cada 2,9 s"""
import sys, os, re, numpy as np
from PIL import Image
n = sys.argv[1]; D = f'videos/{n}/frames'; N = len([f for f in os.listdir(D) if f.endswith('.jpg')]); src = open(f'videos/{n}/planos.js').read(); C = {float(a) for a in re.findall(r'\bPL\(([\d.]+),', src)}; prev = None; R = []; V = []
v = open(f'videos/{n}/video.src.js').read(); q = re.search(r'tP0 = ([\d.]+), tP1 = ([\d.]+)', v); P = (float(q[1]) - .2, float(q[2]) + .3) if q else (0, 0)
for i in range(150, N):
    a = Image.open(f'{D}/f{i + 1:05d}.jpg'); a.draft('L', (135, 240)); a = np.asarray(a.convert('L')).astype(np.float32); h = a.shape[0]; b = a[int(h * .58):int(h * .86)]; V.append((b < 20).mean())
    if prev is not None: R.append((i / 30, float(np.abs(b - prev).mean())))
    prev = b
D0 = np.array([d for _, d in R]); raro = [(round(t, 2), round(d, 1)) for k, (t, d) in enumerate(R) if d > 12 and d > 4 * np.median(D0[max(0, k - 8):k + 9]) and not any(abs(t - c) < .05 for c in C) and not P[0] <= t <= P[1]]
print(N, 'cuadros · saltos fuera de los cortes:', raro or 'ninguno', '· máx. negro', round(float(max(V)), 2), 'en', round((150 + int(np.argmax(V))) / 30, 1), 's')
if len(sys.argv) > 2:
    I = list(range(160, N, 87)); w, h, c = 150, 267, 12; S = Image.new('RGB', (c * w, ((len(I) + c - 1) // c) * h))
    for k, i in enumerate(I): S.paste(Image.open(f'{D}/f{i + 1:05d}.jpg').resize((w, h), Image.LANCZOS), ((k % c) * w, (k // c) * h))
    S.save(sys.argv[2], quality=88)
