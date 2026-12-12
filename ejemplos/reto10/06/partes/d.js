/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const op = (e, k) => e.setAttribute('opacity', cl(k).toFixed(3));
const iv = s0 => s0.replace(/([0-9])([bc])/g, '$1<i>$2</i>');
/* variables b y c en cursiva dentro del SVG (s() escribe textContent) */
const itz = s0 => s0.replace(/(^|[0-9\s(·])([bc])(?=[\s=+)≥·]|$)/g, '$1<tspan font-style="italic">$2</tspan>'), NI = (v, x, y, q, z, c) => { const g = num1(v, x, y, q, z, c); g._t.innerHTML = itz(q); return g; }, itF = F => F.forEach(g => { const e = g._t || g.querySelector('text'); if (e) e.innerHTML = itz(e.textContent); });
/* tabla de la tejedora en una carta: filas bufanda / chal / total, columnas madejas / horas. Devuelve celdas y bandas para animar */
const tabla = (v, y0, o = {}) => { const X = [200, 560, 840], Y = [y0, y0 + 92, y0 + 184, y0 + 290], T = {}, band = (x, y, w, hh, c) => s('rect', { x, y, width: w, height: hh, rx: 18, fill: c, opacity: 0 }, v);
  T.fila = [band(40, Y[1] - 42, 960, 84, '#f9c9c9'), band(40, Y[2] - 42, 960, 84, '#f9c9c9')]; T.col = [band(X[1] - 120, Y[0] - 40, 240, 380, '#cdebd5'), band(X[2] - 120, Y[0] - 40, 240, 380, '#cfe0f4')];
  s('line', { x1: 50, y1: Y[0] + 44, x2: 990, y2: Y[0] + 44, stroke: INK, 'stroke-width': 3, opacity: .35 }, v); s('line', { x1: 50, y1: Y[3] - 50, x2: 990, y2: Y[3] - 50, stroke: INK, 'stroke-width': 4 }, v); s('line', { x1: 380, y1: Y[0] - 36, x2: 380, y2: Y[3] + 36, stroke: INK, 'stroke-width': 3, opacity: .35 }, v);
  T.h = [num1(v, X[0], Y[0], '', 40, INK), num1(v, X[1], Y[0], 'madejas', 42, VER), num1(v, X[2], Y[0], 'horas', 42, AZU)];
  T.r = [num1(v, X[0], Y[1], 'bufanda', 44, INK), num1(v, X[0], Y[2], 'chal', 44, INK), num1(v, X[0], Y[3], 'total', 44, INK)];
  const V = o.vacio ? [['·', '·'], ['·', '·'], ['·', '·']] : [['2', '3'], ['5', '6'], ['31', '42']]; T.c = V.map((r, i) => r.map((q, j) => num1(v, X[j + 1], Y[i + 1], q, i === 2 ? 64 : 60, i === 2 ? SED : INK))); T.X = X; T.Y = Y; return T; };
const muestra = (T, t, k) => { [...T.h, ...T.r].forEach(g => esc(g, k)); };

/* gancho: fila o columna */
tira('El error típico', 146, 66, 'red', 0.06, tSab - .12);
{ const v = carta(.1, tSab - .12, .003, 246, 640), T = tabla(v, 70, { vacio: true }), q2 = num1(v, 560, 485, 'una fila no es una ecuación', 50, ROJ), x2 = equis(v, 130, 485, 18, 10), q1 = num1(v, 560, 570, 'cada columna sí lo es', 50, VER), c1 = chulo(v, 130, 568, 24, VER, 10);
  CUSTOM.push(t => { if (!DIn(t, 0, tSab)) return; muestra(T, t, 1); T.c.flat().forEach(g => esc(g, 1)); const a = U(4.6, 5.2, t), b = U(5.9, 6.5, t); op(T.fila[0], a * .9); op(T.col[0], b * .9); esc(q2, rs(t, 4.8)); esc(x2, rs(t, 5.0)); esc(q1, rs(t, 6.1)); esc(c1, rs(t, 6.3)); }); }
tira('Timbío, Cauca', 150, 70, 'gold', tSab, tAur - .12); tira('Taller de seda · <b>sábado por la tarde</b>', 280, 52, 'azul', tSab + .3, tAur - .12);
/* lo que sabe doña Aurora: la tabla se llena con la voz */
tira('Lo que sabe doña Aurora', 130, 56, 'azul', tAur, tPre - .1);
{ const v = carta(tAur + .05, tPre - .1, -.002, 225, 700), T = tabla(v, 60), N = num1(v, 520, 450, '¿cuántas prendas salieron?', 44, ROJ), B1 = caja(v, 300, 580, 400, 120, '', 30, '#fde8e8', INK), C1 = caja(v, 760, 580, 400, 120, '', 30, '#fdf2d6', INK), b1 = NI(v, 300, 580, 'b = bufandas', 50, SED), c1 = NI(v, 760, 580, 'c = chales', 50, ORO);
  const TC = [[t2m, t3h], [t5m, t6h], [t31, t42]];
  CUSTOM.push(t => { if (!DIn(t, tAur, tPre)) return; T.h.forEach((g, i) => esc(g, rs(t, tAur + .2 + i * .08))); T.r.forEach((g, i) => esc(g, rs(t, [tBuf - .1, tChal - .1, tSem][i]))); T.c.forEach((r, i) => r.forEach((g, j) => esc(g, rs(t, TC[i][j])))); esc(N, rs(t, tNadie + .3)); [B1, b1].forEach(g => esc(g, rs(t, tVb))); [C1, c1].forEach(g => esc(g, rs(t, tVc))); }); }
/* la pregunta y los cuatro sistemas */
tira('¿Cuál sistema da las cantidades?', 136, 52, 'azul', tPre, tP0 - .08);
const sis = (a, b) => `<span style="display:inline-flex;align-items:center;gap:12px"><span style="font:300 118px/1 Poppins;margin-top:-12px">{</span><span style="font:700 52px/1.28 Poppins;text-align:left">${iv(a)}<br>${iv(b)}</span></span>`;
op4([['A', sis('2b + 5c = 31', '3b + 6c = 42')], ['B', sis('2b + 3c = 31', '5b + 6c = 42')], ['C', sis('2b + 5c = 42', '3b + 6c = 31')], ['D', sis('2b + 3c = 42', '5b + 6c = 31')]], tO, tP0, { y: 300, gap: 250, hh: 220, z: 42 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* paso 1: una ecuación por columna */
tira('PASO 1 · una ecuación por <b>columna</b>', 126, 54, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 215, 560), T = tabla(v, 60), e1 = num1(v, 560, 480, 'ecuación 1', 40, VER), e2 = num1(v, 840, 480, 'ecuación 2', 40, AZU);
  CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; muestra(T, t, 1); T.c.flat().forEach(g => esc(g, 1)); op(T.col[0], U(62.9, 63.4, t) * .95); op(T.col[1], U(63.8, 64.3, t) * .95); esc(e1, rs(t, 63.0)); esc(e2, rs(t, 63.9)); }); }
/* paso 2: la columna de las madejas */
tira('PASO 2 · la columna de las <b>madejas</b>', 126, 54, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, .002, 215, 560), K = [['2 por bufanda', 230, t2b], ['5 por chal', 520, t5c], ['31 en total', 810, t31b]].map(([q, x, a]) => [caja(v, x, 120, 260, 100, '', 30, '#e3f3e7', INK), num1(v, x, 120, q, 40, VER), a]),
    F = fila(v, 520, 330, 84, ['2' + 'b', '+', '5' + 'c', '=', { t: '31', caja: VER }]);
  itF(F);
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; K.forEach(([c, n, a]) => { esc(c, rs(t, a)); esc(n, rs(t, a + .05)); }); [69.5, 69.62, 69.72, 69.82, 70.4].forEach((a, i) => tenue(F[i], t, a - .08, .1)); }); }
/* paso 3: la columna de las horas, y el sistema completo */
tira('PASO 3 · la columna de las <b>horas</b>', 126, 54, 'gold', tS3, tTall - .06);
{ const v = carta(tS3 + .06, tTall - .06, -.002, 215, 600), K = [['3 por bufanda', 230, t3b], ['6 por chal', 520, t6c], ['42 en total', 810, t42b]].map(([q, x, a]) => [caja(v, x, 100, 260, 100, '', 30, '#e1ecf8', INK), num1(v, x, 100, q, 40, AZU), a]),
    F1 = fila(v, 560, 300, 70, ['2b', '+', '5c', '=', '31']), F2 = fila(v, 560, 420, 70, ['3b', '+', '6c', '=', { t: '42', caja: AZU }]), LL = num1(v, 300, 395, '{', 230, INK);
  itF([...F1, ...F2]);
  CUSTOM.push(t => { if (!DIn(t, tS3, tTall)) return; K.forEach(([c, n, a]) => { esc(c, rs(t, a)); esc(n, rs(t, a + .05)); }); F1.forEach(g => esc(g, rs(t, tS3 + .3))); [77.85, 78.66, 79.0, 79.5, 80.0].forEach((a, i) => tenue(F2[i], t, a - .08, .1)); esc(LL, rs(t, 80.3)); }); }
/* turno de la película: arriba queda despejado */
tira('En el taller', 130, 64, 'gold', tTall, tComp - .5);
/* comprobación */
tira('Comprobamos con <b><i>b</i> = 8</b> y <b><i>c</i> = 3</b>', 130, 54, 'azul', tComp, tPero - .6);
{ const v = carta(tComp + .05, tPero - .6, .002, 225, 470), R1 = fila(v, 520, 110, 58, ['2·8 + 5·3', '=', '16 + 15', '=', { t: '31', caja: VER }]), R2 = fila(v, 520, 270, 58, ['3·8 + 6·3', '=', '24 + 18', '=', { t: '42', caja: AZU }]), m1 = num1(v, 520, 190, 'madejas ✓', 36, VER), m2 = num1(v, 520, 350, 'horas ✓', 36, AZU);
  CUSTOM.push(t => { if (!DIn(t, tComp, tPero)) return; [86.9, t16 - .05, t16 + .3, t31c - .1, t31c].forEach((a, i) => tenue(R1[i], t, a, .12)); [89.5, t24 - .05, t24 + .5, t42c - .1, t42c].forEach((a, i) => tenue(R2[i], t, a, .12)); esc(m1, rs(t, t31c + .4)); esc(m2, rs(t, t42c + .4)); }); }
/* el error de Mayerly: copia la tabla por filas */
tira('Mayerly copia <b>fila por fila</b>', 130, 60, 'red', tPero, tGaf - .1);
{ const v = carta(tPero + .05, tGaf - .1, -.002, 225, 680), T = tabla(v, 50), F1 = fila(v, 560, 440, 56, ['2b', '+', '3c', '=', '31']), F2 = fila(v, 560, 510, 56, ['5b', '+', '6c', '=', '42']), LL = num1(v, 318, 500, '{', 170, ROJ), RS = caja(v, 520, 615, 470, 80, '', 30, ROJ, '#fff'), rs1 = NI(v, 520, 615, 'b = −20 bufandas', 46, '#fff');
  itF([...F1, ...F2]);
  CUSTOM.push(t => { if (!DIn(t, tPero, tGaf)) return; muestra(T, t, 1); T.c.flat().forEach(g => esc(g, 1)); op(T.fila[0], U(tFila - .2, tFila + .3, t) * .95); op(T.fila[1], U(tMal2 - .3, tMal2 + .2, t) * .95); F1.forEach((g, i) => tenue(g, t, tMal1 + i * .2, .1)); F2.forEach((g, i) => tenue(g, t, tMal2 + i * .3, .1)); esc(LL, rs(t, 100.9)); esc(RS, rs(t, tMenos)); esc(rs1, rs(t, tMenos + .05)); }); }
/* una cantidad de prendas no puede ser negativa */
tira('¿Bufandas <b>negativas</b>?', 130, 62, 'red', tGaf, tResp - .1);
{ const v = carta(tGaf + .05, tResp - .1, .002, 240, 420), a1 = NI(v, 520, 110, 'b = −20', 84, ROJ), x1 = equis(v, 760, 100, 30, 12), n1 = num1(v, 520, 260, 'las prendas se cuentan:', 44, INK), n2 = NI(v, 520, 340, 'b ≥ 0  y  c ≥ 0', 58, VER);
  CUSTOM.push(t => { if (!DIn(t, tGaf, tResp)) return; esc(a1, rs(t, tGaf + .2)); esc(x1, rs(t, tGaf + .6)); esc(n1, rs(t, tMija)); esc(n2, rs(t, tMija + .4)); }); }

/* respuesta y descartes */
const OPC = [['A', iv('2b+5c=31')], ['B', iv('2b+3c=31')], ['C', iv('2b+5c=42')], ['D', iv('2b+3c=42')]];
respZ(OPC, 'A', 114, 36, tResp, { A: tDa - .3, B: tDb, C: tDc, D: tDd }, fin);
razones(Z, [['A · una ecuación por columna ✔', tDa - .3, tDb - .08, 'gold'], ['B · mezcla madejas y horas de una prenda', tDb, tDc - .1, 'red'], ['C · iguala las madejas a 42, que eran horas', tDc, tDd - .1, 'red'], ['D · comete los dos errores', tDd, fin, 'red']], 206, 42);
{ const v = carta(tResp + .12, fin, .002, 296, 500), S = [['2b + 5c = 31', '3b + 6c = 42', 'b = 8 y c = 3', VER], ['2b + 3c = 31', '5b + 6c = 42', 'b = −20', ROJ], ['2b + 5c = 42', '3b + 6c = 31', 'b = −97/3', ROJ], ['2b + 3c = 42', '5b + 6c = 31', 'b = −53', ROJ]].map(([a, b, r, c]) => { const L = num1(v, 330, 175, '{', 200, INK), F1 = fila(v, 560, 110, 56, [a]), F2 = fila(v, 560, 220, 56, [b]), R0 = caja(v, 520, 380, 420, 90, '', 30, c, '#fff'), R1 = num1(v, 520, 380, r, 48, '#fff'); itF([...F1, ...F2]); R1._t.innerHTML = itz(r); return [L, ...F1, ...F2, R0, R1]; }), T0 = [tDa, tDb + .4, tDc + .4, tDd + .4];
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDb - .1 ? 0 : t < tDc - .1 ? 1 : t < tDd - .1 ? 2 : 3; S.forEach((G, j) => G.forEach((g, i) => esc(g, j === d ? rs(t, T0[j] + (i < 3 ? i * .1 : .6)) : 0))); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[tSab, tAur, tPre, tO[0], tS1, tS2, tS3, tTall, tComp, tPero, tGaf, tResp, tDb, tDc, tDd, tOut].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Sistemas de ecuaciones lineales', portada: { bg0: '#2a2440', bg1: '#c8102e', tema1: 'Sistemas de', tema2: 'ecuaciones lineales', tema1Size: 92, tema2Size: 76, historieta: 'Los tejidos de seda', gancho1: 'Filas o columnas:', gancho2: 'la trampa del sistema', pregunta: 'RETO 10 · PREGUNTA 06', artY: 690, artH: 560, art: portadaArt } });
