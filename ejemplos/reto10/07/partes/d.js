/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const op = (e, k) => e.setAttribute('opacity', cl(k).toFixed(3));
/* rejilla de 80 cuadritos (10 × 8): cada cuadrito es una unidad de rastreador */
const rejilla = (v, x0, y0, c = 38) => { const Q = []; for (let i = 0; i < 80; i++) { const col = i % 10, row = Math.floor(i / 10); Q.push(s('rect', { x: x0 + col * (c + 6), y: y0 + row * (c + 6), width: c, height: c, rx: 7, fill: FLU }, v)); } return Q; };
const pinta = (Q, vivos, perd1, perd2) => Q.forEach((q, i) => { const k = 79 - i; q.setAttribute('fill', k < vivos ? FLU : k < vivos + perd2 ? '#f4c7c7' : '#e2e8e4'); q.setAttribute('opacity', k < vivos ? 1 : .9); });

/* gancho: la mitad de la mitad no es cero */
tira('El error típico', 146, 66, 'red', 0.06, tMed - .12);
{ const v = carta(.1, tMed - .12, .003, 246, 560), Q = rejilla(v, 70, 70, 36), a = num1(v, 780, 150, 'mitad', 54, INK), b = num1(v, 780, 250, 'y otra mitad…', 46, INK), c = num1(v, 780, 360, '¿ya no queda nada?', 44, ROJ), x = equis(v, 780, 455, 26, 11);
  CUSTOM.push(t => { if (!DIn(t, 0, tMed)) return; const k1 = U(4.4, 5.0, t), k2 = U(5.6, 6.2, t); pinta(Q, Math.round(80 - 40 * k1 - 20 * k2), 0, Math.round(40 * k1)); esc(a, rs(t, 4.5)); esc(b, rs(t, 5.6)); esc(c, rs(t, 6.0)); esc(x, rs(t, 6.6)); }); }
tira('Palmira, Valle del Cauca', 150, 66, 'gold', tMed, tNel - .12); tira('Laboratorio de plantas · <b>mediodía</b>', 280, 52, 'azul', tMed + .3, tNel - .12);
/* el rastreador: datos del enunciado */
tira('El rastreador en el maíz', 130, 56, 'azul', tNel, tPre - .1);
{ const v = carta(tCan - .3, tPre - .1, -.002, 225, 640), K = [[caja(v, 520, 90, 900, 110, '', 30, '#e0f4ea', INK), num1(v, 520, 90, 'cada 14 días queda la mitad', 46, VER), t14 - .2], [caja(v, 520, 225, 900, 110, '', 30, '#e0f4ea', INK), num1(v, 520, 225, 'día 0: 80 unidades', 52, INK), t80 - .1], [caja(v, 520, 360, 900, 110, '', 30, '#fdf2d6', INK), num1(v, 520, 360, 'sale al campo cuando no quede nada', 40, INK), tPla + .3]],
    AN0 = caja(v, 520, 520, 900, 140, '', 30, '#fde8e8', INK), an1 = num1(v, 520, 488, 'Andrés afirma:', 38, ROJ), an2 = num1(v, 520, 552, 'el día 28 ya no quedará nada', 46, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tNel, tPre)) return; K.forEach(([c, n, a]) => { esc(c, rs(t, a)); esc(n, rs(t, a + .05)); }); [AN0, an1].forEach(g => esc(g, rs(t, tAnd + .2))); esc(an2, rs(t, t28)); }); }
/* la pregunta y las opciones (texto largo: lista) */
tira('¿Es correcta la afirmación de Andrés?', 136, 50, 'azul', tPre, tP0 - .08);
opL([['A', '<b>Sí</b>: cada 14 días se pierde la misma cantidad.', tO[0], tO[1]], ['B', '<b>No</b>: en los segundos 14 días se pierde la mitad de lo que queda.', tO[1], tO[2]], ['C', '<b>Sí</b>: al perder dos mitades se completa toda la cantidad.', tO[2], tO[3]], ['D', '<b>No</b>: después de los primeros 14 días la cantidad ya no cambia.', tO[3], tP0]], tP0, { y: 228, hh: 158, z: 44 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* pasos 1 a 3 en una sola carta: la rejilla de 80 unidades y las cuentas */
tira('PASO 1 · día 0', 126, 58, 'gold', tS1, tS2 - .06); tira('PASO 2 · día 14: la mitad', 126, 54, 'gold', tS2, tS3 - .06); tira('PASO 3 · día 28: la mitad de <b>lo que queda</b>', 126, 50, 'gold', tS3, tLab - .5);
{ const v = carta(tS1 + .06, tLab - .5, -.002, 215, 600), Q = rejilla(v, 40, 60, 34), L1 = fila(v, 760, 110, 46, ['día 0:', { t: '80', caja: TUR }]), L2 = fila(v, 760, 250, 46, ['80 ÷ 2 =', { t: '40', caja: TUR }]), P2 = num1(v, 760, 320, 'se perdieron 40', 36, ROJ), L3 = fila(v, 760, 420, 46, ['40 ÷ 2 =', { t: '20', caja: VER }]), P3 = num1(v, 760, 490, 'quedan 20 el día 28', 36, VER), NO = num1(v, 230, 470, 'no la mitad de 80', 36, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tS1, tLab)) return; const k1 = U(t40 - .2, t40 + .5, t), k2 = U(t20 - .2, t20 + .5, t); pinta(Q, Math.round(80 - 40 * k1 - 20 * k2), 0, Math.round(40 * k1)); Q.forEach((q, i) => esc !== 0 && op(q, t < t80b - .1 ? .15 : 1));
    [t0d, t80b].forEach((a, i) => tenue(L1[i], t, a - .1, .1)); [tMit, t40].forEach((a, i) => tenue(L2[i], t, a - .1, .1)); esc(P2, rs(t, t40b)); [tMit2, t20].forEach((a, i) => tenue(L3[i], t, a - .1, .1)); esc(P3, rs(t, t20b)); esc(NO, rs(t, tNo + .2) * (1 - U(65.2, 65.6, t))); }); }
/* turno de la película: arriba queda despejado */
tira('En el laboratorio', 130, 64, 'gold', tLab, tD42 - .5);
/* cada 14 días, la mitad: barras que bajan y nunca llegan a cero de golpe */
tira('Cada 14 días, <b>la mitad</b>', 130, 58, 'azul', tD42, tPero - .6);
{ const v = carta(tD42 + .05, tPero - .6, .002, 225, 600), D = [[0, 80], [14, 40], [28, 20], [42, 10], [56, 5]], X = i => 130 + i * 195, Y0 = 470, H = 4.6, B0 = D.map(([d, q], i) => { const g = grupo(v, 0, 0); s('rect', { x: X(i) - 60, y: Y0 - q * H, width: 120, height: q * H, rx: 14, fill: i < 3 ? TUR : FLU }, g); return g; }), N = D.map(([d, q], i) => num1(v, X(i), Y0 - q * H - 22, String(q), 44, INK)), Dl = D.map(([d], i) => num1(v, X(i), Y0 + 52, 'día ' + d, 34, INK));
  s('line', { x1: 40, y1: Y0, x2: 1000, y2: Y0, stroke: INK, 'stroke-width': 4 }, v); const msg = num1(v, 640, 90, 'nunca 0 de golpe', 40, ROJ);
  const T0 = [tD42 + .1, tD42 + .2, tD42 + .3, t10, t5];
  CUSTOM.push(t => { if (!DIn(t, tD42, tPero)) return; B0.forEach((g, i) => { const k = rs(t, T0[i], .6); g.setAttribute('transform', `translate(0 ${Y0 * (1 - Math.min(1, k))}) scale(1 ${Math.min(1.2, k).toFixed(3)})`); }); N.forEach((g, i) => esc(g, rs(t, T0[i] + .2))); Dl.forEach((g, i) => esc(g, rs(t, T0[i]))); esc(msg, rs(t, tNunca)); }); }
/* el letrero de Andrés: al campo se irían 20 unidades */
tira('El letrero de Andrés', 130, 60, 'red', tPero, tResp - .1);
{ const v = carta(tPero + .05, tResp - .1, -.002, 225, 470), a = num1(v, 520, 100, 'día 28: quedan 20 unidades', 50, INK), b = caja(v, 520, 240, 820, 120, '', 30, '#fde8e8', INK), b2 = num1(v, 520, 240, 'al campo se irían 20 unidades', 46, ROJ), c = caja(v, 520, 380, 520, 100, '', 30, '#e0f4ea', INK), c2 = num1(v, 520, 380, 'hay que esperar', 50, VER);
  CUSTOM.push(t => { if (!DIn(t, tPero, tResp)) return; esc(a, rs(t, tPero + .3)); [b, b2].forEach(g => esc(g, rs(t, t20d))); [c, c2].forEach(g => esc(g, rs(t, tEsp))); }); }

/* respuesta y descartes */
respZ([['A', 'misma cantidad'], ['B', 'mitad de lo que queda'], ['C', 'dos mitades = todo'], ['D', 'ya no cambia']], 'B', 114, 34, tResp, { A: tDa, B: tDb - .4, C: tDc, D: tDd }, fin, { dos: true });
razones(Z, [['B · cada vez la mitad de lo que queda ✔', tDb - .4, tDa - .08, 'gold'], ['A · no se pierde lo mismo', tDa, tDc - .1, 'red'], ['C · la segunda mitad es de 40, no de 80', tDc, tDd - .1, 'red'], ['D · la cantidad sigue cambiando', tDd, fin, 'red']], 300, 42);
{ const v = carta(tResp + .12, fin, .002, 390, 420), S = [[['80 → 40 → 20', VER]], [['se pierden 40', ROJ], ['y luego 20', ROJ]], [['40 + 20 = 60', ROJ], ['no 80', ROJ]], [['40 → 20', ROJ], ['sí cambia', ROJ]]].map(L => L.map(([q, c], i) => num1(v, 520, 130 + i * 140, q, i ? 52 : 66, c))), T0 = [tDb - .2, tDa + .4, tDc + .5, tDd + .4];
  const mk = [chulo(v, 160, 140, 34, VER, 14), equis(v, 160, 140, 28, 13), equis(v, 160, 140, 28, 13), equis(v, 160, 140, 28, 13)];
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDa - .08 ? 0 : t < tDc - .1 ? 1 : t < tDd - .1 ? 2 : 3; S.forEach((G, j) => G.forEach((g, i) => esc(g, j === d ? rs(t, T0[j] + i * .5) : 0))); mk.forEach((g, j) => esc(g, j === d ? rs(t, T0[j] + .6) : 0)); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[tMed, tNel, tPre, tO[0], tS1, tS2, tS3, tLab, tD42, tPero, tResp, tDa, tDc, tDd, tOut].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Funciones exponenciales y logarítmicas', portada: { bg0: '#173a2c', bg1: '#2f8a4a', tema1: 'Funciones exponenciales', tema2: 'y logarítmicas', tema1Size: 66, tema2Size: 72, historieta: 'El rastro en el maíz', gancho1: '¿Dos mitades', gancho2: 'acaban con todo?', pregunta: 'RETO 10 · PREGUNTA 07', artY: 690, artH: 560, art: portadaArt } });
