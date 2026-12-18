/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const op = (e, k) => e.setAttribute('opacity', cl(k).toFixed(3));
/* papelito doblado: papel(v, x, y, s) → g.marca(k) muestra «VIAJA» */
const papel = (v, x, y, k = 1, c = '#fffdf6') => { const g = grupo(v, x, y); esc(g, 1); const r = s('rect', { x: -60 * k, y: -38 * k, width: 120 * k, height: 76 * k, rx: 8 * k, fill: c, stroke: INK, 'stroke-width': 5 }, g); s('line', { x1: 0, x2: 0, y1: -38 * k, y2: 38 * k, stroke: 'rgba(26,44,68,.35)', 'stroke-width': 3 }, g); const t = tx(g, 0, 12 * k, 'VIAJA', 30 * k, ROJ); op(t, 0); g.marca = k => op(t, k); g.r = r; return g; };
const barras = (v, x0, yb, w, hh, n = 5) => [...Array(n)].map((_, i) => { const g = grupo(v, 0, 0); esc(g, 1); const r = s('rect', { x: x0 + i * (w + 30), y: yb, width: w, height: 0, rx: 10, fill: [ROJ, ORO, VER, AZU, MOR][i] }, g), L = num1(v, x0 + i * (w + 30) + w / 2, yb - hh - 30, '20 %', 40, INK), T = num1(v, x0 + i * (w + 30) + w / 2, yb + 44, (i + 1) + '.º', 36, INK); return { g, r, L, T, h: k => { r.setAttribute('y', (yb - hh * cl(k)).toFixed(1)); r.setAttribute('height', (hh * cl(k)).toFixed(1)); } }; });
/* gancho: ¿el último tiene menos suerte? */
tira('El error típico', 146, 66, 'red', 0.06, tCar - .12);
{ const v = carta(.1, tCar - .12, .003, 246, 620), Pp = [0, 1, 2, 3, 4].map(i => papel(v, 140 + i * 190, 180, 1)), T = [0, 1, 2, 3, 4].map(i => num1(v, 140 + i * 190, 280, (i + 1) + '.º', 40, i === 4 ? ROJ : INK)), q = caja(v, 520, 500, 860, 90, '¿el último tiene menos suerte?', 46, ROJ);
  CUSTOM.push(t => { if (!DIn(t, 0, tCar)) return; Pp.forEach((g, i) => esc(g, rs(t, .2 + i * .15) * (i === 4 && t > 3 ? 1 + .06 * Math.sin(t * 7) : 1))); T.forEach((g, i) => esc(g, rs(t, .4 + i * .15))); esc(q, rs(t, 3.8)); }); }
/* Cartagena: el buque y el único cupo */
tira('Cartagena · <b>8:00 a. m.</b>', 150, 66, 'gold', tCar, tDil - .12); tira('Muelle · buque científico', 278, 50, 'azul', tCar + .3, tDil - .12);
{ const v = carta(tCar + .5, tDil - .12, -.002, 372, 540), bq = grupo(v, 330, 230); esc(bq, 1); s('path', { d: 'M-230 0 L200 0 L250 -40 L-250 -40 Z', fill: ROJ, stroke: INK, 'stroke-width': 5, transform: 'scale(1,-1)' }, bq); s('rect', { x: -150, y: -130, width: 200, height: 90, fill: '#fffdf6', stroke: INK, 'stroke-width': 5 }, bq); s('rect', { x: -100, y: -190, width: 110, height: 60, fill: '#fffdf6', stroke: INK, 'stroke-width': 5 }, bq); s('rect', { x: 90, y: -110, width: 40, height: 70, fill: ORO, stroke: INK, 'stroke-width': 5 }, bq); s('path', { d: 'M-300 70 Q-150 50 0 70 T300 70', fill: 'none', stroke: AZU, 'stroke-width': 8 }, bq);
  const di = num1(v, 780, 150, 'Antártida', 60, AZU), q = caja(v, 780, 300, 340, 100, '1 cupo', 66, ROJ), sm2 = num1(v, 780, 400, 'para el semillero', 34, INK);
  CUSTOM.push(t => { if (!DIn(t, tCar, tDil)) return; esc(bq, rs(t, tCar + .6)); bq._p = [330 + 10 * Math.sin(t * 1.2), 230 + 4 * Math.sin(t * 2)]; esc(di, rs(t, palabra('antartida', tMue))); esc(q, rs(t, tCup - .1) * (t > tCup && t < tCup + 1 ? 1 + .06 * Math.sin((t - tCup) * 10) : 1)); esc(sm2, rs(t, tCup + .3)); }); }
/* la mochila: cinco papeles iguales; solo uno dice «viaja» */
tira('La mochila de la profe Dilia', 130, 52, 'gold', tDil, tTur - .1);
{ const v = carta(tDil + .06, tTur - .1, .002, 225, 560), Pp = [0, 1, 2, 3, 4].map(i => papel(v, 140 + i * 190, 200, 1)), q1 = num1(v, 520, 340, '5 papeles iguales y doblados', 44, INK), q2 = caja(v, 520, 450, 420, 84, 'solo 1 dice «viaja»', 42, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tDil, tTur)) return; Pp.forEach((g, i) => esc(g, rs(t, tDil + .3 + i * .12))); Pp[2].marca(U(tVia, tVia + .3, t) * (1 - U(tVia + 1.6, tVia + 1.9, t))); esc(q1, rs(t, palabra('iguales', tDil))); esc(q2, rs(t, tVia + .1)); }); }
/* los turnos: se saca sin devolver y todos se abren al final */
tira('Por turnos, <b>sin devolver</b>', 130, 54, 'azul', tTur, tCam - .1);
{ const v = carta(tTur + .06, tCam - .1, -.002, 225, 560), Pp = [0, 1, 2, 3, 4].map(i => papel(v, 140 + i * 190, 210, .9)), T = [0, 1, 2, 3, 4].map(i => num1(v, 140 + i * 190, 310, (i + 1) + '.º', 38, INK)), q = caja(v, 520, 440, 600, 84, 'todos se abren al final', 42, TUR);
  CUSTOM.push(t => { if (!DIn(t, tTur, tCam)) return; Pp.forEach((g, i) => { const k = U(tTk[i] - .2, tTk[i] + .3, t); g._p = [140 + i * 190, lp(60, 210, k)]; esc(g, k > .01 ? 1 : 0); }); T.forEach((g, i) => esc(g, rs(t, tTur + .2 + i * .1))); esc(q, rs(t, palabra('final', tTur))); }); }
/* Camilo protesta */
tira('Camilo saca de último', 130, 56, 'red', tCam, tO[0] - .1);
{ const v = carta(tCam + .06, tO[0] - .1, .002, 225, 560), gb = grupo(v, 520, 170); esc(gb, 1); s('path', { d: 'M-380 -80 H380 Q410 -80 410 -50 V50 Q410 80 380 80 H120 L60 140 L70 80 H-380 Q-410 80 -410 50 V-50 Q-410 -80 -380 -80 Z', fill: '#fffdf6', stroke: INK, 'stroke-width': 7 }, gb); num1(gb, 0, 0, '«Estoy en desventaja»', 56, INK); const q = caja(v, 520, 430, 480, 96, '¿Tiene razón?', 60, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tCam, tO[0])) return; esc(gb, rs(t, tCam + .4)); esc(q, rs(t, tTie) * (1 + .03 * Math.sin(t * 6))); }); }
/* la pregunta y las opciones */
tira('¿Tiene razón Camilo?', 136, 52, 'azul', tO[0], tP0 - .08);
{ const v = carta(tO[0] + .05, tP0 - .06, .002, 232, 200); [0, 1, 2, 3, 4].forEach(i => { const g = papel(v, 160 + i * 180, 100, .8); esc(g, 1); }); }
opL([['A', 'Sí: el primero escoge entre 5 papeles y él recibe <b>el que queda</b>', tO[0], tO[1]], ['B', 'Sí: alguno de los <b>4 anteriores</b> puede sacar el marcado', tO[1], tO[2]], ['C', 'No: el marcado puede salir en cualquier turno con probabilidad <b>1/5</b>', tO[2], tO[3]], ['D', 'No: al quedar un solo papel tiene <b>asegurado</b> el cupo', tO[3], tP0]], tP0, { y: 456, hh: 112, z: 35 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* paso 1: el marcado puede estar en cualquiera de las cinco manos */
tira('PASO 1 · cinco papeles <b>sin abrir</b>', 126, 52, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 215, 640), Pp = [0, 1, 2, 3, 4].map(i => papel(v, 140 + i * 190, 170, 1)), T = [0, 1, 2, 3, 4].map(i => num1(v, 140 + i * 190, 270, ['Valery', 'Juan P.', 'Sofía', 'Mateo', 'Camilo'][i], 32, i === 4 ? ROJ : INK)), sp = s('rect', { x: 0, y: 112, width: 140, height: 116, rx: 14, fill: 'none', stroke: ORO, 'stroke-width': 8, opacity: 0 }, v);
  const F1 = fila(v, 520, 470, 90, [{ t: 'P', c: INK }, '=', ['1', '5']], { c: AZU }), q = num1(v, 520, 590, 'en cualquiera de las 5 manos', 38, INK);
  CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; Pp.forEach((g, i) => esc(g, rs(t, tIma + .2 + i * .1))); T.forEach((g, i) => esc(g, rs(t, tIma + .5 + i * .1))); const on = t > tMar && t < t15 + .4; if (on) { const i = Math.floor((t - tMar) * 3) % 5; sp.setAttribute('x', 140 + i * 190 - 70); } op(sp, on ? 1 : 0); F1.forEach(g => esc(g, rs(t, t15 - .1))); esc(q, rs(t, tMar + .3)); }); }
/* paso 2: para que le llegue el marcado, los cuatro anteriores sacan papel en blanco */
tira('PASO 2 · el turno de <b>Camilo</b>', 126, 52, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, .002, 215, 700), Pp = [0, 1, 2, 3].map(i => papel(v, 190 + i * 170, 140, .8)), F1 = fila(v, 520, 330, 76, [['4', '5'], '·', ['3', '4'], '·', ['2', '3'], '·', ['1', '2']], { c: INK }), F2 = fila(v, 520, 540, 92, ['=', ['1', '5']], { c: AZU }), L = num1(v, 520, 230, 'en blanco · en blanco · en blanco · en blanco', 30, '#4a5a68');
  const cortes = [[0, 'a'], [2, 'b'], [2, 'a'], [4, 'b'], [4, 'a'], [6, 'b']].map(([i, ab]) => { const l = s('line', { x1: 0, y1: 0, x2: 0, y2: 0, stroke: ROJ, 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0 }, v); return { l, i, ab }; });
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; Pp.forEach((g, i) => esc(g, rs(t, tPar + .3 + i * .25))); esc(L, rs(t, palabra('blanco', tPar))); F1.forEach((g, i) => tenue(g, t, tFr[Math.min(3, Math.floor(i / 2))] - .08, .1));
    cortes.forEach(({ l, i, ab }, j) => { const g = F1[i], [x, y] = g._p, z = 76 * .82, yy = ab === 'a' ? y - z * .5 : y + z * .55; l.setAttribute('x1', x - 26); l.setAttribute('x2', x + 26); l.setAttribute('y1', yy + 22); l.setAttribute('y2', yy - 22); op(l, U(tDa5 - .6 + (j >> 1) * .15, tDa5 - .4 + (j >> 1) * .15, t)); }); F2.forEach(g => esc(g, rs(t, tDa5))); }); }
/* paso 3: comparamos */
tira('PASO 3 · comparamos', 126, 56, 'gold', tS3, tMu2 - .06);
{ const v = carta(tS3 + .06, tMu2 - .06, -.002, 215, 560), A = fila(v, 260, 220, 70, [{ t: 'primero', c: INK }]), A2 = fila(v, 260, 360, 92, [['1', '5']], { c: AZU }), B2 = fila(v, 780, 220, 70, [{ t: 'Camilo', c: ROJ }]), B3 = fila(v, 780, 360, 92, [['1', '5']], { c: AZU }), eq = num1(v, 520, 360, '=', 110, VER), q = caja(v, 520, 490, 460, 80, 'misma probabilidad', 42, VER);
  CUSTOM.push(t => { if (!DIn(t, tS3, tMu2)) return; A.forEach(g => esc(g, rs(t, tS3 + .3))); B2.forEach(g => esc(g, rs(t, tS3 + .5))); A2.forEach(g => esc(g, rs(t, tPri + .3))); B3.forEach(g => esc(g, rs(t, palabra('camilo', tPri) - .05))); esc(eq, rs(t, tTam)); esc(q, rs(t, tTam + .4)); }); }
/* turno de la película (el muelle: 20 % para cada uno): arriba queda despejado */
tira('En el muelle', 130, 64, 'gold', tMu2, tPer - .06);
/* humor: la empanada por el primer turno; la profe dice que no */
tira('Camilo no se convence', 130, 56, 'azul', tPer, tAbr - .1);
{ const v = carta(tPer + .06, tAbr - .1, .002, 225, 560), em = grupo(v, 260, 230); esc(em, 1); s('path', { d: 'M-110 40 A110 110 0 0 1 110 40 Z', fill: '#e8a030', stroke: INK, 'stroke-width': 6 }, em); for (let i = 0; i < 9; i++) s('circle', { cx: -96 + i * 24, cy: 40, r: 9, fill: '#c88020', stroke: INK, 'stroke-width': 3 }, em);
  const sw = s('path', { d: 'M400 180 H620 M590 156 L622 180 L590 204 M620 280 H400 M430 256 L398 280 L430 304', fill: 'none', stroke: INK, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, v), t1 = caja(v, 800, 230, 260, 100, '1.º turno', 50, AZU), X = equis(v, 520, 230, 140, 26, ROJ), q = caja(v, 520, 450, 380, 84, 'la profe: no', 46, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tPer, tAbr)) return; esc(em, rs(t, tEmp + .1)); op(sw, U(tEmpW + .2, tEmpW + .6, t)); esc(t1, rs(t, palabra('primer', tEmp))); esc(X, rs(t, tNo + .1)); esc(q, rs(t, tNo + .3)); }); }
/* se abren los papeles: pura suerte, 1 entre 5 */
tira('Pura suerte', 130, 64, 'gold', tAbr, tVal - .1);
{ const v = carta(tAbr + .06, tVal - .1, -.002, 215, 640), Bb = barras(v, 115, 470, 150, 300), q = caja(v, 520, 580, 520, 80, '1 entre 5 = 20 %', 44, AZU);
  CUSTOM.push(t => { if (!DIn(t, tAbr, tVal)) return; Bb.forEach((b, i) => { b.h(U(tAbr + .3 + i * .15, tAbr + .8 + i * .15, t)); esc(b.L, rs(t, tAbr + .8 + i * .15)); esc(b.T, rs(t, tAbr + .4)); b.r.setAttribute('opacity', i === 4 && t > tViaja ? 1 : t > tViaja ? .45 : 1); }); esc(q, rs(t, t1de5 - .1)); }); }
tira('Ahora Valery quiere la empanada', 130, 46, 'azul', tVal, tResp - .1);
{ const v = carta(tVal + .06, tResp - .1, .002, 225, 400), em = grupo(v, 520, 190); esc(em, 1); s('path', { d: 'M-110 40 A110 110 0 0 1 110 40 Z', fill: '#e8a030', stroke: INK, 'stroke-width': 6 }, em); for (let i = 0; i < 9; i++) s('circle', { cx: -96 + i * 24, cy: 40, r: 9, fill: '#c88020', stroke: INK, 'stroke-width': 3 }, em);
  CUSTOM.push(t => { if (!DIn(t, tVal, tResp)) return; esc(em, rs(t, tVal + .2) * (1 + .05 * Math.sin(t * 8)), 8 * Math.sin(t * 5)); }); }

/* respuesta y descartes */
respZ([['A', 'escoge el 1.º'], ['B', 'sale antes'], ['C', '1/5 cada turno'], ['D', 'cupo seguro']], 'C', 114, 40, tResp, { C: tResp + .3, A: tDa, B: tDb, D: tDd }, fin);
razones(Z, [['C · el marcado sale en cualquier turno con <b>1/5</b> ✔', tResp + .3, tDa - .08, 'gold'], ['A · el primero escoge <b>a ciegas</b>: papeles iguales', tDa, tDb - .1, 'red'], ['B · puede salir antes, pero también <b>llegar intacto</b> al final', tDb, tDd - .1, 'red'], ['D · el último gana solo en <b>1 de cada 5</b> sorteos', tDd, fin, 'red']], 206, 40);
{ const v = carta(tResp + .12, fin, .002, 296, 560), Bb = barras(v, 115, 400, 150, 230), Pp = [0, 1, 2, 3, 4].map(i => papel(v, 140 + i * 190, 200, 1)), Qs = Pp.map((g, i) => num1(v, 140 + i * 190, 310, '?', 54, AZU)), F1 = fila(v, 520, 200, 66, [['4', '5'], '·', ['3', '4'], '·', ['2', '3'], '·', ['1', '2'], '=', ['1', '5']], { c: INK }), L1 = num1(v, 520, 380, 'llega intacto al 5.º', 44, VER);
  const FD = fila(v, 520, 220, 84, [{ t: 'P(último)', c: INK }, '=', ['1', '5']], { c: AZU }), XD = caja(v, 520, 400, 420, 80, 'no es seguro (≠ 1)', 42, ROJ);
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDa - .08 ? 0 : t < tDb - .1 ? 1 : t < tDd - .1 ? 2 : 3;
    Bb.forEach((b, i) => { const on = d === 0; esc(b.g, on ? 1 : 0); b.h(on ? U(tResp + .4 + i * .12, tResp + .9 + i * .12, t) : 0); esc(b.L, on ? rs(t, tResp + .9 + i * .12) : 0); esc(b.T, on ? 1 : 0); });
    Pp.forEach((g, i) => esc(g, d === 1 ? rs(t, tDa + .3 + i * .1) : 0)); Qs.forEach((g, i) => esc(g, d === 1 ? rs(t, palabra('ciegas', tDa) + i * .08) : 0));
    F1.forEach((g, i) => d === 2 ? tenue(g, t, tDb + .4 + i * .1, .05) : esc(g, 0)); esc(L1, d === 2 ? rs(t, palabra('intacto', tDb)) : 0);
    FD.forEach(g => esc(g, d === 3 ? rs(t, tDd + .4) : 0)); esc(XD, d === 3 ? rs(t, palabra('uno', F(47).t0) - .2) : 0); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[tCar, tMue, tDil, tTur, tCam, tO[0], 43.3, tO[2], tO[3], tS1, tS2, tPar, tDa5, tS3, tMu2, tPer, tNo, tAbr, tPura, tVal, tResp, tDb, tDd, tOut].forEach(x => sfx('whoosh', x - .28, .2));
tTk.forEach(x => sfx('pop', x, .4)); tFr.forEach(x => sfx('pop', x, .45));
finish({ EN, tOut, tema: 'Probabilidad de eventos', portada: { bg0: '#0b7c86', bg1: '#f2c230', tema1: 'Probabilidad', tema2: 'de eventos', tema1Size: 84, tema2Size: 80, historieta: 'El último papel', gancho1: '¿El último tiene', gancho2: 'menos suerte?', pregunta: 'RETO 12 · PREGUNTA 06', artY: 690, artH: 560, art: portadaArt, viva: { dir: 'caja', sello: '¡VIAJA!' } } });
