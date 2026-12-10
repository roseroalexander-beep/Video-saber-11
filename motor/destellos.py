"""Destellos de 1-4 cuadros en la película: una zona cambia de golpe y en pocos cuadros vuelve a saltar.
Uso: destellos.py a.mp4 ...   (imprime segundo, duración en cuadros y zona)"""
import subprocess, sys, numpy as np
for f in sys.argv[1:]:
    w, h = 72, 60
    p = subprocess.run(['ffmpeg','-v','error','-i',f,'-vf',f'crop=1080:840:0:1000,scale={w}:{h}:flags=area','-pix_fmt','rgb24','-f','rawvideo','-'],capture_output=True).stdout
    a = np.frombuffer(p,np.uint8).reshape(-1,h,w,3).astype(np.float32)
    d = np.abs(np.diff(a,axis=0)).mean(3).reshape(-1,h//12,12,w//12,12).mean((2,4))   # cuadro x 5 x 6 zonas
    n = len(d); med = np.stack([np.median(d[max(0,i-10):i+11],axis=0) for i in range(n)])
    s = (d > 22) & (d > 5*med+6); r = []
    for k in range(1,5):
        for i in range(n-k):
            z = s[i] & s[i+k]
            if z.sum() >= 1: r.append((round((i+1)/30,2), k, int(z.sum())))
    print(f.split('/')[-1], r, flush=True)
