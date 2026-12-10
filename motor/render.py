#!/usr/bin/env python3
"""render.py DIR shots t1 t2 ...        -> DIR/shots/s_t.jpg
   render.py DIR frames W N [i0 i1]     -> DIR/frames/fNNNNN.jpg (worker W de N, salta los hechos)
   render.py DIR sfx                    -> DIR/sfx.json (SFX, DUR, OFF)"""
import sys, os, json, time
from playwright.sync_api import sync_playwright
d, mode, *args = sys.argv[1:]
d = os.path.abspath(d)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome',
                          args=['--no-sandbox', '--allow-file-access-from-files', '--font-render-hinting=none',
                                '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])   # WebGL por software (película 3D)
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
        pg.evaluate('t => new Promise(r => { window.seek(t); requestAnimationFrame(() => requestAnimationFrame(r)); })', t)
        pg.screenshot(path=f, type='jpeg', quality=90)
    if mode == 'shots':
        os.makedirs(d + '/shots', exist_ok=True)
        for t in map(float, args): shot(t, f'{d}/shots/s_{t:07.2f}.jpg')
    elif mode == 'sfx':
        json.dump(pg.evaluate('({sfx: window.SFX, dur: window.DUR, off: window.OFF})'), open(d + '/sfx.json', 'w'))
    else:
        w, n = int(args[0]), int(args[1])
        N = round(pg.evaluate('window.DUR') * 30)
        i0 = int(args[2]) if len(args) > 2 else 0
        i1 = min(int(args[3]), N) if len(args) > 3 else N
        os.makedirs(d + '/frames', exist_ok=True)
        t0 = time.time(); k = 0
        for i in range(i0, i1):
            if i % n != w: continue
            f = f'{d}/frames/f{i + 1:05d}.jpg'
            if os.path.exists(f) and os.path.getsize(f) > 1000: continue
            shot(i / 30, f); k += 1
        print(f'worker {w}: {k} cuadros en {time.time() - t0:.0f} s')
    if errs: print('ERRORES', errs[:5])
    b.close()
