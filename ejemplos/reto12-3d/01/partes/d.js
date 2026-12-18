/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const op = (e, k) => e.setAttribute('opacity', cl(k).toFixed(3));
/* gráfica de lluvia acumulada (6 a. m. → 6 p. m., 0–100 mm): g.X(hora), g.Y(mm), g.SEG tramos, g.PT puntos, g.VAL lecturas, g.ON anillos */
const LAB = ['6', '8', '11', '12', '3', '6'];
const acum = (v, x0, y0, w, hh, o = {}) => { const g = grupo(v, 0, 0); esc(g, 1); const z = o.z ?? 32, MX = o.max ?? 100, X = H => x0 + (H - 6) / 12 * w, Y = m => y0 + hh - m / MX * hh;
  (o.grid ?? [20, 40, 60, 80, 100]).forEach(m => { s('line', { x1: X(6), x2: X(18), y1: Y(m), y2: Y(m), stroke: '#cbd8da', 'stroke-width': 2, 'stroke-dasharray': '6 8' }, g); tx(g, X(6) - 14, Y(m) + z * .3, String(m), z * .72, '#6a7a84', { 'text-anchor': 'end' }); });
  tx(g, X(6) - 14, Y(0) + z * .3, '0', z * .72, '#6a7a84', { 'text-anchor': 'end' });
  s('line', { x1: X(6), x2: X(18) + 18, y1: Y(0), y2: Y(0), stroke: INK, 'stroke-width': 5, 'stroke-linecap': 'round' }, g); s('line', { x1: X(6), x2: X(6), y1: Y(0), y2: Y(MX) - 16, stroke: INK, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  HORAS.forEach((H, i) => { s('line', { x1: X(H), x2: X(H), y1: Y(0) - 6, y2: Y(0) + 10, stroke: INK, 'stroke-width': 4 }, g); tx(g, X(H), Y(0) + z * 1.22, LAB[i], z, INK); });
  if (!o.sinAmPm) { tx(g, X(6), Y(0) + z * 2.05, 'a. m.', z * .56, '#6a7a84'); tx(g, X(12), Y(0) + z * 2.05, 'm.', z * .56, '#6a7a84'); tx(g, X(18), Y(0) + z * 2.05, 'p. m.', z * .56, '#6a7a84'); }
  tx(g, X(6) + 12, Y(MX) - 6, o.ylab ?? 'mm acumulados', z * .66, '#4a5a68', { 'text-anchor': 'start' });
  const c = o.col || TUR, SEG = o.barras ? [] : MM.slice(1).map((m, i) => raya(g, X(HORAS[i]), Y(MM[i]), X(HORAS[i + 1]), Y(m), c, o.w || 10)), PT = o.barras ? [] : MM.map((m, i) => punt(g, X(HORAS[i]), Y(m), o.r || 12, c));
  const ON = o.barras ? [] : MM.map((m, i) => s('circle', { cx: X(HORAS[i]), cy: Y(m), r: 10, fill: 'none', stroke: c, 'stroke-width': 4, opacity: 0 }, g));
  const VAL = o.barras || o.sinVal ? [] : MM.map((m, i) => num1(g, X(HORAS[i]) + (i === 4 ? 22 : i === 3 ? -22 : 0), Y(m) - z * 1.0, String(m), z * .95, INK));
  if (o.lleno) { SEG.forEach(l => traza(l, 1)); PT.forEach(p => esc(p, 1)); VAL.forEach(p => esc(p, 1)); }
  return Object.assign(g, { X, Y, SEG, PT, ON, VAL }); };
const onda = (e, t, a) => { const u = (t - a) / .7; if (u < 0 || u > 1) { op(e, 0); return; } e.setAttribute('r', (12 + 34 * u).toFixed(1)); op(e, .8 * (1 - u)); };
const gota = (v, x, y, r, c = AZU) => { const g = grupo(v, x, y); s('path', { d: `M0 ${-r * 1.4} C ${r * .9} ${-r * .3} ${r} ${r * .3} 0 ${r} C ${-r} ${r * .3} ${-r * .9} ${-r * .3} 0 ${-r * 1.4} Z`, fill: c }, g); return g; };
const nube = (v, x, y, r, c = '#9ab4c8') => { const g = grupo(v, x, y); [[-r * .8, 0, r * .7], [0, -r * .35, r * .9], [r * .85, 0, r * .7], [0, r * .2, r * .75]].forEach(([a, b, rr]) => s('circle', { cx: a, cy: b, r: rr, fill: c }, g)); return g; };

/* gancho: la parte plana, ¿es donde más llovió? */
tira('El error típico', 146, 66, 'red', 0.06, tLlo - .12);
{ const v = carta(.1, tLlo - .12, .003, 246, 620), C = acum(v, 120, 70, 780, 390, { lleno: true }), q = caja(v, 520, 562, 720, 86, '¿aquí llovió más?', 50, ROJ), x1 = C.X(12), x2 = C.X(15), y1 = C.Y(60);
  const el = s('ellipse', { cx: (x1 + x2) / 2, cy: y1, rx: (x2 - x1) / 2 + 30, ry: 38, fill: 'none', stroke: ROJ, 'stroke-width': 7 }, v), fl = s('path', { d: `M${(x1 + x2) / 2} ${y1 - 150} L${(x1 + x2) / 2} ${y1 - 52} M${(x1 + x2) / 2 - 24} ${y1 - 80} L${(x1 + x2) / 2} ${y1 - 52} L${(x1 + x2) / 2 + 24} ${y1 - 80}`, fill: 'none', stroke: ROJ, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, v);
  CUSTOM.push(t => { if (!DIn(t, 0, tLlo)) return; op(el, .55 + .45 * Math.sin(t * 6)); fl.setAttribute('transform', `translate(0 ${(8 * Math.sin(t * 5)).toFixed(1)})`); C.SEG[3].setAttribute('stroke', t > 6 ? ROJ : TUR); C.SEG[3].setAttribute('stroke-width', t > 6 ? 16 : 10); esc(q, rs(t, 5.4) * (1 + .03 * Math.sin(t * 6))); }); }
tira('Lloró, Chocó', 150, 76, 'gold', tLlo, tDay - .12); tira('Estación meteorológica · <b>6:00 p. m.</b>', 280, 50, 'azul', tLlo + .3, tDay - .12);
{ const v = carta(tLlo + .5, tDay - .12, -.002, 380, 520), N = nube(v, 520, 170, 110), G = [...Array(9)].map((_, i) => gota(v, 380 + i * 35, 330 + 22 * (i % 2), 14)), L = num1(v, 520, 450, 'lluvia sin parar', 48, AZU);
  CUSTOM.push(t => { if (!DIn(t, tLlo, tDay)) return; esc(N, rs(t, tLlo + .6) * (1 + .02 * Math.sin(t * 3))); G.forEach((g, i) => { const u = (t * 1.6 + i * .37) % 1; g._p = [380 + i * 35 - 10 * u, 290 + 110 * u]; esc(g, t > tLlo + .8 ? 1 : 0); g.setAttribute('opacity', (1 - u).toFixed(2)); }); esc(L, rs(t, tLlo + 1.2)); }); }
/* el reporte de Dayana */
tira('Reporte antes de las <b>7:00 p. m.</b>', 130, 56, 'red', tDay, tPlu - .1);
{ const tRep = palabra('reportar', tDay), tHor = palabra('hora', tRep), tFue = palabra('fuerte', tRep); const v = carta(tRep - .2, tPlu - .1, .002, 225, 600), Q1 = num1(v, 520, 120, '¿A qué hora', 64, INK), Q2 = num1(v, 520, 210, 'llovió más fuerte?', 64, ROJ), N = nube(v, 520, 360, 90, '#7a98b0'), G = [...Array(12)].map((_, i) => gota(v, 380 + i * 25, 470, 12, AZU)), q = caja(v, 520, 540, 640, 76, '→ revisar la quebrada', 44, TUR);
  CUSTOM.push(t => { if (!DIn(t, tDay, tPlu)) return; esc(Q1, rs(t, tHor - .5)); esc(Q2, rs(t, tFue - .3) * (1 + .03 * Math.sin(t * 5))); esc(N, rs(t, tRep)); G.forEach((g, i) => { const u = (t * 2.4 + i * .29) % 1; g._p = [380 + i * 25 - 14 * u, 430 + 70 * u]; esc(g, t > tRep + .2 ? 1 : 0); g.setAttribute('opacity', (1 - u).toFixed(2)); }); esc(q, rs(t, tQue + .3)); }); }
/* la gráfica acumulada: caen las lecturas */
tira('Lluvia <b>acumulada</b> desde las 6:00 a. m.', 130, 50, 'gold', tPlu, tCon - .1);
{ const v = carta(tPlu + .06, tCon - .1, -.002, 215, 700), C = acum(v, 120, 110, 800, 440), n0 = num1(v, 520, 650, 'el pluviómetro no se vació', 40, '#5a6878');
  CUSTOM.push(t => { if (!DIn(t, tPlu, tCon)) return; esc(n0, rs(t, tPlu + 1.2) * (t < tLect[0] ? 1 : 0)); C.PT.forEach((p, i) => esc(p, rs(t, tLect[i]))); C.VAL.forEach((p, i) => esc(p, rs(t, tLect[i] + .15) * (1 + (t > tLect[i] && t < tLect[i] + .8 ? .12 * Math.sin((t - tLect[i]) * 8) : 0)))); C.ON.forEach((e, i) => onda(e, t, tLect[i])); C.SEG.forEach((l, i) => traza(l, U(tLect[i + 1] - .45, tLect[i + 1] + .05, t))); }); }
/* la pregunta y las opciones */
tira('¿Qué conclusión sale<br>de la gráfica?', 136, 46, 'azul', tCon, tP0 - .08);
{ const v = carta(tCon + .05, tP0 - .06, .002, 268, 270), C = acum(v, 150, 22, 740, 180, { z: 22, lleno: true, sinVal: true, sinAmPm: true, grid: [] }); C.SEG.forEach(l => l.setAttribute('stroke-width', 7)); }
opL([['A', 'De 12 a 3 llovió <b>sin parar</b> y con fuerza pareja', tO[0], tO[1]], ['B', 'El tramo con más lluvia <b>por hora</b> fue de 11 a 12', tO[1], tO[2]], ['C', 'En total cayeron <b>266 mm</b>', tO[2], tO[3]], ['D', 'De 3 a 6 cayeron <b>96 mm</b>', tO[3], tP0]], tP0, { y: 548, hh: 84, z: 35 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* paso 1: la altura es todo desde las 6; un tramo se resta */
tira('PASO 1 · la altura es <b>todo</b> desde las 6:00', 126, 50, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 215, 700), C = acum(v, 120, 90, 760, 400, { lleno: true }), x18 = C.X(18) + 46, ct = s('g', {}, v);
  cota(ct, x18, C.Y(96), x18, C.Y(0), AZU); const qt = tx(v, x18 + 38, C.Y(48), 'todo el día', 30, AZU, { transform: `rotate(-90 ${x18 + 38} ${C.Y(48)})` });
  const band = s('rect', { x: C.X(11), y: C.Y(100), width: C.X(12) - C.X(11), height: C.Y(0) - C.Y(100), fill: AMA, opacity: 0 }, v); v.insertBefore(band, v.firstChild);
  const F = fila(v, 520, 620, 50, ['lectura final', '−', 'lectura inicial']);
  CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; const k = U(tAlt + .3, tAlt + .9, t); op(ct, k); op(qt, k); op(band, .35 * U(tRes, tRes + .4, t)); C.SEG[2].setAttribute('stroke', t > tRes ? ROJ : TUR); [palabra('final', tFin), palabra('menos', tFin), palabra('inicial', tFin)].forEach((a, i) => tenue(F[i], t, a - .08, .1)); }); }
/* paso 2: lo que cayó en cada tramo */
tira('PASO 2 · lo que cayó en <b>cada tramo</b>', 126, 50, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, .002, 215, 700), C = acum(v, 120, 90, 760, 420, { lleno: true, sinVal: true }); C.SEG.forEach(l => l.setAttribute('opacity', .55));
  const S = SUB.map((d, i) => { const g = grupo(v, 0, 0); esc(g, 1); const x0 = C.X(HORAS[i]), x1 = C.X(HORAS[i + 1]), y0 = C.Y(MM[i]), y1 = C.Y(MM[i + 1]); s('line', { x1: x0, x2: x1, y1: y0, y2: y0, stroke: '#7a8a94', 'stroke-width': 3, 'stroke-dasharray': '8 7' }, g); const r = s('line', { x1, x2: x1, y1: y0, y2: y1 + (d ? 0 : -1), stroke: AZU, 'stroke-width': 14, 'stroke-linecap': 'round' }, g); const L = num1(v, x1 + (i === 3 ? -(x1 - x0) / 2 : 34), d ? (y0 + y1) / 2 : y0 - 34, d ? '+' + d : '0', 44, d ? AZU : ROJ); return { g, L }; });
  const q = caja(v, 520, 640, 800, 76, 'mm que cayeron en cada tramo', 40, AZU);
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; S.forEach(({ g, L }, i) => { op(g, U(tSub[i] - .1, tSub[i] + .2, t)); esc(L, rs(t, tSub[i])); }); esc(q, rs(t, tCay)); }); }
/* paso 3: mm por hora en cada tramo (el ancho de cada barra es la duración del tramo) */
tira('PASO 3 · <b>mm por hora</b> en cada tramo', 126, 50, 'gold', tS3, tEst - .06);
{ const v = carta(tS3 + .06, tEst - .06, -.002, 215, 700), C = acum(v, 120, 120, 760, 380, { barras: true, max: 24, grid: [5, 10, 15, 20], ylab: 'mm por hora' });
  const BR = RIT.map((r, i) => { const x0 = C.X(HORAS[i]) + 5, x1 = C.X(HORAS[i + 1]) - 5, b = s('rect', { x: x0, y: C.Y(r), width: x1 - x0, height: C.Y(0) - C.Y(r), rx: 6, fill: i === 2 ? ROJ : TUR, opacity: 0 }, v), V = num1(v, (x0 + x1) / 2, C.Y(r) - 26, String(r), 44, i === 2 ? ROJ : INK), D = num1(v, (x0 + x1) / 2, C.Y(r) - 74, `${SUB[i]}÷${DH[i]}`, 26, '#4a5a68'); return { b, V, D }; });
  const q = fila(v, 520, 640, 44, ['mm del tramo', '÷', 'horas del tramo']);
  CUSTOM.push(t => { if (!DIn(t, tS3, tEst)) return; BR.forEach(({ b, V, D }, i) => { const k = U(tRit[i] - .15, tRit[i] + .25, t); op(b, k > 0 ? .9 : 0); b.setAttribute('height', (k * (C.Y(0) - C.Y(RIT[i]))).toFixed(1)); b.setAttribute('y', (C.Y(0) - k * (C.Y(0) - C.Y(RIT[i]))).toFixed(1)); esc(V, rs(t, tRit[i]) * (i === 2 && t > tRit[2] + .4 ? 1 + .06 * Math.sin(t * 7) : 1)); esc(D, rs(t, tRit[i] + .05)); }); [tDiv + .4, tDiv + 1.0, tDiv + 1.4].forEach((a, i) => tenue(q[i], t, a - .08, .1)); }); }
/* turno de la película (el recuerdo del aguacero): arriba queda despejado */
tira('En la estación', 130, 64, 'gold', tEst, tEmp - .06);
/* el tramo más empinado */
tira('El tramo <b>más empinado</b>', 130, 58, 'red', tEmp, tYei - .06);
{ const v = carta(tEmp + .06, tYei - .06, .002, 215, 700), C = acum(v, 120, 90, 760, 420, { lleno: true }), x1 = C.X(11), x2 = C.X(12), y1 = C.Y(40), y2 = C.Y(60);
  const tri = s('path', { d: `M${x1} ${y1} L${x2} ${y1} L${x2} ${y2} Z`, fill: 'rgba(200,16,46,.16)', stroke: ROJ, 'stroke-width': 4, 'stroke-dasharray': '8 6', opacity: 0 }, v), h1 = num1(v, (x1 + x2) / 2, y1 + 40, '1 h', 30, ROJ), v1 = num1(v, x2 + 62, (y1 + y2) / 2, '20 mm', 30, ROJ), q = caja(v, 520, 610, 640, 76, 'aunque sea el más corto', 40, TUR);
  CUSTOM.push(t => { if (!DIn(t, tEmp, tYei)) return; C.SEG[2].setAttribute('stroke', ROJ); C.SEG[2].setAttribute('stroke-width', 14 + 4 * Math.sin(t * 7)); op(tri, U(tEmp + .4, tEmp + .9, t)); esc(h1, rs(t, tEmp + .6)); esc(v1, rs(t, tEmp + .8)); esc(q, rs(t, tCor)); }); }
/* la cartelera de Yeiner: la parte plana en lo alto */
tira('La cartelera de <b>Yeiner</b>', 130, 58, 'azul', tYei, t60 - .08);
{ const v = carta(tYei + .06, t60 - .08, -.002, 215, 700), C = acum(v, 120, 90, 760, 420, { lleno: true }), x1 = C.X(12), x2 = C.X(15), y1 = C.Y(60);
  const el = s('ellipse', { cx: (x1 + x2) / 2, cy: y1, rx: (x2 - x1) / 2 + 34, ry: 40, fill: 'none', stroke: ROJ, 'stroke-width': 7, opacity: 0 }, v), q = caja(v, (x1 + x2) / 2, y1 - 110, 260, 76, '¿parejo?', 46, ROJ), L = num1(v, 520, 620, 'línea plana, en lo alto', 44, INK);
  CUSTOM.push(t => { if (!DIn(t, tYei, t60)) return; C.SEG[3].setAttribute('stroke', t > tCar ? AMA : TUR); C.SEG[3].setAttribute('stroke-width', t > tCar ? 16 : 10); op(el, U(tCar, tCar + .4, t) * (.6 + .4 * Math.sin(t * 6))); esc(q, rs(t, tCar + .2)); esc(L, rs(t, tVe + .1)); }); }
/* 60 − 60 = 0: ni una gota */
tira('De 12 a 3', 130, 64, 'gold', t60 - .08, tRopa - .06);
{ const v = carta(t60 - .02, tRopa - .06, .002, 222, 600), F = fila(v, 520, 130, 84, ['60', '−', '60', '=', { t: '0 mm', caja: ROJ }]), g = gota(v, 520, 360, 60, AZU), X1 = equis(v, 520, 340, 78, 16, ROJ), L = num1(v, 520, 520, 'ni una gota', 60, ROJ);
  CUSTOM.push(t => { if (!DIn(t, t60, tRopa)) return; [t60, t60 + .45, t60 + .8, t60 + 1.4, t60 + 1.7].forEach((a, i) => tenue(F[i], t, a - .08, .1)); esc(g, rs(t, tGot - .2)); esc(X1, rs(t, tGot + .3)); esc(L, rs(t, tGot + .5) * (1 + .03 * Math.sin(t * 6))); }); }
tira('3 horas <b>sin lluvia</b>', 130, 60, 'gold', tRopa, tResp - .1);
{ const v = carta(tRopa + .06, tResp - .1, -.002, 222, 520), F = fila(v, 520, 150, 76, ['0 mm', '÷', '3 h', '=', { t: '0 mm/h', caja: VER }]), S = grupo(v, 520, 360); esc(S, 1); s('circle', { r: 62, fill: AMA }, S); for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; s('line', { x1: 80 * Math.cos(a), y1: 80 * Math.sin(a), x2: 110 * Math.cos(a), y2: 110 * Math.sin(a), stroke: AMA, 'stroke-width': 10, 'stroke-linecap': 'round' }, S); }
  CUSTOM.push(t => { if (!DIn(t, tRopa, tResp)) return; [tRopa + .3, tRopa + .6, tRopa + .9, tRopa + 1.2, tRopa + 1.5].forEach((a, i) => tenue(F[i], t, a - .08, .1)); esc(S, rs(t, tRopa + 1.9), t * 20); }); }

/* respuesta y descartes */
respZ([['A', 'parejo'], ['B', '11 a 12'], ['C', '266 mm'], ['D', '96 mm']], 'B', 114, 42, tResp, { B: tRb - .3, A: tDa, C: tDc, D: tDd }, fin);
razones(Z, [['B · de 11 a 12: <b>20 mm por hora</b> ✔', tRb - .3, tDa - .08, 'gold'], ['A · la línea plana: <b>no llovió</b>', tDa, tDc - .1, 'red'], ['C · sumar lecturas <b>repite el agua</b>; el total es 96', tDc, tDd - .1, 'red'], ['D · 96 es <b>todo el día</b>; de 3 a 6, 36', tDd, fin, 'red']], 206, 44);
{ const v = carta(tResp + .12, fin, .002, 296, 620), C = acum(v, 120, 50, 760, 320, { lleno: true, z: 28 }), x1 = C.X(15), x2 = C.X(18);
  const tri = s('path', { d: `M${C.X(11)} ${C.Y(40)} L${C.X(12)} ${C.Y(40)} L${C.X(12)} ${C.Y(60)} Z`, fill: 'rgba(47,138,74,.18)', stroke: VER, 'stroke-width': 4, opacity: 0 }, v), el = s('ellipse', { cx: (C.X(12) + C.X(15)) / 2, cy: C.Y(60), rx: (C.X(15) - C.X(12)) / 2 + 30, ry: 34, fill: 'none', stroke: ROJ, 'stroke-width': 6, opacity: 0 }, v), ct = s('g', { opacity: 0 }, v); cota(ct, x2 + 40, C.Y(96), x2 + 40, C.Y(60), ROJ);
  const FB = fila(v, 520, 500, 56, ['20 mm', '÷', '1 h', '=', { t: '20 mm/h', caja: VER }]), FA = fila(v, 520, 500, 56, ['60', '−', '60', '=', { t: '0', caja: ROJ }]), FC = [fila(v, 520, 470, 40, ['0 + 10 + 40 + 60 + 60 + 96', '=', '266']), fila(v, 520, 560, 46, ['total:', 'la última lectura,', { t: '96 mm', caja: VER }])], FD = fila(v, 520, 500, 56, ['96', '−', '60', '=', { t: '36 mm', caja: VER }]), XC = equis(v, 860, 470, 26);
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDa - .08 ? 0 : t < tDc - .1 ? 1 : t < tDd - .1 ? 2 : 3, p = .6 + .4 * Math.sin(t * 6);
    C.SEG.forEach((l, i) => { const on = (d === 0 && i === 2) || (d === 1 && i === 3) || (d === 3 && i === 4); l.setAttribute('stroke', on ? (d === 0 ? VER : ROJ) : TUR); l.setAttribute('stroke-width', on ? 14 : 9); });
    op(tri, d === 0 ? U(tRb, tRb + .4, t) : 0); op(el, d === 1 ? p : 0); op(ct, d === 3 ? U(t36 - .3, t36, t) : 0); C.VAL.forEach((e, i) => esc(e, d === 2 ? 1 + .1 * Math.sin(t * 6 + i) : 1));
    FB.forEach((g, i) => d === 0 ? tenue(g, t, tRb + .2 + i * .25, .05) : esc(g, 0)); FA.forEach((g, i) => d === 1 ? tenue(g, t, tDa2 + .2 + i * .25, .05) : esc(g, 0)); FC.forEach((F, j) => F.forEach((g, i) => d === 2 ? tenue(g, t, [tDc2 + .2, tTot][j] + i * .2, .05) : esc(g, 0))); esc(XC, d === 2 ? rs(t, tDc2 + 1.6) : 0); FD.forEach((g, i) => d === 3 ? tenue(g, t, tDd2 + .4 + i * .25, .05) : esc(g, 0)); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[tLlo, tDay, tRel, tQue, tPlu, tH[0], 35.6, tCon, tO[0], tO[1], tO[2], tO[3], tS1, tRes, tS2, tS3, tEst, 93.9, tEmp, tYei, tCar, tVe, t60, tRopa, tRis, tRb, tDa, tDc, 130.6, tDd, tOut, 147.2].forEach(x => sfx('whoosh', x - .28, .2));
tLect.forEach(x => sfx('pop', x, .6)); tSub.forEach(x => sfx('pop', x, .5)); tRit.forEach(x => sfx('pop', x, .5));
finish({ EN, tOut, tema: 'Lectura de tablas y gráficas estadísticas', portada: { bg0: '#0b6a7a', bg1: '#3aa860', tema1: 'Lectura de tablas', tema2: 'y gráficas estadísticas', tema1Size: 84, tema2Size: 68, historieta: 'El pueblo de la lluvia', gancho1: '¿Línea plana es', gancho2: 'lluvia pareja?', pregunta: 'RETO 12 · PREGUNTA 01', artY: 690, artH: 560, art: portadaArt, viva: { dir: 'caja', sello: '¿LLOVIÓ?' } } });
