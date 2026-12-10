import sys,io; from pathlib import Path; from playwright.sync_api import sync_playwright; from PIL import Image
# uso: foto.py url salida ancho alto [escala de render, por defecto 1] · la imagen se reduce al tamaño pedido (suaviza bordes)
url,out,w,h=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); k=float(sys.argv[5]) if len(sys.argv)>5 else 1; B=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']); pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=k)
    pg.on('console',lambda m:print('·',m.text[:600]) if 'GPU stall' not in m.text and 'GL Driver' not in m.text else None); pg.on('pageerror',lambda e:print('ERROR',str(e)[:500]))
    pg.goto(f'file://{B}/{url}',wait_until='commit'); pg.wait_for_function('window.LISTO',timeout=400000); pg.wait_for_timeout(200); im=Image.open(io.BytesIO(pg.screenshot(type='png'))).convert('RGB'); b.close()
im.resize((w,h),Image.LANCZOS).save(out,quality=93)
