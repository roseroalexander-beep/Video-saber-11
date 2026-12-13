/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const op = (e, k) => e.setAttribute('opacity', cl(k).toFixed(3));
/* barra del tanque: g.k(u) nivel de aire (0…1); la reserva es el 25 % de la izquierda */
const tanque = (v, x, y, w, hh) => { const g = grupo(v, 0, 0); esc(g, 1); s('rect', { x, y, width: w, height: hh, rx: hh / 2, fill: '#eef6f8', stroke: INK, 'stroke-width': 5 }, g); const f = s('rect', { x: x + 6, y: y + 6, width: w - 12, height: hh - 12, rx: (hh - 12) / 2, fill: TUR }, g), rv = s('rect', { x: x + 6, y: y + 6, width: (w - 12) * .25, height: hh - 12, rx: (hh - 12) / 2, fill: ROJ, opacity: 0 }, g); s('rect', { x: x + w, y: y + hh * .3, width: 18, height: hh * .4, rx: 4, fill: INK }, g);
  g.k = u => f.setAttribute('width', Math.max(0, (w - 12) * cl(u))); g.rv = rv; g.X = u => x + 6 + (w - 12) * u; return g; };

/* gancho: la reserva no se toca */
tira('El error típico', 146, 66, 'red', 0.06, tDiez - .12);
{ const v = carta(.1, tDiez - .12, .003, 246, 560), T = tanque(v, 100, 120, 840, 120), a = num1(v, 300, 330, 'reserva: no se toca', 46, ROJ), b = num1(v, 640, 420, '¿todo el aire en el fondo?', 46, INK);
  CUSTOM.push(t => { if (!DIn(t, 0, tDiez)) return; T.k(1 - .7 * U(5.2, 7.2, t)); op(T.rv, .6 + .35 * Math.sin(t * 6)); esc(a, rs(t, 5.2)); esc(b, rs(t, 5.6)); }); }
tira('San Andrés, Colombia', 150, 70, 'gold', tDiez, tSha - .12); tira('Arrecife · <b>10:00 a. m.</b>', 280, 54, 'azul', tDiez + .3, tSha - .12);
/* los datos de la inmersión */
tira('Los datos de la inmersión', 130, 56, 'azul', tSha, tPre - .1);
{ const v = carta(tSha + .05, tPre - .1, -.002, 225, 680), T = tanque(v, 100, 70, 840, 110), L1 = num1(v, 520, 230, '2.400 litros', 62, TUR), R1 = num1(v, T.X(.125), 40, '600 L', 40, ROJ), R2 = num1(v, 520, 300, 'con 600 L empieza la subida', 40, ROJ),
    C1 = caja(v, 290, 470, 400, 150, '', 30, '#e6f4f8', INK), C2 = caja(v, 750, 470, 400, 150, '', 30, '#fdeee6', INK), A1 = num1(v, 290, 440, 'superficie', 36, INK), A2 = num1(v, 290, 505, '20 L/min', 54, TUR), B1 = num1(v, 750, 440, 'fondo', 36, INK), B2 = num1(v, 750, 505, '× 3', 64, COR);
  CUSTOM.push(t => { if (!DIn(t, tSha, tPre)) return; T.k(t < t2400 ? 0 : U(t2400, t2400 + .8, t)); esc(L1, rs(t, t2400)); op(T.rv, U(t600 - .1, t600 + .3, t) * .85); esc(R1, rs(t, t600)); esc(R2, rs(t, tSub)); esc(C1, rs(t, tSup)); esc(A1, rs(t, tSup + .1)); esc(A2, rs(t, t20)); esc(C2, rs(t, tFon)); esc(B1, rs(t, tFon + .1)); esc(B2, rs(t, tTri) * (t > tTri ? 1 + .05 * Math.sin(t * 6) : 1)); }); }
/* la pregunta y las opciones */
tira('¿Cuántos minutos, como máximo,<br>puede estar en el fondo?', 136, 46, 'azul', tPre, tP0 - .08);
op4([['A', '120'], ['B', '90'], ['C', '40'], ['D', '30']], tO, tP0, { y: 460, gap: 200, hh: 180, z: 90 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* paso 1: el aire que sí se puede gastar */
tira('PASO 1 · el aire que <b>sí</b> se gasta', 126, 56, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 215, 640), T = tanque(v, 100, 70, 840, 110), F = fila(v, 520, 330, 66, ['2.400', '−', '600', '=', { t: '1.800 L', caja: TUR }]), q = num1(v, 520, 500, 'la reserva queda para subir', 42, ROJ);
  T.k(1); CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; op(T.rv, U(tMenos - .1, tMenos + .3, t) * .9); [t2400b, 43.41, t600b, 44.3, t1800].forEach((a, i) => tenue(F[i], t, a - .08, .1)); esc(q, rs(t, 45.0)); }); }
/* paso 2: el gasto en el fondo */
tira('PASO 2 · el gasto en el <b>fondo</b>', 126, 58, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, .002, 215, 400), F = fila(v, 520, 200, 80, ['3', '×', '20', '=', { t: '60 L/min', caja: COR }]);
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; [tTri2, 48.0, t20b, 48.6, t60].forEach((a, i) => tenue(F[i], t, a - .08, .1)); }); }
/* paso 3: aire ÷ gasto */
tira('PASO 3 · aire <b>÷</b> gasto', 126, 60, 'gold', tS3, tArr - .06);
{ const v = carta(tS3 + .06, tArr - .06, -.002, 215, 560), F = fila(v, 520, 220, 76, ['1.800', '÷', '60', '=', { t: '30 min', caja: VER }]), ok = chulo(v, 520, 420, 44);
  CUSTOM.push(t => { if (!DIn(t, tS3, tArr)) return; [t1800b, 54.59, t60b, 55.3, t30].forEach((a, i) => tenue(F[i], t, a - .08, .1)); esc(ok, rs(t, t30 + .4)); }); }
/* turno de la película: arriba queda despejado */
tira('En el arrecife', 130, 64, 'gold', tArr, 61.2 - .5);
/* subida segura */
tira('Subida <b>despacio</b> y sin riesgo', 130, 56, 'azul', 61.2, tPero - .1);
{ const v = carta(61.26, tPero - .1, .002, 225, 480), T = tanque(v, 100, 90, 840, 110), q = num1(v, 520, 330, 'la reserva lleva a Shanice hasta arriba', 40, TUR);
  T.k(.25); op(T.rv, .9); CUSTOM.push(t => { if (!DIn(t, 61.2, tPero)) return; esc(q, rs(t, 62.2)); }); }
/* la cuenta de Leopoldo */
tira('La cuenta de <b>Leopoldo</b>', 130, 62, 'red', tPero, tQui - .1);
{ const v = carta(tPero + .05, tQui - .1, -.002, 225, 520), F = fila(v, 520, 180, 76, ['2.400', '÷', '60', '=', { t: '40 min', caja: ROJ }]), q = num1(v, 520, 380, '¡usó también la reserva!', 46, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tPero, tQui)) return; [t2400c, 69.12, t60c, 69.7, t40].forEach((a, i) => tenue(F[i], t, a - .08, .1)); esc(q, rs(t, 70.6)); }); }
/* diez minutos más: el tanque se vacía en el fondo */
tira('Diez minutos <b>más</b>…', 130, 62, 'red', tQui, tMue - .1);
/* recta del tiempo: 0–30 min con aire seguro; del 30 al 40 se gasta la reserva (distinto del manómetro de abajo) */
{ const v = carta(tQui + .05, tMue - .1, .002, 225, 520), F = fila(v, 520, 110, 66, ['30', '+', '10', '=', { t: '40 min', caja: ROJ }]), X = m => 120 + m * 20, Y = 330, R = grupo(v, 0, 0);
  s('line', { x1: X(0), y1: Y, x2: X(40), y2: Y, stroke: INK, 'stroke-width': 5, 'stroke-linecap': 'round' }, R); const ok = s('line', { x1: X(0), y1: Y, x2: X(0), y2: Y, stroke: VER, 'stroke-width': 14, 'stroke-linecap': 'round' }, R), mal = s('line', { x1: X(30), y1: Y, x2: X(30), y2: Y, stroke: ROJ, 'stroke-width': 14, 'stroke-linecap': 'round' }, R), pt = s('circle', { cx: X(0), cy: Y, r: 15, fill: INK, stroke: '#fff', 'stroke-width': 4 }, R);
  const ET = []; for (let m = 0; m <= 40; m += 10) { s('line', { x1: X(m), y1: Y - 16, x2: X(m), y2: Y + 16, stroke: INK, 'stroke-width': 4 }, R); ET.push(num1(v, X(m), Y + 58, String(m), 36, INK)); } ET.push(num1(v, X(40) - 40, Y + 112, 'minutos', 30, INK));
  const m30 = num1(v, X(30), Y - 62, 'subir', 36, VER), m40 = num1(v, X(40) - 30, Y - 62, 'sin aire', 36, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tQui, tMue)) return; [71.91, 72.1, 72.2, 72.3, 72.39].forEach((a, i) => esc(F[i], rs(t, a)));
    const a = 30 * U(tQui + .2, 72.9, t), b = 30 + 10 * U(tMin40 - .9, tVac, t); ok.setAttribute('x2', X(a)); mal.setAttribute('x2', X(b)); op(mal, b > 30.05 ? 1 : 0); pt.setAttribute('cx', X(b > 30.05 ? b : a)); ET.forEach((g, i) => esc(g, rs(t, tQui + .25 + i * .06))); esc(m30, rs(t, 72.9)); esc(m40, rs(t, tVac)); }); }
/* humor: arriba, señor */
tira('¡Arriba, señor!', 130, 64, 'azul', tMue, tResp - .1);
{ const v = carta(tMue + .05, tResp - .1, -.002, 240, 440), A = caja(v, 290, 170, 400, 170, '', 30, '#e6f6ea', INK), B2 = caja(v, 750, 170, 400, 170, '', 30, '#fde8e8', INK), a1 = num1(v, 290, 140, 'Shanice', 38, INK), a2 = num1(v, 290, 210, '30 min ✓', 54, VER), b1 = num1(v, 750, 140, 'Leopoldo', 38, INK), b2 = num1(v, 750, 210, '40 min ✗', 54, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tMue, tResp)) return; [A, a1, a2].forEach(g => esc(g, rs(t, 78.3))); [B2, b1, b2].forEach(g => esc(g, rs(t, 78.6), t > tMord ? 2 * Math.sin(t * 18) : 0)); }); }

/* respuesta y descartes */
respZ([['A', '120'], ['B', '90'], ['C', '40'], ['D', '30']], 'D', 114, 40, tResp, { A: tDa, B: tDb, C: tDc, D: tDd - .3 }, fin);
razones(Z, [['D · aire disponible ÷ gasto del fondo ✔', tDd - .3, tDc - .08, 'gold'], ['C · divide <b>todo el tanque</b>: se gasta la reserva', tDc, tDb - .1, 'red'], ['B · usa el gasto de la <b>superficie</b>', tDb, tDa - .1, 'red'], ['A · comete <b>los dos errores</b>', tDa, fin, 'red']], 206, 44);
{ const v = carta(tResp + .12, fin, .002, 296, 560), RR = [['1.800', '60', '30', VER], ['2.400', '60', '40', ROJ], ['1.800', '20', '90', ROJ], ['2.400', '20', '120', ROJ]].map(([a, b, r, c]) => fila(v, 520, 200, 80, [a, '÷', b, '=', { t: r + ' min', caja: c }])), N = [['reserva aparte · el triple', VER], ['sin restar la reserva', ROJ], ['sin el triple', ROJ], ['ni reserva ni triple', ROJ]].map(([tx1, c]) => num1(v, 520, 400, tx1, 46, c)), T0 = [tDd + .3, tDc + .4, tDb + .4, tDa + .6];
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDc - .08 ? 0 : t < tDb - .1 ? 1 : t < tDa - .1 ? 2 : 3; RR.forEach((F, j) => F.forEach((g, i) => j === d ? tenue(g, t, T0[j] + i * .12, .05) : esc(g, 0))); N.forEach((g, j) => esc(g, j === d ? rs(t, T0[j] + .9) : 0)); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[tDiez, tSha, 13.68, tReg, tSup, tPre, tO[0], tS1, tS2, tS3, tArr, 61.2, tPero, tQui, 73.6, tMue, tResp, 84.9, tDb, tDa, tOut].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Operaciones y costos: problemas aritméticos', portada: { bg0: '#0b6f86', bg1: '#38c0c8', tema1: 'Operaciones y costos:', tema2: 'problemas aritméticos', tema1Size: 70, tema2Size: 62, historieta: 'El aire del buceo', gancho1: 'El aire de reserva', gancho2: 'no se toca', pregunta: 'RETO 10 · PREGUNTA 05', artY: 690, artH: 560, art: portadaArt } });
