/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const vfm = (v, x, y, z = 1, c = INK) => fila(v, x, y, 96 * z, ['d =', ['v²', '20']], { c });
const tri = (v, x, y, c, z = 1) => { const g = grupo(v, x, y); s('path', { d: `M${-26 * z} ${20 * z} L0 ${-26 * z} L${26 * z} ${20 * z} Z`, fill: c }, g); return g; };
const ban = (v, x, y, c = VER, z = 1) => { const g = grupo(v, x, y); s('rect', { x: -4 * z, y: -96 * z, width: 8 * z, height: 96 * z, fill: INK }, g); s('path', { d: `M${4 * z} ${-96 * z} L${58 * z} ${-78 * z} L${4 * z} ${-60 * z} Z`, fill: c }, g); return g; };
const mes = (v, x, y, c = ROJ, z = 1) => { const g = grupo(v, x, y); s('rect', { x: -44 * z, y: -40 * z, width: 88 * z, height: 12 * z, rx: 4, fill: c }, g); for (const d of [-34, 30]) s('rect', { x: d * z, y: -28 * z, width: 6 * z, height: 28 * z, fill: INK }, g); return g; };

/* gancho: el doble de velocidad, ¿el doble de frenado? */
tira('El error típico', 146, 66, 'red', 0.06, tLug - .12);
{ const v = carta(.1, tLug - .12, .003, 246, 640), a = num1(v, 230, 80, 'velocidad', 54, NAo), b = num1(v, 230, 330, 'frenado', 54, VER), V = [caja(v, 520, 90, 150, 100, '40', 70, NAo), caja(v, 820, 90, 150, 100, '80', 70, NAo)], F = [caja(v, 520, 340, 150, 100, '?', 70, VER), caja(v, 820, 340, 150, 100, '?', 70, VER)], x2 = [caja(v, 670, 186, 130, 74, '×2', 52, AZU), caja(v, 670, 436, 160, 74, '×2 ?', 52, ROJ)], fl = [s('path', { d: 'M600 90 H740', stroke: AZU, 'stroke-width': 8, 'marker-end': '' }, v), s('path', { d: 'M600 340 H740', stroke: ROJ, 'stroke-width': 8, 'stroke-dasharray': '16 10' }, v)], c = caja(v, 520, 560, 820, 90, 'doble velocidad ≠ doble frenado', 50, ROJ);
  CUSTOM.push(t => { if (!DIn(t, 0, tLug)) return; esc(a, rs(t, .2)); esc(b, rs(t, .3)); V.forEach((g, i) => esc(g, rs(t, .3 + i * .3))); fl.forEach((g, i) => g.setAttribute('opacity', t > .8 + i * .6 ? 1 : 0)); esc(x2[0], rs(t, 1.0)); F.forEach((g, i) => esc(g, rs(t, 1.6 + i * .2) * (1 + .06 * Math.sin(t * 7 + i)))); esc(x2[1], rs(t, 4.7) * (1 + .05 * Math.sin(t * 8))); esc(c, rs(t, 5.4)); }); }
tira('Sabana de Bogotá', 150, 76, 'gold', tLug, tVic - .12); tira('<b>5:00 p. m.</b> · última prueba', 280, 64, 'azul', tLuz, tVic - .12);

/* la bandera de Victoria: ¿dónde se detiene? */
tira('La bandera de <b>Victoria</b>', 130, 70, 'red', tVic, tMod - .1);
{ const v = carta(tVic + .06, tMod - .1, -.003, 222, 560), y0 = 300, via = s('rect', { x: 40, y: y0 - 6, width: 960, height: 12, rx: 6, fill: '#8c9aa8' }, v), ini = tri(v, 120, y0 + 46, NAR, 1.2), ni = num1(v, 120, y0 + 110, 'frena aquí', 40, NAo), B1 = ban(v, 600, y0 - 8, VER, 1.3), q = num1(v, 680, y0 - 150, '¿dónde?', 60, ROJ), so = grupo(v, 900, 90), sl = s('circle', { r: 42, fill: '#ffb040' }, so), sf = caja(v, 520, 480, 640, 84, 'si falla, no hay entrega', 46, ROJ); void via; void sl;
  CUSTOM.push(t => { if (!DIn(t, tVic, tMod)) return; esc(ini, rs(t, tVic + .2)); esc(ni, rs(t, tVic + .4)); B1.setAttribute('transform', `translate(${400 + 380 * (.5 + .5 * Math.sin((t - tVic) * 1.3))},${y0 - 8}) scale(${rs(t, 15.3)})`); esc(q, rs(t, 15.8) * (1 + .05 * Math.sin(t * 7))); so.setAttribute('transform', `translate(900,${80 + 22 * cl((t - tVic) / 6)}) scale(${rs(t, 11.2 + 2)})`); esc(sf, rs(t, tFal + .1)); }); }

/* el modelo */
tira('El <b>modelo</b>', 130, 66, 'gold', tMod, tPr1 - .1);
{ const v = carta(tMod + .06, tPr1 - .1, .003, 222, 640), F = vfm(v, 520, 230, 1.6), dl = [caja(v, 300, 480, 500, 96, 'v: velocidad', 56, NAo), num1(v, 770, 498, 'km/h', 64, NAo), caja(v, 300, 590, 500, 96, 'd: distancia', 56, VER), num1(v, 770, 608, 'metros', 64, VER)];
  CUSTOM.push(t => { if (!DIn(t, tMod, tPr1)) return; F.forEach((g, i) => esc(g, rs(t, 21.0 + i * .2) * (t > 23.4 && t < 25.2 ? 1.05 + .02 * Math.sin(t * 8) : 1))); dl.forEach((g, i) => esc(g, rs(t, i < 2 ? 21.1 + i * .3 : tVel + .3 + (i - 2) * .3))); }); }
/* dos pruebas */
tira('Dos <b>pruebas</b>', 130, 70, 'gold', tPr1, tPre - .1);
{ const v = carta(tPr1 + .06, tPre - .1, -.002, 222, 600), p = [num1(v, 260, 120, 'prueba 1', 58, NAo), num1(v, 260, 360, 'prueba 2', 58, AZU)], V = [caja(v, 640, 120, 300, 120, 'v = 40', 72, NAo), caja(v, 640, 360, 300, 120, 'v = 80', 72, AZU)], x2 = caja(v, 900, 240, 150, 84, '×2', 58, AZU), f = s('path', { d: 'M820 150 Q900 240 820 330', fill: 'none', stroke: AZU, 'stroke-width': 8 }, v), d = num1(v, 520, 520, 'mismo modelo, mismo freno', 44, INK);
  CUSTOM.push(t => { if (!DIn(t, tPr1, tPre)) return; esc(p[0], rs(t, tPr1 + .1)); esc(V[0], rs(t, 29.6)); esc(p[1], rs(t, tPr2 + .1)); esc(V[1], rs(t, 32.4)); f.setAttribute('opacity', t > 32.6 ? 1 : 0); esc(x2, rs(t, 32.7)); esc(d, rs(t, 31.0)); }); }

/* la pregunta y las opciones */
tira('¿Cuántos metros <b>más</b>?', 118, 64, 'azul', tPre, tP0 - .08);
{ const v = carta(tPre + .05, tP0 - .06, .002, 212, 300), F = fila(v, 520, 150, 92, ['d(80)', '−', 'd(40)', '=', { t: '?', caja: ROJ }]);
  CUSTOM.push(t => { if (!DIn(t, tPre, tP0)) return; F.forEach((g, i) => esc(g, rs(t, [34.0, 34.6, 35.9, 36.5, 36.9][i]))); }); }
op4([['A', '80 m'], ['B', '160 m'], ['C', '240 m'], ['D', '320 m']], tO, tP0, { y: 548, gap: 182, z: 70 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);

/* pasos: la cuenta arriba y las barras del frenado abajo */
const PS = [[tS1, tS2, 'PASO 1 · v = <b>40</b>', ['d(40) =', ['40²', '20']], ['=', ['1.600', '20'], '=', { t: '80 m', caja: NAR }], [46.92, 47.97, 49.45]], [tS2, tS3, 'PASO 2 · v = <b>80</b>', ['d(80) =', ['80²', '20']], ['=', ['6.400', '20'], '=', { t: '320 m', caja: AZU }], [52.35, 53.39, 54.99]], [tS3, tTur - .1, 'PASO 3 · <b>restamos</b>', ['d(80) − d(40)'], ['=', '320', '−', '80', '=', { t: '240 m', caja: VER }], [58.15, 59.96, 61.55]]];
PS.forEach(([a, b, ti, P1, P2, T], k) => { tira(ti, 126, 62, 'gold', a, b - .06); const v = carta(a + .06, b - .06, k % 2 ? .002 : -.002, 212, 380), P = fila(v, 520, 120, 86, P1), Q = fila(v, 520, 290, 80, P2);
  CUSTOM.push(t => { if (!DIn(t, a, b)) return; P.forEach(g => tenue(g, t, T[0])); Q.forEach((g, i) => tenue(g, t, k < 2 ? (i < 2 ? T[1] : T[2]) : [59.96, 59.96, 60.6, 60.87, 61.3, 61.55][i])); }); });
{ const v = carta(tS1 + .06, tTur - .12, .003, 612, 324), k = 2.6, x0 = 90, b1 = s('rect', { x: x0, y: 70, width: 0, height: 56, rx: 14, fill: NAR }, v), b2 = s('rect', { x: x0, y: 170, width: 0, height: 56, rx: 14, fill: AZU }, v), n1 = num1(v, x0 + 80 * k + 90, 100, '80 m', 50, NAo), n2 = num1(v, x0 + 320 * k - 70, 140, '', 0, AZU), l1 = num1(v, 50, 100, '40', 40, NAo), l2 = num1(v, 50, 200, '80', 40, AZU), df = s('rect', { x: x0 + 80 * k, y: 166, width: 240 * k, height: 64, rx: 14, fill: 'none', stroke: VER, 'stroke-width': 8, 'stroke-dasharray': '18 10' }, v), nd = caja(v, x0 + 200 * k, 280, 200, 70, '240 m', 48, VER), tg = num1(v, x0 + 320 * k - 60, 200, '320 m', 46, '#fff'); void n2;
  CUSTOM.push(t => { if (!DIn(t, tS1, tTur)) return; b1.setAttribute('width', 80 * k * cl((t - 49.45) / .5)); esc(n1, rs(t, 49.8)); esc(l1, rs(t, tS1 + .2)); esc(l2, rs(t, tS2 + .2)); b2.setAttribute('width', 320 * k * cl((t - 54.99) / 1.0)); esc(tg, rs(t, 55.9)); df.setAttribute('opacity', t > 61.0 ? 1 : 0); esc(nd, rs(t, 61.55)); }); }
/* tTur–tTur1 · turno de la película: arriba queda despejado */

/* la cuenta de Tobías */
tira('LA CUENTA DE TOBÍAS', 130, 74, 'red', tTob, tSeg - .06);
{ const v = carta(tTob + .06, tSeg - .06, .003, 222, 520), a = num1(v, 520, 100, 'el doble de 80', 60, INK), F = fila(v, 520, 300, 100, ['2', '×', '80', '=', { t: '160 m', caja: ROJ }]);
  CUSTOM.push(t => { if (!DIn(t, tTob, tSeg)) return; esc(a, rs(t, 72.4)); F.forEach((g, i) => esc(g, rs(t, [72.5, 72.6, 72.75, 73.1, 73.6][i]) * (i === 4 && t > 74 ? 1 + .04 * Math.sin(t * 8) : 1))); }); }
/* la mesa y la bandera sobre la vía */
tira('La mesa: <b>160 m</b>', 126, 70, 'red', tSeg, tApa - .06); tira('El tren <b>no para</b>', 126, 70, 'red', tApa, tDet - .06); tira('<b>320 − 160</b>', 126, 72, 'gold', tDet, tQui - .06); tira('El doble de velocidad: <b>×4</b>', 126, 64, 'gold', tQui, tResp - .1);
{ const v = carta(tSeg + .06, tResp - .1, -.002, 222, 710), X = m => 110 + m * 2.6, y0 = 330, via = s('rect', { x: 50, y: y0 - 6, width: 960, height: 12, rx: 6, fill: '#8c9aa8' }, v), dur = [...Array(25)].map((_, i) => s('rect', { x: 60 + i * 39.5, y: y0 - 14, width: 8, height: 28, fill: '#8a7a68' }, v)), ini = tri(v, X(0), y0 + 46, NAR, 1.1), ni = num1(v, X(0) + 10, y0 + 100, 'frena', 38, NAo), M = mes(v, X(160), y0 - 14, ROJ, 1.3), nm = num1(v, X(160), y0 - 100, '160 m · Tobías', 40, ROJ), Bn = ban(v, X(320), y0 - 8, VER, 1.2), nb = num1(v, X(320) - 120, y0 - 150, '320 m · Victoria', 40, VER), tr = grupo(v, X(0), y0 - 30), trr = s('rect', { x: -60, y: -26, width: 60, height: 36, rx: 12, fill: ROJ }, tr), b1 = s('rect', { x: X(0), y: y0 + 150, width: 0, height: 40, rx: 12, fill: ROJ }, v), b2 = s('rect', { x: X(0), y: y0 + 210, width: 0, height: 40, rx: 12, fill: VER }, v), l1 = num1(v, X(80), y0 + 172, 'Tobías: 2 × 80', 34, '#fff'), l2 = num1(v, X(160), y0 + 232, 'modelo: 80² ÷ 20', 34, '#fff'), cot = cota(v, X(160), y0 + 300, X(320), y0 + 300, AZU), nc = caja(v, X(240), y0 + 352, 220, 72, '160 m', 50, AZU), q4 = fila(v, 520, y0 + 352, 60, ['v ×2', '→', 'd ×4'], { c: INK });
  void via; void dur; void trr; cot.setAttribute('opacity', 0);
  CUSTOM.push(t => { if (!DIn(t, tSeg, tResp)) return; esc(ini, rs(t, tSeg + .2)); esc(ni, rs(t, tSeg + .3)); esc(M, rs(t, tMesa + .1)); esc(nm, rs(t, tMesa + .3)); esc(Bn, rs(t, tSeg + .5)); esc(nb, rs(t, tSeg + .7)); const xn = cl(((window.xN3 ? window.xN3(mtime(t)) : 200) - 200) / D2, -.15, 1); tr.setAttribute('transform', `translate(${X(xn * 320)},${y0 - 30}) scale(${t > tApa ? 1 : 0})`); b1.setAttribute('width', 160 * 2.6 * cl((t - 76.5) / .8)); esc(l1, rs(t, 77.2)); b2.setAttribute('width', 320 * 2.6 * cl((t - 81.9) / 1.5)); esc(l2, rs(t, 83.4)); cot.setAttribute('opacity', t > tDet + .4 && t < tQui - .1 ? 1 : 0); esc(nc, rs(t > tQui - .1 ? -9 : t, tDet + .8) * (t < tQui - .1 ? 1 : 0)); q4.forEach((g, i) => esc(g, rs(t, tQui + .2 + i * .2))); }); }

/* respuesta y descartes */
respZ([['A', '80 m'], ['B', '160 m'], ['C', '240 m'], ['D', '320 m']], 'C', 114, 44, tResp, { C: tV - .3, A: tDa, B: tDb, D: tDc }, fin);
razones(Z, [['C · <b>320 − 80 = 240</b> ✔', tV - .3, tDa - .08, 'gold'], ['A · resta <b>antes de elevar</b>', tDa, tDb - .1, 'red'], ['B · solo <b>duplica</b> la distancia', tDb, tDc - .1, 'red'], ['D · es <b>todo</b> el frenado', tDc, fin, 'red']], 206, 54);
{ const v = carta(tResp + .12, fin, .002, 296, 638), C = [fila(v, 520, 150, 80, ['d(80) − d(40)']), fila(v, 520, 330, 80, ['320', '−', '80', '=', { t: '240 m', caja: VER }])], A = [fila(v, 520, 150, 70, ['(80 − 40)² ÷ 20']), fila(v, 520, 330, 74, ['=', '1.600 ÷ 20', '=', { t: '80 m', caja: ROJ }]), fila(v, 520, 500, 56, ['(80 − 40)²', '≠', '80² − 40²'], { c: VER })], Bq = [fila(v, 520, 170, 80, ['2', '×', '80', '=', { t: '160 m', caja: ROJ }]), fila(v, 520, 380, 60, ['v ×2', '→', 'd ×4'], { c: VER })], Dq = [fila(v, 520, 150, 74, ['d(80)', '=', { t: '320 m', caja: ROJ }]), fila(v, 520, 340, 56, ['pide los metros', { t: 'de más', caja: VER }])];
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDa - .08 ? 0 : t < tDb - .1 ? 1 : t < tDc - .1 ? 2 : 3; C.forEach((F, j) => F.forEach(g => d === 0 ? tenue(g, t, tV + j * .3, .05) : esc(g, 0))); A.forEach((F, j) => F.forEach(g => d === 1 ? tenue(g, t, [97.8, 98.6, 99.3][j], .05) : esc(g, 0))); Bq.forEach((F, j) => F.forEach(g => d === 2 ? tenue(g, t, [100.4, 101.0][j], .05) : esc(g, 0))); Dq.forEach((F, j) => F.forEach(g => d === 3 ? tenue(g, t, [102.6, 105.2][j], .05) : esc(g, 0))); }); }

/* ---------- sonido ---------- */
[tLug, tLuz, tVic, tMod, tVel, tPr1, tPr2, tPre, tOpc, tS1, tS2, tS3, tTur, tTob, tSeg, tApa, tDet, tQui, tResp, tDa, tDb, tDc, tOut, 110.0, 114.6].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Funciones polinómicas: cuadráticas y cúbicas', portada: { bg0: '#3a3c7c', bg1: '#f09a6a', tema1: 'Funciones polinómicas:', tema2: 'cuadráticas y cúbicas', tema1Size: 84, tema2Size: 80, historieta: 'El doble de velocidad', gancho1: 'Doble velocidad no es', gancho2: 'doble frenado', pregunta: 'RETO 9 · PREGUNTA 03', artY: 690, artH: 560, art: portadaArt } });
