/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const op = (e, k) => e.setAttribute('opacity', cl(k).toFixed(3));
/* caja en perspectiva caballera: proyecta (x, y, z) con z hacia arriba */
const isoP = (cx, cy, s) => (x, y, z) => [cx + (x * .95 - y * .62) * s, cy + (x * .3 + y * .42) * s - z * s];
const seg = (v, P, a, b, c, w = 6, o = {}) => { const [x1, y1] = P(...a), [x2, y2] = P(...b); return raya(v, x1, y1, x2, y2, c, w, o); };
const cajaIso = (v, cx, cy, s, d) => { const P = isoP(cx, cy, s), [X, Y, Zz] = d, g = grupo(v, 0, 0); esc(g, 1); const E = [[[0, 0, 0], [X, 0, 0]], [[0, 0, 0], [0, Y, 0]], [[X, 0, 0], [X, Y, 0]], [[0, Y, 0], [X, Y, 0]], [[0, 0, Zz], [X, 0, Zz]], [[0, 0, Zz], [0, Y, Zz]], [[X, 0, Zz], [X, Y, Zz]], [[0, Y, Zz], [X, Y, Zz]], [[0, 0, 0], [0, 0, Zz]], [[X, 0, 0], [X, 0, Zz]], [[0, Y, 0], [0, Y, Zz]], [[X, Y, 0], [X, Y, Zz]]];
  E.forEach(([a, b]) => { const l = seg(g, P, a, b, '#9ab0c8', 3, { 'stroke-dasharray': '6 6' }); traza(l, 1); }); return Object.assign(g, { P }); };

/* gancho: sobre el césped… ¿y la altura? */
tira('El error típico', 146, 66, 'red', 0.06, tMon - .12);
{ const v = carta(.1, tMon - .12, .003, 246, 620), P = isoP(430, 470, 26), G = grupo(v, 0, 0); esc(G, 1); const piso = seg(v, P, [0, 0, 0], [3, 4, 0], CEL, 9), alt = seg(v, P, [3, 4, 0], [3, 4, 12], ORO, 9), dia = seg(v, P, [0, 0, 0], [3, 4, 12], ROJ, 10), bal = punt(v, ...P(0, 0, 0), 16, '#ffffff'), cam = punt(v, ...P(3, 4, 12), 18, '#2a2f38'), L1 = num1(v, ...P(1.2, 2.8, -1.4), 'césped', 34, CEL), q = caja(v, 520, 566, 640, 80, '¿y la altura?', 48, ROJ);
  CUSTOM.push(t => { if (!DIn(t, 0, tMon)) return; traza(piso, U(5.0, 5.6, t)); traza(alt, U(5.8, 6.4, t)); traza(dia, U(6.4, 7.0, t)); esc(bal, rs(t, 5.0)); esc(cam, rs(t, 5.8)); esc(L1, rs(t, 5.4)); esc(q, rs(t, 6.2) * (1 + .03 * Math.sin(t * 6))); }); }
tira('Montevideo', 150, 76, 'gold', tMon, tAgu - .12); tira('Noche de <b>final</b>', 280, 56, 'azul', tMon + .3, tAgu - .12);
/* la cámara araña vista desde arriba: cuatro cables */
tira('La cámara <b>araña</b>', 130, 60, 'gold', tAgu, tPos - .1);
{ const v = carta(tAgu + .06, tPos - .1, .002, 225, 560), R0 = s('rect', { x: 170, y: 90, width: 700, height: 400, rx: 18, fill: '#3e9a3e' }, v), C = [[170, 90], [870, 90], [170, 490], [870, 490]].map(([x, y]) => raya(v, x, y, 560, 250, '#1a2a3a', 5)), pt = punt(v, 560, 250, 20, '#2a2f38'), L = num1(v, 520, 535, '4 cables · vuela sobre la cancha', 36, INK);
  s('line', { x1: 520, y1: 90, x2: 520, y2: 490, stroke: '#fff', 'stroke-width': 4 }, v); s('circle', { cx: 520, cy: 290, r: 60, fill: 'none', stroke: '#fff', 'stroke-width': 4 }, v); v.appendChild(C[0]); C.forEach(l => v.appendChild(l)); v.appendChild(pt._p ? pt : pt);
  CUSTOM.push(t => { if (!DIn(t, tAgu, tPos)) return; C.forEach((l, i) => traza(l, U(tCab - .3 + i * .15, tCab + .3 + i * .15, t))); esc(pt, rs(t, tCab)); esc(L, rs(t, tCab + .8)); }); }
/* tres coordenadas */
tira('Posición en metros: <b>(x, y, z)</b>', 130, 52, 'azul', tPos, tJug - .1);
{ const v = carta(tPos + .06, tJug - .1, -.002, 225, 620), P = isoP(380, 470, 24), ax = [[[0, 0, 0], [12, 0, 0], 'x', TUR], [[0, 0, 0], [0, 12, 0], 'y', VER], [[0, 0, 0], [0, 0, 15], 'z', ROJ]].map(([a, b, n, c]) => { const l = seg(v, P, a, b, c, 9); const [x, y] = P(...b); const L = num1(v, x + 26, y + 6, n, 54, c); return { l, L }; }), za = num1(v, ...P(0, 0, 15).map((q, i) => q + (i ? -40 : 120)), '= altura', 40, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tPos, tJug)) return; ax.forEach(({ l, L }, i) => { const a = palabra(['equis', 'ye', 'zeta'][i], tXyz) - .2; traza(l, U(tPos + .3 + i * .2, tPos + .9 + i * .2, t)); esc(L, rs(t, a + .2) * (i === 2 && t > tZet ? 1 + .06 * Math.sin(t * 7) : 1)); }); esc(za, rs(t, tZet + .5)); }); }
/* la jugada: de A a B en 6 s, en línea recta */
tira('La jugada: <b>línea recta</b> a velocidad constante', 130, 44, 'gold', tJug, tBal - .1);
{ const v = carta(tJug + .06, tBal - .1, .002, 225, 640), FA = fila(v, 520, 110, 60, ['desde', { t: '(30, 20, 15)', caja: TUR }]), FB = fila(v, 520, 250, 60, ['hasta', { t: '(60, 50, 6)', caja: TUR }]), Fl = raya(v, 180, 400, 860, 400, ORO, 10), pa = punt(v, 180, 400, 16, TUR), pb = punt(v, 860, 400, 16, TUR), mv = punt(v, 180, 400, 22, '#2a2f38'), T6 = caja(v, 520, 520, 220, 76, '6 s', 50, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tJug, tBal)) return; FA.forEach((g, i) => tenue(g, t, tDes + i * .2 - .08, .15)); FB.forEach((g, i) => tenue(g, t, tHas + i * .2 - .08, .15)); traza(Fl, U(tJug + .4, tJug + 1.4, t)); esc(pa, rs(t, tJug + .3)); esc(pb, rs(t, tJug + 1.3)); const u = cl((t - tRu) / 6); mv._p = [180 + 680 * u, 400]; esc(mv, t > tDes ? 1 : 0); esc(T6, rs(t, tSei - .3)); }); }
const tRu = tDes - .2;
tira('El balón, quieto', 130, 60, 'azul', tBal, tDos - .1);
{ const v = carta(tBal + .06, tDos - .1, -.002, 225, 380), F = fila(v, 520, 150, 70, ['balón', { t: '(37, 26, 0)', caja: CEL }]), L = num1(v, 520, 290, 'z = 0: está en el césped', 40, INK);
  CUSTOM.push(t => { if (!DIn(t, tBal, tDos)) return; F.forEach((g, i) => esc(g, rs(t, tBal + .3 + i * .3))); esc(L, rs(t, tBal + 1.8)); }); }
tira('A los <b>2 s</b>: fijar el enfoque', 130, 56, 'red', tDos, tPre - .1);
{ const v = carta(tDos + .06, tPre - .1, .002, 225, 420), Lt = raya(v, 140, 200, 900, 200, INK, 8), M = [0, 1, 2, 3, 4, 5, 6].map(i => { const x = 140 + i * 760 / 6; s('line', { x1: x, x2: x, y1: 185, y2: 215, stroke: INK, 'stroke-width': 5 }, v); return num1(v, x, 260, i + ' s', 34, i === 2 ? ROJ : INK); }), mk = punt(v, 140 + 2 * 760 / 6, 200, 22, ROJ), q = caja(v, 520, 340, 560, 70, '¿a qué distancia?', 42, ROJ);
  traza(Lt, 1); CUSTOM.push(t => { if (!DIn(t, tDos, tPre)) return; M.forEach((g, i) => esc(g, rs(t, tDos + .2 + i * .05))); esc(mk, rs(t, tDos + 1.2) * (1 + .1 * Math.sin(t * 6))); esc(q, rs(t, tFij)); }); }
/* la pregunta y las opciones */
tira('¿A qué distancia del balón está<br>la cámara <b>2 s después</b> de salir?', 136, 44, 'azul', tPre, tP0 - .08);
{ const v = carta(tPre + .05, tP0 - .06, .002, 278, 260), P = isoP(450, 225, 16), l1 = seg(v, P, [0, 0, 0], [3, 4, 0], CEL, 6), l2 = seg(v, P, [3, 4, 0], [3, 4, 12], ORO, 6), l3 = seg(v, P, [0, 0, 0], [3, 4, 12], ROJ, 7), Q = num1(v, 700, 130, '? m', 64, ROJ); [l1, l2, l3].forEach(l => traza(l, 1));
  CUSTOM.push(t => { if (!DIn(t, tPre, tP0)) return; esc(Q, rs(t, tPre + .6) * (1 + .05 * Math.sin(t * 5))); }); }
op4([['A', '19 m'], ['B', '13 m'], ['C', '12 m'], ['D', '5 m']], tO, tP0, { y: 560, gap: 182, z: 70 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* paso 1: dónde está la cámara a los 2 s */
tira('PASO 1 · 2 s son <b>un tercio</b> del viaje', 126, 50, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 215, 700), F1 = fila(v, 520, 90, 64, ['2 s', '÷', '6 s', '=', ['1', '3']]), F2 = fila(v, 520, 240, 50, ['viaje:', '(30, 30, −9)']), F3 = fila(v, 520, 360, 50, [['1', '3'], 'del viaje:', '(10, 10, −3)']), F4 = fila(v, 520, 520, 54, ['cámara:', { t: '(40, 30, 12)', caja: TUR }]);
  CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; F1.forEach((g, i) => tenue(g, t, tTer + i * .25, .1)); F2.forEach((g, i) => tenue(g, t, tVia + .6 + i * .5, .1)); F3.forEach((g, i) => tenue(g, t, tUno - .3 + i * .4, .1)); F4.forEach((g, i) => tenue(g, t, tC40 + .3 + i * .4, .1)); }); }
/* paso 2: restamos el balón */
tira('PASO 2 · restamos el <b>balón</b>', 126, 56, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, .002, 215, 560), F1 = fila(v, 520, 110, 52, ['(40, 30, 12)', '−', '(37, 26, 0)']), F2 = fila(v, 520, 270, 70, ['=', { t: '(3, 4, 12)', caja: ROJ }]), L = num1(v, 520, 420, 'metros en x, en y y en altura', 38, INK);
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; F1.forEach((g, i) => tenue(g, t, tRes + .2 + i * .35, .1)); F2.forEach((g, i) => tenue(g, t, t345 - .2 + i * .3, .1)); esc(L, rs(t, t345 + 1.2)); }); }
/* paso 3: Pitágoras en el espacio */
tira('PASO 3 · Pitágoras <b>en el espacio</b>', 126, 56, 'gold', tS3, tCan - .06);
{ const v = carta(tS3 + .06, tCan - .06, -.002, 215, 640), C = cajaIso(v, 730, 520, 20, [3, 4, 12]), dg = seg(v, C.P, [0, 0, 0], [3, 4, 12], ROJ, 8), F1 = fila(v, 360, 120, 52, ['d =', '√(3² + 4² + 12²)']), F2 = fila(v, 360, 260, 52, ['=', '√(9 + 16 + 144)']), F3 = fila(v, 360, 400, 60, ['=', '√169', '=', { t: '13 m', caja: VER }]);
  CUSTOM.push(t => { if (!DIn(t, tS3, tCan)) return; op(C, U(tPit, tPit + .5, t)); traza(dg, U(tPit + .3, tPit + 1.0, t)); F1.forEach((g, i) => tenue(g, t, tPit + .4 + i * .4, .1)); F2.forEach((g, i) => tenue(g, t, tRai + i * .6, .1)); F3.forEach((g, i) => tenue(g, t, [t169, t169 + .3, t13 - .2, t13][i] - .08, .1)); }); }
/* turno: arriba despejado */
tira('En la cancha', 130, 64, 'gold', tCan, tWas - .06);
/* don Washington: «¡3, 4, 5!» */
tira('Don Washington: <b>«¡3, 4, 5!»</b>', 130, 56, 'red', tWas, tMan - .06);
{ const v = carta(tWas + .06, tMan - .06, .002, 215, 560), F1 = fila(v, 520, 120, 60, ['√(3² + 4²)', '=', '√25', '=', { t: '5 m', caja: ROJ }]), q = caja(v, 520, 290, 620, 74, 'solo el césped', 44, CEL), X1 = num1(v, 520, 430, '¿y los 12 m de altura?', 44, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tWas, tMan)) return; F1.forEach((g, i) => tenue(g, t, tGri + i * .3, .1)); esc(q, rs(t, tEnf + .4)); esc(X1, rs(t, tGir + .8)); }); }
tira('Enfoque a 5 m', 130, 60, 'red', tMan, tSil - .06);
{ const v = carta(tMan + .06, tSil - .06, -.002, 215, 460), b5 = s('rect', { x: 160, y: 120, width: 0, height: 80, rx: 14, fill: ROJ }, v), b13 = s('rect', { x: 160, y: 260, width: 0, height: 80, rx: 14, fill: VER }, v), l5 = num1(v, 0, 160, '5 m', 40, '#fff'), l13 = num1(v, 0, 300, '13 m', 40, '#fff'), L = num1(v, 520, 410, 'el balón está más lejos', 40, INK);
  CUSTOM.push(t => { if (!DIn(t, tMan, tSil)) return; const k1 = U(tMan + .2, tMan + .8, t), k2 = U(tMan + .8, tMan + 1.6, t); b5.setAttribute('width', (5 / 13 * 720 * k1).toFixed(1)); b13.setAttribute('width', (720 * k2).toFixed(1)); l5._p = [160 + 5 / 13 * 720 * k1 - 60, 160]; esc(l5, k1 > .5 ? 1 : 0); l13._p = [160 + 720 * k2 - 70, 300]; esc(l13, k2 > .5 ? 1 : 0); esc(L, rs(t, tMan + 2.0)); }); }
tira('Falta la <b>altura</b>', 130, 60, 'gold', tSil, tCor - .06);
{ const v = carta(tSil + .06, tCor - .06, .002, 215, 460), F = fila(v, 520, 150, 64, ['césped:', { t: '5 m', caja: CEL }, '+', 'altura:', { t: '12 m', caja: ORO }]), L = num1(v, 520, 330, 'no se suman: forman un triángulo', 40, INK);
  CUSTOM.push(t => { if (!DIn(t, tSil, tCor)) return; F.forEach((g, i) => esc(g, rs(t, tSil + .3 + i * .2))); esc(L, rs(t, tEnq + .2)); }); }
tira('Enfoque a <b>13 m</b>', 130, 60, 'gold', tCor, tResp - .1);
{ const v = carta(tCor + .06, tResp - .1, -.002, 215, 560), P = isoP(250, 470, 24), l1 = seg(v, P, [0, 0, 0], [3, 4, 0], CEL, 8), l2 = seg(v, P, [3, 4, 0], [3, 4, 12], ORO, 8), l3 = seg(v, P, [0, 0, 0], [3, 4, 12], VER, 10), F = fila(v, 660, 220, 56, ['√(5² + 12²)']), F2 = fila(v, 660, 360, 64, ['=', '√169', '=', { t: '13 m', caja: VER }]);
  CUSTOM.push(t => { if (!DIn(t, tCor, tResp)) return; traza(l1, U(tCor + .2, tCor + .6, t)); traza(l2, U(tCor + .6, tCor + 1.0, t)); traza(l3, U(tCor + 1.0, tCor + 1.6, t)); F.forEach(g => tenue(g, t, tCor + 1.6, .1)); F2.forEach((g, i) => tenue(g, t, tCor + 2.3 + i * .3, .1)); }); }

/* respuesta y descartes */
respZ([['A', '19 m'], ['B', '13 m'], ['C', '12 m'], ['D', '5 m']], 'B', 114, 46, tResp, { B: tRb - .3, A: tDa, C: tDc, D: tDd }, fin);
razones(Z, [['B · √(3² + 4² + 12²) = <b>13 m</b> ✔', tRb - .3, tDa - .08, 'gold'], ['A · 3 + 4 + 12: los <b>bordes de una caja</b>', tDa, tDc - .1, 'red'], ['C · 12 es <b>solo la altura</b>', tDc, tDd - .1, 'red'], ['D · 5 es <b>solo el césped</b>: falta la altura', tDd, fin, 'red']], 206, 46);
{ const v = carta(tResp + .12, fin, .002, 296, 620), C = cajaIso(v, 470, 470, 24, [3, 4, 12]), dg = seg(v, C.P, [0, 0, 0], [3, 4, 12], VER, 9), pa = [[[0, 0, 0], [3, 0, 0]], [[3, 0, 0], [3, 4, 0]], [[3, 4, 0], [3, 4, 12]]].map(([a, b]) => seg(v, C.P, a, b, ROJ, 9)), al = seg(v, C.P, [3, 4, 0], [3, 4, 12], ORO, 10), pi = seg(v, C.P, [0, 0, 0], [3, 4, 0], CEL, 10);
  const FB = fila(v, 760, 160, 48, ['√169 =', { t: '13 m', caja: VER }]), FA = fila(v, 760, 160, 48, ['3 + 4 + 12 =', { t: '19', caja: ROJ }]), FC = fila(v, 760, 160, 48, ['altura:', { t: '12 m', caja: ORO }]), FD = fila(v, 760, 160, 48, ['césped:', { t: '5 m', caja: CEL }]);
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDa - .08 ? 0 : t < tDc - .1 ? 1 : t < tDd - .1 ? 2 : 3; traza(dg, d === 0 ? U(tRb, tRb + .7, t) : .0); pa.forEach((l, i) => traza(l, d === 1 ? U(tDa + .6 + i * .5, tDa + 1.0 + i * .5, t) : 0)); traza(al, d === 2 ? U(tDc + .5, tDc + 1.0, t) : 0); traza(pi, d === 3 ? U(tDd + .5, tDd + 1.0, t) : 0);
    [FB, FA, FC, FD].forEach((F, j) => F.forEach((g, i) => j === d ? tenue(g, t, [tRb + .1, tDa + 1.8, tDc + .8, tDd + .8][j] + i * .2, .05) : esc(g, 0))); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[tMon, tTri, tAgu, tCab, tPos, tJug, tBal, tDos, tFij - .35, tPre, tO[0], tS1, tS2, tS3, tPit, tCan, tWas, tGir, tMan, tSilA, tSil, tCor, tNit + .55, tResp, tDa, tDc, tDd, tOut, tOut + 3].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Coordenadas polares y en el espacio', portada: { bg0: '#14275a', bg1: '#3fa7e0', tema1: 'Coordenadas polares', tema2: 'y en el espacio', tema1Size: 78, tema2Size: 74, historieta: 'La final borrosa', gancho1: '¿A qué distancia', gancho2: 'está de verdad?', pregunta: 'RETO 12 · PREGUNTA 03', artY: 690, artH: 560, art: portadaArt, viva: { dir: 'caja', sello: '¡ENFOQUE!' } } });
