# -*- coding: utf-8 -*-
"""Rasteriza SVG en Chromium (filtros de papel) con grano de papel de lija en multiply."""
from pathlib import Path
import random
from PIL import Image

BASE = Path(__file__).resolve().parents[1]
GRAIN = BASE / 'recursos' / 'grano.png'

def make_grain(size=512, seed=11):
    if GRAIN.exists(): return GRAIN
    rnd = random.Random(seed)
    im = Image.new('L', (size, size), 255); px = im.load()
    for y in range(size):
        for x in range(size):
            v = 255 - int(abs(rnd.gauss(0, 9)))
            if rnd.random() < 0.012: v -= rnd.randint(25, 60)
            px[x, y] = max(150, v)
    im.convert('RGB').save(GRAIN)
    return GRAIN

def svg_to_png(items, scale=1.6, grain=0.55):
    """items: lista de (svg_text, ancho, alto, ruta_png)."""
    from playwright.sync_api import sync_playwright
    make_grain()
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg = b.new_page(device_scale_factor=scale)
        for svg, w, h, out in items:
            html = f'''<html><head><style>html,body{{margin:0;padding:0}}
            .w{{position:relative;width:{w}px;height:{h}px;overflow:hidden}}
            .w svg{{position:absolute;inset:0;width:{w}px;height:{h}px}}
            .gr{{position:absolute;inset:0;background:url("file://{GRAIN}");background-size:256px;mix-blend-mode:multiply;opacity:{grain}}}
            </style></head><body><div class="w">{svg}<div class="gr"></div></div></body></html>'''
            pg.set_viewport_size({'width': w, 'height': h})
            pg.set_content(html, wait_until='load')
            pg.wait_for_timeout(60)
            pg.locator('.w').screenshot(path=str(out), type='png')
        b.close()
