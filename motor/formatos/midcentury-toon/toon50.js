/* =====================================================================
   motor/formatos/midcentury-toon/toon50.js · Formato «Caricatura años 50» para la película de abajo (Reto 12, dic-2026)
   Se carga después de engine.js y de formatos/watercolor/acuarela.js (usa su lienzo, su cámara y sus personas en AQ.modo = 'cel').
   Todo vive en T5. Escrito con palabras propias a partir de la guía del formato; no copia código del demo.

   Rasgos: papel tibio con grano suave; cada relleno es un «cel» corrido unos px de su línea de tinta (la tinta es cerrada y
   continua, como pide el acabado AlexRMate); sombra plana en un segundo tono, nunca degradado; escenarios que son un plano de
   color, una banda de piso y una línea de horizonte con cortes; adornos atómicos (chispas de 4 puntas, estallidos, rayos de sol);
   medallones numerados, llamadas redondas con línea guía; transiciones por iris y cortina de color. Personas: AQ.persona en modo cel.
   ===================================================================== */
const T5 = (() => {
  const TINTA = '#2b2420', PAPEL = '#f4ead5';
  const REG = { dx: 3, dy: 3 };
  /* forma en el estilo: relleno corrido + plano de sombra duro + tinta */
  function forma(c, ruta, col, o = {}) {
    c.save();
    c.save(); c.translate(o.dx ?? REG.dx, o.dy ?? REG.dy); ruta(); c.fillStyle = col; c.fill();
    if (o.sombra !== false) { ruta(); c.clip(); c.fillStyle = AQ.osc(col, o.k ?? .2); const b = o.caja; if (b) { c.beginPath(); c.moveTo(b[0] - 30, b[1] + b[3] * (o.corte ?? .3)); c.lineTo(b[0] + b[2] * .45, b[1] + b[3] + 30); c.lineTo(b[0] - 30, b[1] + b[3] + 30); c.closePath(); c.fill(); } }
    c.restore();
    if (o.tinta !== false) { ruta(); c.lineWidth = o.lw ?? 3.6; c.strokeStyle = TINTA; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
    c.restore();
  }
  const rect = (c, x, y, w, h, r = 0) => () => { c.beginPath(); r ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); };
  const poli = (c, P) => () => { c.beginPath(); P.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); };
  const elipse = (c, x, y, rx, ry, rot = 0) => () => { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); };
  /* sombra proyectada: copia de la forma corrida abajo a la derecha, en tono papel */
  function sombra(c, ruta, dx = 10, dy = 10, a = .5) { c.save(); c.translate(dx, dy); ruta(); c.fillStyle = `rgba(150,120,90,${a})`; c.fill(); c.restore(); }
  /* escenario de los años 50: pared de un color, banda de piso de su tono oscuro y línea de horizonte con cortes */
  function plano(c, pared, piso, yH, o = {}) {
    c.save(); c.fillStyle = pared; c.fillRect(-2000, -2000, 6000, 2000 + yH); c.fillStyle = piso; c.fillRect(-2000, yH, 6000, 3000);
    c.strokeStyle = TINTA; c.lineWidth = 3.4; c.lineCap = 'round';
    const cortes = o.cortes || [[-2000, 120], [210, 430], [520, 900], [980, 1500], [1560, 3000]];
    for (const [a, b] of cortes) { c.beginPath(); c.moveTo(a, yH); c.lineTo(b, yH); c.stroke(); }
    if (o.lunares) { c.fillStyle = AQ.osc(pared, .08); for (let i = 0; i < 60; i++) { c.beginPath(); c.arc(-300 + (i % 12) * 150 + (Math.floor(i / 12) % 2) * 75, 40 + Math.floor(i / 12) * 110, 9, 0, 6.3); c.fill(); } }
    c.restore();
  }
  /* bumerán y riñón (adornos de pared) */
  function bumeran(c, x, y, s, col, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); forma(c, () => { c.beginPath(); c.moveTo(-40, 10); c.quadraticCurveTo(0, -40, 40, 10); c.quadraticCurveTo(28, 0, 0, -6); c.quadraticCurveTo(-28, 0, -40, 10); c.closePath(); }, col, { lw: 2.6, sombra: false }); c.restore(); }
  /* chispa atómica de 4 puntas */
  function chispa(c, x, y, r, col = '#fff6d8', rot = 0, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot); c.beginPath();
    for (let i = 0; i < 8; i++) { const ang = i * Math.PI / 4, rr = i % 2 ? r * .22 : r; i ? c.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr) : c.moveTo(rr, 0); } c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = 2; c.strokeStyle = TINTA; c.stroke(); c.restore(); }
  /* estallido de n puntas con texto en losa (¡CLONC!) */
  function estallido(c, x, y, r, n, col, txt, p = 1, o = {}) {
    if (p <= 0) return; const k = p < 1 ? backOut(clamp(p)) : 1; c.save(); c.translate(x, y); c.scale(k, k); c.rotate(o.rot || 0);
    forma(c, () => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, rr = i % 2 ? r * .66 : r; i ? c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : c.moveTo(rr, 0); } c.closePath(); }, col, { sombra: false, lw: 3.4 });
    if (txt) { c.rotate(-(o.rot || 0) * .6); placa(c, txt, 0, r * .16, o.tam || r * .42, '#fff6e0', TINTA); }
    c.restore();
  }
  /* rayos de sol semitransparentes (unos 30 gajos) */
  function rayos(c, x, y, r, col, a = .25, rot = 0, n = 30) { c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = AQ.rgba(col, a); for (let i = 0; i < n; i += 2) { const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, a0, a1); c.closePath(); c.fill(); } c.restore(); }
  /* texto en dos placas: tinta encima de una placa de color corrida */
  function placa(c, txt, x, y, tam, col, tinta = TINTA, fuente = 'Alfa Slab One') {
    c.save(); c.font = `${tam}px '${fuente}'`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col; c.fillText(txt, x + REG.dx + 2, y + REG.dy + 2); c.fillStyle = tinta; c.fillText(txt, x, y); c.restore();
  }
  /* letrero de losa con texto escrito en tinta (para carteles dentro de la película) */
  function letrero(c, txt, x, y, tam, fondo, o = {}) {
    c.save(); c.font = `${tam}px 'Alfa Slab One'`; const w = c.measureText(txt).width + tam * .9, h = tam * 1.5;
    forma(c, rect(c, x - w / 2, y - h / 2, w, h, h * .18), fondo, { lw: 3, sombra: false });
    c.fillStyle = o.tinta || TINTA; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, x + 1, y + 2); c.restore();
  }
  /* medallón numerado que se estampa con rebote */
  function medallon(c, x, y, r, num, col, p = 1) { if (p <= 0) return; const k = backOut(clamp(p)); c.save(); c.translate(x, y); c.scale(k, k);
    forma(c, elipse(c, 0, 0, r, r), col, { sombra: false }); c.strokeStyle = TINTA; c.lineWidth = 2; c.setLineDash([4, 6]); c.beginPath(); c.arc(0, 0, r * .8, 0, 6.3); c.stroke(); c.setLineDash([]);
    c.font = `${r * 1.0}px 'Alfa Slab One'`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff6e0'; c.fillText(num, 2, 4); c.restore(); }
  /* llamada redonda: un círculo que muestra un detalle (dibujar(c) en coordenadas del detalle, centrado en 0,0) y su línea guía */
  function llamada(c, x, y, r, p, dibujar, guia, fondo = '#fbf3e3') {
    if (p <= 0) return; const k = backOut(clamp(p));
    if (guia && p > .3) { c.save(); c.strokeStyle = TINTA; c.lineWidth = 3; c.setLineDash([2, 9]); c.lineCap = 'round'; c.beginPath(); c.moveTo(guia[0], guia[1]); c.lineTo(x + (guia[0] - x) * (r / Math.hypot(guia[0] - x, guia[1] - y)), y + (guia[1] - y) * (r / Math.hypot(guia[0] - x, guia[1] - y))); c.stroke(); c.restore(); }
    c.save(); c.translate(x, y); c.scale(k, k); sombra(c, elipse(c, 0, 0, r, r), 8, 8, .45);
    c.save(); c.beginPath(); c.arc(0, 0, r, 0, 6.3); c.fillStyle = fondo; c.fill(); c.clip(); dibujar(c); c.restore();
    c.lineWidth = 5; c.strokeStyle = TINTA; c.beginPath(); c.arc(0, 0, r, 0, 6.3); c.stroke(); c.restore();
  }
  /* transiciones: iris (círculo que abre la escena nueva) y cortina de un color que barre de lado o de abajo arriba */
  function iris(c, p, cx, cy, dibujarNueva) { const r = inOut(clamp(p)) * 1400; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.beginPath(); c.arc(cx, cy, Math.max(.1, r), 0, 6.3); c.clip(); dibujarNueva(); c.restore();
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.strokeStyle = TINTA; c.lineWidth = 6; c.beginPath(); c.arc(cx, cy, Math.max(.1, r), 0, 6.3); if (p > .02 && p < .98) c.stroke(); c.restore(); }
  function cortina(c, p, col, dibujarNueva, dir = 'lado') {
    const e = inOut(clamp(p)); c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
    if (e > .5) { c.save(); c.beginPath(); dir === 'lado' ? c.rect(0, 0, 1080 * (e - .5) * 2, 770) : c.rect(0, 770 - 770 * (e - .5) * 2, 1080, 770); c.clip(); dibujarNueva(); c.restore(); }
    const k = e < .5 ? e * 2 : (1 - e) * 2; c.fillStyle = col;
    if (dir === 'lado') { const x = e < .5 ? 0 : 1080 * (e - .5) * 2; c.fillRect(x, 0, 1080 * k * .9 + 20, 770); c.fillStyle = TINTA; c.fillRect(x + 1080 * k * .9 + 14, 0, 6, 770); }
    else { const y = e < .5 ? 770 - 770 * k : 770 - 770 * (e - .5) * 2 - 770 * k * .9; c.fillRect(0, y, 1080, 770 * k * .9 + 10); }
    c.restore();
  }
  /* papel tibio + grano suave + viñeta cálida (encima de todo) */
  let GR = null;
  function acabado(c) {
    if (!GR) GR = AQ.hacer(1080, 770, 55, g => { const im = g.createImageData(1080, 770), d = im.data; for (let i = 0; i < d.length; i += 4) { const v = 242 + (AQ.rnd() - .5) * 22; d[i] = v; d[i + 1] = v - 2; d[i + 2] = v - 7; d[i + 3] = 255; } g.putImageData(im, 0, 0);
      const vg = g.createRadialGradient(540, 400, 300, 540, 400, 760); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(120,80,40,.35)'); g.globalCompositeOperation = 'multiply'; g.fillStyle = vg; g.fillRect(0, 0, 1080, 770); });
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'multiply'; c.globalAlpha = .55; c.drawImage(GR, 0, 0); c.restore();
  }
  /* cámara lenta: viñeta roja del momento del error */
  function vinetaRoja(c, a) { if (a <= 0) return; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const g = c.createRadialGradient(540, 400, 240, 540, 400, 700); g.addColorStop(0, 'rgba(200,16,46,0)'); g.addColorStop(1, `rgba(200,16,46,${.45 * a})`); c.fillStyle = g; c.fillRect(0, 0, 1080, 770); c.restore(); }
  return { TINTA, PAPEL, REG, forma, rect, poli, elipse, sombra, plano, bumeran, chispa, estallido, rayos, placa, letrero, medallon, llamada, iris, cortina, acabado, vinetaRoja };
})();
