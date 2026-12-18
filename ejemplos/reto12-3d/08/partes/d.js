/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const op = (e, k) => e.setAttribute('opacity', cl(k).toFixed(3));
/* esquema del puente: dos hojas de 30 m que giran sobre sus extremos fijos; set(θ) en grados */
const esquema = (v, cx, cy, S, o = {}) => { const g = grupo(v, 0, 0); esc(g, 1); const x0 = cx - 30 * S, x1 = cx + 30 * S;
  s('path', { d: `M${x0 - 120} ${cy + 70} Q${cx} ${cy + 50} ${x1 + 120} ${cy + 70} L${x1 + 120} ${cy + 120} L${x0 - 120} ${cy + 120} Z`, fill: '#8acde0', opacity: .7 }, g);
  for (const x of [x0, x1]) { s('rect', { x: x - (x < cx ? 60 : 0), y: cy - 110, width: 60, height: 180, fill: '#e8dcc0', stroke: INK, 'stroke-width': 5 }, g); s('path', { d: `M${x - (x < cx ? 60 : 0)} ${cy - 110} L${x - (x < cx ? 30 : -30)} ${cy - 160} L${x + (x < cx ? 0 : 60)} ${cy - 110} Z`, fill: '#3a5a7a' }, g); }
  const hI = s('line', { x1: x0, y1: cy, x2: cx, y2: cy, stroke: AZU, 'stroke-width': 16, 'stroke-linecap': 'round' }, g), hD = s('line', { x1: x1, y1: cy, x2: cx, y2: cy, stroke: AZU, 'stroke-width': 16, 'stroke-linecap': 'round' }, g);
  const pI = punt(g, x0, cy, 10, INK), pD = punt(g, x1, cy, 10, INK), arI = s('path', { d: '', fill: 'none', stroke: ROJ, 'stroke-width': 6 }, g), arD = s('path', { d: '', fill: 'none', stroke: ROJ, 'stroke-width': 6 }, g), lI = num1(g, x0 + 70, cy - 26, 'θ', 34, ROJ), lD = num1(g, x1 - 70, cy - 26, 'θ', 34, ROJ);
  const cub = [0, 1].map(() => s('line', { x1: 0, y1: cy + 34, x2: 0, y2: cy + 34, stroke: NAR, 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0 }, g)), gap = s('line', { x1: 0, y1: cy + 34, x2: 0, y2: cy + 34, stroke: ROJ, 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0 }, g), alt = s('line', { x1: 0, y1: 0, x2: 0, y2: 0, stroke: VER, 'stroke-width': 7, 'stroke-dasharray': '10 8', opacity: 0 }, g);
  const set = th => { const r = th * PI / 180, dx = 30 * S * Math.cos(r), dy = 30 * S * Math.sin(r); hI.setAttribute('x2', x0 + dx); hI.setAttribute('y2', cy - dy); hD.setAttribute('x2', x1 - dx); hD.setAttribute('y2', cy - dy); const R = 50; arI.setAttribute('d', th > 1 ? `M${x0 + R} ${cy} A${R} ${R} 0 0 0 ${x0 + R * Math.cos(r)} ${cy - R * Math.sin(r)}` : ''); arD.setAttribute('d', th > 1 ? `M${x1 - R} ${cy} A${R} ${R} 0 0 1 ${x1 - R * Math.cos(r)} ${cy - R * Math.sin(r)}` : ''); esc(lI, th > 6 ? 1 : 0); esc(lD, th > 6 ? 1 : 0);
    cub[0].setAttribute('x1', x0); cub[0].setAttribute('x2', x0 + dx); cub[1].setAttribute('x1', x1); cub[1].setAttribute('x2', x1 - dx); gap.setAttribute('x1', x0 + dx); gap.setAttribute('x2', x1 - dx); alt.setAttribute('x1', x0 + dx); alt.setAttribute('x2', x0 + dx); alt.setAttribute('y1', cy); alt.setAttribute('y2', cy - dy); };
  set(o.th ?? 0); return Object.assign(g, { set, cub, gap, alt, x0, x1, cy }); };
/* gancho: ¿el coseno ya da la separación? */
tira('El error típico', 146, 66, 'red', 0.06, tLon - .12);
{ const v = carta(.1, tLon - .12, .003, 246, 620), E = esquema(v, 520, 380, 12, { th: 35 }), q = caja(v, 520, 90, 760, 90, '¿60 · cos θ = separación?', 48, ROJ);
  CUSTOM.push(t => { if (!DIn(t, 0, tLon)) return; E.set(35 + 6 * Math.sin(t * 1.2)); op(E.gap, .6 + .4 * Math.sin(t * 5)); esc(q, rs(t, 3.6)); }); }
/* Londres y el velero */
tira('Londres · el Támesis', 150, 66, 'gold', tLon, tAbi - .12); tira('Mañana nublada', 278, 52, 'azul', tLon + .3, tAbi - .12);
{ const v = carta(tLon + .5, tAbi - .12, -.002, 372, 540), bo = grupo(v, 520, 300); esc(bo, 1); s('path', { d: 'M-150 40 L150 40 L110 90 L-110 90 Z', fill: '#f8f6f0', stroke: INK, 'stroke-width': 5 }, bo); s('rect', { x: -6, y: -230, width: 12, height: 270, fill: INK }, bo); s('path', { d: 'M8 -220 L8 30 L130 30 Z', fill: '#d8303a', stroke: INK, 'stroke-width': 4 }, bo); s('path', { d: 'M-8 -170 L-8 30 L-110 30 Z', fill: '#f2c230', stroke: INK, 'stroke-width': 4 }, bo);
  const q = caja(v, 800, 200, 300, 84, 'pide paso', 46, ROJ), L = num1(v, 800, 300, 'mástil alto', 40, INK);
  CUSTOM.push(t => { if (!DIn(t, tLon, tAbi)) return; bo._p = [lp(280, 420, U(tLon, tAbi, t)), 300 + 6 * Math.sin(t * 2)]; esc(bo, rs(t, tLon + .5), 3 * Math.sin(t * 1.5)); esc(q, rs(t, palabra('paso', tVel))); esc(L, rs(t, palabra('mastil', tVel))); }); }
/* el puente levadizo: dos hojas de 30 m */
tira('El puente levadizo', 130, 60, 'azul', tAbi, tCer - .1);
{ const v = carta(tAbi + .06, tCer - .1, .002, 225, 520), E = esquema(v, 520, 300, 12), L1 = num1(v, 340, 260, '30 m', 44, AZU), L2 = num1(v, 700, 260, '30 m', 44, AZU), q = caja(v, 520, 450, 420, 80, '2 hojas iguales', 42, AZU);
  CUSTOM.push(t => { if (!DIn(t, tAbi, tCer)) return; esc(L1, rs(t, palabra('treinta', tHoj))); esc(L2, rs(t, palabra('treinta', tHoj) + .2)); esc(q, rs(t, tHoj)); }); }
/* cerrado y abierto: cada hoja sube un ángulo θ */
tira('Cerrado, las puntas se tocan', 130, 52, 'gold', tCer, tKwa - .1);
{ const v = carta(tCer + .06, tKwa - .1, -.002, 225, 540), E = esquema(v, 520, 340, 12), q = caja(v, 520, 470, 520, 80, 'cada hoja sube un ángulo θ', 40, ROJ), pt = s('circle', { cx: 520, cy: 340, r: 28, fill: 'none', stroke: ROJ, 'stroke-width': 6, opacity: 0 }, v);
  CUSTOM.push(t => { if (!DIn(t, tCer, tKwa)) return; E.set(34 * U(tAbr + .3, tTh + .6, t)); op(pt, t < tAbr ? U(palabra('tocan', tCer) - .2, palabra('tocan', tCer) + .2, t) : 0); esc(q, rs(t, tTh)); }); }
/* la tarea de Kwame: la separación entre las puntas */
tira('Kwame: la separación entre las puntas', 130, 44, 'azul', tKwa, tExp - .1);
{ const v = carta(tKwa + .06, tExp - .1, .002, 225, 540), E = esquema(v, 520, 340, 12, { th: 34 }), q = num1(v, 520, 200, '¿ ? m', 60, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tKwa, tExp)) return; op(E.gap, U(tSep - .2, tSep + .3, t) * (.7 + .3 * Math.sin(t * 6))); esc(q, rs(t, tSep)); }); }
/* la pregunta y las opciones */
tira('¿Qué expresión da la separación?', 136, 50, 'azul', tExp, tP0 - .08);
{ const v = carta(tExp + .05, tP0 - .06, .002, 232, 300), E = esquema(v, 520, 190, 8.5, { th: 34 }); op(E.gap, 1); }
op4([['A', '60 · cos θ'], ['B', '60 · sen θ'], ['C', '60 − 60 · sen θ'], ['D', '60 − 60 · cos θ']], tO, tP0, { y: 560, gap: 182, z: 50 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* paso 1: cada hoja, un triángulo rectángulo */
tira('PASO 1 · cada hoja: <b>triángulo rectángulo</b>', 126, 48, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 215, 640), A = [140, 520], r = 34 * PI / 180, Lh = 560, Bx = A[0] + Lh * Math.cos(r), By = A[1] - Lh * Math.sin(r);
  const hip = raya(v, A[0], A[1], Bx, By, AZU, 16), ady = raya(v, A[0], A[1], Bx, A[1], NAR, 12), op2 = raya(v, Bx, A[1], Bx, By, VER, 8, { 'stroke-dasharray': '1' }), sq = s('path', { d: `M${Bx - 30} ${A[1]} L${Bx - 30} ${A[1] - 30} L${Bx} ${A[1] - 30}`, fill: 'none', stroke: INK, 'stroke-width': 4, opacity: 0 }, v), ar = s('path', { d: `M${A[0] + 80} ${A[1]} A80 80 0 0 0 ${A[0] + 80 * Math.cos(r)} ${A[1] - 80 * Math.sin(r)}`, fill: 'none', stroke: ROJ, 'stroke-width': 6, opacity: 0 }, v), th = num1(v, A[0] + 120, A[1] - 30, 'θ', 40, ROJ);
  const Lhip = num1(v, (A[0] + Bx) / 2 - 40, (A[1] + By) / 2 - 40, 'hoja: 30 m (hipotenusa)', 34, AZU), Lady = num1(v, (A[0] + Bx) / 2, A[1] + 50, 'cubre: 30 · cos θ', 40, NAR);
  CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; traza(hip, U(tTri - .1, tTri + .5, t)); traza(ady, U(tTri + .3, tTri + .8, t)); traza(op2, U(tTri + .6, tTri + 1.0, t)); op(sq, U(tTri + 1.0, tTri + 1.3, t)); op(ar, U(tTri + 1.2, tTri + 1.5, t)); esc(th, rs(t, tTri + 1.3)); esc(Lhip, rs(t, tHip)); esc(Lady, rs(t, t30c - .1)); ady.setAttribute('stroke-width', t > tCat && t < t30c + 1 ? 12 + 4 * Math.sin(t * 8) : 12); }); }
/* paso 2: lo que cubren las dos hojas */
tira('PASO 2 · lo que cubren las dos hojas', 126, 48, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, .002, 215, 600), E = esquema(v, 520, 280, 12, { th: 34 }), F1 = fila(v, 520, 470, 56, [{ t: '30 · cos θ', c: NAR }, '+', { t: '30 · cos θ', c: NAR }, '=', { t: '60 · cos θ', caja: NAR }]);
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; E.cub.forEach((l, i) => op(l, U(tS2 + .4 + i * .3, tS2 + .8 + i * .3, t))); F1.forEach((g, i) => tenue(g, t, (i < 3 ? tS2 + .6 : t60c) - .08 + (i === 2 ? .3 : 0), .1)); }); }
/* paso 3: entre los extremos fijos hay 60 m; la separación es lo que no se cubre */
tira('PASO 3 · lo que <b>no</b> se cubre', 126, 52, 'gold', tS3, tPue - .06);
{ const v = carta(tS3 + .06, tPue - .06, -.002, 215, 640), E = esquema(v, 520, 260, 12, { th: 34 }), ct = s('g', { opacity: 0 }, v); cota(ct, E.x0, 360, E.x1, 360, INK); const L60 = num1(v, 520, 400, '60 m', 44, INK), F1 = fila(v, 520, 520, 54, [{ t: 'separación', c: ROJ }, '=', '60', '−', { t: '60 · cos θ', c: NAR }]);
  CUSTOM.push(t => { if (!DIn(t, tS3, tPue)) return; E.cub.forEach(l => op(l, 1)); op(ct, U(t60, t60 + .4, t)); esc(L60, rs(t, palabra('sesenta', t60))); op(E.gap, U(tNoC, tNoC + .4, t) * (.7 + .3 * Math.sin(t * 6))); F1.forEach((g, i) => tenue(g, t, (i < 2 ? tNoC : tFor + (i - 2) * .4) - .08, .1)); }); }
/* turno de la película (en el puente): arriba queda despejado */
tira('En el puente', 130, 64, 'gold', tPue, tPer - .06);
/* humor: la fórmula de Kwame con 20° */
tira('La fórmula de Kwame', 130, 60, 'red', tPer, tSen - .1);
{ const v = carta(tPer + .06, tSen - .1, .002, 215, 600), E = esquema(v, 520, 250, 12, { th: 20 }), F1 = fila(v, 520, 440, 64, ['60 · cos 20°', '≈', { t: '56 m', caja: ROJ }]), q = num1(v, 520, 550, '¿56 m de paso?', 44, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tPer, tSen)) return; E.cub.forEach(l => op(l, U(t56 - .3, t56, t))); F1.forEach((g, i) => tenue(g, t, (i < 1 ? palabra('veinte', t20) : t56) - .08, .1)); esc(q, rs(t, t56 + 1.2)); }); }
tira('En realidad…', 130, 64, 'red', tSen, tMic - .1);
{ const v = carta(tSen + .06, tMic - .1, -.002, 215, 600), E = esquema(v, 520, 250, 12, { th: 20 }), F1 = fila(v, 520, 440, 58, ['60 − 60 · cos 20°', '≈', { t: '3,6 m', caja: VER }]), q = caja(v, 520, 550, 360, 80, 'menos de 4 m', 44, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tSen, tMic)) return; op(E.gap, .6 + .4 * Math.sin(t * 7)); F1.forEach(g => tenue(g, t, tMen4 - .3, .1)); esc(q, rs(t, palabra('cuatro', tMen4))); }); }
tira('Abigail, por el micrófono:', 130, 52, 'azul', tMic, tResp - .1);
{ const v = carta(tMic + .06, tResp - .1, .002, 225, 460), gb = grupo(v, 520, 200); esc(gb, 1); s('path', { d: 'M-460 -110 H460 Q490 -110 490 -80 V80 Q490 110 460 110 H120 L60 170 L70 110 H-460 Q-490 110 -490 80 V-80 Q-490 -110 -460 -110 Z', fill: '#fffdf6', stroke: INK, 'stroke-width': 7 }, gb); const q1 = num1(gb, 0, -35, '«Esa fórmula da lo que cubren', 46, INK), q2 = num1(gb, 0, 45, 'las hojas, no el hueco»', 46, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tMic, tResp)) return; esc(gb, rs(t, tMic + .3)); esc(q1, 1); esc(q2, rs(t, tFra + 1.4)); }); }

/* respuesta y descartes */
respZ([['A', '60 cos θ'], ['B', '60 sen θ'], ['C', '60 − 60 sen θ'], ['D', '60 − 60 cos θ']], 'D', 114, 36, tResp, { D: tResp + .3, A: tDa, B: tDb, C: tDc }, fin);
razones(Z, [['D · la separación es lo que <b>no cubren</b> las hojas ✔', tResp + .3, tDa - .08, 'gold'], ['A · es lo cubierto: cerrado daría <b>60 m</b>', tDa, tDb - .1, 'red'], ['B · el seno mide cuánto <b>sube</b> la punta', tDb, tDc - .1, 'red'], ['C · cambia coseno por seno: cerrado daría <b>60</b>', tDc, fin, 'red']], 206, 42);
{ const v = carta(tResp + .12, fin, .002, 296, 560), E = esquema(v, 520, 200, 10, { th: 34 }), FD = fila(v, 520, 430, 52, ['cerrado:', '60 − 60 · cos 0°', '=', { t: '0', caja: VER }]), FA = fila(v, 520, 430, 52, ['cerrado:', '60 · cos 0°', '=', { t: '60', caja: ROJ }]), FB = fila(v, 520, 430, 52, [{ t: '30 · sen θ', c: VER }, '=', 'lo que sube la punta']), FC = fila(v, 520, 430, 52, ['cerrado:', '60 − 60 · sen 0°', '=', { t: '60', caja: ROJ }]);
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDa - .08 ? 0 : t < tDb - .1 ? 1 : t < tDc - .1 ? 2 : 3; E.set(d === 0 || d === 3 ? 34 * (1 - U([tResp + .6, 0, 0, tDc + .6][d], [tResp + 1.6, 0, 0, tDc + 1.6][d], t)) : d === 1 ? 34 * (1 - U(tDa + .6, tDa + 1.6, t)) : 34); op(E.gap, d === 0 ? 1 : 0); E.cub.forEach(l => op(l, d === 1 ? 1 : 0)); op(E.alt, d === 2 ? U(tDb + .5, tDb + .9, t) : 0);
    [FD, FA, FB, FC].forEach((F, j) => F.forEach((g, i) => j === d ? tenue(g, t, [tResp + 1.6, tDa + 1.6, tDb + .8, tDc + 1.6][d] + i * .15, .05) : esc(g, 0))); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[tLon, tVel, tAbi, tHoj, tCer, tAbr, tKwa, tExp, tO[0], tO[2], tO[3], tS1, tS2, tS3, tPue, tPer, t20, tSen, tMen4, tFre, tMic, tResp, tDb, tDc, tOut].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Razones trigonométricas', portada: { bg0: '#1f5a9a', bg1: '#c8102e', tema1: 'Razones', tema2: 'trigonométricas', tema1Size: 90, tema2Size: 80, historieta: 'El puente del Támesis', gancho1: '¿Coseno, seno…', gancho2: 'o lo que falta?', pregunta: 'RETO 12 · PREGUNTA 08', artY: 690, artH: 560, art: portadaArt, viva: { dir: 'caja', sello: '¡TUUUT!' } } });
