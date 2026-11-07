"""Captura fotogramas de prueba en tiempos dados (cada uno con página nueva, igual que el render).
Uso: python3 muestra.py <carpeta_web> <prefijo_salida> t1 t2 ...  -> prefijo_0.png, prefijo_1.png ..."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
web=Path(sys.argv[1]).resolve(); out=sys.argv[2]; times=[float(x) for x in sys.argv[3:]]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--disable-gpu","--allow-file-access-from-files","--font-render-hinting=none"])
    for i,t in enumerate(times):
        pg=b.new_page(viewport={"width":1080,"height":1620})
        msgs=[]; pg.on("console",lambda m:msgs.append(m.text)); pg.on("pageerror",lambda e:msgs.append("ERROR "+str(e)))
        pg.goto((web/"index.html").as_uri()); pg.wait_for_function("window.READY===true",timeout=60000)
        pg.evaluate(f"seek({t})"); pg.wait_for_timeout(150)
        pg.screenshot(path=f"{out}_{i}.png"); pg.close()
        for m in msgs[:5]: print(m)
    b.close()
