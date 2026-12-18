/* =====================================================================
   motor/formatos/game-show/show.js · Formato «Concurso al ritmo» para la matemática de arriba (Reto 12, dic-2026)
   Se carga después de engine.js. Todo vive en GS. Escrito con palabras propias a partir de la guía del formato.

   Rasgos: un concurso de variedades en vector plano: concursantes de juguete (cuerpo de frijol, contorno grueso de tinta,
   ojos ovalados con brillo, boca que se abre), fondos de un solo tono con rayas que corren, lunares o rayos que giran,
   sombras duras corridas (nunca difuminadas), textos de cartel con borde grueso pintado debajo del relleno, tarjetas de ronda,
   botones de concurso y la palabra de veredicto. Todo cae en la grilla del pulso (120 por minuto): los concursantes saltan
   en el pulso, las cosas aparecen con rebote y caen del cielo. Sin degradados, sin difuminados, sin texturas.
   ===================================================================== */
const GS = (() => {
  const TINTA = '#1b1420', CREMA = '#fff4dc', BLANCO = '#ffffff', PULSO = .5;
  const H = { amarillo: ['#FFD23F', '#FFE07A'], naranja: ['#FFB870', '#FFA85A'], rosa: ['#FF8FB8', '#FFA9C8'], cielo: ['#6EC8F5', '#8FD6F8'], verde: ['#7BD389', '#95DDA0'], lila: ['#B39CF5', '#C5B2F8'], azul: ['#3E6FD8', '#5A86E0'], rojo: ['#F2545B', '#F47378'] };
  const backOut = (p, s = 1.7) => { p = clamp(p); const q = p - 1; return q * q * ((s + 1) * q + s) + 1; };
  const salto = (t, fase = 0) => { const u = ((t + fase * PULSO) % PULSO) / PULSO; return 4 * u * (1 - u); };   // parábola por pulso
  function lienzo(Z) { const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 960; cv.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:960px'; Z.insertBefore(cv, Z.firstChild); return cv.getContext('2d'); }
  /* el set: fondo de un tono + su patrón un paso más claro + franja de piso con línea de tinta */
  function set(g, tono, patron, t, piso = 820) { const [a, b] = H[tono] || H.amarillo; g.fillStyle = a; g.fillRect(0, 110, 1080, 850);
    g.save(); g.beginPath(); g.rect(0, 110, 1080, piso - 110); g.clip(); g.fillStyle = b;
    if (patron === 'rayas') { const off = (t * 40) % 120; for (let x = -1000 - off; x < 1200; x += 120) { g.beginPath(); g.moveTo(x, 110); g.lineTo(x + 60, 110); g.lineTo(x + 60 + 850, 960); g.lineTo(x + 850, 960); g.closePath(); g.fill(); } }
    else if (patron === 'lunares') { for (let y = 130, f = 0; y < piso; y += 70, f++) for (let x = (f % 2) * 35; x < 1100; x += 70) { g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill(); } }
    else { const n = 16; g.translate(540, 470); g.rotate(t * .25); for (let i = 0; i < n; i += 2) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1200, i / n * Math.PI * 2, (i + 1) / n * Math.PI * 2); g.closePath(); g.fill(); } }
    g.restore(); g.fillStyle = mixc(a, TINTA, .28); g.fillRect(0, piso, 1080, 960 - piso); g.fillStyle = TINTA; g.fillRect(0, piso - 3, 1080, 6); }
  /* contorno + relleno con sombra dura corrida */
  function sombra(g, path, col, d = 10, lw = 7) { g.save(); g.translate(d, d); g.fillStyle = TINTA; g.fill(path); g.restore(); g.fillStyle = col; g.fill(path); g.lineWidth = lw; g.strokeStyle = TINTA; g.lineJoin = 'round'; g.stroke(path); }
  const rr = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
  /* texto de cartel: borde grueso debajo del relleno (≈ 14 % del tamaño) */
  function telop(g, txt, x, y, size, col = BLANCO, p = 1, o = {}) { if (p <= 0) return; const s = o.pop === false ? 1 : backOut(p); g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0); g.font = `700 ${size}px Fredoka`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle';
    g.lineJoin = 'round'; g.lineWidth = size * .28; g.strokeStyle = TINTA; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore(); }
  /* concursante de juguete: cuerpo de frijol, barriga, ojos con brillo, boca, brazos de mitón, etiqueta */
  function frijol(g, x, y, s, col, o = {}) { const t = o.t || 0, hop = o.quieto ? 0 : salto(t, o.fase || 0) * (o.alto ?? 18); g.save(); g.translate(x, y - hop); g.scale(s, s);
    const sq = o.golpe ? 1 + Math.exp(-o.golpe * 9) * Math.sin(o.golpe * 30) * .12 : 1; g.scale(1 / sq, sq);
    g.fillStyle = 'rgba(27,20,32,.22)'; g.beginPath(); g.ellipse(0, 4 + hop / s, 46, 9, 0, 0, 7); g.fill();
    const brazos = o.brazos === 'arriba' ? [[-44, -96], [44, -96]] : [[-52, -40], [52, -40]];
    for (const [bx, by] of brazos) { g.lineWidth = 14; g.lineCap = 'round'; g.strokeStyle = TINTA; g.beginPath(); g.moveTo(Math.sign(bx) * 34, -58); g.lineTo(bx, by); g.stroke(); g.lineWidth = 8; g.strokeStyle = col; g.stroke(); const m = new Path2D(); m.arc(bx, by, 11, 0, 7); g.fillStyle = BLANCO; g.fill(m); g.lineWidth = 5; g.strokeStyle = TINTA; g.stroke(m); }
    const b = rr(-40, -118, 80, 118, 40); sombra(g, b, col, 6, 7);
    g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(0, -36, 24, 28, 0, 0, 7); g.fill();
    if (o.pelo) { g.fillStyle = o.pelo; g.beginPath(); g.ellipse(0, -110, 34, 14, 0, Math.PI, 0); g.fill(); g.lineWidth = 5; g.strokeStyle = TINTA; g.stroke(); }
    for (const ex of [-14, 14]) { g.fillStyle = BLANCO; g.beginPath(); g.ellipse(ex, -82, 9, 12, 0, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = TINTA; g.stroke(); g.fillStyle = TINTA; g.beginPath(); g.ellipse(ex + 1, -80, 4.5, 6.5, 0, 0, 7); g.fill(); g.fillStyle = BLANCO; g.beginPath(); g.arc(ex + 3, -83, 1.8, 0, 7); g.fill(); }
    g.fillStyle = TINTA; if (o.boca === 'abierta') { g.beginPath(); g.ellipse(0, -60, 10, 8, 0, 0, 7); g.fill(); g.fillStyle = '#ff6f7d'; g.beginPath(); g.ellipse(0, -56, 6, 3.5, 0, 0, 7); g.fill(); } else { g.lineWidth = 4; g.strokeStyle = TINTA; g.beginPath(); g.arc(0, -64, 9, .25, Math.PI - .25); g.stroke(); }
    if (o.lleva) o.lleva(g);
    g.restore(); if (o.nombre) { const w = o.nombre.length * 15 + 30; g.save(); g.translate(x, y + 30); const tg = rr(-w / 2, 0, w, 40, 12); sombra(g, tg, CREMA, 5, 4); g.font = '700 26px Fredoka'; g.fillStyle = TINTA; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.nombre, 0, 21); g.restore(); } }
  /* tarjeta crema con sombra dura y su texto; cae desde arriba con rebote */
  function tarjeta(g, x, y, w, h, p, fn, o = {}) { if (p <= 0) return; const dy = (1 - backOut(clamp(p))) * -60; g.save(); g.translate(x, y + dy); g.rotate(o.rot || 0); sombra(g, rr(-w / 2, -h / 2, w, h, o.r ?? 22), o.col || CREMA, o.d ?? 12, 6); if (fn) fn(g); g.restore(); }
  /* botón de concurso: círculo con la letra + franja con el texto */
  function boton(g, x, y, w, letra, txt, p, o = {}) { if (p <= 0) return; const s = backOut(p); g.save(); g.translate(x, y); g.scale(s, s);
    sombra(g, rr(0, -44, w, 88, 44), o.col || CREMA, 9, 6); const c = new Path2D(); c.arc(44, 0, 34, 0, 7); g.fillStyle = o.colL || H.azul[0]; g.fill(c); g.lineWidth = 5; g.strokeStyle = TINTA; g.stroke(c);
    g.font = '700 42px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 9; g.strokeStyle = TINTA; g.strokeText(letra, 44, 2); g.fillStyle = BLANCO; g.fillText(letra, 44, 2);
    g.textAlign = 'left'; g.fillStyle = TINTA; g.font = `600 ${o.size || 30}px Fredoka`; String(txt).split('\n').forEach((l, i, A) => g.fillText(l, 92, 2 + (i - (A.length - 1) / 2) * (o.size || 30) * 1.08)); g.restore(); }
  /* ráfaga: estrella + aro + líneas de velocidad */
  function rafaga(g, x, y, r, col, p) { if (p <= 0 || p >= 1) return; const k = backOut(p), n = 12; g.save(); g.translate(x, y); g.globalAlpha = 1 - p * .6; g.fillStyle = col; g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * Math.PI * 2, rr2 = (i % 2 ? .45 : 1) * r * k; g.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = TINTA; g.stroke();
    g.lineWidth = 8; g.beginPath(); g.arc(0, 0, r * 1.25 * k, 0, 7); g.stroke(); g.restore(); }
  /* fracción con barra (y tachado opcional de numerador / denominador) */
  function fraccion(g, x, y, n, d, size, p, o = {}) { if (p <= 0) return; const s = backOut(p); g.save(); g.translate(x, y); g.scale(s, s); g.font = `700 ${size}px Fredoka`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    const w = Math.max(g.measureText(String(n)).width, g.measureText(String(d)).width) + 20;
    for (const [v, yy] of [[n, -size * .62], [d, size * .62]]) { g.lineWidth = size * .26; g.strokeStyle = TINTA; g.strokeText(v, 0, yy); g.fillStyle = o.col || BLANCO; g.fillText(v, 0, yy); }
    g.fillStyle = TINTA; g.fillRect(-w / 2 - 4, -size * .08 - 4, w + 8, size * .16 + 8); g.fillStyle = o.col || BLANCO; g.fillRect(-w / 2, -size * .08, w, size * .16);
    g.lineCap = 'round'; for (const [k, yy] of [[o.tachaN, -size * .62], [o.tachaD, size * .62]]) if (k > 0) { g.strokeStyle = '#F2545B'; g.lineWidth = size * .12; g.beginPath(); g.moveTo(-w / 2, yy + size * .35); g.lineTo(-w / 2 + w * clamp(k), yy + size * .35 - size * .7 * clamp(k)); g.stroke(); }
    g.restore(); }
  return { TINTA, CREMA, BLANCO, H, PULSO, backOut, salto, lienzo, set, sombra, rr, telop, frijol, tarjeta, boton, rafaga, fraccion };
})();
