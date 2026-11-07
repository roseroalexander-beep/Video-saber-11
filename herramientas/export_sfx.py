"""Exporta los efectos de sonido que las escenas registran con sfx(tipo,t,v).
Uso: python3 export_sfx.py <carpeta_web> <salida_sfx.json>"""
import json, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
web=Path(sys.argv[1]).resolve(); out=sys.argv[2]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--disable-gpu","--allow-file-access-from-files"])
    pg=b.new_page(viewport={"width":1080,"height":1620})
    msgs=[]; pg.on("console",lambda m:msgs.append(m.text)); pg.on("pageerror",lambda e:msgs.append("ERROR "+str(e)))
    pg.goto((web/"index.html").as_uri()); pg.wait_for_function("window.READY===true",timeout=60000)
    d=pg.evaluate("({sfx:window.SFX,dur:DUR,math:window.MATH})")
    json.dump(d,open(out,"w"))
    print("duración",d["dur"],"efectos",len(d["sfx"]),"matemática validada:",d["math"])
    for m in msgs[:10]: print(m)
    b.close()
