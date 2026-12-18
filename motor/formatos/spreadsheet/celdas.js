/* =====================================================================
   motor/formatos/spreadsheet/celdas.js · Formato «Hoja de cálculo» para la matemática de arriba (Reto 12, dic-2026)
   Se carga después de engine.js. Todo vive en HC. Escrito con palabras propias a partir de la guía del formato.

   Rasgos: toda la matemática vive dentro de una hoja de cálculo genérica (dibujada a mano, sin marcas): barra de herramientas,
   cuadro de nombre, barra de fórmulas, letras de columna, números de fila, pestaña y barra de estado. La hoja es blanca: el color
   significa que una regla se cumplió (verde lima = se queda, rojo = se tacha, ámbar = el resultado héroe, índigo = rótulos).
   La barra de fórmulas es el diálogo (se escribe letra por letra; Enter suelta el valor, que salta 30 % y la celda destella en
   blanco). La celda seleccionada es la protagonista: borde grueso, hormigas que marchan y tirador de relleno. La cámara es el
   zoom y el desplazamiento de la hoja; la carcasa nunca se mueve. Celdas anchas (54 × 22 unidades).
   ===================================================================== */
const HC = (() => {
  const P = { blanco: '#FFFFFF', linea: '#dad9d3', lineaO: 'rgba(6,4,18,0.42)', carcasa: '#dcdbd5', carcasa2: '#f1f0eb', tinta: '#17120a', lima: '#b8f25a', rojo: '#e8382d', indigo: '#2a2f6c', ambar: '#ffb21f', cielo: '#8fd3ff', gris: '#8a877d' };
  const AREA = { x0: 56, y0: 250, x1: 1080, y1: 888 }, CW = 54, RH = 22, LET = 'ABCDEFGHIJKL';
  let ANCHOS = Array(12).fill(CW);
  const colX = c => { let x = 0; for (let i = 0; i < c; i++) x += ANCHOS[i]; return x; };
  function lienzo(Z) { const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 960; cv.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:960px'; Z.insertBefore(cv, Z.firstChild); return cv.getContext('2d'); }
  const ref = (c, r) => LET[c] + (r + 1);
  /* escribe letra por letra (≈ 22 letras por segundo) */
  const escrito = (txt, t0, t, cps = 22) => t < t0 ? '' : txt.slice(0, Math.floor((t - t0) * cps) + 1);
  const fuente = (px, peso = 500) => `${peso} ${px}px Inter`;
  /* estado = { cam:{x,y,z}, celdas:{'A1': {v, fill, col, peso, pop, flash}}, unidas:[{c0,r0,c1,r1,v,fill,col,size,peso,align}], sel:{c,r,c1,r1}, refs:[{c0,r0,c1,r1,col}],
               barra:{ref, txt, colores:[[subcadena, color]]}, estado:'Listo', suma:'', pestana:'', t } */
  function dibuja(g, E) {
    const { x0, y0, x1, y1 } = AREA, z = E.cam.z, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const X = wx => cx + (wx - E.cam.x) * z, Y = wy => cy + (wy - E.cam.y) * z;
    g.save(); g.fillStyle = P.blanco; g.fillRect(0, 110, 1080, 850);
    // --- celdas ---
    g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip();
    const nc = 12, nr = 18, pintadas = new Set();
    for (const k in E.celdas) { const ce = E.celdas[k]; if (!ce.fill) continue; const c = LET.indexOf(k[0]), r = +k.slice(1) - 1; g.fillStyle = ce.fill; g.fillRect(X(colX(c)), Y(r * RH), ANCHOS[c] * z, RH * z); pintadas.add(k); }
    for (const m of E.unidas || []) if (m.fill) { g.fillStyle = m.fill; g.fillRect(X(colX(m.c0)), Y(m.r0 * RH), (colX(m.c1 + 1) - colX(m.c0)) * z, (m.r1 - m.r0 + 1) * RH * z); }
    g.strokeStyle = P.linea; g.lineWidth = 1; g.beginPath();
    for (let c = 0; c <= nc; c++) { const xx = Math.round(X(colX(c))) + .5; g.moveTo(xx, y0); g.lineTo(xx, y1); }
    for (let r = 0; r <= nr; r++) { const yy = Math.round(Y(r * RH)) + .5; g.moveTo(x0, yy); g.lineTo(x1, yy); } g.stroke();
    g.strokeStyle = P.lineaO; g.beginPath(); for (const k of pintadas) { const c = LET.indexOf(k[0]), r = +k.slice(1) - 1; g.rect(Math.round(X(colX(c))) + .5, Math.round(Y(r * RH)) + .5, Math.round(ANCHOS[c] * z), Math.round(RH * z)); }
    for (const m of E.unidas || []) if (m.fill) g.rect(Math.round(X(colX(m.c0))) + .5, Math.round(Y(m.r0 * RH)) + .5, Math.round((colX(m.c1 + 1) - colX(m.c0)) * z), Math.round((m.r1 - m.r0 + 1) * RH * z)); g.stroke();
    // celdas unidas: el fondo tapa la cuadrícula de adentro
    for (const m of E.unidas || []) { const xa = X(colX(m.c0)), ya = Y(m.r0 * RH), w = (colX(m.c1 + 1) - colX(m.c0)) * z, h = (m.r1 - m.r0 + 1) * RH * z; g.fillStyle = m.fill || P.blanco; g.fillRect(xa + 1, ya + 1, w - 1, h - 1);
      if (m.borde !== false) { g.strokeStyle = P.tinta; g.lineWidth = 1.5; g.strokeRect(xa + .5, ya + .5, w, h); }
      if (m.v != null) { const s = (m.size || 13) * z, pop = m.pop != null && E.t >= m.pop ? 1 + .3 * Math.max(0, 1 - (E.t - m.pop) / .25) : 1; g.save(); g.font = fuente(s * pop, m.peso || 600); g.fillStyle = m.col || P.tinta; g.textBaseline = 'middle'; g.textAlign = m.align || 'center';
        const tx = m.align === 'left' ? xa + 8 * z / 2.6 * 2 : m.align === 'right' ? xa + w - 10 : xa + w / 2; g.fillText(m.v, tx, ya + h / 2 + 1); g.restore(); }
      if (m.flash != null && E.t > m.flash && E.t < m.flash + .12) { g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(xa, ya, w, h); } }
    // valores de las celdas
    for (const k in E.celdas) { const ce = E.celdas[k]; if (ce.v == null) continue; const c = LET.indexOf(k[0]), r = +k.slice(1) - 1, xa = X(colX(c)), ya = Y(r * RH), w = ANCHOS[c] * z, h = RH * z;
      const s = (ce.size || 11) * z; if (s < 6.5) continue; const pop = ce.pop != null && E.t >= ce.pop ? 1 + .3 * Math.max(0, 1 - (E.t - ce.pop) / .25) : 1; g.save(); g.font = fuente(s * pop, ce.peso || 500); g.fillStyle = ce.col || P.tinta; g.textBaseline = 'middle';
      g.textAlign = ce.align || (isNaN(parseFloat(String(ce.v).replace(',', '.'))) ? 'left' : 'right'); g.fillText(ce.v, g.textAlign === 'right' ? xa + w - 6 * z / 2.6 * 2 : g.textAlign === 'center' ? xa + w / 2 : xa + 6 * z / 2.6 * 2, ya + h / 2 + 1);
      if (ce.tacha) { g.strokeStyle = P.tinta; g.lineWidth = 3; const p = clamp(ce.tacha); g.beginPath(); g.moveTo(xa + 6, ya + h / 2); g.lineTo(xa + 6 + (w - 12) * p, ya + h / 2); g.stroke(); }
      g.restore(); if (ce.flash != null && E.t > ce.flash && E.t < ce.flash + .12) { g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(xa, ya, w, h); } }
    // cajas de referencia (del color del nombre en la fórmula)
    for (const b of E.refs || []) { g.save(); g.strokeStyle = b.col; g.lineWidth = 3; g.setLineDash([10, 6]); g.lineDashOffset = -E.t * 30; g.strokeRect(X(colX(b.c0)) + 2, Y(b.r0 * RH) + 2, (colX(b.c1 + 1) - colX(b.c0)) * z - 4, (b.r1 - b.r0 + 1) * RH * z - 4); g.restore(); }
    // la celda seleccionada: borde grueso, hormigas y tirador de relleno
    if (E.sel) { const s = E.sel, xa = X(colX(s.c)), ya = Y(s.r * RH), w = (colX((s.c1 ?? s.c) + 1) - colX(s.c)) * z, h = ((s.r1 ?? s.r) - s.r + 1) * RH * z;
      g.save(); g.strokeStyle = P.tinta; g.lineWidth = 4.5; g.strokeRect(xa, ya, w, h); g.strokeStyle = P.blanco; g.lineWidth = 1.5; g.setLineDash([6, 6]); g.lineDashOffset = -E.t * 24; g.strokeRect(xa + 3, ya + 3, w - 6, h - 6); g.setLineDash([]);
      g.fillStyle = P.tinta; g.fillRect(xa + w - 6, ya + h - 6, 12, 12); g.fillStyle = P.blanco; g.fillRect(xa + w - 3, ya + h - 3, 6, 6); g.restore(); }
    if (E.extra) E.extra(g, X, Y, z);
    g.restore();
    // --- carcasa (no se mueve) ---
    g.fillStyle = P.carcasa2; g.fillRect(0, 110, 1080, 44); g.fillStyle = P.carcasa; g.fillRect(0, 153, 1080, 1);
    g.font = fuente(20, 700); g.fillStyle = '#5a574f'; [['B', 18], ['I', 58], ['U', 92], ['Σ', 150], ['A↓Z', 196], ['%', 278], ['.0', 318]].forEach(([s, x]) => g.fillText(s, x, 140));
    g.fillStyle = P.carcasa2; g.fillRect(0, 154, 1080, 52); g.fillStyle = P.blanco; g.fillRect(8, 160, 120, 40); g.strokeStyle = P.carcasa; g.lineWidth = 2; g.strokeRect(8, 160, 120, 40); g.fillRect(186, 160, 886, 40); g.strokeRect(186, 160, 886, 40);
    g.font = 'italic 600 24px Inter'; g.fillStyle = P.gris; g.fillText('fx', 146, 189);
    if (E.barra) { g.font = fuente(24, 600); g.fillStyle = P.tinta; g.fillText(E.barra.ref || '', 20, 189); g.save(); g.beginPath(); g.rect(186, 160, 886, 40); g.clip(); g.font = fuente(26, 500); let xx = 198; const txt = E.barra.txt || '';
      const cols = E.barra.colores || []; let i = 0; while (i < txt.length) { let hit = null; for (const [s, cl] of cols) if (txt.startsWith(s, i)) { hit = [s, cl]; break; } const piece = hit ? hit[0] : txt[i]; g.fillStyle = hit ? hit[1] : P.tinta; g.fillText(piece, xx, 189); xx += g.measureText(piece).width; i += piece.length; }
      if (E.barra.caret && Math.floor(E.t * 4) % 2 === 0) { g.fillStyle = P.tinta; g.fillRect(xx + 2, 166, 2.5, 28); } g.restore(); }
    // letras de columna y números de fila
    g.fillStyle = P.carcasa; g.fillRect(0, 210, 1080, 40); g.fillRect(0, 210, 56, 690); g.fillStyle = P.carcasa2; g.fillRect(0, 210, 56, 40);
    g.save(); g.beginPath(); g.rect(56, 210, 1024, 40); g.clip(); g.font = fuente(20, 600); g.fillStyle = '#3d3a33'; g.textAlign = 'center'; for (let c = 0; c < 12; c++) { const xa = X(colX(c)), w = ANCHOS[c] * z; if (w < 4) continue; const on = E.sel && c >= E.sel.c && c <= (E.sel.c1 ?? E.sel.c); if (on) { g.fillStyle = '#c3c1b9'; g.fillRect(xa, 210, w, 40); g.fillStyle = '#3d3a33'; } g.fillText(LET[c], xa + w / 2, 237); g.strokeStyle = '#c3c1b9'; g.beginPath(); g.moveTo(Math.round(xa) + .5, 212); g.lineTo(Math.round(xa) + .5, 248); g.stroke(); } g.restore();
    g.save(); g.beginPath(); g.rect(0, 250, 56, 638); g.clip(); g.font = fuente(18, 600); g.fillStyle = '#3d3a33'; g.textAlign = 'center'; for (let r = 0; r < 18; r++) { const ya = Y(r * RH), h = RH * z; g.fillText(String(r + 1), 28, ya + h / 2 + 6); g.strokeStyle = '#c3c1b9'; g.beginPath(); g.moveTo(2, Math.round(ya) + .5); g.lineTo(54, Math.round(ya) + .5); g.stroke(); } g.restore();
    // pestaña y barra de estado
    g.fillStyle = P.carcasa2; g.fillRect(0, 888, 1080, 44); g.fillStyle = P.carcasa; g.fillRect(0, 888, 1080, 1);
    g.fillStyle = P.blanco; g.fillRect(14, 888, 230, 36); g.strokeStyle = P.carcasa; g.strokeRect(14, 888, 230, 36); g.font = fuente(20, 700); g.fillStyle = P.tinta; g.textAlign = 'left'; g.fillText(E.pestana || 'Hoja1', 28, 913);
    g.font = fuente(20, 600); g.fillStyle = '#3d3a33'; g.fillText(E.estado || 'Listo', 270, 913); if (E.suma) { g.textAlign = 'right'; g.fillText(E.suma, 1064, 913); }
    g.restore();
  }
  return { P, AREA, CW, RH, LET, colX, ref, escrito, fuente, lienzo, dibuja, set anchos(a) { ANCHOS = a; }, get anchos() { return ANCHOS; } };
})();
