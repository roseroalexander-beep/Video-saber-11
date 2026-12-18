/* =====================================================================
   motor/formatos/pictogram-motion/pictos.js · Formato «Pictogramas» para la matemática de arriba (Reto 12, dic-2026)
   Se carga después de engine.js. Todo vive en PG. Escrito con palabras propias a partir de la guía del formato.

   Rasgos: un patrón de cuadrícula (discos, medios discos y celdas con un motivo pequeño en cinco tonos de un solo color)
   cuyas filas se deslizan de lado; pictogramas planos hechos solo de barras con punta redonda, discos, medios discos y
   cápsulas (sin contorno, máximo dos tonos); títulos muy gruesos que suben desde una máscara; texto mono pequeño en las
   esquinas y una barra de avance de N marcas. El patrón va claro y de bajo contraste debajo del texto (fondos pastel).
   ===================================================================== */
const PG = (() => {
  const TINTA = '#2a2320', CREMA = '#fbf3e3';
  /* cinco tonos de un color (del más oscuro al más claro), mezclados hacia el papel para que el fondo quede pastel */
  const tonos = (base, claro = .55) => [-.35, -.18, 0, .3, .55].map(k => mixc(k < 0 ? mixc(base, '#2a2320', -k) : mixc(base, '#fffaf0', k), '#fbf3e3', claro));
  function lienzo(Z, alto = 960) { const cv = document.createElement('canvas'); cv.width = 1080; cv.height = alto; cv.style.cssText = `position:absolute;left:0;top:0;width:1080px;height:${alto}px`; Z.insertBefore(cv, Z.firstChild); return cv.getContext('2d'); }
  /* motivos de geometría genérica dentro de una celda (cuarto de disco, olas, puntos, arcos, damero, media luna, rueda) */
  function motivo(g, k, x, y, s, T, rot) {
    g.save(); g.translate(x + s / 2, y + s / 2); g.rotate(rot * Math.PI / 2); g.translate(-s / 2, -s / 2);
    const c1 = T[k % 2 ? 1 : 3], c2 = T[4];
    if (k === 0) { g.fillStyle = c1; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, s, 0, Math.PI / 2); g.closePath(); g.fill(); }
    else if (k === 1) { g.strokeStyle = c1; g.lineWidth = s * .08; for (let r = s * .25; r < s * 1.1; r += s * .2) { g.beginPath(); g.arc(s / 2, s, r, Math.PI, 0); g.stroke(); } }
    else if (k === 2) { g.fillStyle = c1; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(s * (.125 + i * .25), s * (.125 + j * .25), s * .06, 0, 6.3); g.fill(); } }
    else if (k === 3) { g.fillStyle = c1; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) g.fillRect(i * s / 4, j * s / 4, s / 4, s / 4); }
    else if (k === 4) { g.fillStyle = c1; g.beginPath(); g.arc(s / 2, s / 2, s * .4, 0, 6.3); g.fill(); g.fillStyle = c2; g.beginPath(); g.arc(s * .62, s * .42, s * .34, 0, 6.3); g.fill(); }
    else { g.fillStyle = c1; g.beginPath(); g.arc(s / 2, s / 2, s * .42, 0, 6.3); g.fill(); g.strokeStyle = c2; g.lineWidth = s * .05; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(s / 2, s / 2); g.lineTo(s / 2 + Math.cos(a) * s * .42, s / 2 + Math.sin(a) * s * .42); g.stroke(); } }
    g.restore();
  }
  const CACHE = new Map();
  /* el patrón: una tira por fila, más ancha que la pantalla, para poder correrla de a una celda */
  function patron(base, cel, filas, seed = 1, claro = .55) {
    const key = [base, cel, filas, seed, claro].join('|'); if (CACHE.has(key)) return CACHE.get(key);
    const T = tonos(base, claro), cols = Math.ceil(1080 / cel) + 3, out = [];
    for (let r = 0; r < filas; r++) {
      const cv = document.createElement('canvas'); cv.width = cols * cel; cv.height = cel; const g = cv.getContext('2d');
      g.fillStyle = T[2]; g.fillRect(0, 0, cv.width, cel);
      for (let i = 0; i < cols; i++) {
        const h = hash(seed * 31 + r * 97 + i * 13), x = i * cel;
        if (h < .28) { g.fillStyle = T[(i + r) % 2 ? 3 : 1]; g.beginPath(); g.arc(x + cel / 2, cel / 2, cel / 2, 0, 6.3); g.fill(); if (h < .1) { g.fillStyle = T[4]; g.beginPath(); g.arc(x + cel / 2, cel / 2, cel * .22, 0, 6.3); g.fill(); } }
        else if (h < .46) { g.fillStyle = T[(i + r) % 2 ? 0 : 4]; g.beginPath(); const rot = Math.floor(hash(i * 7 + r) * 4); const cx = x + cel / 2, cy = cel / 2; g.arc(cx + [0, 0, -1, 1][rot] * 0, cy, cel / 2, rot * Math.PI / 2, rot * Math.PI / 2 + Math.PI); g.closePath(); g.fill(); }
        else if (h < .78) motivo(g, Math.floor(hash(h * 991) * 6), x, 0, cel, T, Math.floor(hash(h * 313) * 4));
      }
      out.push(cv);
    }
    CACHE.set(key, out); return out;
  }
  /* dibuja el patrón en una franja; cada fila se corre por su cuenta (deriva y saltos de un cuarto de celda) */
  function fondo(g, base, x0, y0, h, cel, t, o = {}) {
    const filas = Math.ceil(h / cel), P = patron(base, cel, filas, o.seed || 1, o.claro ?? .55);
    g.save(); g.beginPath(); g.rect(x0, y0, 1080, h); g.clip(); g.globalAlpha = o.a ?? 1;
    P.forEach((cv, r) => { const dir = r % 2 ? 1 : -1, salto = o.saltos ? Math.floor(t / o.saltos) * cel / 4 : 0, off = ((t * (o.v ?? 10) + salto) * dir + r * cel * .37) % cel; g.drawImage(cv, -cel + off - (off > 0 ? cel : 0), y0 + r * cel); });
    g.restore();
  }
  /* primitivas de pictograma: barra con punta redonda, disco, medio disco, cápsula */
  const barra = (g, x0, y0, x1, y1, w, col) => { g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.restore(); };
  const disco = (g, x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); };
  const medio = (g, x, y, r, col, rot = 0) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, Math.PI + rot, rot); g.closePath(); g.fill(); };
  const capsula = (g, x, y, w, h, col) => { g.fillStyle = col; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, Math.min(w, h) / 2); g.fill(); };
  /* lingote: trapecio de puntas redondas con su cara clara (dos tonos) */
  function lingote(g, x, y, s, col, o = {}) {
    if ((o.a ?? 1) <= 0) return; g.save(); g.globalAlpha = o.a ?? 1; g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0);
    g.fillStyle = mixc(col, '#1d1612', .28); g.beginPath(); g.roundRect(-26, -2, 52, 16, 6); g.fill();
    g.fillStyle = col; g.beginPath(); g.moveTo(-20, -12); g.lineTo(20, -12); g.quadraticCurveTo(26, -12, 27, -6); g.lineTo(29, 6); g.lineTo(-29, 6); g.lineTo(-27, -6); g.quadraticCurveTo(-26, -12, -20, -12); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.roundRect(-16, -9, 26, 4, 2); g.fill();
    g.restore();
  }
  /* campana: medio disco alargado, borde en cápsula, badajo en disco, asa en arco */
  function campana(g, x, y, s, col, o = {}) {
    g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0);
    g.strokeStyle = mixc(col, '#1d1612', .35); g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.arc(0, -74, 14, Math.PI, 0); g.stroke();
    g.fillStyle = col; g.beginPath(); g.moveTo(-42, 40); g.bezierCurveTo(-40, -10, -36, -70, 0, -72); g.bezierCurveTo(36, -70, 40, -10, 42, 40); g.closePath(); g.fill();
    capsula(g, 0, 42, 112, 20, mixc(col, '#1d1612', .25)); disco(g, 0 + (o.badajo || 0), 58, 11, mixc(col, '#1d1612', .45));
    g.fillStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.roundRect(-26, -52, 12, 70, 6); g.fill();
    g.restore();
  }
  /* figura sin cara (cabeza en disco, cuerpo en barras) — solo si hace falta */
  function figura(g, x, y, s, col, pose = 0) { g.save(); g.translate(x, y); g.scale(s, s); disco(g, 0, -92, 16, col); barra(g, 0, -70, 0, -20, 22, col); barra(g, 0, -20, -14 - pose * 6, 22, 18, col); barra(g, 0, -20, 14 + pose * 6, 22, 18, col); barra(g, 0, -62, -26, -32 - pose * 24, 14, col); barra(g, 0, -62, 26, -32 + pose * 10, 14, col); g.restore(); }
  /* título que sube desde una máscara (peso 900) */
  function titulo(g, txt, x, y, tam, col, p, o = {}) {
    if (p <= 0) return 0; g.save(); g.font = `${tam}px 'Poppins Black'`; g.textAlign = o.al || 'center'; g.textBaseline = 'alphabetic';
    if (o.ajusta) { const w = g.measureText(txt).width; if (w > o.ajusta) { tam *= o.ajusta / w; g.font = `${tam}px 'Poppins Black'`; } }
    const w = g.measureText(txt).width, x0 = g.textAlign === 'center' ? x - w / 2 : g.textAlign === 'right' ? x - w : x;
    g.beginPath(); g.rect(x0 - 20, y - tam * 1.05, w + 40, tam * 1.28); g.clip();
    const e = 1 - Math.pow(2, -10 * clamp(p)); g.fillStyle = col; g.fillText(txt, x, y + (1 - e) * tam * 1.1); g.restore(); return w;
  }
  /* texto mono de esquina que se escribe sin cursor */
  function meta(g, txt, x, y, p = 1, o = {}) { if (p <= 0) return; g.save(); g.font = `500 ${o.tam || 24}px 'IBM Plex Mono'`; g.textAlign = o.al || 'left'; g.fillStyle = o.col || TINTA; g.globalAlpha = o.a ?? .85; if (g.letterSpacing !== undefined) g.letterSpacing = (o.esp ?? 3) + 'px'; g.fillText(txt.slice(0, Math.ceil(txt.length * clamp(p))), x, y); g.restore(); }
  /* barra de avance de N marcas: la actual alta, las hechas tenues, las que faltan muy suaves */
  function avance(g, x, y, N, i, col = TINTA, a = 1) { g.save(); g.globalAlpha = a; for (let k = 0; k < N; k++) { const hh = k === i ? 26 : 12; g.fillStyle = col; g.globalAlpha = a * (k === i ? 1 : k < i ? .45 : .18); g.fillRect(x + k * 20, y - hh, 8, hh); } g.restore(); }
  /* cifra que sube rodando hasta su valor y aterriza con un golpe */
  function golpe(g, v, x, y, tam, col, p, o = {}) { if (p <= 0) return; const n = Math.round(v * clamp(p * 1.25)), k = p < .8 ? 1 : backOut(clamp((p - .8) / .2)) * .1 + .9 + .1 * (1 - clamp((p - .8) / .2));
    g.save(); g.translate(x, y); g.scale(k, k); g.font = `${tam}px 'Poppins Black'`; g.textAlign = o.al || 'center'; g.fillStyle = col; g.fillText((o.pre || '') + n + (o.suf || ''), 0, 0); g.restore(); }
  return { TINTA, CREMA, tonos, lienzo, patron, fondo, barra, disco, medio, capsula, lingote, campana, figura, titulo, meta, avance, golpe };
})();
