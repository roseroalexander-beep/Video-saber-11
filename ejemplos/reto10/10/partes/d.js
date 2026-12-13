/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const op = (e, k) => e.setAttribute('opacity', cl(k).toFixed(3));
const lin = (v, x1, y1, x2, y2, c, w = 4, o = {}) => s('line', Object.assign({ x1, y1, x2, y2, stroke: c, 'stroke-width': w, 'stroke-linecap': 'round' }, o), v);
const cotaG = (v, x1, y1, x2, y2, c) => { const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2, g = grupo(v, cx, cy), q = s('g', { transform: `translate(${-cx} ${-cy})` }, g); cota(q, x1, y1, x2, y2, c); return g; };
const sol = (v, x, y, r, c = ORO) => { const g = grupo(v, x, y); for (let k = 0; k < 10; k++) { const a = k * PI / 5; s('line', { x1: Math.cos(a) * r * 1.35, y1: Math.sin(a) * r * 1.35, x2: Math.cos(a) * r * 1.8, y2: Math.sin(a) * r * 1.8, stroke: c, 'stroke-width': r * .22, 'stroke-linecap': 'round' }, g); } s('circle', { r, fill: c }, g); return g; };
/* la gráfica de L(t) = 12 + 7·sen(2πt/365) en un año: X(t) con t en días, Y(L) con L en horas */
const graf = (v, x0, x1, yb, k) => { const X = t => x0 + (x1 - x0) * t / 365, Y = L => yb - L * k, G = {};
  G.ejes = s('g', {}, v); lin(G.ejes, x0 - 10, yb, x1 + 30, yb, INK, 5); lin(G.ejes, x0, yb + 10, x0, Y(21.5), INK, 5); s('path', { d: `M${x1 + 30} ${yb} l-16 -10 v20 z`, fill: INK }, G.ejes); s('path', { d: `M${x0} ${Y(21.5) - 6} l-10 16 h20 z`, fill: INK }, G.ejes);
  tx(G.ejes, x1 + 6, yb + 42, 't (días)', 28, INK); tx(G.ejes, x0 + 70, Y(21.5) + 4, 'L (horas)', 28, INK, { 'text-anchor': 'start' });
  [[0, '20 mar'], [91.25, '20 jun'], [273.75, '20 dic'], [365, '']].forEach(([t, q]) => { lin(G.ejes, X(t), yb - 8, X(t), yb + 8, INK, 4); if (q) tx(G.ejes, X(t), yb + 42, q, 25, '#5a6a78'); });
  G.cen = lin(v, x0, Y(12), x1, Y(12), TUR, 5, { 'stroke-dasharray': '14 10', opacity: 0 }); G.c12 = num1(v, x0 - 42, Y(12) - 14, '12', 34, TUR);
  G.cur = curva(v, Lf, 0, 365, X, Y, AZU, 9, 120);
  G.max = punt(v, X(91.25), Y(19), 13, ORO); G.min = punt(v, X(273.75), Y(5), 13, NOC); G.m19 = num1(v, x0 - 42, Y(19) - 14, '19', 34, '#b8860b'); G.m5 = num1(v, x0 - 36, Y(5) - 14, '5', 34, NOC);
  G.g19 = lin(v, x0, Y(19), X(91.25), Y(19), '#b8860b', 3, { 'stroke-dasharray': '6 8', opacity: 0 }); G.g5 = lin(v, x0, Y(5), X(273.75), Y(5), NOC, 3, { 'stroke-dasharray': '6 8', opacity: 0 });
  G.X = X; G.Y = Y; return G; };

/* gancho: el 7 de la fórmula no es la diferencia entre el día más largo y el más corto */
tira('El error típico', 146, 66, 'red', 0.06, tCtx - .12);
{ const v = carta(.1, tCtx - .12, .003, 246, 520), F = fila(v, 520, 140, 66, ['L(t) = 12 +', { t: '7', caja: ROJ }, '· sen(', ['2πt', '365'], ')']), k1 = num1(v, 500, 310, 'el 7 no es la diferencia entre', 48, ROJ), k2 = num1(v, 500, 380, 'el día más largo y el más corto', 48, ROJ), X = equis(v, 960, 345, 28, 11), S = sol(v, 930, 70, 30);
  CUSTOM.push(t => { if (!DIn(t, 0, tCtx)) return; F.forEach((g, i) => esc(g, rs(t, 3.6 + i * .1))); esc(k1, rs(t, 5.3)); esc(k2, rs(t, 5.6)); esc(X, rs(t, 6.6)); esc(S, rs(t, 5.0)); }); }
tira('Islas Feroe · junio · <b>atardecer</b>', 136, 62, 'gold', tCtx, tMay - .12);
/* latitud: Bucaramanga casi en el ecuador; Feroe muy al norte */
tira('¿Por qué no anochece?', 136, 58, 'azul', tMay, tAqui - .12);
{ const v = carta(tCtx + .1, tAqui - .12, -.002, 222, 620), y = g => 560 - g * 5.4, AX = lin(v, 300, y(0), 300, y(90), INK, 6), P = s('g', {}, v);
  [[0, 'ecuador · 0°'], [90, 'polo norte · 90°']].forEach(([g, q]) => { lin(P, 280, y(g), 320, y(g), INK, 5); tx(P, 268, y(g) + 10, q, 28, '#5a6a78', { 'text-anchor': 'end' }); });
  const B0 = punt(v, 300, y(7), 16, VER), b1 = num1(v, 340, y(7) - 72, 'Bucaramanga · 7° N', 42, VER), b2 = num1(v, 340, y(7) - 24, 'casi 12 h de luz todo el año', 32, INK), F0 = punt(v, 300, y(62), 18, COR), f1 = num1(v, 340, y(62) - 52, 'Islas Feroe · 62° N', 44, COR), f2 = num1(v, 340, y(62) + 4, 'el día cambia mucho en el año', 32, INK);
  [b1, b2, f1, f2].forEach(g => g._t.setAttribute('text-anchor', 'start'));
  CUSTOM.push(t => { if (!DIn(t, tCtx, tAqui)) return; op(AX, U(tCtx + .2, tCtx + .6, t)); op(P, U(tCtx + .2, tCtx + .6, t)); esc(F0, rs(t, tFer + .2)); esc(f1, rs(t, tFer + .3)); esc(B0, rs(t, tBuc)); esc(b1, rs(t, tBuc + .1)); esc(b2, rs(t, 17.0)); esc(f2, rs(t, 19.4)); }); }
/* la función de las horas de luz */
tira('Horas de luz de cada día', 136, 60, 'azul', tAqui, tQui - .12);
{ const v = carta(tAqui + .05, tQui - .12, .002, 222, 560), F = fila(v, 520, 200, 70, ['L(t) =', '12', '+', '7', '· sen(', ['2πt', '365'], ')']), T0 = [tL, t12, 25.1, t7, tSen, tArg, 28.1],
    l1 = num1(v, 520, 70, 'L = horas de luz del día', 40, INK), S = sol(v, 140, 62, 22), l2 = num1(v, 520, 400, 't = días desde el 20 de marzo', 40, TUR), CA = s('rect', { x: 250, y: 455, width: 540, height: 8, rx: 4, fill: TUR, opacity: 0 }, v);
  CUSTOM.push(t => { if (!DIn(t, tAqui, tQui)) return; esc(l1, rs(t, tHor + .2)); esc(S, rs(t, tHor + .3)); F.forEach((g, i) => esc(g, rs(t, T0[i]))); esc(l2, rs(t, tDonde + .2)); op(CA, U(tMar, tMar + .5, t)); }); }
/* junio contra diciembre: ¿cuánto cambia el día? */
tira('¿Cuánto cambia el día?', 136, 62, 'red', tQui, tPre - .12);
{ const v = carta(tQui + .05, tPre - .12, -.002, 222, 540), hoja = (x, mes, col) => { const g = grupo(v, x, 260), q = s('g', { transform: `translate(${-x} -260)` }, g); s('rect', { x: x - 170, y: 70, width: 340, height: 380, rx: 22, fill: '#fffaf0', stroke: INK, 'stroke-width': 6 }, q); s('rect', { x: x - 170, y: 70, width: 340, height: 86, rx: 22, fill: col }, q); s('rect', { x: x - 170, y: 130, width: 340, height: 26, fill: col }, q); tx(q, x, 128, mes, 44, '#fff'); return g; },
    J = hoja(270, 'JUNIO', ORO), D = hoja(770, 'DICIEMBRE', NOC), sJ = sol(v, 270, 320, 62), sD = sol(v, 770, 360, 24, '#e8b860'), Q = num1(v, 520, 300, '?', 110, ROJ), ar = s('path', { d: 'M430 300 h180 M590 280 l22 20 l-22 20', stroke: ROJ, 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round', opacity: 0 }, v);
  CUSTOM.push(t => { if (!DIn(t, tQui, tPre)) return; esc(J, rs(t, tQui + .3)); esc(sJ, rs(t, tQui + .6)); esc(D, rs(t, tDic)); esc(sD, rs(t, tDic + .3)); op(ar, U(tCam, tCam + .4, t)); esc(Q, rs(t, tCam + .3)); }); }
/* la pregunta y las cuatro opciones */
tira('¿Cuántas horas de luz más tiene', 128, 52, 'azul', tPre, tP0 - .08); tira('el día más largo que el más corto?', 198, 52, 'azul', tPre + .15, tP0 - .08);
tira('L(t) = 12 + 7·sen(2πt/365)', 290, 48, 'gold', tPre + .4, tP0 - .08);
op4([['A', '7 h'], ['B', '12 h'], ['C', '14 h'], ['D', '19 h']], tO, tP0, { y: 380, gap: 196, hh: 168, z: 80 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* paso 1: el seno siempre está entre −1 y 1 */
tira('PASO 1 · el seno está entre <b>−1</b> y <b>1</b>', 130, 52, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 215, 560), Y = q => 230 - q * 130, X = x => 120 + x * 820, L1 = lin(v, 100, Y(1), 980, Y(1), ORO, 5, { 'stroke-dasharray': '14 10' }), L2 = lin(v, 100, Y(-1), 980, Y(-1), NOC, 5, { 'stroke-dasharray': '14 10' }), a1 = num1(v, 60, Y(1) - 14, '1', 40, '#b8860b'), a2 = num1(v, 56, Y(-1) - 14, '−1', 40, NOC),
    C = curva(v, x => Math.sin(2 * PI * x), 0, 1, X, Y, AZU, 9, 100), F = fila(v, 520, 480, 52, ['−1 ≤', 'sen(…)', '≤ 1']);
  CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; op(L1, U(tS1 + .2, tS1 + .6, t)); op(L2, U(tS1 + .2, tS1 + .6, t)); esc(a1, rs(t, tEnt + .3)); esc(a2, rs(t, tEnt)); traza(C, U(48.3, 49.8, t)); F.forEach((g, i) => esc(g, rs(t, tEnt + i * .25))); }); }
/* paso 2: el máximo y el mínimo en la gráfica de un año */
tira('PASO 2 · el día más largo y el más corto', 130, 50, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, .002, 215, 640), G = graf(v, 130, 920, 420, 17), r1 = fila(v, 520, 515, 44, ['sen = 1:', '12 + 7 =', { t: '19 h', caja: '#d99a14' }]), r2 = fila(v, 520, 590, 44, ['sen = −1:', '12 − 7 =', { t: '5 h', caja: NOC }]);
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; op(G.ejes, U(tS2, tS2 + .4, t)); traza(G.cur, U(51.2, 52.8, t)); op(G.cen, U(51.6, 52.0, t)); esc(G.c12, rs(t, 51.8)); esc(G.max, rs(t, tVale1)); op(G.g19, U(54.4, 54.8, t)); esc(G.m19, rs(t, t19)); r1.forEach((g, i) => esc(g, rs(t, 53.92 + i * .3)));
    esc(G.min, rs(t, tVm1)); op(G.g5, U(60.2, 60.6, t)); esc(G.m5, rs(t, t5)); r2.forEach((g, i) => esc(g, rs(t, 58.98 + i * .5))); }); }
/* paso 3: restamos */
tira('PASO 3 · restamos', 130, 60, 'gold', tS3, TUR0 - .3);
{ const v = carta(tS3 + .06, TUR0 - .3, -.002, 215, 560), bar = (y, L, c, txt) => { const g = grupo(v, 140, y), q = s('g', { transform: `translate(-140 ${-y})` }, g); s('rect', { x: 140, y: y - 34, width: L * 40, height: 68, rx: 14, fill: c }, q); tx(q, 140 + L * 40 + 70, y + 14, txt, 40, c); return g; },
    B1 = bar(120, 19, '#d99a14', '19 h'), B2 = bar(230, 5, NOC, '5 h'), D = s('rect', { x: 340, y: 196, width: 560, height: 68, rx: 14, fill: 'none', stroke: COR, 'stroke-width': 6, 'stroke-dasharray': '16 10', opacity: 0 }, v), F = fila(v, 520, 410, 70, ['19 − 5 =', { t: '14 h', caja: COR }]);
  CUSTOM.push(t => { if (!DIn(t, tS3, TUR0)) return; esc(B1, rs(t, 63.36)); esc(B2, rs(t, 64.11)); op(D, U(64.6, 65.0, t)); F.forEach((g, i) => esc(g, rs(t, 63.5 + i * 1.2))); }); }
/* turno de la película: arriba queda despejado */
tira('En la granja', 130, 64, 'gold', TUR0, TUR1 - .3);
/* 14 = 2 × 7: el doble de la amplitud; y la nota de Mayra */
tira('Diferencia = <b>2 × amplitud</b>', 130, 56, 'gold', TUR1, tPero - .1);
tira('La nota de <b>Mayra</b>', 130, 60, 'red', tPero, tPlan - .1);
{ const v = carta(TUR1 + .05, tPlan - .1, .002, 215, 640), G = graf(v, 160, 760, 420, 17), x = G.X(91.25),
    b1 = cotaG(v, 800, G.Y(12), 800, G.Y(19), '#b8860b'), b2 = cotaG(v, 860, G.Y(5), 860, G.Y(12), NOC), q1 = num1(v, 880, (G.Y(12) + G.Y(19)) / 2 - 18, '7', 46, '#b8860b'), q2 = num1(v, 920, (G.Y(5) + G.Y(12)) / 2 - 18, '7', 46, NOC), am = num1(v, 940, G.Y(19) - 40, 'amplitud', 28, '#b8860b'),
    F = fila(v, 520, 520, 52, ['14 =', '2 × 7']), N = grupo(v, 520, 595), Nq = s('g', { transform: 'translate(-520 -595)' }, N);
  s('rect', { x: 170, y: 556, width: 700, height: 76, rx: 10, fill: '#fff6c8', stroke: '#e0c860', 'stroke-width': 3 }, Nq); tx(Nq, 520, 608, '«el día solo cambia 7 h»', 46, '#2a3440', { 'font-style': 'italic', 'font-family': 'Georgia, serif', 'font-weight': 400 }); const X = equis(v, 900, 594, 26, 10);
  CUSTOM.push(t => { if (!DIn(t, TUR1, tPlan)) return; const k = 1 - U(tPero - .2, tPero + .2, t); [G.ejes].forEach(g => op(g, 1)); traza(G.cur, 1); op(G.cen, 1); esc(G.c12, 1); esc(G.max, 1); esc(G.min, 1); esc(G.m19, 1); esc(G.m5, 1); op(G.g19, 1); op(G.g5, 1);
    esc(b1, rs(t, TUR1 + .1)); esc(q1, rs(t, tAmp - .2)); esc(am, rs(t, tAmp)); esc(b2, rs(t, TUR1 + .3)); esc(q2, rs(t, tAmp)); F.forEach((g, i) => esc(g, rs(t, tDob - .1 + i * .3) * (t < tNota - .3 ? 1 : 1))); esc(N, rs(t, tNota)); esc(X, rs(t, t7b + .3)); void k; }); }
/* su plan para diciembre: un día de 24 h con 5 h de luz y una caminata de 8 h; y hoy, en junio, 19 h de luz */
tira('Su plan para <b>diciembre</b>', 130, 60, 'red', tPlan, tResp - .1);
{ const v = carta(tPlan + .05, tResp - .1, -.002, 215, 640), X = hr => 120 + hr * 33.3, dia = (y, a, b, eti, col) => { const g = grupo(v, 520, y), q = s('g', { transform: `translate(-520 ${-y})` }, g); s('rect', { x: X(0), y: y - 30, width: X(24) - X(0), height: 60, rx: 12, fill: NOC }, q); s('rect', { x: X(a), y: y - 30, width: X(b) - X(a), height: 60, fill: col }, q); tx(q, X(0) - 6, y - 48, eti, 38, INK, { 'text-anchor': 'start' }); return g; },
    tic = s('g', {}, v); [0, 6, 12, 18, 24].forEach(hr => { tx(tic, X(hr), 600, hr + ' h', 26, '#5a6a78'); lin(tic, X(hr), 560, X(hr), 574, '#5a6a78', 3); });
  const D = dia(150, 10, 15, 'diciembre · luz: 5 h', ORO), C = grupo(v, 520, 250), Cq = s('g', { transform: 'translate(-520 -250)' }, C); s('rect', { x: X(10), y: 228, width: X(18) - X(10), height: 44, rx: 22, fill: 'none', stroke: VER, 'stroke-width': 7 }, Cq); tx(Cq, (X(10) + X(18)) / 2, 264, 'caminata: 8 h', 32, VER);
  const OS = grupo(v, (X(15) + X(18)) / 2, 330), OSq = s('g', { transform: `translate(${-(X(15) + X(18)) / 2} -330)` }, OS); s('rect', { x: X(15), y: 225, width: X(18) - X(15), height: 50, rx: 10, fill: 'rgba(200,16,46,.28)' }, OSq); tx(OSq, (X(15) + X(18)) / 2, 330, 'a oscuras', 36, ROJ);
  const J = dia(470, 4, 23, 'hoy, en junio · luz: 19 h', ORO);
  CUSTOM.push(t => { if (!DIn(t, tPlan, tResp)) return; op(tic, U(tPlan, tPlan + .4, t)); esc(D, rs(t, 78.9)); esc(C, rs(t, t8)); esc(OS, rs(t, tOsc)); esc(J, rs(t, tAhora + .3)); }); }

/* respuesta y descartes */
respZ([['A', '7 h'], ['B', '12 h'], ['C', '14 h'], ['D', '19 h']], 'C', 114, 36, tResp, { A: tDa, B: tDb, C: tResp + .5, D: tDd }, fin);
razones(Z, [['C · 19 − 5 = 14 h ✔', tResp + .5, tDa - .08, 'gold'], ['A · 7 es la amplitud: del centro al máximo', tDa, tDb - .1, 'red'], ['B · 12 es el centro de la gráfica', tDb, tDd - .1, 'red'], ['D · 19 es el día más largo: falta restar el más corto', tDd, fin, 'red']], 206, 40);
{ const v = carta(tResp + .12, fin, .002, 296, 560), G = graf(v, 160, 760, 440, 17), xR = 840,
    bC = cotaG(v, xR, G.Y(5), xR, G.Y(19), COR), qC = num1(v, 930, G.Y(12) - 18, '14', 50, COR), bA = cotaG(v, xR, G.Y(12), xR, G.Y(19), ROJ), qA = num1(v, 920, (G.Y(12) + G.Y(19)) / 2 - 18, '7', 50, ROJ), ok = chulo(v, 960, 90, 26, VER, 11), mk = [0, 1, 2].map(() => equis(v, 960, 90, 24, 10));
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDa - .08 ? 0 : t < tDb - .1 ? 1 : t < tDd - .1 ? 2 : 3; op(G.ejes, 1); traza(G.cur, U(tResp + .2, tResp + 1.0, t)); esc(G.max, 1); esc(G.min, 1); esc(G.m19, 1); esc(G.m5, 1); op(G.g19, 1); op(G.g5, 1);
    op(G.cen, d === 2 ? .6 + .4 * Math.sin(t * 6) : .5); esc(G.c12, d === 2 ? rs(t, tDb) * 1.25 : 1);
    esc(bC, d === 0 ? rs(t, 89.4) : 0); esc(qC, d === 0 ? rs(t, t14r) : 0); esc(ok, d === 0 ? rs(t, 90.1) : 0); esc(bA, d === 1 ? rs(t, 91.7) : 0); esc(qA, d === 1 ? rs(t, 92.27) : 0);
    esc(G.m19, d === 3 ? rs(t, 99.3) * 1.3 : 1); mk.forEach((g, j) => esc(g, d === j + 1 ? rs(t, [93.4, 96.5, 100.6][j]) : 0)); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[tCtx, tMay, tAqui, tQui, tPre, tO[0], tS1, tS2, tS3, TUR0, TUR1, tPero, tPlan, tResp, tDa, tDb, tDd, tOut].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Funciones trigonométricas: periodo y amplitud', portada: { bg0: '#1f3340', bg1: '#5a7a3a', tema1: 'Funciones trigonométricas:', tema2: 'periodo y amplitud', tema1Size: 70, tema2Size: 60, historieta: 'La luz de las islas Feroe', gancho1: 'La amplitud', gancho2: 'no es la diferencia', pregunta: 'RETO 10 · PREGUNTA 10', artY: 690, artH: 560, art: portadaArt } });
