#!/usr/bin/env python3
"""pv_render.py DIR shots t1 t2 …  |  pv_render.py DIR frames W N FPS DUR
   Igual que motor/render.py, pero espera a que la maqueta del cuadro esté decodificada (window.DIO_PROMISE) antes de la foto."""
import sys, os
from playwright.sync_api import sync_playwright
d, mode, *args = sys.argv[1:]; d = os.path.abspath(d)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files', '--font-render-hinting=none',
        '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-accelerated-2d-canvas'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
    pg.goto('file://' + d + '/index.html', timeout=180000); pg.wait_for_function('window.READY === true', timeout=300000)
    if errs: print('ERRORES', errs[:5])
    def shot(t, f):
        if pg.evaluate('t => new Promise(r => { window.seek(t); Promise.resolve(window.DIO_PROMISE).then(() => requestAnimationFrame(() => requestAnimationFrame(() => r(window.PERDIDO || 0)))); })', t):
            print('se perdió el dibujo 3D'); sys.stdout.flush(); os._exit(3)
        pg.screenshot(path=f + '.tmp', type='jpeg', quality=92); os.replace(f + '.tmp', f)
    if mode == 'shots':
        os.makedirs(d + '/shots', exist_ok=True)
        for t in args: shot(float(t), f'{d}/shots/s_{float(t):07.2f}.jpg')
    else:
        w, n, fps, dur = int(args[0]), int(args[1]), float(args[2]), float(args[3]); os.makedirs(d + '/frames', exist_ok=True)
        for i in range(w, int(round(dur * fps)), n):
            f = f'{d}/frames/f{i:05d}.jpg'
            if os.path.exists(f) and os.path.getsize(f) > 1000: continue
            shot(i / fps, f)
    if errs: print('ERRORES', errs[:5])
    b.close()
