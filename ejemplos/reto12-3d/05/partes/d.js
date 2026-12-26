/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const op = (e, k) => e.setAttribute('opacity', cl(k).toFixed(3));
/* fila de notas: celdas(v, xc, y, ['6,5', …]) → cada celda con .est(fondo, tachada, color) */
const celdas = (v, xc, y, vals, o = {}) => { const w = o.w ?? 118, sp = o.sp ?? 12, n = vals.length, x0 = xc - (n * w + (n - 1) * sp) / 2 + w / 2;
  return vals.map((val, i) => { const g = grupo(v, x0 + i * (w + sp), y); esc(g, 1); g.r = s('rect', { x: -w / 2, y: -w * .55, width: w, height: w * 1.1, rx: 14, fill: '#fffdf6', stroke: o.borde || AZU, 'stroke-width': 6 }, g); g.t = tx(g, 0, w * .18, val, o.z ?? w * .44, INK);
    g.x = s('path', { d: `M${-w * .4} ${-w * .42} L${w * .4} ${w * .42} M${w * .4} ${-w * .42} L${-w * .4} ${w * .42}`, stroke: ROJ, 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0 }, g);
    g.est = (fill, tach, col) => { g.r.setAttribute('fill', fill || '#fffdf6'); op(g.x, tach || 0); g.t.setAttribute('fill', col || INK); }; g.cx = x0 + i * (w + sp); return g; }); };
const VERD = '#d8f2c0', ROSA = '#f8d0cc', ORS = '#ffe08a';
/* gancho: ¿un 10 dispara el puntaje? */
tira('El error típico', 146, 66, 'red', 0.06, tRom - .12);
{ const v = carta(.1, tRom - .12, .003, 246, 620), C = celdas(v, 520, 190, [...NOT.map(nf), '10'], { w: 120 }), fl = s('path', { d: '', fill: 'none', stroke: ROJ, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, v), q = caja(v, 520, 520, 760, 90, '¿un 10 dispara el puntaje?', 46, ROJ);
  const x7 = C[6].cx; fl.setAttribute('d', `M${x7} 420 V300 M${x7 - 26} 330 L${x7} 296 L${x7 + 26} 330`); const ry = grupo(v, x7, 190); esc(ry, 1); for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI; s('line', { x1: 86 * Math.cos(a), y1: 86 * Math.sin(a), x2: 112 * Math.cos(a), y2: 112 * Math.sin(a), stroke: ORO, 'stroke-width': 8, 'stroke-linecap': 'round' }, ry); }
  CUSTOM.push(t => { if (!DIn(t, 0, tRom)) return; C.forEach((c, i) => esc(c, rs(t, .2 + i * .12))); C[6].est(ORS, 0, ROJ); esc(C[6], rs(t, 1.2) * (1 + .06 * Math.sin(t * 8))); esc(ry, rs(t, 1.6), t * 30); op(fl, U(3.0, 3.4, t)); esc(q, rs(t, 3.6)); }); }
/* Roma, la plataforma y la dificultad */
tira('Roma · final de clavados', 150, 66, 'gold', tRom, tIta - .12); tira('Plataforma de <b>10 m</b>', 278, 50, 'azul', tRom + .3, tIta - .12);
{ const v = carta(tRom + .5, tIta - .12, -.002, 372, 540), to = grupo(v, 200, 60); esc(to, 1); s('rect', { x: -30, y: 0, width: 60, height: 330, fill: '#e8e4dc', stroke: INK, 'stroke-width': 5 }, to); s('rect', { x: -30, y: 0, width: 150, height: 22, fill: AZU, stroke: INK, 'stroke-width': 5 }, to);
  const ag = s('rect', { x: 120, y: 360, width: 880, height: 150, rx: 8, fill: '#5ad0ec' }, v), ar = s('path', { d: 'M330 80 Q430 20 520 330', fill: 'none', stroke: ROJ, 'stroke-width': 8, 'stroke-dasharray': '18 14', pathLength: 1 }, v);
  const b1 = caja(v, 760, 130, 420, 76, 'Isaac · COL · 21 años', 40, ORO, INK), b2 = caja(v, 760, 250, 360, 76, 'dificultad: 3', 44, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tRom, tIta)) return; esc(to, rs(t, tRom + .6)); op(ar, U(tIsa + .3, tIsa + 1.6, t)); esc(b1, rs(t, tIsa + .2)); esc(b2, rs(t, tDif) * (t > tDif && t < tDif + 1 ? 1 + .06 * Math.sin((t - tDif) * 10) : 1)); }); }
/* el italiano va primero */
tira('Italia va primero', 130, 60, 'red', tIta, tJue - .1);
{ const v = carta(tIta + .06, tJue - .1, .002, 225, 540), fl = grupo(v, 300, 250); esc(fl, 1); ['#009246', '#ffffff', '#ce2b37'].forEach((c, i) => s('rect', { x: -150 + i * 100, y: -100, width: 100, height: 200, fill: c, stroke: INK, 'stroke-width': 4 }, fl)); const n = num1(v, 720, 230, '61', 160, VER), l = num1(v, 720, 340, 'puntos', 50, INK);
  CUSTOM.push(t => { if (!DIn(t, tIta, tJue)) return; esc(fl, rs(t, tIta + .3)); esc(n, rs(t, palabra('sesenta', tIta) - .05)); esc(l, rs(t, palabra('puntos', tIta))); }); }
/* siete jueces */
tira('Siete jueces · notas de <b>0 a 10</b>', 130, 54, 'azul', tJue, tReg - .1);
{ const v = carta(tJue + .06, tReg - .1, -.002, 225, 500), J = [0, 1, 2, 3, 4, 5, 6].map(i => { const g = grupo(v, 130 + i * 130, 230); esc(g, 1); s('circle', { cx: 0, cy: -70, r: 34, fill: '#c99870', stroke: INK, 'stroke-width': 5 }, g); s('path', { d: 'M-48 70 Q-48 -26 0 -26 Q48 -26 48 70 Z', fill: AZU, stroke: INK, 'stroke-width': 5 }, g); tx(g, 0, 120, 'J' + (i + 1), 40, INK); return g; });
  CUSTOM.push(t => { if (!DIn(t, tJue, tReg)) return; J.forEach((g, i) => esc(g, rs(t, tJue + .2 + i * .14))); }); }
/* la regla: se tachan 2 abajo y 2 arriba; quedan 3 */
tira('La regla del salto', 130, 60, 'gold', tReg, tTab - .1);
{ const v = carta(tReg + .06, tTab - .1, .002, 215, 700), C = celdas(v, 520, 150, ['bajo', 'bajo', '', '', '', 'alto', 'alto'], { w: 122, z: 36 }), Lb = num1(v, 250, 270, '2 más bajas', 38, ROJ), La = num1(v, 790, 270, '2 más altas', 38, ROJ), Lq = num1(v, 520, 270, 'quedan 3', 40, VER);
  const F1 = fila(v, 520, 430, 54, [{ t: '( suma de las 3 )', c: VER }, '×', { t: 'dificultad', c: ROJ }]), q = caja(v, 520, 580, 520, 80, '= puntaje del salto', 44, AZU);
  const tDe = palabra('descartan', tReg), tAl = palabra('altas', tReg), tBa = palabra('bajas', tReg), tQu = palabra('quedan', tReg), tSu = palabra('suman', tReg), tMu = palabra('multiplican', tReg);
  CUSTOM.push(t => { if (!DIn(t, tReg, tTab)) return; C.forEach((c, i) => { esc(c, rs(t, tDe - .3 + i * .06)); const alto = i > 4, bajo = i < 2; c.est(alto && t > tAl ? ROSA : bajo && t > tBa ? ROSA : !alto && !bajo && t > tQu ? VERD : 0, alto ? U(tAl, tAl + .3, t) : bajo ? U(tBa, tBa + .3, t) : 0); }); esc(La, rs(t, tAl)); esc(Lb, rs(t, tBa)); esc(Lq, rs(t, tQu)); F1.forEach((g, i) => tenue(g, t, [tSu, tMu, tMu + .3][i] - .08, .12)); esc(q, rs(t, tMu + .8)); }); }
/* el tablero: entran las seis notas; falta la del séptimo juez */
tira('En el tablero', 130, 64, 'azul', tTab, tPre - .1);
{ const v = carta(tTab + .06, tPre - .1, -.002, 225, 520), C = celdas(v, 520, 230, [...NOT.map(nf), '?'], { w: 120 }), L = [0, 1, 2, 3, 4, 5, 6].map(i => num1(v, C[i].cx, 340, 'J' + (i + 1), 32, '#4a5a68'));
  CUSTOM.push(t => { if (!DIn(t, tTab, tPre)) return; C.forEach((c, i) => { esc(c, i < 6 ? rs(t, tNot[i] - .05) : rs(t, tFal) * (1 + .07 * Math.sin(t * 7))); if (i === 6) c.est(ORS, 0, ROJ); }); L.forEach((g, i) => esc(g, rs(t, tTab + .2 + i * .05))); }); }
/* la pregunta y las opciones */
tira('¿Mayor puntaje posible del salto?', 136, 48, 'azul', tPre, tP0 - .08);
{ const v = carta(tPre + .05, tP0 - .06, .002, 232, 250); const C = celdas(v, 520, 125, [...NOT.map(nf), '?'], { w: 112 }); C[6].est(ORS, 0, ROJ); }
op4([['A', '61,5'], ['B', '73,5'], ['C', '103,5'], ['D', '151,5']], tO, tP0, { y: 520, gap: 182 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* paso 1: ordenar */
tira('PASO 1 · ordenamos las <b>6 notas</b>', 126, 52, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 215, 620), C0 = celdas(v, 520, 120, NOT.map(nf), { w: 120, borde: GRI }), C1 = celdas(v, 520, 390, ORD.map(nf), { w: 130 }), fl = s('path', { d: 'M520 200 V300 M492 272 L520 304 L548 272', fill: 'none', stroke: INK, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, v), L = num1(v, 520, 540, 'de menor a mayor', 40, AZU);
  CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; C0.forEach(c => esc(c, 1)); op(fl, U(tS1 + .8, tS1 + 1.2, t)); C1.forEach((c, i) => esc(c, rs(t, tOrd[i] - .05))); esc(L, rs(t, tOrd[5] + .4)); }); }
/* paso 2: el séptimo juez pone 10; se tachan dos de cada lado */
tira('PASO 2 · el séptimo juez pone <b>10</b>', 126, 50, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, .002, 215, 640), C = celdas(v, 520, 200, CON10.map(nf), { w: 124 }), Lb = num1(v, (C[0].cx + C[1].cx) / 2, 330, 'abajo', 40, ROJ), La = num1(v, (C[5].cx + C[6].cx) / 2, 330, 'arriba', 40, ROJ), Lq = caja(v, 520, 480, 620, 84, 'quedan 6,5 · 7 · 7', 44, VER);
  const tA1 = palabra('seis', tAba), tA2 = palabra('seis', tA1 + .1), tB1 = palabra('siete', tArr), tB2 = palabra('diez', tArr);
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; C.forEach((c, i) => { esc(c, i < 6 ? rs(t, tS2 + .3 + i * .05) : rs(t, t10 - .05) * (t > t10 && t < t10 + 1 ? 1 + .06 * Math.sin((t - t10) * 10) : 1)); const tt = [tA1, tA2, 0, 0, 0, tB1, tB2][i]; const k = tt ? U(tt, tt + .3, t) : 0; c.est(k > .5 ? ROSA : i > 1 && i < 5 && t > tQue ? VERD : i === 6 ? ORS : 0, k, i === 6 ? ROJ : INK); }); esc(Lb, rs(t, tAba)); esc(La, rs(t, tArr)); esc(Lq, rs(t, tQue)); }); }
/* paso 3: sumar y multiplicar */
tira('PASO 3 · sumamos y multiplicamos', 126, 50, 'gold', tS3, tTab2 - .06);
{ const v = carta(tS3 + .06, tTab2 - .06, -.002, 215, 560), F1 = fila(v, 520, 170, 80, [{ t: '6,5', c: VER }, '+', { t: '7', c: VER }, '+', { t: '7', c: VER }, '=', { t: '20,5', caja: AZU }]), F2 = fila(v, 520, 390, 80, ['20,5', '×', { t: '3', c: ROJ }, '=', { t: '61,5', caja: VER }]);
  CUSTOM.push(t => { if (!DIn(t, tS3, tTab2)) return; F1.forEach((g, i) => tenue(g, t, (i < 6 ? tS3 + .5 : tSum) - .08, .12)); F2.forEach((g, i) => tenue(g, t, (i < 3 ? tMul : t615) - .08, .12)); }); }
/* turno de la película (las cartas en la mesa): arriba queda despejado */
tira('En el tablero', 130, 64, 'gold', tTab2, tMej - .06);
/* en el mejor caso: medio punto sobre el italiano */
tira('En el mejor caso', 130, 60, 'gold', tMej, tVe - .1);
{ const v = carta(tMej + .06, tVe - .1, .002, 225, 520), b1 = s('rect', { x: 260, y: 120, width: 0, height: 90, rx: 12, fill: ORO }, v), b2 = s('rect', { x: 260, y: 260, width: 0, height: 90, rx: 12, fill: VER }, v), l1 = num1(v, 150, 165, 'COL', 50, INK), l2 = num1(v, 150, 305, 'ITA', 50, INK), n1 = num1(v, 0, 165, '61,5', 48, INK), n2 = num1(v, 0, 305, '61', 48, INK), q = caja(v, 520, 450, 340, 84, '+ 0,5', 54, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tMej, tVe)) return; const W1 = 600 * U(tMej + .2, tMej + 1.2, t), W2 = 600 * 61 / 61.5 * U(tMej + .5, tMej + 1.5, t); b1.setAttribute('width', W1.toFixed(1)); b2.setAttribute('width', W2.toFixed(1)); esc(l1, 1); esc(l2, 1); n1._p = [260 + W1 + 70, 165]; n2._p = [260 + W2 + 60, 305]; esc(n1, rs(t, tMej + 1.2)); esc(n2, rs(t, tMej + 1.5)); esc(q, rs(t, tMed)); }); }
/* humor: Isaac se emociona */
tira('Isaac se emociona…', 130, 60, 'azul', tVe, tCue - .1);
{ const v = carta(tVe + .06, tCue - .1, -.002, 225, 520), fl = grupo(v, 520, 230); esc(fl, 1); const pr = [['#fcd116', 0, 100], ['#003893', 100, 50], ['#ce1126', 150, 50]].map(([c, y, hh]) => s('path', { d: '', fill: c }, fl)); const q = caja(v, 520, 430, 360, 84, '¿ya ganó?', 50, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tVe, tCue)) return; [[0, 100], [100, 150], [150, 200]].forEach(([y0, y1], i) => { let d = ''; for (let k = 0; k <= 20; k++) { const x = -200 + k * 20, w = 10 * Math.sin(t * 6 - k * .5); d += (k ? 'L' : 'M') + x + ' ' + (y0 - 100 + w); } for (let k = 20; k >= 0; k--) { const x = -200 + k * 20, w = 10 * Math.sin(t * 6 - k * .5); d += 'L' + x + ' ' + (y1 - 100 + w); } pr[i].setAttribute('d', d + 'Z'); }); esc(fl, rs(t, tVe + .3)); esc(q, rs(t, tBan + .2)); }); }
/* su cuenta: las tres más altas */
tira('Su cuenta: las <b>3 más altas</b>', 130, 54, 'red', tCue, tMas - .1);
{ const v = carta(tCue + .06, tMas - .1, .002, 215, 600), F1 = fila(v, 520, 170, 76, ['7', '+', '7,5', '+', { t: '10', c: ROJ }, '=', '24,5']), F2 = fila(v, 520, 380, 76, ['24,5', '×', '3', '=', { t: '73,5', caja: ROJ }]), X = equis(v, 860, 380, 60, 14, ROJ);
  const tS = secuencia(['siete', 'siete', 'diez'], F(36).t0);
  CUSTOM.push(t => { if (!DIn(t, tCue, tMas)) return; F1.forEach((g, i) => tenue(g, t, [tS[0], tS[0], tS[1], tS[1], tS[2], tS[2] + .4, tS[2] + .4][i] - .08, .12)); F2.forEach((g, i) => tenue(g, t, (i < 3 ? tS[2] + .9 : t735) - .08, .12)); esc(X, rs(t, t735 + 1.4)); }); }
/* Massimo: ese 10 se fue a la caneca */
tira('Massimo, su entrenador:', 130, 54, 'azul', tMas, tGan - .1);
{ const v = carta(tMas + .06, tGan - .1, -.002, 215, 640), gb = grupo(v, 520, 150); esc(gb, 1); s('path', { d: 'M-420 -90 H420 Q450 -90 450 -60 V60 Q450 90 420 90 H120 L60 150 L70 90 H-420 Q-450 90 -450 60 V-60 Q-450 -90 -420 -90 Z', fill: '#fffdf6', stroke: INK, 'stroke-width': 7 }, gb); num1(gb, 0, 0, '«Ese 10 se fue a la caneca»', 50, INK);
  const ca = grupo(v, 700, 470); esc(ca, 1); s('path', { d: 'M-70 -80 L70 -80 L56 90 L-56 90 Z', fill: VER, stroke: INK, 'stroke-width': 6 }, ca); s('rect', { x: -82, y: -96, width: 164, height: 20, rx: 6, fill: '#1f6a3a', stroke: INK, 'stroke-width': 5 }, ca);
  const C10 = celdas(v, 300, 380, ['10'], { w: 110 })[0];
  CUSTOM.push(t => { if (!DIn(t, tMas, tGan)) return; esc(gb, rs(t, tCan - .1)); esc(ca, rs(t, tMas + .4)); const q = U(tCan2 - .4, tCan2 + .3, t); C10._p = [lp(300, 700, q), 380 - 60 * 4 * q * (1 - q) + 60 * q * q]; C10.est(ORS, 0, ROJ); esc(C10, q < .98 ? rs(t, tMas + .6) * (1 - .4 * q) : 0, q * 300); }); }
/* igual gana por medio punto */
tira('Igual gana', 130, 64, 'gold', tGan, tResp - .1);
{ const v = carta(tGan + .06, tResp - .1, .002, 225, 420), F1 = fila(v, 520, 170, 84, [{ t: '61,5', c: VER }, '>', '61']), q = caja(v, 520, 320, 380, 80, 'por 0,5 puntos', 44, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tGan, tResp)) return; F1.forEach((g, i) => esc(g, rs(t, tGan + .2 + i * .2))); esc(q, rs(t, palabra('medio', tGan))); }); }

/* respuesta y descartes */
respZ([['A', '61,5'], ['B', '73,5'], ['C', '103,5'], ['D', '151,5']], 'A', 114, 44, tResp, { A: tResp + .3, B: tDb, C: tDc, D: tDd }, fin);
razones(Z, [['A · quedan 6,5 + 7 + 7 = 20,5; × 3 = <b>61,5</b> ✔', tResp + .3, tDb - .08, 'gold'], ['B · tacha las 4 de abajo y <b>se queda con el 10</b>', tDb, tDc - .1, 'red'], ['C · tacha <b>solo una</b> de cada lado: quedan 5', tDc, tDd - .1, 'red'], ['D · <b>no tacha ninguna</b>: suma las 7', tDd, fin, 'red']], 206, 42);
{ const v = carta(tResp + .12, fin, .002, 296, 560), C = celdas(v, 520, 150, CON10.map(nf), { w: 124 }), R = [fila(v, 520, 400, 64, ['20,5', '×', '3', '=', { t: '61,5', caja: VER }]), fila(v, 520, 400, 64, ['24,5', '×', '3', '=', { t: '73,5', caja: ROJ }]), fila(v, 520, 400, 64, ['34,5', '×', '3', '=', { t: '103,5', caja: ROJ }]), fila(v, 520, 400, 64, ['50,5', '×', '3', '=', { t: '151,5', caja: ROJ }])];
  const TACH = [[0, 1, 5, 6], [0, 1, 2, 3], [0, 6], []], QU = [[2, 3, 4], [4, 5, 6], [1, 2, 3, 4, 5], [0, 1, 2, 3, 4, 5, 6]], tR = [tResp + .5, tDb + .6, tDc + .6, tDd + .6];
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDb - .08 ? 0 : t < tDc - .1 ? 1 : t < tDd - .1 ? 2 : 3;
    C.forEach((c, i) => { esc(c, rs(t, tResp + .2 + i * .04)); const ta = TACH[d].includes(i), qu = QU[d].includes(i), k = U(tR[d], tR[d] + .4, t); c.est(ta ? (k > .5 ? ROSA : 0) : qu && k > .5 ? (d ? '#ffd8a0' : VERD) : 0, ta ? k : 0, i === 6 ? ROJ : INK); });
    R.forEach((F, j) => F.forEach((g, i) => j === d ? tenue(g, t, tR[d] + .5 + i * .15, .05) : esc(g, 0))); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[tRom, tIsa, tJ + .2, tE + .2, tIta, tJue, tReg, tTab, tPre, 48.41, tO[3], tS1, tS2, 72.04, 77.5, tS3, tTab2, tMej, tVe, 104.0, tMas, tGan, tResp, tDc, tDd, tOut].forEach(x => sfx('whoosh', x - .28, .2));
tNot.forEach(x => sfx('pop', x, .45)); tOrd.forEach(x => sfx('pop', x, .45));
finish({ EN, tOut, tema: 'Promedio, mediana y moda', portada: { bg0: '#1f6fb0', bg1: '#f2c230', tema1: 'Promedio,', tema2: 'mediana y moda', tema1Size: 84, tema2Size: 76, historieta: 'El diez que se fue a la caneca', gancho1: '¿Cuánto puede', gancho2: 'cambiar un 10?', pregunta: 'RETO 12 · PREGUNTA 05', artY: 690, artH: 560, art: portadaArt, viva: { dir: 'caja', sello: '¡A LA CANECA!' } } });
