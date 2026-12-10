"""Renderiza prueba.html: python3 render.py [t] → un cuadro; sin argumentos → prueba.mp4 (10 s, 30 fps reales)"""
import sys,subprocess; from pathlib import Path; from playwright.sync_api import sync_playwright
D=Path(__file__).resolve().parent; uno=float(sys.argv[1]) if len(sys.argv)==2 else None; i0,i1=(int(sys.argv[2]),int(sys.argv[3])) if len(sys.argv)>3 else (0,300); F=D/'cuadros'; F.mkdir(exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']); pg=b.new_page(viewport={'width':1080,'height':944}); pg.on('console',lambda m:print('·',m.text[:400]) if 'GPU' not in m.text and 'GL Driver' not in m.text else None)
    pg.goto(f'file://{D}/prueba.html'); pg.wait_for_function('window.LISTO',timeout=300000)
    if uno is not None and len(sys.argv)==2: pg.evaluate(f'cuadro({uno})'); pg.screenshot(path=str(D/'cuadro.jpg'),type='jpeg',quality=92)
    else:
        for i in range(i0,i1): pg.evaluate(f'cuadro({i}/30)'); pg.screenshot(path=str(F/f'{i:04d}.jpg'),type='jpeg',quality=94)
    b.close()
