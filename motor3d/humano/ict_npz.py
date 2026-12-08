"""ict_npz.py carpeta/FaceXModel salida.npz → el modelo ICT-FaceKit (MIT) en un solo archivo de datos"""
import sys, os, json, numpy as np
from concurrent.futures import ProcessPoolExecutor
R, sal = sys.argv[1:3]; EX = [f[:-4] for f in sorted(os.listdir(R)) if f.endswith('.obj') and not f.startswith(('identity', 'generic'))]
def v(n): return np.array([l.split()[1:4] for l in open(f'{R}/{n}.obj') if l.startswith('v ')], float)
if __name__ == '__main__':
    g = v('generic_neutral_mesh'); fv, fu, fm, uv, m, mats = [], [], [], [], -1, []
    for l in open(f'{R}/generic_neutral_mesh.obj'):
        if l.startswith('vt '): uv.append(l.split()[1:3])
        elif l.startswith('usemtl '): mats.append(l.split()[1]); m += 1
        elif l.startswith('f '):
            q = [p.split('/') for p in l.split()[1:]]; a = [int(p[0]) - 1 for p in q]; b = [int(p[1]) - 1 for p in q]
            while len(a) < 4: a.append(-1); b.append(-1)
            assert len(a) == 4; fv.append(a); fu.append(b); fm.append(m)
    with ProcessPoolExecutor(2) as p: I = np.stack(list(p.map(v, [f'identity{i:03d}' for i in range(100)], chunksize=10))) - g; E = np.stack(list(p.map(v, EX, chunksize=8))) - g
    def q16(a): s = np.abs(a).reshape(len(a), -1).max(1) / 32000; s[s == 0] = 1; return np.round(a / s[:, None, None]).astype('i2'), s.astype('f4')
    i, si = q16(I); e, se = q16(E); np.savez_compressed(sal, g=g.astype('f4'), i=i, si=si, e=e, se=se, en=EX, fv=np.array(fv, 'i4'), fu=np.array(fu, 'i4'), fm=np.array(fm, 'i2'), uv=np.array(uv, 'f4'), mats=mats)
    print(len(g), 'vértices', len(fv), 'caras', len(uv), 'uv', mats, g.min(0), g.max(0), len(EX), 'expresiones'); print('identidad, amplitud máx por modo', np.abs(I).reshape(100, -1).max(1)[:12].round(2)); print({n: round(float(np.abs(E[k]).max()), 2) for k, n in enumerate(EX)})
