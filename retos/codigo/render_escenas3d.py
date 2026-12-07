"""Ilustraciones 3D del Reto: build/jpg/eNNa.jpg y eNNb.jpg (2400 × 960). Uso: python3 render_escenas3d.py [números…] [--previa]"""
import sys,io; from pathlib import Path; from PIL import Image; from playwright.sync_api import sync_playwright
B=Path(__file__).resolve().parents[1]; pv='--previa' in sys.argv; ns=[a for a in sys.argv[1:] if a[0]!='-'] or [str(i) for i in range(1,11)]; k=1.0 if pv else 1.6
L=[(int(a.rstrip('ab')),m) for a in ns for m in ('ab' if a.isdigit() else a[-1])]; D=B/'build'/('previa' if pv else 'jpg'); D.mkdir(parents=True,exist_ok=True); (B/'build'/'rev').mkdir(exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files'])
    for n,m in L:
        pg=b.new_page(viewport={'width':1500,'height':600},device_scale_factor=k); pg.on('console',lambda q:print('·',n,m,q.text[:700]) if not any(s in q.text for s in ('GPU stall','GL Driver')) else None); pg.on('pageerror',lambda e:print('ERROR',n,m,str(e)[:500]))
        pg.goto(f'file://{B}/codigo/escenas3d.html?n={n}&m={m}&k={k}'); pg.wait_for_function('window.LISTO',timeout=500000); pg.wait_for_timeout(250); im=Image.open(io.BytesIO(pg.screenshot(type='png'))).convert('RGB'); im.save(D/f'e{n:02d}{m}.jpg',quality=92); pg.close()
    b.close()
im=[Image.open(D/f'e{n:02d}{m}.jpg').resize((1500,600)) for n,m in L]; W=Image.new('RGB',(1500,600*len(im)))
for i,q in enumerate(im): W.paste(q,(0,600*i))
W.save(B/'build'/'rev'/'esc3d.jpg',quality=90)
