/* =====================================================================
   motor/formatos/pixel-rpg/pixel.js · Formato «RPG de 16 bits» para la película de abajo (Reto 12, dic-2026)
   Se carga después de engine.js. Todo vive en PX. Escrito con palabras y código propios a partir de la guía del formato.

   Rasgos: la película es un juego de rol de consola de los noventa: un búfer de 180 × 128 píxeles nativos de colores
   indexados (32 colores propios), ampliado ×6 sin suavizar. Los degradados son tramado ordenado (Bayer 4 × 4), nunca
   mezclas; la cámara se mueve por píxeles enteros; los personajes son sprites de unos 26 px con contorno de tinta de
   1 px y tres tonos con luz de arriba a la izquierda; las caras actúan en retratos de 32 × 32; la historia se cuenta
   con ventanas del juego (estado, menús, objetos, guardar). La paleta es emoción: se cambia toda de una vez por tabla
   (fundidos por pasos, el bosque en silencio en grises azulados), nunca con transparencias.
   ===================================================================== */
const PX = (() => {
  const W = 180, H = 128, K = 6;
  const PAL = ['#14121c', '#2b2638', '#3e3a56', '#5d5f7a', '#8b93a8', '#c3cad6', '#f4f1e8', '#2f4a2c', '#3f7a3a', '#6fb04a', '#b8dc6c', '#4a2f22', '#7a4a2e', '#b07a4a', '#e0b48a', '#5a2230',
    '#b8323a', '#e8604a', '#f29a3c', '#f7d052', '#fff2a8', '#1f3a6a', '#2f6aa8', '#5aa8e0', '#9ad6f2', '#d6f0f8', '#7a3a6a', '#d67aa0', '#f4c0c8', '#c98f6a', '#8a5a3a', '#f0c8a0'];
  const RGB = PAL.map(h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]);
  const lum = c => .299 * c[0] + .587 * c[1] + .114 * c[2];
  /* tablas de paleta: normal, bosque en silencio (gris azulado por luminancia), y pasos hacia negro */
  const GRIS = [[24, 22, 34], [44, 46, 62], [70, 76, 96], [104, 112, 132], [140, 150, 168], [178, 188, 202], [214, 222, 232]];
  const TAB = { normal: RGB, silencio: RGB.map(c => GRIS[Math.min(6, Math.floor(Math.pow(lum(c) / 255, .8) * 7))]) };
  for (let k = 1; k <= 4; k++) TAB['negro' + k] = RGB.map(c => c.map(v => Math.round(v * (1 - k / 4))));
  const fb = new Uint8Array(W * H), BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  let g = null, cv = null, cx = null, img = null, tabla = 'normal', camX = 0, camY = 0;
  function pelicula() { const MW = document.getElementById('movieW'), C = document.createElement('canvas'); C.width = 1080; C.height = 770; C.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:770px'; MW.insertBefore(C, MW.firstChild);
    g = C.getContext('2d'); cv = document.createElement('canvas'); cv.width = W; cv.height = H; cx = cv.getContext('2d'); img = cx.createImageData(W, H); return g; }
  function cuadro(cam = [0, 0], tab = 'normal') { fb.fill(0); camX = Math.round(cam[0]); camY = Math.round(cam[1]); tabla = tab; }
  const P = (x, y, i) => { x = Math.round(x) - camX; y = Math.round(y) - camY; if (x >= 0 && y >= 0 && x < W && y < H && i != null && i >= 0) fb[y * W + x] = i; };
  const PS = (x, y, i) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < H && i >= 0) fb[y * W + x] = i; };   // en pantalla (sin cámara)
  function rect(x, y, w, h, i, pant) { for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) (pant ? PS : P)(x + xx, y + yy, i); }
  function elip(x, y, rx, ry, i, pant) { for (let yy = -ry; yy <= ry; yy++) for (let xx = -rx; xx <= rx; xx++) if ((xx * xx) / (rx * rx + .5) + (yy * yy) / (ry * ry + .5) <= 1) (pant ? PS : P)(x + xx, y + yy, i); }
  function linea(x0, y0, x1, y1, i, pant) { x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1); const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy;
    for (;;) { (pant ? PS : P)(x0, y0, i); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } } }
  /* tramado: entre el índice a (arriba) y b (abajo) en la franja y0..y1, a pantalla completa (para cielos) */
  function trama(y0, y1, a, b, pant = true, x0 = 0, x1 = W) { for (let y = y0; y < y1; y++) { const u = (y - y0) / Math.max(1, y1 - y0) * 16; for (let x = x0; x < x1; x++) { const bx = pant ? x : x - camX, by = pant ? y : y - camY; (pant ? PS : P)(x, y, BAY[(by & 3) * 4 + (bx & 3)] < u ? b : a); } } }
  function damero(x, y, w, h, i, pant) { for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) if ((x + xx + y + yy) % 2 === 0) (pant ? PS : P)(x + xx, y + yy, i); }
  /* sprites: se dibujan en un búfer propio y se les pone contorno de tinta de 1 px antes de pegarlos */
  const SB = new Uint8Array(48 * 48);
  function sprite(x, y, fn, o = {}) { SB.fill(255); const s = (sx, sy, i) => { sx = Math.round(sx); sy = Math.round(sy); if (sx >= 0 && sy >= 0 && sx < 48 && sy < 48) SB[sy * 48 + sx] = i; };
    const api = { p: s, r: (a, b, w, h, i) => { for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) s(a + xx, b + yy, i); }, e: (a, b, rx, ry, i) => { for (let yy = -ry; yy <= ry; yy++) for (let xx = -rx; xx <= rx; xx++) if ((xx * xx) / (rx * rx + .5) + (yy * yy) / (ry * ry + .5) <= 1) s(a + xx, b + yy, i); } };
    fn(api); const out = new Uint8Array(SB);
    if (o.contorno !== false) for (let yy = 0; yy < 48; yy++) for (let xx = 0; xx < 48; xx++) if (SB[yy * 48 + xx] === 255) { for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = xx + dx, ny = yy + dy; if (nx >= 0 && ny >= 0 && nx < 48 && ny < 48 && SB[ny * 48 + nx] !== 255) { out[yy * 48 + xx] = 0; break; } } }
    const fx = o.voltea ? -1 : 1; for (let yy = 0; yy < 48; yy++) for (let xx = 0; xx < 48; xx++) { const i = out[yy * 48 + xx]; if (i !== 255) (o.pant ? PS : P)(x + (o.voltea ? 47 - xx : xx) - 24, y + yy - 47, i); } }
  /* personaje (pies en x, y); C: colores del reparto; pose: 'quieto' | 'camina' | 'salta' | 'señala' | 'brazos' | 'escribe' | 'triste'; f = cuadro de animación */
  function persona(x, y, C, pose = 'quieto', f = 0, o = {}) { sprite(x, y, ({ p, r, e }) => { const by = 47, res = pose === 'quieto' && f % 2 ? 1 : 0, sal = pose === 'salta' ? [0, 3, 5, 3][f % 4] : 0, top = by - 26 - sal;
      // piernas
      const pa = pose === 'camina' ? [[-2, 1], [0, 0], [2, -1], [0, 0]][f % 4] : [0, 0]; r(21 + pa[0], top + 18, 3, 7 + (pose === 'triste' ? 0 : 0), C.pantalon); r(25 + pa[1], top + 18, 3, 7, C.pantalon); r(20 + pa[0], top + 25, 4, 2, C.zapatos); r(25 + pa[1], top + 25, 4, 2, C.zapatos);
      // torso y brazos
      r(20, top + 9 + res, 9, 10 - res, C.ropa); r(26, top + 9 + res, 3, 10 - res, C.ropaS || C.ropa); if (C.chaleco) { r(20, top + 10 + res, 2, 8, C.chaleco); r(27, top + 10 + res, 2, 8, C.chaleco); }
      const bz = { quieto: [[18, top + 10, 2, 7], [29, top + 10, 2, 7]], camina: [[18, top + 10 + (f % 2), 2, 7], [29, top + 11 - (f % 2), 2, 7]], salta: [[16, top + 6, 2, 6], [31, top + 6, 2, 6]], brazos: [[16, top + 4, 2, 7], [31, top + 4, 2, 7]], señala: [[18, top + 10, 2, 7], [29, top + 10, 7, 2]], escribe: [[18, top + 10, 2, 7], [27, top + 12, 5, 2]], triste: [[19, top + 12, 2, 7], [28, top + 12, 2, 7]] }[pose] || [[18, top + 10, 2, 7], [29, top + 10, 2, 7]];
      for (const [a, b, w, h] of bz) { r(a, b, w, h, C.manga || C.ropa); const mx = w > h ? a + w : a + 1, my = w > h ? b + 1 : b + h; r(mx - (w > h ? 0 : 1), my - (w > h ? 1 : 0), 2, 2, C.piel); }
      if (C.mochila) r(17, top + 10 + res, 3, 7, C.mochila);
      // cabeza (la cara del sprite tiene un píxel de ojo; la actuación va en los retratos)
      const hy = top + 1 + res + (pose === 'triste' ? 1 : 0); e(24, hy + 4, 4, 4, C.piel); r(26, hy + 4, 2, 4, C.pielS || C.piel); p(25, hy + 4, 0); if (pose !== 'triste') p(25, hy + 7, 15);
      if (C.pelo === 'rizos') { e(23, hy + 1, 6, 4, C.peloC); for (const [a, b] of [[17, hy + 2], [29, hy + 3], [18, hy + 5], [28, hy + 6], [21, hy - 3], [26, hy - 3]]) e(a, b, 2, 2, C.peloC); }
      else { e(24, hy + 1, 5, 3, C.peloC); r(19, hy + 1, 2, 6, C.peloC); r(17, hy + 4, 3, 5, C.peloC); }
      if (C.sombrero) { r(17, hy - 1, 15, 2, C.sombrero); r(20, hy - 4, 9, 3, C.sombrero); r(20, hy - 2, 9, 1, C.cinta || 11); }
    }, { voltea: o.voltea }); }
  /* retrato 32 × 32 en una ventana (la cara actúa aquí): ges 'feliz' | 'neutra' | 'sorpresa' | 'triste' | 'segura' | 'piensa' */
  function retrato(x, y, C, ges = 'neutra', f = 0, pant = true) { ventana(x - 2, y - 2, 36, 36); const R = (a, b, w, h, i) => rect(x + a, y + b, w, h, i, pant), E = (a, b, rx, ry, i) => elip(x + a, y + b, rx, ry, i, pant);
    R(0, 0, 32, 32, 22); damero(x, y, 32, 32, 21, pant);
    E(16, 31, 12, 6, C.ropa); if (C.chaleco) { R(6, 27, 4, 5, C.chaleco); R(22, 27, 4, 5, C.chaleco); }
    if (C.pelo === 'rizos') { E(16, 13, 13, 12, C.peloC); for (const [a, b] of [[4, 18], [28, 18], [6, 24], [26, 24], [9, 3], [23, 3]]) E(a, b, 4, 4, C.peloC); } else { E(16, 12, 12, 10, C.peloC); E(5, 20, 4, 6, C.peloC); }
    E(16, 17, 9, 10, C.piel); R(22, 14, 2, 8, C.pielS || C.piel);
    if (C.pelo !== 'rizos') { R(7, 6, 18, 4, C.peloC); } else { R(8, 6, 16, 3, C.peloC); }
    if (C.sombrero) { R(2, 5, 28, 3, C.sombrero); R(8, 0, 16, 5, C.sombrero); R(8, 4, 16, 1, C.cinta || 11); }
    const pis = f % 24 === 0; for (const sx of [11, 19]) { if (ges === 'feliz' || pis) { R(sx, 16, 3, 1, 0); } else if (ges === 'sorpresa') { R(sx, 14, 3, 4, 6); R(sx + 1, 15, 1, 2, 0); } else { R(sx, 15, 3, 3, 6); R(sx + 1, 15, 2, 2, 0); R(sx + 1, 15, 1, 1, 6); } }
    const cj = { triste: [[10, 13], [13, 12], [19, 12], [22, 13]], sorpresa: [[10, 11], [13, 11], [19, 11], [22, 11]], segura: [[10, 12], [13, 13], [19, 13], [22, 12]], piensa: [[10, 12], [13, 12], [19, 11], [22, 10]] }[ges] || [[10, 13], [13, 13], [19, 13], [22, 13]];
    for (let k = 0; k < 4; k += 2) linea(x + cj[k][0], y + cj[k][1], x + cj[k + 1][0], y + cj[k + 1][1], 0, pant);
    if (ges === 'feliz' || ges === 'segura') { R(13, 22, 6, 1, 15); R(12, 21, 1, 1, 15); R(19, 21, 1, 1, 15); R(14, 23, 4, 1, 16); } else if (ges === 'sorpresa') { E(16, 23, 2, 2, 15); } else if (ges === 'triste') { R(13, 23, 6, 1, 15); R(12, 24, 1, 1, 15); R(19, 24, 1, 1, 15); } else R(14, 22, 4, 1, 15);
    R(8, 19, 2, 1, 27); R(22, 19, 2, 1, 27); }
  /* ventana del juego (borde en capas tinta / blanco / plata y relleno azul tramado), siempre en pantalla */
  function ventana(x, y, w, h, o = {}) { rect(x, y, w, h, 0, true); rect(x + 1, y + 1, w - 2, h - 2, 6, true); rect(x + 2, y + 2, w - 4, h - 4, 5, true); rect(x + 3, y + 3, w - 6, h - 6, o.fondo ?? 21, true); if (o.fondo == null) for (let yy = y + 3; yy < y + h - 3; yy++) for (let xx = x + 3; xx < x + w - 3; xx++) if (BAY[(yy & 3) * 4 + (xx & 3)] < 4 + (yy - y) / h * 6) PS(xx, yy, 22); }
  /* texto en la fuente de píxeles Silkscreen (OFL, dibujada para 8 px) umbralizado al búfer: nada de bordes suaves */
  const TX = document.createElement('canvas'); TX.width = W; TX.height = H; const tx = TX.getContext('2d', { willReadFrequently: true });
  function texto(t, x, y, i = 6, o = {}) { tx.clearRect(0, 0, W, H); tx.font = `${o.tam || 8}px ${(o.peso || 400) >= 700 ? 'SilkscreenB' : 'Silkscreen'}`; tx.textBaseline = 'top'; tx.textAlign = o.align || 'left'; tx.fillStyle = '#fff'; tx.fillText(t, Math.round(x), Math.round(y)); const w = Math.ceil(tx.measureText(t).width) + 2, x0 = o.align === 'center' ? Math.round(x - w / 2) : o.align === 'right' ? Math.round(x - w) : Math.round(x), sz = (o.tam || 8) + 4;
    const d = tx.getImageData(0, 0, W, H).data, sombra = o.sombra ?? 0, lim = o.max ?? 1e9; let n = 0;
    for (let yy = Math.max(0, Math.round(y)); yy < Math.min(H, Math.round(y) + sz); yy++) for (let xx = Math.max(0, x0 - 2); xx < Math.min(W, x0 + w + 2); xx++) if (d[(yy * W + xx) * 4 + 3] > 110) { if (xx - x0 > lim) continue; if (sombra != null && sombra >= 0) PS(xx + 1, yy + 1, sombra); }
    for (let yy = Math.max(0, Math.round(y)); yy < Math.min(H, Math.round(y) + sz); yy++) for (let xx = Math.max(0, x0 - 2); xx < Math.min(W, x0 + w + 2); xx++) if (d[(yy * W + xx) * 4 + 3] > 110) { if (xx - x0 > lim) continue; PS(xx, yy, typeof i === 'function' ? i(yy - y) : i); n++; }
    return w; }
  /* escribe con la voz: muestra solo los primeros n píxeles de ancho (la ventana «teclea») */
  function teclea(t, x, y, p, i = 6, o = {}) { const w = texto(t, -500, -500, i, o); texto(t, x, y, i, Object.assign({}, o, { max: Math.round(w * clamp(p)) })); }
  /* íconos de 7 px: corazón y estrella */
  function corazon(x, y, i = 27) { for (const [a, b, w] of [[1, 0, 2], [4, 0, 2], [0, 1, 7], [0, 2, 7], [1, 3, 5], [2, 4, 3], [3, 5, 1]]) rect(x + a, y + b, w, 1, i, true); }
  function estrella(x, y, i = 19) { for (const [a, b, w] of [[3, 0, 1], [3, 1, 1], [0, 2, 7], [1, 3, 5], [2, 4, 3], [1, 5, 2], [4, 5, 2], [0, 6, 2], [5, 6, 2]]) rect(x + a, y + b, w, 1, i, true); }
  /* mosaico (transición): agranda los píxeles del búfer en bloques de b */
  function mosaico(b) { if (b <= 1) return; for (let y = 0; y < H; y += b) for (let x = 0; x < W; x += b) { const i = fb[y * W + x]; for (let yy = y; yy < Math.min(H, y + b); yy++) for (let xx = x; xx < Math.min(W, x + b); xx++) fb[yy * W + xx] = i; } }
  /* presenta el búfer con la tabla de paleta del momento, ampliado ×6 sin suavizar; sacudida en píxeles enteros */
  function presenta(sac = 0) { const T = TAB[tabla] || RGB, D = img.data; for (let k = 0; k < W * H; k++) { const c = T[fb[k]]; D[k * 4] = c[0]; D[k * 4 + 1] = c[1]; D[k * 4 + 2] = c[2]; D[k * 4 + 3] = 255; } cx.putImageData(img, 0, 0);
    g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false; g.fillStyle = PAL[0]; g.fillRect(0, 0, 1080, 770); g.drawImage(cv, Math.round(sac) * K, 0, W * K, H * K + 2); }
  return { W, H, PAL, TAB, corazon, estrella, pelicula, cuadro, P, PS, rect, elip, linea, trama, damero, sprite, persona, retrato, ventana, texto, teclea, mosaico, presenta, get fb() { return fb; }, get cam() { return [camX, camY]; } };
})();
