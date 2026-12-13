/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const op = (e, k) => e.setAttribute('opacity', cl(k).toFixed(3));
/* planilla en una carta: filas Laura / Sofía; columnas 1.er tiempo, 2.º tiempo, total */
const planilla = (v, y0) => { const X = [170, 420, 670, 900], Y = [y0, y0 + 100, y0 + 200], T = {}; s('line', { x1: 40, y1: Y[0] + 44, x2: 1000, y2: Y[0] + 44, stroke: INK, 'stroke-width': 3, opacity: .35 }, v); for (const x of [295, 545, 790]) s('line', { x1: x, y1: Y[0] - 36, x2: x, y2: Y[2] + 40, stroke: INK, 'stroke-width': 3, opacity: .3 }, v);
  T.h = [num1(v, X[1], Y[0], '1.er tiempo', 36, INK), num1(v, X[2], Y[0], '2.º tiempo', 36, INK), num1(v, X[3], Y[0], 'total', 36, INK)]; T.r = [num1(v, X[0], Y[1], 'Laura', 46, ROJ), num1(v, X[0], Y[2], 'Sofía', 46, TUR)]; T.X = X; T.Y = Y; return T; };

/* gancho: gana cada parte y pierde el total (barras sin números) */
tira('El error típico', 146, 66, 'red', 0.06, tFin - .12);
{ const v = carta(.1, tFin - .12, .003, 246, 560), G = [['1.er tiempo', 8, 7], ['2.º tiempo', 3, 2], ['total', 7, 8]], X = i => 200 + i * 320, Y0 = 430, B0 = [];
  G.forEach(([n, a, b], i) => { const ga = grupo(v, 0, 0), gb = grupo(v, 0, 0); s('rect', { x: X(i) - 95, y: Y0 - a * 38, width: 85, height: a * 38, rx: 12, fill: ROJ }, ga); s('rect', { x: X(i) + 10, y: Y0 - b * 38, width: 85, height: b * 38, rx: 12, fill: TUR }, gb); B0.push([ga, gb, num1(v, X(i), Y0 + 50, n, 36, INK)]); });
  s('line', { x1: 40, y1: Y0, x2: 1000, y2: Y0, stroke: INK, 'stroke-width': 4 }, v); const k1 = num1(v, 520, 70, 'Laura gana cada tiempo…', 44, ROJ), k2 = num1(v, 520, 130, '…y Sofía gana el total', 44, TUR);
  CUSTOM.push(t => { if (!DIn(t, 0, tFin)) return; B0.forEach(([a, b, n], i) => { const k = rs(t, [4.4, 4.9, 5.8][i], .6), e = Math.min(1.15, k); [a, b].forEach(g => g.setAttribute('transform', `translate(0 ${Y0 * (1 - e)}) scale(1 ${e.toFixed(3)})`)); esc(n, rs(t, [4.4, 4.9, 5.8][i])); }); esc(k1, rs(t, 4.6)); esc(k2, rs(t, 6.0)); }); }
tira('Cúcuta', 150, 70, 'gold', tFin, tXio - .12); tira('Final intercolegial · <b>atardecer</b>', 280, 52, 'azul', tFin + .3, tXio - .12);
/* la planilla de Xiomara */
tira('La planilla de Xiomara', 130, 56, 'azul', tXio, tPreg - .1);
{ const v = carta(tXio + .05, tPreg - .1, -.002, 225, 680), T = planilla(v, 60), N15 = caja(v, 520, 330, 640, 86, '', 30, '#e2f3f0', INK), n15 = num1(v, 520, 330, '15 lanzamientos cada una', 42, INK),
    C = [[0, 1, '4 de 5', tL4], [1, 1, '7 de 10', tS7], [0, 2, '3 de 10', tL3], [1, 2, '1 de 5', tS1]].map(([r, c, q, a]) => [num1(v, T.X[c], T.Y[r + 1], q, 46, INK), a]), Q = [0, 1].map(r => num1(v, T.X[3], T.Y[r + 1], '?', 52, ORO)),
    HB = caja(v, 520, 520, 900, 170, '', 30, '#fde8e8', INK), h1 = num1(v, 520, 470, 'Don Hermes: Laura fue mejor en los dos tiempos;', 34, ROJ), h2 = num1(v, 520, 535, 'entonces fue mejor en todo el partido', 40, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tXio, tPreg)) return; [...T.h, ...T.r].forEach((g, i) => esc(g, rs(t, tXio + .3 + i * .06))); [N15, n15].forEach(g => esc(g, rs(t, t15))); C.forEach(([g, a]) => esc(g, rs(t, a))); Q.forEach(g => esc(g, rs(t, tPre))); [HB, h1].forEach(g => esc(g, rs(t, tGri))); esc(h2, rs(t, tEnt)); }); }
/* la pregunta y las opciones */
tira('¿Es correcta la conclusión del locutor?', 136, 50, 'azul', tPreg, tP0 - .08);
opL([['A', '<b>Sí</b>: 80 % supera a 70 %, y 30 % a 20 %.', tO[0], tO[1]], ['B', '<b>Sí</b>: el promedio de 80 y 30 supera al de 70 y 20.', tO[1], tO[2]], ['C', '<b>No</b>: en el primer tiempo Sofía encestó 7 y Laura, 4.', tO[2], tO[3]], ['D', '<b>No</b>: en todo el partido Sofía encestó 8 y Laura, 7.', tO[3], tP0]], tP0, { y: 228, hh: 158, z: 44 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* pasos 1 a 3 en una carta: la planilla con porcentajes y luego los totales */
tira('PASO 1 · por tiempos', 126, 58, 'gold', tPa1, tPa2 - .06); tira('PASO 2 · el total: volver a las <b>cantidades</b>', 126, 48, 'gold', tPa2, tPa3 - .06); tira('PASO 3 · 15 tiros cada una: gana quien más encestó', 126, 44, 'gold', tPa3, tPlan - .5);
{ const v = carta(tPa1 + .06, tPlan - .5, -.002, 215, 640), T = planilla(v, 60), C = [[0, 1, '4/5 = 80 %', t80], [0, 2, '3/10 = 30 %', t30], [1, 1, '7/10 = 70 %', t70], [1, 2, '1/5 = 20 %', t20]].map(([r, c, q, a]) => [num1(v, T.X[c], T.Y[r + 1], q, 38, INK), a]),
    OK = [chulo(v, 520, 132, 14, VER, 6), chulo(v, 770, 132, 14, VER, 6)], NP = num1(v, 520, 330, 'el total no es el promedio de los %', 38, ROJ), XP = equis(v, 160, 326, 16, 8),
    TL = num1(v, T.X[3], T.Y[1], '7 de 15', 42, ROJ), TS = num1(v, T.X[3], T.Y[2], '8 de 15', 42, TUR), FL = fila(v, 330, 440, 44, ['Laura: 4 + 3 =', { t: '7', caja: ROJ }]), FS = fila(v, 760, 440, 44, ['Sofía: 7 + 1 =', { t: '8', caja: TUR }]),
    GN = caja(v, 520, 560, 640, 96, '', 30, TUR, '#fff'), gn = num1(v, 520, 560, 'gana Sofía: 8 contra 7', 46, '#fff');
  CUSTOM.push(t => { if (!DIn(t, tPa1, tPlan)) return; [...T.h, ...T.r].forEach(g => esc(g, 1)); C.forEach(([g, a]) => esc(g, rs(t, a - .1))); OK.forEach(g => esc(g, rs(t, tGana + .2))); [NP, XP].forEach(g => esc(g, rs(t, tNoP))); esc(TL, rs(t, t7)); esc(TS, rs(t, t8)); [78.31, t7].forEach((a, i) => tenue(FL[i], t, a - .1, .1)); [82.14, t8].forEach((a, i) => tenue(FS[i], t, a - .1, .1)); [GN, gn].forEach(g => esc(g, rs(t, t8c7))); }); }
/* turno de la película: arriba queda despejado */
tira('En la planilla', 130, 64, 'gold', tPlan, tPq - .5);
/* ¿por qué?: cada tiro es un punto; lleno = encestó. Laura lanzó 10 en su peor tiempo; Sofía, 10 en su mejor */
tira('¿Por qué?', 130, 64, 'azul', tPq, tSim - .6); tira('La paradoja de <b>Simpson</b>', 130, 60, 'gold', tSim, tAire - .1);
{ const v = carta(tPq + .05, tAire - .1, .002, 225, 560), R = [['Laura', ROJ, [[5, 4], [10, 3]], 150], ['Sofía', TUR, [[10, 7], [5, 1]], 330]], P = [];
  R.forEach(([n, c, H, y]) => { P.push([num1(v, 110, y, n, 44, c), tPq + .3]); let x = 230; H.forEach(([m, e], hI) => { const g = grupo(v, 0, 0); s('rect', { x: x - 16, y: y - 40, width: m * 50 + 12, height: 80, rx: 18, fill: hI === 0 ? '#e0f4ea' : '#fde8e8' }, g); for (let i = 0; i < m; i++) s('circle', { cx: x + 10 + i * 50, cy: y, r: 17, fill: i < e ? c : '#ffffff', stroke: c, 'stroke-width': 5 }, g); P.push([g, n === 'Laura' ? tLan + hI * .4 : 100.69 + hI * .4]); x += m * 50 + 40; }); });
  const L1 = num1(v, 330, 470, 'tiempo bueno', 36, VER), L2 = num1(v, 760, 470, 'tiempo malo', 36, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tPq, tAire)) return; P.forEach(([g, a]) => esc(g, rs(t, a))); [L1, L2].forEach(g => esc(g, rs(t, tLan + .6))); }); }
/* al aire: don Hermes corrige */
tira('Corrección <b>al aire</b>', 130, 60, 'red', tAire, tResp - .1);
{ const v = carta(tAire + .05, tResp - .1, -.002, 225, 430), a = num1(v, 520, 100, 'mejor en cada tiempo: Laura', 46, ROJ), b = caja(v, 520, 260, 820, 150, '', 30, '#e2f3f0', INK), b1 = num1(v, 520, 225, 'mejor puntería del partido:', 40, INK), b2 = num1(v, 520, 295, 'Sofía, 8 de 15', 58, TUR);
  CUSTOM.push(t => { if (!DIn(t, tAire, tResp)) return; esc(a, rs(t, tAire + .3)); [b, b1].forEach(g => esc(g, rs(t, tCorr))); esc(b2, rs(t, tMej + .3)); }); }

/* respuesta y descartes */
respZ([['A', 'tiempo por tiempo'], ['B', 'promedio de %'], ['C', 'gana un tiempo'], ['D', '8 contra 7']], 'D', 114, 34, tResp, { A: tDa, B: tDb, C: tDc, D: tDd - .3 }, fin, { dos: true });
razones(Z, [['D · en total, 8 de 15 contra 7 de 15 ✔', tDd - .3, tDa - .08, 'gold'], ['A · ganar cada tiempo no decide el total', tDa, tDb - .1, 'red'], ['B · promedia % de cantidades distintas', tDb, tDc - .1, 'red'], ['C · un tiempo no decide el partido', tDc, fin, 'red']], 300, 42);
{ const v = carta(tResp + .12, fin, .002, 390, 420), S = [[['8/15 ≈ 53 %', TUR], ['más que 7/15 ≈ 47 %', INK]], [['80 > 70 y 30 > 20', ROJ], ['pero en total 7 < 8', INK]], [['(80 + 30) ÷ 2 = 55', ROJ], ['y Laura tuvo 47 %', INK]], [['7 contra 4', ROJ], ['solo el 1.er tiempo', INK]]].map(L => L.map(([q, c], i) => num1(v, 560, 130 + i * 130, q, i ? 46 : 62, c))), T0 = [tDd - .1, tDa + .4, tDb + .4, tDc + .4];
  const mk = [chulo(v, 140, 140, 34, VER, 14), equis(v, 140, 140, 28, 13), equis(v, 140, 140, 28, 13), equis(v, 140, 140, 28, 13)];
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDa - .08 ? 0 : t < tDb - .1 ? 1 : t < tDc - .1 ? 2 : 3; S.forEach((G, j) => G.forEach((g, i) => esc(g, j === d ? rs(t, T0[j] + i * .5) : 0))); mk.forEach((g, j) => esc(g, j === d ? rs(t, T0[j] + .6) : 0)); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[tFin, tXio, tPreg, tO[0], tPa1, tPa2, tPa3, tPlan, tPq, tSim, tAire, tResp, tDa, tDb, tDc, tOut].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Fracciones, decimales y razones', portada: { bg0: '#1f2a3a', bg1: '#c8102e', tema1: 'Fracciones, decimales', tema2: 'y razones', tema1Size: 70, tema2Size: 84, historieta: 'La final de baloncesto', gancho1: 'Mejor en todo,', gancho2: 'peor en total', pregunta: 'RETO 10 · PREGUNTA 08', artY: 690, artH: 560, art: portadaArt } });
