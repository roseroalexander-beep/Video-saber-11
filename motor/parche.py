#!/usr/bin/env python3
"""parche.py NN archivo.mp4 a-b [a-b …] → vuelve a renderizar solo esos segundos del video ya cerrado y los injerta entre cuadros clave.
Conserva el audio y el resto del video sin recodificar. Deja archivo.mp4 parchado y guarda el anterior como archivo.antes."""
import sys, os, subprocess as sp, shutil, glob, re
N, mp4, *R = sys.argv[1:]; R = [tuple(map(float, r.split('-'))) for r in R]; FPS = 30
repo = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); V = f'{repo}/videos/{N}'; T = f'/tmp/parche{N}'; shutil.rmtree(T, ignore_errors=True); os.makedirs(T)
run = lambda *c, **k: sp.run(c, check=True, **k); out = lambda *c: sp.run(c, check=True, capture_output=True, text=True).stdout
kf = [float(x.strip(', \n')) for x in out('ffprobe', '-v', 'error', '-select_streams', 'v', '-skip_frame', 'nokey', '-show_entries', 'frame=pts_time', '-of', 'csv=p=0', mp4).split() if x.strip(', \n')]
tot = int(out('ffprobe', '-v', 'error', '-select_streams', 'v', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', mp4).strip().strip(','))
K = [round(k * FPS) for k in kf] + [tot]; need = set()
for a, b in R: need |= set(range(max(0, int(a * FPS) - 1), min(tot, int(b * FPS) + 2)))
seg = [i for i in range(len(K) - 1) if need & set(range(K[i], K[i + 1]))]; print('segmentos', [(kf[i], K[i + 1] / FPS) for i in seg], 'cuadros nuevos', len(need), flush=True)
F = f'{V}/frames'; shutil.rmtree(F, ignore_errors=True); os.makedirs(F)
run('ffmpeg', '-v', 'error', '-i', mp4, '-an', '-vf', "select='" + '+'.join(f'between(n,{K[i]},{K[i + 1] - 1})' for i in seg) + "'", '-vsync', '0', '-q:v', '1', '-qmin', '1', f'{T}/d%05d.jpg')
L = sorted(glob.glob(f'{T}/d*.jpg')); Q = [n for i in seg for n in range(K[i], K[i + 1])]; assert len(L) == len(Q), (len(L), len(Q))
for p, n in zip(L, Q):
    if n not in need: shutil.move(p, f'{F}/f{n + 1:05d}.jpg')
P = []
for w in (0, 1):  # un trabajador por procesador; cada uno recorre todos los tramos
    c = ' && '.join(f'python3 motor/render.py videos/{N} frames {w} 2 {max(0, int(a * FPS) - 1)} {min(tot, int(b * FPS) + 2)}' for a, b in R); P.append(sp.Popen(['bash', '-c', f'cd {repo} && {c}']))
assert all(p.wait() == 0 for p in P)
assert all(os.path.exists(f'{F}/f{n + 1:05d}.jpg') for n in Q), 'faltan cuadros'
run('ffmpeg', '-v', 'error', '-i', mp4, '-an', '-c', 'copy', '-f', 'segment', '-segment_frames', ','.join(map(str, K[1:-1])), '-segment_format', 'mpegts', f'{T}/s%03d.ts')
S = sorted(glob.glob(f'{T}/s*.ts')); assert len(S) == len(K) - 1, (len(S), len(K) - 1)
for i in seg: run('ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-start_number', str(K[i] + 1), '-i', f'{F}/f%05d.jpg', '-frames:v', str(K[i + 1] - K[i]), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '24', '-pix_fmt', 'yuv420p', '-f', 'mpegts', S[i])
open(f'{T}/l.txt', 'w').write(''.join(f"file '{s}'\n" for s in S)); run('ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{T}/l.txt', '-i', mp4, '-map', '0:v', '-map', '1:a', '-c', 'copy', '-movflags', '+faststart', f'{T}/n.mp4')
n2 = int(out('ffprobe', '-v', 'error', '-select_streams', 'v', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', f'{T}/n.mp4').strip().strip(',')); print('cuadros', tot, '→', n2); assert n2 == tot
shutil.move(mp4, mp4 + '.antes'); shutil.move(f'{T}/n.mp4', mp4); shutil.rmtree(F); shutil.rmtree(T); print('PARCHE LISTO', mp4)
