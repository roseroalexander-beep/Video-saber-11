/* =====================================================================
   motor/formatos/briefing-board/tablero.js · Formato «Tablero de ingeniería» para la matemática de arriba (Reto 12, dic-2026)
   Se carga después de engine.js. Todo vive en TB.

   Adaptado del kit de demostración «board.js» de Lemo-Opuscar (esmalte con luz de ventana, fantasmas de borrado,
   tinta de marcador que se dibuja, letras de marcador glifo a glifo, imanes, etiquetas y sello).
   Código de los demos: licencia MIT — Copyright (c) 2026 SecondFirst Pty Ltd, trading as LemoLab
   (https://github.com/lemomo-ai/lemo-opuscar). Se permite usar, copiar, modificar y distribuir este código siempre que
   se conserve este aviso. El software se entrega «tal cual», sin garantía de ningún tipo.

   Rasgos: una pared de tablero blanco filmada: esmalte con caída de luz de una ventana y un reflejo que se desliza,
   fantasmas de trabajo borrado, marco de aluminio. Tres tintas con significado fijo: grafito (nombres, reglas, datos),
   azul (medidas: cotas, proyecciones, números medidos) y rojo (solo la decisión: un descarte, el veredicto). La cámara
   recorre el tablero por las líneas; al final retrocede y se ve todo el tablero de una vez.
   ===================================================================== */
const TB = (() => {
  const W = 1080, Y0 = 110, H = 850, INK = { grafito: '#2E3338', azul: '#1F5FA8', rojo: '#C8262E', gris: '#8C9298' };
  let g = null, cam = { x: 0, y: 0, s: 1 }, B = { w: 2400, h: 1700 }, FANT = null;
  const hsh = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
  const mul = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  function lienzo(Z, tam) { if (tam) B = tam; const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 960; cv.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:960px'; Z.insertBefore(cv, Z.firstChild); return cv.getContext('2d'); }
  /* fantasmas de trabajo borrado (una vez, en coordenadas del tablero) */
  function fantasmas() { if (FANT) return FANT; const c = document.createElement('canvas'); c.width = B.w / 2; c.height = B.h / 2; const x = c.getContext('2d'), r = mul(77); x.scale(.5, .5); x.lineCap = 'round';
    for (let i = 0; i < 40; i++) { x.globalAlpha = .05 + r() * .05; x.strokeStyle = r() < .3 ? INK.azul : INK.grafito; x.lineWidth = 6 + r() * 8; x.beginPath(); let px = r() * B.w, py = r() * B.h; x.moveTo(px, py); for (let k = 0; k < 6; k++) { px += (r() - .5) * 260; py += (r() - .5) * 90; x.lineTo(px, py); } x.stroke(); }
    x.filter = 'blur(4px)'; x.globalAlpha = .06; x.fillStyle = INK.grafito; x.font = '700 90px Kalam'; for (let i = 0; i < 8; i++) x.fillText(['x²', 'tan', '45°', 'v = d/t', '½·b·h', '√2', 'π', 'sen'][i], r() * B.w, r() * B.h); FANT = c; return c; }
  /* cámara: centro (x, y) del tablero y escala s; el cuadro va de y = 110 a 960 */
  function usar(ctx, c) { g = ctx; cam = Object.assign({ x: B.w / 2, y: B.h / 2, s: .43 }, c); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1080, 960); pon(); }
  const pon = () => g.setTransform(cam.s, 0, 0, cam.s, W / 2 - cam.x * cam.s, Y0 + H / 2 - cam.y * cam.s);
  const aP = (x, y) => [W / 2 + (x - cam.x) * cam.s, Y0 + H / 2 + (y - cam.y) * cam.s];
  function tablero(t) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#B9B3A8'; g.fillRect(0, Y0, W, 850); g.restore();
    g.save(); g.fillStyle = 'rgba(40,36,30,.35)'; g.fillRect(-30, 16, B.w + 90, B.h + 60); g.fillStyle = '#F7F8F6'; g.fillRect(0, 0, B.w, B.h); g.drawImage(fantasmas(), 0, 0, B.w, B.h);
    const f = 40, gr = (x0, y0, x1, y1) => { const q = g.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, '#DADCDE'); q.addColorStop(.5, '#A9ADB2'); q.addColorStop(1, '#8B9095'); return q; };
    g.fillStyle = gr(0, -f, 0, 0); g.fillRect(-f, -f, B.w + 2 * f, f); g.fillStyle = gr(-f, 0, 0, 0); g.fillRect(-f, 0, f, B.h); g.fillStyle = gr(B.w + f, 0, B.w, 0); g.fillRect(B.w, 0, f, B.h); g.fillStyle = gr(0, B.h, 0, B.h + f); g.fillRect(-f, B.h, B.w + 2 * f, f); g.restore(); }
  /* luz de la ventana (multiplicar), viñeta suave y reflejo que se desliza */
  function luz(t) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(0, Y0, W, H); g.clip(); const [lx, ly] = aP(-1600, -1800), R = 9000 * cam.s;
    const q = g.createRadialGradient(lx, ly, R * .15, lx, ly, R); q.addColorStop(0, 'rgb(255,253,248)'); q.addColorStop(.55, 'rgb(246,243,236)'); q.addColorStop(1, 'rgb(214,211,203)'); g.globalCompositeOperation = 'multiply'; g.fillStyle = q; g.fillRect(0, Y0, W, H);
    const sx = W * .6 - (cam.x * cam.s * .16) % (W * 2.4); g.globalCompositeOperation = 'source-over'; g.translate(sx, Y0 + H * .4); g.rotate(-.42); const sg = g.createLinearGradient(-W * .33, 0, W * .33, 0); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,255,255,.1)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = sg; g.fillRect(-W * .33, -H * 2, W * .66, H * 4); g.restore(); pon(); }
  /* trazo de marcador con avance p (0..1) por la longitud; núcleo más claro y brillo húmedo en la punta */
  function trazo(P, color = 'grafito', lw = 9, p = 1, o = {}) { if (p <= 0) return null; let L = 0; for (let i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
    let need = L * clamp(p), d = 0; const path = new Path2D(); path.moveTo(...P[0]); let tip = P[0], ang = 0;
    for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); ang = Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0]); if (d + l >= need) { const u = l ? (need - d) / l : 0; tip = [lerp(P[i - 1][0], P[i][0], u), lerp(P[i - 1][1], P[i][1], u)]; path.lineTo(...tip); break; } path.lineTo(...P[i]); d += l; tip = P[i]; }
    const col = INK[color] || color; g.save(); if (o.raya) g.setLineDash(o.raya); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha = (o.alpha ?? 1) * .9; g.stroke(path); g.globalAlpha = (o.alpha ?? 1) * .1; g.strokeStyle = '#fff'; g.lineWidth = lw * .42; g.stroke(path); g.restore();
    if (p < 1) { g.save(); g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(tip[0] - lw * .15, tip[1] - lw * .15, lw * .25, 0, 7); g.fill(); g.restore(); }
    return { tip, ang }; }
  function punta(tip, ang, lw, color) { const col = INK[color] || color; g.save(); g.translate(...tip); g.rotate(ang); g.strokeStyle = col; g.lineWidth = lw * .9; g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha = .9; g.beginPath(); g.moveTo(-lw * 3.4, -lw * 1.9); g.lineTo(0, 0); g.lineTo(-lw * 3.4, lw * 1.9); g.stroke(); g.restore(); }
  function flecha(P, color, lw, p) { const r = trazo(P, color, lw, p); if (r && p >= 1) punta(r.tip, r.ang, lw, color); }
  /* cota (azul): línea con puntas en los dos extremos y su texto; off la separa de la pieza */
  function cota(a, b, txt, p = 1, o = {}) { if (p <= 0) return; const off = o.off || 0, dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d * off, ny = dx / d * off, A = [a[0] + nx, a[1] + ny], Bq = [b[0] + nx, b[1] + ny], col = o.color || 'azul', lw = o.lw || 7;
    if (off) { trazo([a, A], 'gris', 3, p, { raya: [6, 10] }); trazo([b, Bq], 'gris', 3, p, { raya: [6, 10] }); }
    const r = trazo([A, Bq], col, lw, p); if (p >= 1) { punta(Bq, Math.atan2(dy, dx), lw, col); punta(A, Math.atan2(-dy, -dx), lw, col); }
    if (txt && p >= 1) letra(txt, (A[0] + Bq[0]) / 2 + (o.tx || 0), (A[1] + Bq[1]) / 2 + (o.ty ?? -22), o.size || 64, col, 1, { align: 'center' }); }
  /* letra de marcador revelada glifo a glifo, con inclinación y renglón irregular (semilla fija) */
  const LAY = {};
  function letra(txt, x, y, size, color = 'grafito', p = 1, o = {}) { if (p <= 0) return; const key = txt + '|' + size; g.save(); g.font = `700 ${size}px Kalam`;
    if (!LAY[key]) { const r = mul(txt.length * 977 + size), Gs = []; let xx = 0; for (const ch of txt) { const w = g.measureText(ch).width; Gs.push({ ch, x: xx, w, rot: (r() - .5) * 3 * Math.PI / 180, dy: (r() - .5) * size * .05, sp: ch === ' ' }); xx += w + size * .01; } LAY[key] = { Gs, ancho: xx }; }
    const { Gs, ancho } = LAY[key], x0 = o.align === 'center' ? x - ancho / 2 : o.align === 'right' ? x - ancho : x, n = Gs.filter(q => !q.sp).length, col = INK[color] || color; let idx = 0;
    g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.translate(x0, y); if (o.rot) g.rotate(o.rot);
    for (const q of Gs) { if (q.sp) continue; const ci = clamp(p * n - idx); idx++; if (ci <= 0) break; g.save(); g.translate(q.x + q.w / 2, q.dy); g.rotate(q.rot); g.translate(-q.w / 2, 0);
      if (ci < 1) { const k = lerp(-size * .2, q.w + size * .9, ci); g.beginPath(); g.moveTo(-size, -size * 1.2); g.lineTo(k + size * .5, -size * 1.2); g.lineTo(k - size * .35, size * .4); g.lineTo(-size, size * .4); g.closePath(); g.clip(); }
      g.globalAlpha = .9; g.fillStyle = col; g.fillText(q.ch, 0, 0); g.globalAlpha = .22; g.strokeStyle = col; g.lineWidth = size * .022; g.strokeText(q.ch, 0, 0); g.restore(); }
    g.restore(); return ancho; }
  /* imán (cae y hace clac) */
  function iman(x, y, r = 34, col = 'rojo', p = 1) { if (p <= 0) return; const u = clamp(p), z = (1 - u) * 30, sc = 1 + (1 - u) * .25; const [hi, lo] = col === 'azul' ? ['#6FA2E0', '#1C4C8C'] : col === 'gris' ? ['#C9CDD2', '#6E7379'] : ['#F06A62', '#A3161D'];
    g.save(); g.fillStyle = 'rgba(30,28,24,.25)'; g.beginPath(); g.ellipse(x + 8 + z * .4, y + 10 + z * .5, r * sc, r * sc, 0, 0, 7); g.fill(); g.translate(x, y - z); g.scale(sc, sc);
    const q = g.createRadialGradient(-r * .35, -r * .4, r * .1, 0, 0, r); q.addColorStop(0, hi); q.addColorStop(1, lo); g.fillStyle = q; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(-r * .3, -r * .42, r * .38, r * .16, -.5, 0, 7); g.fill(); g.restore(); }
  /* etiqueta magnética impresa (cae oscilando y queda colgada de un imán) */
  function etiqueta(txt, x, y, size, p = 1, o = {}) { if (p <= 0) return; g.save(); g.font = `600 ${size}px Outfit`; const w = g.measureText(txt).width + size * 1.1, h = size * 1.7, u = clamp(p), sw = Math.sin(u * 9) * (1 - u) * .25 + (o.rot || 0); if (o.izq) x += w / 2;
    g.translate(x, y - (1 - u) * 60); g.rotate(sw); g.fillStyle = 'rgba(30,28,24,.22)'; g.fillRect(-w / 2 + 10, 12, w, h); g.fillStyle = o.fondo || '#FFFFFF'; g.fillRect(-w / 2, 0, w, h); g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 2; g.strokeRect(-w / 2, 0, w, h);
    if (o.banda) { g.fillStyle = o.banda; g.fillRect(-w / 2, 0, size * .32, h); } g.fillStyle = o.tinta || '#2E3338'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, size * (o.banda ? .16 : 0), h / 2 + 2); g.restore();
    if (o.iman !== false) iman(x, y + 4 - (1 - u) * 60, size * .32, o.imanCol || 'gris', u); return [w, h]; }
  /* sello rojo: cae con un golpe (escala 1,18 → 1) y deja la goma picada */
  const SELLOS = {};
  function sello(txt, x, y, size, p = 1, rot = -.1, color = 'rojo') { if (p <= 0) return; const key = txt + size + color; if (!SELLOS[key]) { const c = document.createElement('canvas'), x2 = c.getContext('2d'); x2.font = `800 ${size}px Outfit`; const tw = x2.measureText(txt).width, pw = Math.ceil(tw + size * .9), ph = Math.ceil(size * 1.55); c.width = pw + 24; c.height = ph + 24;
      const y2 = c.getContext('2d'), col = INK[color] || color; y2.translate(12, 12); y2.strokeStyle = col; y2.fillStyle = col; y2.lineWidth = size * .09; y2.beginPath(); y2.roundRect(size * .06, size * .06, pw - size * .12, ph - size * .12, size * .12); y2.stroke(); y2.font = `800 ${size}px Outfit`; y2.textAlign = 'center'; y2.textBaseline = 'middle'; y2.fillText(txt, pw / 2, ph / 2 + size * .04);
      y2.setTransform(1, 0, 0, 1, 0, 0); y2.globalCompositeOperation = 'destination-out'; const r = mul(txt.length * 31 + size); for (let i = 0; i < 500; i++) { y2.globalAlpha = .25 + r() * .6; y2.beginPath(); y2.arc(r() * c.width, r() * c.height, .6 + r() * 2.4, 0, 7); y2.fill(); } SELLOS[key] = c; }
    const c = SELLOS[key], u = clamp(p / .25), sc = lerp(1.18, 1, u); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(u * 1.6) * .9; g.drawImage(c, -c.width / 2, -c.height / 2); g.restore(); }
  /* círculo de marcador alrededor de algo (veredicto) */
  function circulo(x, y, rx, ry, color = 'rojo', p = 1, lw = 9) { const P = []; for (let k = 0; k <= 40; k++) { const a = -2.2 + k / 40 * Math.PI * 2.15; P.push([x + Math.cos(a) * rx * (1 + .03 * Math.sin(k)), y + Math.sin(a) * ry]); } trazo(P, color, lw, p); }
  function tacha(x0, y0, x1, y1, p = 1, color = 'rojo') { trazo([[x0, y0], [x1, y1]], color, 9, p * 2); trazo([[x1, y0], [x0, y1]], color, 9, p * 2 - 1); }
  /* cierra el cuadro: nada del tablero bajo el encabezado */
  function fin() { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1080, Y0); g.restore(); }
  return { INK, fin, lienzo, usar, tablero, luz, trazo, punta, flecha, cota, letra, iman, etiqueta, sello, circulo, tacha, aP, pon, get g() { return g; }, get cam() { return cam; }, get B() { return B; } };
})();
