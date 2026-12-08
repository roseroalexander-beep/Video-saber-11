#!/usr/bin/env python3
"""banco.py · Instrumentos y efectos reales, libres (CC0), para la música y los sonidos de los videos.
   Instrumentos: VSCO 2 Community Edition y VCSL (Versilian Studios, CC0). Efectos: anim-sounds (grabaciones CC0 de Freesound, con autor y enlace en su catálogo).
   Uso: python3 -I banco.py   → baja lo elegido de GitHub (una vez por chat) y deja un banco listo en $BANCO (por defecto ~/.banco_sonido)"""
import os, re, json, subprocess, sys
import numpy as np
from concurrent.futures import ThreadPoolExecutor
B = os.environ.get('BANCO', os.path.expanduser('~/.banco_sonido')); SR = 44100
V, C, A = 'sgossner/VSCO-2-CE', 'sgossner/VCSL', 'S3Electronics/anim-sounds'
# instrumento: (repositorio, carpeta, filtro de nombre, octava que hay que sumar, ganancia dB, estéreo)
INS = {
  'violines': (V, 'Strings/Violin Section/susVib', r'.'), 'violines_corto': (V, 'Strings/Violin Section/Spic', r'1\.wav$'), 'violines_pizz': (V, 'Strings/Violin Section/Pizz', r'1\.wav$'), 'violines_trem': (V, 'Strings/Violin Section/Trem', r'.'),
  'violas': (V, 'Strings/Viola Section/susvib', r'.'), 'violas_corto': (V, 'Strings/Viola Section/spic', r'1\.wav$'), 'chelos': (V, 'Strings/Cello Section/susvib', r'_1\.wav$'), 'chelos_corto': (V, 'Strings/Cello Section/spic', r'1\.wav$'), 'chelos_pizz': (V, 'Strings/Cello Section/pizzT', r'1\.wav$'), 'chelos_trem': (V, 'Strings/Cello Section/trem', r'.'),
  'bajo': (V, 'Strings/Solo Contrabass/SusVib', r'.'), 'bajo_pizz': (V, 'Strings/Solo Contrabass/Pizz', r'1\.wav$'), 'flauta': (V, 'Woodwinds/Flute/susvib', r'.'), 'clarinete': (V, 'Woodwinds/Clarinet/susLong', r'.'), 'arpa': (V, 'Strings/Harp', r'.'), 'piano': (V, 'Keys/Upright Nr1', r'_(mf|pp)_RR1'), 'corno': (V, 'Brass/F Horn/sus', r'.'),
  'cuerda_pulsada': (C, 'Chordophones/Composite Chordophones/Strumstick', r'Finger.*rr1'), 'ocarina': (C, 'Aerophones/Edge-blown Aerophones/Ocarina, Typical', r'Sus_[A-G#0-9]+\.wav$'), 'quena': (C, 'Aerophones/Edge-blown Aerophones/Baroque Tenor Recorder', r'SusVib'), 'marimba': (C, 'Idiophones/Struck Idiophones/Marimba', r'.'), 'vibrafono': (C, 'Idiophones/Struck Idiophones/Vibraphone', r'soft.*rr1'), 'campanitas': (C, 'Idiophones/Struck Idiophones/Glockenspiel', r'(soft|medium).*01'), 'kalimba': (C, 'Idiophones/Plucked Idiophones/Kalimba, Kenya', r'.'), 'copas': (C, 'Idiophones/Friction Idiophones/Wine Glasses', r'Slow.*Main') }
PER = {
  'platillo_sube': (V, 'Percussion', r'/susCymb1-cresc-(Long|Median)'), 'platillo_corto': (V, 'Percussion', r'/susCymb1-cresc-Short'), 'bombo': (V, 'Percussion', r'/BDrumNewhit_v[1346]_rr1'), 'timbal_redoble': (V, 'Percussion/Timpani/Rolls', r'.'), 'arbol': (V, 'Percussion', r'/BellTree_'),
  'tambor_mano': (C, 'Membranophones/Struck Membranophones/Frame Drum', r'HDrumL'), 'cajon': (C, 'Idiophones/Struck Idiophones/Cajon', r'_(mp|f)_'), 'semillas': (C, 'Idiophones/Struck Idiophones/Shaker, Small', r'Shaker(Double|_)?(_)?(Down|Up)|ShakerDouble'), 'madera': (C, 'Idiophones/Struck Idiophones/Woodblock', r'.'), 'cortina': (C, 'Idiophones/Struck Idiophones/Mark Trees', r'.') }
NOTA = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
def lee(f, ch=2):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, ch).copy()
def clona(repo):
    d = f"{B}/origen/{repo.split('/')[1]}"
    if not os.path.isdir(d + '/.git'):
        os.makedirs(os.path.dirname(d), exist_ok=True); subprocess.run(['git', 'clone', '-q', '--depth', '1', '--filter=blob:none', '--no-checkout', f'https://github.com/{repo}', d], check=True)
    return d, subprocess.run(['git', '-C', d, 'ls-tree', '-r', '-z', 'HEAD', '--name-only'], capture_output=True, text=True).stdout.split('\0')
def baja():
    sel = {}; L = {}
    for r in (V, C, A): L[r] = clona(r)
    for k, (r, p, rx) in {**INS, **PER}.items(): sel[k] = (r, [f for f in L[r][1] if f.startswith(p + '/') and f.endswith('.wav') and re.search(rx, f) and '/temp/' not in f])
    for r in (V, C, A):
        d, T = L[r]; F = sorted({f for q, fs in sel.values() if q == r for f in fs}) if r != A else [f for f in T if f]; F = [f for f in F if not os.path.exists(f'{d}/{f}')]
        if F: open(d + '.lst', 'w').write('\n'.join(F)); subprocess.run(['git', '-C', d, '-c', 'gc.auto=0', 'checkout', 'HEAD', f'--pathspec-from-file={d}.lst'], check=True)
    return sel, {r: L[r][0] for r in L}
def tono(x, f0):
    """afinación real: busca cerca de la nota escrita y de sus octavas"""
    m = x.mean(1); e = np.convolve(m ** 2, np.ones(2048), 'same'); i = int(np.argmax(e)); m = m[i:i + 32768]; m = m * np.hanning(len(m)); S = np.abs(np.fft.rfft(m, 1 << 18)); fr = SR / (1 << 18); mejor = None
    for o in (-2, -1, 0, 1, 2):
        for c in np.arange(-60, 61, 4):
            f = f0 * 2 ** (o + c / 1200)
            if f < 25 or f > 5000: continue
            s = sum(np.log1p(S[int(f * h / fr)] / (S.mean() + 1e-9)) / h ** .4 for h in (1, 2, 3, 4) if f * h < SR / 2) - .55 * sum(np.log1p(S[int(f * h / fr)] / (S.mean() + 1e-9)) for h in (.5, 1.5))
            if mejor is None or s > mejor[0]: mejor = (s, o, c)
    return mejor[1], mejor[2]
def arma():
    sel, D = baja(); os.makedirs(B + '/m', exist_ok=True); idx = {'ins': {}, 'per': {}}
    def una(a):
        k, r, f = a; x = lee(f'{D[r]}/{f}'); e = np.abs(x).max(1); p = e.max() + 1e-9; on = np.nonzero(e > p * (.02 if k in PER else .035))[0]; x = x[max(0, on[0] - 220):on[-1] + 2000] if len(on) else x; x = x[:SR * 14]; x[-min(len(x), 4410):] *= np.linspace(1, 0, min(len(x), 4410))[:, None]; n = re.sub(r'[^A-Za-z0-9]+', '_', f)[-90:]; m = re.search(r'_([A-G])(#|b)?(-?\d)(?=[_.])', os.path.basename(f)); v = re.search(r'_v(?:l)?(\d)', f); v = int(v.group(1)) if v else 2 if re.search('mf|medium|loud', f) else 1; np.save(f'{B}/m/{n}.npy', (x / p).astype(np.float16)); mid = None
        if m and k in INS: mid = 12 * (int(m.group(3)) + 1) + NOTA[m.group(1)] + {'#': 1, 'b': -1}.get(m.group(2), 0); o, c = tono(x, 440 * 2 ** ((mid - 69) / 12)); return k, dict(f=n, midi=mid, oct=o, cent=float(c), v=v, dur=len(x) / SR, pico=float(p))
        return k, dict(f=n, midi=None, v=v, dur=len(x) / SR, pico=float(p), nom=os.path.basename(f)[:-4])
    with ThreadPoolExecutor(4) as ex: R = list(ex.map(una, [(k, r, f) for k, (r, F) in sel.items() for f in F]))
    for k, q in R: idx['per' if k in PER else 'ins'].setdefault(k, []).append(q)
    for k, L in idx['ins'].items():   # la octava correcta es la de la mayoría
        L[:] = [q for q in L if q['midi'] is not None]; o = int(np.median([q['oct'] for q in L]))
        for q in L: q['midi'] += 12 * o; q['cent'] = q['cent'] if q['oct'] == o and abs(q['cent']) <= 50 else 0.
        L.sort(key=lambda q: (q['midi'], q['v'])); print(f"{k:16s}{len(L):3d} muestras · octava {o:+d} · {L[0]['midi']}–{L[-1]['midi']} · desafinación media {np.mean([abs(q['cent']) for q in L]):.0f} cent")
    for k, L in idx['per'].items(): print(f"{k:16s}{len(L):3d} golpes")
    cat = json.load(open(f'{D[A]}/catalog.json')); idx['fx'] = {c['id']: dict(f=f"{D[A]}/{c['file']}", titulo=c['title'], autor=c['author'], fuente=c['source'], licencia=c['license']) for c in cat if c['file'].startswith('sfx/')}; assert all(q['licencia'] == 'CC0' for q in idx['fx'].values()); json.dump(idx, open(B + '/indice.json', 'w')); print(len(idx['fx']), 'efectos CC0 ·', B)
if __name__ == '__main__': arma()
