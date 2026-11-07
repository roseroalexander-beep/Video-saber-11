"""Renderiza fotogramas JPEG con Chrome (Playwright + CDP).
Uso: python3 render.py <desde> <hasta> <id> <carpeta_web> <carpeta_fotogramas> [paso]
Renderiza los fotogramas i en [desde,hasta) con i % paso == 0 (paso=1 -> todos)."""
import sys, os, base64, time
from pathlib import Path
from playwright.sync_api import sync_playwright
a,b,wid=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
web=Path(sys.argv[4]).resolve(); OUT=Path(sys.argv[5]); step=int(sys.argv[6]) if len(sys.argv)>6 else 1
OUT.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
    br=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--disable-gpu","--allow-file-access-from-files","--font-render-hinting=none"])
    pg=br.new_page(viewport={"width":1080,"height":1620})
    pg.goto((web/"index.html").as_uri()); pg.wait_for_function("window.READY===true",timeout=90000)
    cdp=pg.context.new_cdp_session(pg)
    t0=time.time(); n=0
    for i in range(a,b):
        if i%step: continue
        fn=OUT/f"f{i:05d}.jpg"
        if fn.exists() and fn.stat().st_size>1000: continue
        pg.evaluate(f"seek({i}/30)")
        r=cdp.send("Page.captureScreenshot",{"format":"jpeg","quality":92})
        tmp=Path(str(fn)+".tmp"); tmp.write_bytes(base64.b64decode(r["data"])); os.replace(tmp,fn); n+=1
        if n%100==0: print(wid,i,round((time.time()-t0)/n,2),"s/fotograma",flush=True)
    print(wid,"listo",a,b,flush=True)
    br.close()
