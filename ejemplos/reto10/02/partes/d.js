/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
/* campana de Gauss de las medidas (38–54 mm, centro 46 mm, 90 % entre 42 y 50 mm): g.X(mm), g.Y(altura), g.R regiones, g.cu curva, g.tk marcas */
const PDF = x => Math.exp(-((x - MED) ** 2) / (2 * SIG * SIG));
const campana = (v, x0, y0, w, hh, o = {}) => { const g = grupo(v, 0, 0); esc(g, 1); const a = 38, b = 54, X = m => x0 + (m - a) / (b - a) * w, Y = d => y0 + hh - d * hh * .9;
  const reg = (m0, m1, c) => { let d = `M${X(m0).toFixed(1)} ${Y(0).toFixed(1)}`; for (let i = 0; i <= 40; i++) { const m = m0 + (m1 - m0) * i / 40; d += ` L${X(m).toFixed(1)} ${Y(PDF(m)).toFixed(1)}`; } d += ` L${X(m1).toFixed(1)} ${Y(0).toFixed(1)} Z`; return s('path', { d, fill: c, opacity: 0 }, g); };
  const R = { izq: reg(a, 42, ROJ), cen: reg(42, 50, TUR), der: reg(50, b, ORO), m46: reg(46, 50, AMB) };
  const sim = s('line', { x1: X(46), x2: X(46), y1: Y(1.02), y2: Y(0), stroke: INK, 'stroke-width': 4, 'stroke-dasharray': '12 9', opacity: 0 }, g);
  s('line', { x1: X(a) - 10, x2: X(b) + 10, y1: Y(0), y2: Y(0), stroke: INK, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  const cu = curva(g, PDF, a, b, X, Y, INK, o.w || 9);
  const tk = [42, 46, 50].map(m => { const q = grupo(g, X(m), Y(0)); s('line', { x1: 0, x2: 0, y1: -8, y2: 12, stroke: INK, 'stroke-width': 5 }, q); tx(q, 0, (o.zt || 40) * 1.25, String(m), o.zt || 40, INK); esc(q, 1); return q; });
  tx(g, X(b) + 8, Y(0) + (o.zt || 40) * 1.25, 'mm', (o.zt || 40) * .75, '#5a6878', { 'text-anchor': 'end' });
  Object.assign(g, { X, Y, R, cu, tk, sim }); return g; };
const op = (e, k) => e.setAttribute('opacity', cl(k).toFixed(3));
/* ranita para la cuadrícula y el voto: círculo dorado con ojos */
const ranita = (v, x, y, r) => { const g = grupo(v, x, y); s('ellipse', { cx: 0, cy: 0, rx: r, ry: r * .82, fill: '#f2c230', stroke: '#b88a10', 'stroke-width': r * .12 }, g); [-1, 1].forEach(k => s('circle', { cx: k * r * .42, cy: -r * .5, r: r * .3, fill: '#111' }, g)); esc(g, 1); return g; };

/* gancho: lo que queda afuera, ¿en un solo extremo? */
tira('El error típico', 146, 66, 'red', 0.06, tLlu - .12);
{ const v = carta(.1, tLlu - .12, .003, 246, 620), C = campana(v, 90, 40, 860, 400), q = caja(v, 520, 560, 780, 92, '¿todo en un solo extremo?', 48, ROJ), fl = s('path', { d: `M${C.X(52)} ${C.Y(.62)} L${C.X(52)} ${C.Y(.2)} M${C.X(52) - 26} ${C.Y(.2) - 34} L${C.X(52)} ${C.Y(.2)} L${C.X(52) + 26} ${C.Y(.2) - 34}`, fill: 'none', stroke: ROJ, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, v);
  op(C.R.cen, .45); CUSTOM.push(t => { if (!DIn(t, 0, tLlu)) return; op(C.R.der, .55 + .4 * Math.sin(t * 6)); op(C.R.izq, t > 6.2 ? .25 + .2 * Math.sin(t * 6 + 2) : 0); fl.setAttribute('transform', `translate(0 ${(8 * Math.sin(t * 5)).toFixed(1)})`); esc(q, rs(t, 5.1) * (1 + .03 * Math.sin(t * 6))); }); }
tira('Timbiquí, Cauca', 150, 76, 'gold', tLlu, tAma - .12); tira('Selva del <b>Pacífico</b> · tarde de lluvia', 280, 52, 'azul', tLlu + .3, tAma - .12);
/* la muestra: 400 ranas medidas, y lo que hay que pedir mañana */
tira('La muestra de Amaury', 130, 60, 'azul', tAma, tRad - .1); tira('Mañana: cajas para las de <b>más de 50 mm</b>', 130, 50, 'red', tRad, tCur - .1);
{ const v = carta(tAma + .05, tCur - .1, -.002, 225, 690), D = [], N = num1(v, 520, 70, '0 ranas medidas', 52, INK), q = caja(v, 520, 628, 760, 82, 'más de 50 mm → a la caja', 44, ROJ);
  for (let i = 0; i < 400; i++) { const c = i % 20, f = Math.floor(i / 20); D.push(s('circle', { cx: 520 + (c - 9.5) * 27, cy: 130 + f * 22.5, r: 9, fill: '#e9e3d2', stroke: '#c9bfa6', 'stroke-width': 2 }, v)); }
  let n0 = -1; CUSTOM.push(t => { if (!DIn(t, tAma, tCur)) return; const n = Math.round(NR * U(tMid, t400 + 1.6, t)); if (n !== n0) { D.forEach((d, i) => { d.setAttribute('fill', i < n ? '#f2c230' : '#e9e3d2'); d.setAttribute('stroke', i < n ? '#b88a10' : '#c9bfa6'); }); N._t.textContent = `${n} ranas medidas`; n0 = n; } esc(N, rs(t, tAma + .2) * (n === NR ? 1 + .03 * Math.sin(t * 6) : 1)); esc(q, rs(t, tMas - .1) * (t > t50 ? 1 + .04 * Math.sin(t * 7) : 1)); }); }
/* la curva de las medidas */
tira('Sus medidas: una <b>curva simétrica</b>', 130, 54, 'gold', tCur, tPre - .1);
{ const v = carta(tCur + .05, tPre - .1, .002, 225, 690), C = campana(v, 90, 60, 860, 440, { zt: 44 }), L9 = num1(v, C.X(46), C.Y(.45), '90 %', 92, '#ffffff'), q = caja(v, 520, 640, 560, 80, 'entre 42 y 50 mm', 46, TUR), fl = fila(v, C.X(46), C.Y(1.12), 38, ['←', 'simétrica', '→'], { c: TUR });
  CUSTOM.push(t => { if (!DIn(t, tCur, tPre)) return; traza(C.cu, U(tCur + .2, tSim + .6, t)); op(C.sim, U(t46 - .2, t46 + .2, t)); fl.forEach(g => esc(g, rs(t, tSim) * (t < t90 ? 1 : 0))); C.tk.forEach((g, i) => esc(g, rs(t, [t42, t46, t50b][i]) * (i === 1 && t > t46 && t < t90 ? 1.15 : 1))); op(C.R.cen, U(t90, t90 + .6, t) * .85); esc(L9, rs(t, t90 + .3) * (1 + .04 * Math.sin(t * 6))); esc(q, rs(t, t42)); }); }
/* la pregunta y las opciones */
tira('¿Cuántas de las <b>400</b> ranas<br>miden <b>más de 50 mm</b>?', 136, 46, 'azul', tPre, tP0 - .08);
{ const v = carta(tPre + .05, tP0 - .06, .002, 278, 270), C = campana(v, 150, 4, 740, 200, { zt: 30, w: 7 }), Q = num1(v, C.X(52.4), C.Y(.55), '?', 88, ORO);
  op(C.R.cen, .6); CUSTOM.push(t => { if (!DIn(t, tPre, tP0)) return; op(C.R.der, .55 + .4 * Math.sin(t * 6)); esc(Q, rs(t, 37.4) * (1 + .08 * Math.sin(t * 5))); }); }
op4([['A', '20'], ['B', '40'], ['C', '180'], ['D', '360']], tO, tP0, { y: 565, gap: 176, hh: 160, z: 84 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* paso 1: afuera queda el 10 % */
tira('PASO 1 · lo que queda <b>afuera</b>', 126, 58, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 215, 700), C = campana(v, 90, 50, 860, 400), L9 = num1(v, C.X(46), C.Y(.45), '90 %', 84, '#ffffff'), A = [num1(v, C.X(39.6), C.Y(.42), 'afuera', 38, ROJ), num1(v, C.X(52.4), C.Y(.42), 'afuera', 38, ROJ)], F = fila(v, 520, 600, 72, ['100 %', '−', '90 %', '=', { t: '10 %', caja: ROJ }]);
  op(C.R.cen, .85); CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; esc(L9, rs(t, 50.4)); const k = U(tAfu - .1, tAfu + .4, t); op(C.R.izq, k * (.6 + .3 * Math.sin(t * 6))); op(C.R.der, k * (.6 + .3 * Math.sin(t * 6))); C.R.der.setAttribute('fill', ROJ); A.forEach(g => esc(g, rs(t, tAfu))); [tCien, 54.35, 54.61, 55.0, t10].forEach((a, i) => tenue(F[i], t, a - .08, .1)); }); }
/* paso 2: simetría, dos colas iguales */
tira('PASO 2 · <b>simetría</b>: dos colas iguales', 126, 54, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, .002, 215, 700), C = campana(v, 90, 50, 860, 400), I = [num1(v, C.X(39.4), C.Y(.36), '5 %', 66, ROJ), num1(v, C.X(52.6), C.Y(.36), '5 %', 66, ROJ)], S = [num1(v, C.X(39.6), C.Y(0) + 96, 'menos de 42', 30, ROJ), num1(v, C.X(52.4), C.Y(0) + 96, 'más de 50', 30, ROJ)], F = fila(v, 520, 640, 72, ['10 %', '÷', '2', '=', { t: '5 %', caja: ROJ }]);
  op(C.R.cen, .85); C.R.der.setAttribute('fill', ROJ); CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; op(C.sim, U(57.4, 57.8, t)); const p = 1 + .05 * Math.sin(t * 6); op(C.R.izq, .3 + .5 * U(t5a - .1, t5a + .3, t)); op(C.R.der, .3 + .5 * U(t5b - .1, t5b + .3, t)); esc(I[0], rs(t, t5a) * p); esc(I[1], rs(t, t5b) * p); esc(S[0], rs(t, 63.1)); esc(S[1], rs(t, 65.9)); [59.07, 60.3, 60.46, 61.6, t5a].forEach((a, i) => tenue(F[i], t, a - .08, .1)); }); }
/* paso 3: el 5 % de 400 */
tira('PASO 3 · el <b>5 %</b> de 400', 126, 58, 'gold', tS3, tSel - .06);
{ const v = carta(tS3 + .06, tSel - .06, -.002, 215, 700), F1 = fila(v, 520, 70, 60, ['5 %', '=', '0,05']), F2 = fila(v, 520, 190, 76, ['0,05', '×', '400', '=', { t: '20', caja: VER }]), D = [], E = num1(v, 905, 296, '20', 46, ORO), E2 = num1(v, 905, 330, 'ranas', 26, INK);
  for (let i = 0; i < 400; i++) { const c = i % 20, f = Math.floor(i / 20); D.push(s('circle', { cx: 520 + (c - 9.5) * 26, cy: 290 + f * 20.5, r: 8, fill: '#e9e3d2', stroke: '#c9bfa6', 'stroke-width': 2 }, v)); }
  const fr = s('rect', { x: 520 - 10.5 * 26, y: 278, width: 21 * 26, height: 24, rx: 12, fill: 'none', stroke: ORO, 'stroke-width': 6, opacity: 0 }, v); let e0 = -1;
  CUSTOM.push(t => { if (!DIn(t, tS3, tSel)) return; [69.13, 69.3, 71.6].forEach((a, i) => tenue(F1[i], t, a - .08, .1)); [tCero, 72.65, t400b, 73.95, t20].forEach((a, i) => tenue(F2[i], t, a - .08, .08)); const g = (t > 70.1 ? 1 : 0) + (t > t20 - .05 ? 1 : 0); if (g !== e0) { D.forEach((d, i) => { const on = g === 2 && i < 20; d.setAttribute('fill', on ? '#f2c230' : g ? '#f6ecc4' : '#e9e3d2'); d.setAttribute('stroke', on ? '#b88a10' : '#c9bfa6'); d.setAttribute('opacity', g ? 1 : .35); }); e0 = g; } op(fr, U(t20 - .05, t20 + .3, t)); esc(E, rs(t, t20 + .1)); esc(E2, rs(t, t20 + .2)); }); }
/* turno de la película (Amaury pide por radio): arriba queda despejado */
tira('En la selva', 130, 64, 'gold', tSel, tOtr - .06);
/* las 400 ranas en la curva: 20 + 360 + 20 */
tira('Las <b>400</b> ranas en la curva', 130, 58, 'azul', tOtr, tDai - .06);
{ const v = carta(tOtr + .06, tDai - .06, .002, 215, 700), C = campana(v, 90, 50, 860, 400), N = [num1(v, C.X(39.4), C.Y(.36), '20', 64, ROJ), num1(v, C.X(46), C.Y(.45), '360', 84, '#ffffff'), num1(v, C.X(52.6), C.Y(.36), '20', 64, '#b07a08')], P1 = num1(v, C.X(39.4), C.Y(0) + 96, 'pequeñas', 30, ROJ), P3 = num1(v, C.X(52.6), C.Y(0) + 96, 'gigantes', 30, '#b07a08'), F = fila(v, 520, 645, 66, ['20', '+', '360', '+', '20', '=', { t: '400', caja: INK }]);
  CUSTOM.push(t => { if (!DIn(t, tOtr, tDai)) return; op(C.R.der, .8); op(C.R.izq, .75 * U(79.8, 80.3, t)); op(C.R.cen, .85 * U(83.2, 83.7, t)); esc(N[2], rs(t, tOtr + .2)); esc(P3, rs(t, tOtr + .3)); esc(N[0], rs(t, 79.9)); esc(P1, rs(t, tPeq)); esc(N[1], rs(t, t360)); [79.9, 83.28, 83.37, 84.5, 84.6, 84.8, 85.0].forEach((a, i) => tenue(F[i], t, a - .08, .08)); }); }
/* la cuenta de Daira: todo el 10 % de una vez */
tira('La cuenta de <b>Daira</b>', 130, 62, 'red', tDai, tSi - .06);
{ const v = carta(tDai + .06, tSi - .06, -.002, 215, 660), F = fila(v, 520, 100, 70, ['10 %', 'de', '400', '=', { t: '40', caja: ROJ }]), C = campana(v, 150, 210, 740, 300, { zt: 32, w: 8 }), B = num1(v, 520, 600, 'toma las dos colas juntas', 44, ROJ), X1 = equis(v, 905, 100, 30);
  op(C.R.cen, .5); C.R.der.setAttribute('fill', ROJ); CUSTOM.push(t => { if (!DIn(t, tDai, tSi)) return; [88.73, 89.0, 89.2, 89.9, t40].forEach((a, i) => tenue(F[i], t, a - .08, .08)); const k = U(90.3, 90.7, t) * (.6 + .3 * Math.sin(t * 6)); op(C.R.izq, k); op(C.R.der, k); esc(B, rs(t, 90.5)); esc(X1, rs(t, 91.0)); }); }
/* con 40 cajas viajan las pequeñas */
tira('Con <b>40</b> cajas…', 130, 62, 'red', tSi, tMie - .06);
{ const v = carta(tSi + .06, tMie - .06, .002, 215, 660), C = campana(v, 90, 50, 860, 400), G = [num1(v, C.X(52.6), C.Y(.36), '20', 64, '#b07a08'), chulo(v, C.X(52.6), C.Y(.62), 26)], P = [num1(v, C.X(39.4), C.Y(.36), '20', 64, ROJ), num1(v, C.X(39.6), C.Y(0) + 96, 'menos de 42', 30, ROJ)], q = caja(v, 520, 612, 620, 84, 'viajarían sin razón', 48, ROJ);
  op(C.R.cen, .35); CUSTOM.push(t => { if (!DIn(t, tSi, tMie)) return; op(C.R.der, .8 * U(91.7, 92.2, t)); G.forEach(g => esc(g, rs(t, 91.95))); op(C.R.izq, U(tMit, tMit + .4, t) * (.55 + .35 * Math.sin(t * 6))); P.forEach((g, i) => esc(g, rs(t, [tMit, 94.27][i]))); esc(q, rs(t, 95.6)); }); }
/* el humor: ¿20 o 40?, y la rana vota */
tira('¿<b>20</b> cajas o <b>40</b> cajas?', 130, 60, 'azul', tMie, tResp - .1);
{ const v = carta(tMie + .06, tResp - .1, -.002, 240, 470), A = caja(v, 300, 170, 300, 200, '20', 120, VER), Bq = caja(v, 740, 170, 300, 200, '40', 120, ROJ), Rv = ranita(v, 300, 360, 40), Vt = num1(v, 420, 376, '+1 voto', 44, INK);
  CUSTOM.push(t => { if (!DIn(t, tMie, tResp)) return; esc(A, rs(t, 97.4) * (1 + .03 * Math.sin(t * 5))); esc(Bq, rs(t, 97.6) * (1 + .03 * Math.sin(t * 5 + 2))); esc(Rv, rs(t, 102.3, .35), 8 * Math.sin(t * 9)); esc(Vt, rs(t, 102.5)); }); }

/* respuesta y descartes */
respZ([['A', '20'], ['B', '40'], ['C', '180'], ['D', '360']], 'A', 114, 40, tResp, { A: tRa - .3, B: tDb, C: tDc, D: tDd }, fin);
razones(Z, [['A · solo la cola de <b>más de 50 mm</b> ✔', tRa - .3, tDb - .08, 'gold'], ['B · cuenta también las de <b>menos de 42</b>', tDb, tDc - .1, 'red'], ['C · la mitad del 90 %: <b>entre 46 y 50</b>', tDc, tDd - .1, 'red'], ['D · cuenta <b>todo el centro</b>', tDd, fin, 'red']], 206, 46);
{ const v = carta(tResp + .12, fin, .002, 296, 620), C = campana(v, 90, 40, 860, 380), CU = [['0,05', '20', VER], ['0,10', '40', ROJ], ['0,45', '180', ROJ], ['0,90', '360', ROJ]].map(([p, r, c]) => fila(v, 520, 560, 70, [p, '×', '400', '=', { t: r, caja: c }])), L = [num1(v, C.X(52.6), C.Y(.36), '20', 60, '#b07a08'), num1(v, C.X(48), C.Y(.42), '180', 56, INK), num1(v, C.X(46), C.Y(.45), '360', 76, '#ffffff')];
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDb - .08 ? 0 : t < tDc - .1 ? 1 : t < tDd - .1 ? 2 : 3, p = .6 + .3 * Math.sin(t * 6);
    C.R.der.setAttribute('fill', d === 0 ? ORO : ROJ); op(C.R.der, d <= 1 ? (d ? p : .85) : 0); op(C.R.izq, d === 1 ? p : 0); op(C.R.m46, d === 2 ? p : 0); op(C.R.cen, d === 3 ? .5 + .3 * Math.sin(t * 6) : d === 2 ? .18 : .3); C.R.cen.setAttribute('fill', d === 3 ? ROJ : TUR);
    CU.forEach((F, j) => F.forEach((g, i) => j === d ? tenue(g, t, [tRa + .4, tDb + .5, tDc + .6, tDd + .5][j] + i * .12, .05) : esc(g, 0))); esc(L[0], d === 0 ? rs(t, tRa) : 0); esc(L[1], d === 2 ? rs(t, 112.6) : 0); esc(L[2], d === 3 ? rs(t, 118.6) : 0); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[tLlu, tAma, 13.0, tMid, tRad, tMas, tCur, t90, tPre, tO[0], 43.4, tS1, tS2, t5a, tS3, tSel, tOtr, tDai, SLO[0], tSi, tMie, 102.6, tResp, tDb, tDc, tDd, tOut, 127.4].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Percentiles y dispersión de datos', portada: { bg0: '#1e5a3c', bg1: '#46a05a', tema1: 'Percentiles y', tema2: 'dispersión de datos', tema1Size: 88, tema2Size: 70, historieta: 'La rana dorada', gancho1: '¿Dónde se esconde', gancho2: 'el 10 %?', pregunta: 'RETO 10 · PREGUNTA 02', artY: 690, artH: 560, art: portadaArt } });
