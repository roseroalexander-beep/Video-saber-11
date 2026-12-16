#!/usr/bin/env python3
"""render.py DIR shots t1 t2 ...        -> DIR/shots/s_t.jpg
   render.py DIR frames W N [i0 i1]     -> DIR/frames/fNNNNN.jpg (worker W de N, salta los hechos)
   render.py DIR cola [bloque=30]       -> igual, pero cada proceso toma el siguiente bloque libre de cuadros seguidos (motor/rend.sh lanza varios y revive al que se caiga)
   render.py DIR sfx                    -> DIR/sfx.json (SFX, DUR, OFF)"""
import sys, os, json, time
from playwright.sync_api import sync_playwright
d, mode, *args = sys.argv[1:]
d = os.path.abspath(d)


def vivo(pid):
    try: os.kill(pid, 0); return True
    except (OSError, ValueError): return False


def toma(f):
    """Reserva un bloque. Si quien lo reservó ya no existe, se le quita."""
    for _ in range(2):
        try:
            h = os.open(f, os.O_CREAT | os.O_EXCL | os.O_WRONLY); os.write(h, str(os.getpid()).encode()); os.close(h); return True
        except FileExistsError:
            try: pid = int(open(f).read() or 0)
            except (OSError, ValueError): pid = 0
            if pid and vivo(pid): return False
            if not pid and time.time() - os.path.getmtime(f) < 5: return False
            try: os.remove(f)
            except OSError: pass
    return False


with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome',
                          args=['--no-sandbox', '--allow-file-access-from-files', '--font-render-hinting=none',
                                '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-accelerated-2d-canvas'])   # WebGL por software (película 3D)
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
    pg.goto('file://' + d + '/index.html', timeout=180000)
    try:
        pg.wait_for_function('window.READY === true', timeout=300000)
    except Exception:
        print('ERRORES', errs); raise
    if errs: print('ERRORES', errs[:5])
    def shot(t, f):
        if pg.evaluate('t => new Promise(r => { window.seek(t); Promise.resolve(window.DIO_PROMISE).then(() => requestAnimationFrame(() => requestAnimationFrame(() => r(window.PERDIDO || 0)))); })', t):   # DIO_PROMISE: imagen del cuadro (portada viva, maqueta) ya decodificada
            print('se perdió el dibujo 3D (memoria): este proceso se reinicia'); sys.stdout.flush(); os._exit(3)   # si siguiera, las texturas saldrían negras
        pg.screenshot(path=f + '.tmp', type='jpeg', quality=90); os.replace(f + '.tmp', f)   # nunca queda un cuadro a medias
    falta = lambda f: not (os.path.exists(f) and os.path.getsize(f) > 1000)
    nombre = lambda i: f'{d}/frames/f{i + 1:05d}.jpg'
    if mode == 'shots':
        os.makedirs(d + '/shots', exist_ok=True)
        for t in map(float, args): shot(t, f'{d}/shots/s_{t:07.2f}.jpg')
    elif mode == 'sfx':
        json.dump(pg.evaluate('({sfx: window.SFX, dur: window.DUR, off: window.OFF})'), open(d + '/sfx.json', 'w'))
    elif mode == 'cola':
        B = int(args[0]) if args else 30
        N = round(pg.evaluate('window.DUR') * 30)
        os.makedirs(d + '/frames', exist_ok=True); os.makedirs(d + '/bloques', exist_ok=True)
        t0 = time.time(); k = 0
        for a in range(0, N, B):
            I = [i for i in range(a, min(a + B, N)) if falta(nombre(i))]
            if not I or not toma(f'{d}/bloques/{a:05d}'): continue
            for i in I:
                if falta(nombre(i)): shot(i / 30, nombre(i)); k += 1
            try: os.remove(f'{d}/bloques/{a:05d}')
            except OSError: pass
        print(f'{k} cuadros en {time.time() - t0:.0f} s')
    else:
        w, n = int(args[0]), int(args[1])
        N = round(pg.evaluate('window.DUR') * 30)
        i0 = int(args[2]) if len(args) > 2 else 0
        i1 = min(int(args[3]), N) if len(args) > 3 else N
        os.makedirs(d + '/frames', exist_ok=True)
        t0 = time.time(); k = 0
        for i in range(i0, i1):
            if i % n != w or not falta(nombre(i)): continue
            shot(i / 30, nombre(i)); k += 1
        print(f'worker {w}: {k} cuadros en {time.time() - t0:.0f} s')
    if errs: print('ERRORES', errs[:5])
    b.close()
