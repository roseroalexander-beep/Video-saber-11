/* =====================================================================
   motor/formatos/swiss-motion/suizo.js · Formato «Suizo» (estilo tipográfico internacional) para la matemática de arriba (Reto 12, dic-2026)
   Se carga después de engine.js. Todo vive en SW. Escrito con palabras propias a partir de la guía del formato.

   Rasgos: una retícula modular de 6 columnas que significa algo, una sola familia tipográfica (Archivo, OFL), tinta negra,
   grises claros como segunda voz y UN solo color de señal: lo único que lleva ese color es el protagonista. Todo cae en la
   retícula y llega en el tiempo con una sola curva exacta (cubic-bezier(.7,0,.2,1)), sin rebotes. Las entradas son cortinas
   o textos que suben desde la línea base; los borrados son cortes de cuchilla: una línea cruza y el elemento se cierra en su
   línea media. Contraste de escala extremo: una cifra gigante junto a notas técnicas pequeñas.
   ===================================================================== */
const SW = (() => {
  const PAL = { pagina: '#ECEAE4', papel: '#FFFFFF', tinta: '#111111', g1: '#D8D6CF', g2: '#C4C2BB', g3: '#A6A49D', senal: '#E8501E' };
  const M = 60, GUT = 24, COL = (1080 - 2 * M - 5 * GUT) / 6;              // 6 columnas de 140 px
  const col = i => M + i * (COL + GUT), ancho = n => n * COL + (n - 1) * GUT;
  /* la única curva: cubic-bezier(.7,0,.2,1) */
  function ease(t) { t = clamp(t); if (t <= 0 || t >= 1) return t; let a = 0, b = 1, u = t; for (let i = 0; i < 18; i++) { u = (a + b) / 2; const x = 3 * (1 - u) * (1 - u) * u * .7 + 3 * (1 - u) * u * u * .2 + u * u * u; if (x < t) a = u; else b = u; } return 3 * (1 - u) * u * u * 1 + u * u * u; }
  /* llega EXACTO en tLlega (empieza dur antes) */
  const snap = (t, tLlega, dur = .45) => ease((t - (tLlega - dur)) / dur);
  function lienzo(Z) { const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 960; cv.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:960px'; Z.insertBefore(cv, Z.firstChild); return cv.getContext('2d'); }
  const fuente = (size, peso = 700) => `${peso} ${size}px Archivo`;
  function pagina(g, a = 1) { g.fillStyle = PAL.pagina; g.fillRect(0, 0, 1080, 960); }
  /* retícula: columnas y línea base de 24 px en grises muy claros (se dibuja de arriba abajo al entrar) */
  function reticula(g, p = 1, a = .55) { if (p <= 0) return; g.save(); g.globalAlpha = a; g.strokeStyle = PAL.g1; g.lineWidth = 1;
    for (let i = 0; i < 6; i++) for (const x of [col(i), col(i) + COL]) { g.beginPath(); g.moveTo(x + .5, 120); g.lineTo(x + .5, 120 + 820 * ease(p)); g.stroke(); }
    g.globalAlpha = a * .45; for (let y = 144; y < 940; y += 24) { g.beginPath(); g.moveTo(M, y + .5); g.lineTo(M + (1080 - 2 * M) * ease(p), y + .5); g.stroke(); } g.restore(); }
  /* texto que sube desde debajo de su línea base, palabra por palabra (cortina de recorte) y se va hacia arriba */
  function texto(g, txt, x, y, size, p = 1, o = {}) { if (p <= 0) return 0; const palabras = txt.split(' '), sal = o.sale ?? 0; g.save(); g.font = fuente(size, o.peso || 700); g.fillStyle = o.col || PAL.tinta; g.textBaseline = 'alphabetic';
    if (size >= 90) g.letterSpacing = `${-size * .02}px`; let xx = x; const n = palabras.length, gap = g.measureText(' ').width;
    const W0 = g.measureText(txt).width; if (o.der) xx = x - W0;
    palabras.forEach((w, i) => { const pi = ease(clamp(p * (1 + n * .18) - i * .18)), ps = ease(clamp(sal * (1 + n * .1) - i * .1)), ww = g.measureText(w).width;
      g.save(); g.beginPath(); g.rect(xx - 4, y - size * 1.05, ww + 8, size * 1.35); g.clip(); g.fillText(w, xx, y + (1 - pi) * size * 1.1 - ps * size * 1.2); g.restore(); xx += ww + gap; });
    g.restore(); return W0; }
  const mide = (g, txt, size, peso = 700) => { g.save(); g.font = fuente(size, peso); if (size >= 90) g.letterSpacing = `${-size * .02}px`; const w = g.measureText(txt).width; g.restore(); return w; };
  /* regla de 1 px con nota técnica pequeña (fila de leyenda) */
  function nota(g, txt, x, y, w, p = 1, o = {}) { if (p <= 0) return; g.save(); g.fillStyle = o.col || PAL.tinta; g.fillRect(x, y, w * ease(p), o.grueso || 2); g.restore(); texto(g, txt, x, y + 34, o.size || 26, p, { peso: o.peso || 500, col: o.colT }); }
  /* barra plana que crece desde su base (de abajo hacia arriba), con 1 px de sobredibujo en las uniones */
  function barra(g, x, yBase, w, alto, colr, p = 1) { if (p <= 0) return; const hh = alto * ease(p); g.fillStyle = colr; g.fillRect(Math.round(x), Math.round(yBase - hh) - 1, Math.round(w), Math.round(hh) + 1); }
  /* corte de cuchilla: c 0→.45 la línea cruza (lineal); .45→1 el elemento se cierra en su línea media. Devuelve la escala vertical */
  function cuchilla(g, x0, y0, x1, y1, c) { if (c <= 0) return 1; const k = clamp(c / .45); g.save(); g.globalAlpha *= 1 - ease(clamp((c - .5) / .5)); g.strokeStyle = PAL.tinta; g.lineWidth = 4; g.beginPath(); g.moveTo(x0, y0); g.lineTo(lerp(x0, x1, k), lerp(y0, y1, k)); g.stroke(); g.restore(); return 1 - ease(clamp((c - .45) / .55)); }
  /* cortina: un bloque de color que barre de izquierda a derecha (entrada) */
  function cortina(g, x, y, w, h, colr, p) { if (p <= 0) return; g.fillStyle = colr; g.fillRect(x, y, w * ease(p), h); }
  return { PAL, M, GUT, COL, col, ancho, ease, snap, lienzo, fuente, pagina, reticula, texto, mide, nota, barra, cuchilla, cortina };
})();
