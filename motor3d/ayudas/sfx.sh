#!/bin/bash
# sfx.sh NN → videos/NN/sfx.json sin abrir la película 3D (se puede correr mientras se renderiza)
R="$(cd "$(dirname "$0")/../.." && pwd)"; D="$R/videos/$1"; python3 - "$D" <<'P'
import sys,json,re
from playwright.sync_api import sync_playwright
d=sys.argv[1]; s=open(d+'/index.html').read()
s=re.sub(r'<script src="[^"]*(modelos/[a-z]+|personas)\.js"></script>','',s); s=s.replace('p3d.js"></script>','p3d.js"></script><script>P3D.peliculaReal=async()=>({foto:()=>"",dibuja(){}});</script>')
open(d+'/index_sfx.html','w').write(s)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files','--use-angle=swiftshader','--enable-unsafe-swiftshader']); pg=b.new_page(viewport={'width':1080,'height':1920}); er=[]; pg.on('pageerror',lambda e:er.append(str(e))); pg.goto('file://'+d+'/index_sfx.html'); pg.wait_for_function('window.READY===true',timeout=60000)
    r=pg.evaluate('({sfx: window.SFX, dur: window.DUR, off: window.OFF})'); json.dump(r,open(d+'/sfx.json','w')); print(len(r['sfx']),'marcas',r['dur'],er[:2]); b.close()
P
