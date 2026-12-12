/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const op = (e, k) => e.setAttribute('opacity', cl(k).toFixed(3));
/* esquema lámpara–títere–pantalla: g.pon(dTitere) mueve el títere; escala px por cm */
const esquema = (v, x0, yc, sx, o = {}) => { const g = grupo(v, 0, 0); esc(g, 1); const X = cm => x0 + cm * sx, Ys = cm => cm * sx * (o.sy || 1), xs = X(180);
  const haz = s('path', { d: '', fill: 'rgba(242,178,51,.22)', stroke: 'none' }, g), haz2 = s('path', { d: '', fill: 'rgba(200,16,46,.16)', stroke: 'none', opacity: 0 }, g);
  s('line', { x1: xs, x2: xs, y1: yc - Ys(70), y2: yc + Ys(70), stroke: GRA, 'stroke-width': 10, 'stroke-linecap': 'round' }, g);
  const lam = grupo(g, X(0), yc); s('circle', { r: 20, fill: AMB, stroke: '#b07a08', 'stroke-width': 4 }, lam); s('path', { d: 'M0 -34 Q12 -18 0 -8 Q-12 -18 0 -34 Z', fill: NAR }, lam); esc(lam, 1);
  const tit = grupo(g, 0, 0); s('rect', { x: -7, y: -1, width: 14, height: 2, fill: 'none' }, tit); const tb = s('line', { x1: 0, x2: 0, y1: 0, y2: 0, stroke: ROJ, 'stroke-width': 12, 'stroke-linecap': 'round' }, tit);
  const som = s('line', { x1: xs - 12, x2: xs - 12, y1: 0, y2: 0, stroke: INK, 'stroke-width': 16, 'stroke-linecap': 'round' }, g), som2 = s('line', { x1: xs - 12, x2: xs - 12, y1: 0, y2: 0, stroke: VER, 'stroke-width': 10, 'stroke-dasharray': '14 10', opacity: 0 }, g);
  g.pon = (d, h2) => { const xt = X(d), ht = Ys(30) / 2, hs = Ys(30 * 180 / d) / 2; haz.setAttribute('d', `M${X(0)} ${yc} L${xs} ${yc - hs} L${xs} ${yc + hs} Z`); tb.setAttribute('x1', xt); tb.setAttribute('x2', xt); tb.setAttribute('y1', yc - ht); tb.setAttribute('y2', yc + ht); som.setAttribute('y1', yc - hs); som.setAttribute('y2', yc + hs); if (h2) { som2.setAttribute('y1', yc - Ys(h2) / 2); som2.setAttribute('y2', yc + Ys(h2) / 2); } };
  g.X = X; g.Ys = Ys; g.xs = xs; g.haz = haz; g.haz2 = haz2; g.som2 = som2; g.pon(60); return g; };
const cotaH = (v, x1, x2, y, txt, z, c = INK) => { const g = grupo(v, 0, 0); cota(g, x1, y, x2, y, c); tx(g, (x1 + x2) / 2, y - 16, txt, z, c); esc(g, 1); return g; };
const cotaV = (v, x, y1, y2, txt, z, c = INK, lado = 1) => { const g = grupo(v, 0, 0); cota(g, x, y1, x, y2, c); tx(g, x + lado * 18, (y1 + y2) / 2 + z * .35, txt, z, c, { 'text-anchor': lado > 0 ? 'start' : 'end' }); esc(g, 1); return g; };

/* gancho: ¿acercar a la pantalla agranda la sombra? */
tira('El error típico', 146, 66, 'red', 0.06, tNoc - .12);
{ const v = carta(.1, tNoc - .12, .003, 246, 560), F = fila(v, 520, 150, 38, [{ t: 'títere → pantalla', caja: AZU }, '⇒', { t: '¿sombra más grande?', caja: ROJ }]), q = num1(v, 520, 360, '¿acercar o alejar?', 64, INK);
  CUSTOM.push(t => { if (!DIn(t, 0, tNoc)) return; F.forEach((g, i) => esc(g, rs(t, 5.0 + i * .15))); esc(q, rs(t, 5.5) * (1 + .04 * Math.sin(t * 6))); }); }
tira('Java, Indonesia', 150, 76, 'gold', tNoc, tPak - .12); tira('Teatro de sombras · <b>de noche</b>', 280, 52, 'azul', tNoc + .3, tPak - .12);
/* el montaje con sus medidas */
tira('El montaje de Pak Slamet', 130, 56, 'azul', tPak, tPero - .1);
{ const v = carta(tPak + .05, tPero - .1, -.002, 225, 660), E = esquema(v, 120, 300, 4.4), L = [cotaV(v, E.X(60) - 26, 300 - E.Ys(15), 300 + E.Ys(15), '30', 40, ROJ, -1), cotaH(v, E.X(0), E.X(60), 560, '60 cm', 38), cotaH(v, E.X(0), E.xs, 630, '180 cm', 40), cotaV(v, E.xs + 26, 300 - E.Ys(45), 300 + E.Ys(45), '90', 44, INK, 1)];
  CUSTOM.push(t => { if (!DIn(t, tPak, tPero)) return; esc(L[0], rs(t, t30)); esc(L[1], rs(t, t60)); esc(L[2], rs(t, t180)); esc(L[3], rs(t, t90)); op(E.haz, U(t60, t60 + .5, t)); }); }
/* el gigante necesita 120 */
tira('El gigante necesita <b>120 cm</b>', 130, 56, 'red', tPero, tPre - .1);
{ const v = carta(tPero + .05, tPre - .1, .002, 225, 660), E = esquema(v, 120, 300, 4.4), C1 = cotaV(v, E.xs + 26, 300 - E.Ys(60), 300 + E.Ys(60), '120', 44, VER, 1), Q = num1(v, E.X(60), 300 - E.Ys(15) - 40, '?', 70, ROJ), F = fila(v, 520, 600, 40, [{ t: 'lámpara fija', caja: '#7a6a5a' }, { t: 'pantalla fija', caja: '#7a6a5a' }, { t: 'solo el títere', caja: ROJ }]);
  E.pon(60, 120); CUSTOM.push(t => { if (!DIn(t, tPero, tPre)) return; op(E.som2, U(t120, t120 + .4, t)); esc(C1, rs(t, t120)); esc(Q, rs(t, 25.6) * (1 + .1 * Math.sin(t * 5))); F.forEach((g, i) => esc(g, rs(t, [27.5, 28.0, tSolo][i]))); }); }
/* la pregunta y las opciones */
tira('¿Cuánto y hacia dónde<br>se mueve el títere?', 136, 50, 'azul', tPre, tP0 - .08);
op4([['A', '15 cm → pantalla'], ['B', '15 cm → lámpara'], ['C', '20 cm → pantalla'], ['D', '45 cm → lámpara']], tO, tP0, { y: 420, gap: 200, hh: 180, z: 40 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* paso 1: dos triángulos semejantes */
tira('PASO 1 · dos triángulos <b>semejantes</b>', 126, 54, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 215, 700), E = esquema(v, 120, 175, 4.4, { sy: .75 }), t1 = s('path', { d: `M${E.X(0)} 175 L${E.X(60)} ${175 - E.Ys(15)} L${E.X(60)} ${175 + E.Ys(15)} Z`, fill: 'rgba(200,16,46,.35)', stroke: ROJ, 'stroke-width': 5, opacity: 0 }, v), t2 = s('path', { d: `M${E.X(0)} 175 L${E.xs} ${175 - E.Ys(45)} L${E.xs} ${175 + E.Ys(45)} Z`, fill: 'none', stroke: TUR, 'stroke-width': 6, opacity: 0 }, v);
  const F = fila(v, 520, 410, 56, [['sombra', 'títere'], '=', ['dist. pantalla', 'dist. títere']]), C = [fila(v, 520, 590, 56, [['90', '30'], '=', '3']), fila(v, 520, 590, 56, [['180', '60'], '=', '3'])];
  CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; op(t2, U(tTri, tTri + .4, t)); op(t1, U(tUno, tUno + .4, t)); F.forEach((g, i) => tenue(g, t, [tSob - .3, tIgu, tDis + .4][i], .1)); C[0].forEach((g, i) => { const k = t < t180b - .1 ? 1 : 0; esc(g, k * rs(t, [t90b, 55.73, t3a][i])); }); C[1].forEach((g, i) => esc(g, t >= t180b - .1 ? rs(t, [t180b, 58.17, t3b][i] - .05) : 0)); }); }
/* paso 2: la nueva razón */
tira('PASO 2 · la nueva <b>razón</b>', 126, 58, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, .002, 215, 600), F = fila(v, 520, 170, 80, [['120', '30'], '=', { t: '4', caja: VER }]), A = fila(v, 520, 430, 52, ['antes:', { t: '3', caja: '#9aa4ac' }, '→', 'ahora:', { t: '4', caja: VER }]);
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; [t120c - .1, 63.5, t4].forEach((a, i) => tenue(F[i], t, a - .08, .1)); A.forEach((g, i) => esc(g, rs(t, t4 + .3 + i * .1))); }); }
/* paso 3: dónde queda el títere y cuánto se mueve */
tira('PASO 3 · ¿dónde queda el títere?', 126, 56, 'gold', tS3, tEsc - .06);
{ const v = carta(tS3 + .06, tEsc - .06, -.002, 215, 700), F1 = fila(v, 520, 120, 72, [['180', '4'], '=', { t: '45 cm', caja: VER }]), F2 = fila(v, 520, 330, 60, ['60 − 45', '=', { t: '15 cm', caja: ROJ }]), X = x => 140 + x * 12, rl = s('line', { x1: X(0), x2: X(65), y1: 540, y2: 540, stroke: INK, 'stroke-width': 6, 'stroke-linecap': 'round' }, v);
  const M = [[0, 'lámpara'], [45, '45'], [60, '60']].map(([c, l]) => { const g = grupo(v, X(c), 540); s('line', { x1: 0, x2: 0, y1: -14, y2: 14, stroke: INK, 'stroke-width': 5 }, g); tx(g, 0, 58, l, 34, INK); esc(g, 1); return g; }), T = grupo(v, 0, 0); s('rect', { x: -8, y: 470, width: 16, height: 56, rx: 6, fill: ROJ }, T); esc(T, 1); const fl = num1(v, X(52), 610, '← hacia la lámpara', 38, ROJ);
  void rl; CUSTOM.push(t => { if (!DIn(t, tS3, tEsc)) return; [t180c, tEnt, t45].forEach((a, i) => tenue(F1[i], t, a - .08, .1)); [tEst, 72.1, t15].forEach((a, i) => tenue(F2[i], t, a - .08, .1)); M.forEach((g, i) => esc(g, rs(t, [66.0, t45, t60b][i]))); T.setAttribute('transform', `translate(${X(lp(60, 45, U(t15 - .2, tLamp + .3, t)))} 0)`); op(T, t > t60b - .1 ? 1 : 0); esc(fl, rs(t, tLamp)); }); }
/* turno de la película: arriba queda despejado */
tira('En el escenario', 130, 64, 'gold', tEsc, tDew - .5);
/* la idea de Dewi */
tira('La idea de <b>Dewi</b>', 130, 62, 'red', tDew, tGigE - .1);
{ const v = carta(tDew + .05, tGigE - .1, .002, 225, 620), F1 = fila(v, 520, 120, 66, ['60 + 15', '=', { t: '75 cm', caja: AZU }]), F2 = fila(v, 520, 330, 56, ['sombra', '=', ['30 × 180', '75'], '=', { t: '72 cm', caja: ROJ }]), X1 = equis(v, 930, 330, 34), q = num1(v, 520, 520, 'se aleja de la llama → más pequeña', 40, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tDew, tGigE)) return; [tAcer, 82.4, t75].forEach((a, i) => tenue(F1[i], t, a - .08, .1)); [85.63, 85.93, 86.14, 86.5, t72].forEach((a, i) => tenue(F2[i], t, a - .08, .1)); esc(X1, rs(t, 87.0)); esc(q, rs(t, 87.2)); }); }
/* el gigante enanito: lo que necesitaba y lo que salió */
tira('¡El gigante salió <b>enanito</b>!', 130, 58, 'azul', tGigE, tResp - .6);
{ const v = carta(tGigE + .05, tResp - .1, -.002, 225, 640), Y0 = 560, k = 3.6, B1 = grupo(v, 0, 0), B2 = grupo(v, 0, 0); s('rect', { x: 290, y: Y0 - 120 * k, width: 160, height: 120 * k, rx: 12, fill: VER }, B1); tx(B1, 370, Y0 - 120 * k - 16, '120 cm', 42, VER); tx(B1, 370, Y0 + 50, 'necesitaba', 34, INK); s('rect', { x: 590, y: Y0 - 72 * k, width: 160, height: 72 * k, rx: 12, fill: ROJ }, B2); tx(B2, 670, Y0 - 72 * k - 16, '72 cm', 42, ROJ); tx(B2, 670, Y0 + 50, 'salió', 34, INK); esc(B1, 1); esc(B2, 1);
  CUSTOM.push(t => { if (!DIn(t, tGigE, tResp)) return; op(B1, U(88.2, 88.6, t)); op(B2, U(tEna - .1, tEna + .3, t)); B2.setAttribute('transform', `translate(0 ${(t > tRie ? 4 * Math.sin(t * 12) : 0).toFixed(1)})`); }); }

/* respuesta y descartes */
respZ([['A', '15 → pantalla'], ['B', '15 → lámpara'], ['C', '20 → pantalla'], ['D', '45 → lámpara']], 'B', 114, 32, tResp, { A: tDa, B: tB - .3, C: tDc, D: tDd }, fin);
razones(Z, [['B · a <b>45 cm</b> de la lámpara: sombra 120 ✔', tB - .3, tDa - .08, 'gold'], ['A · el error de Dewi: sombra <b>72 cm</b>', tDa, tDc - .1, 'red'], ['C · proporción directa: a 80 cm, <b>67,5</b>', tDc, tDd - .1, 'red'], ['D · pegado a la llama: sombra <b>360</b>', tDd, fin, 'red']], 206, 44);
{ const v = carta(tResp + .12, fin, .002, 296, 600), R0 = [fila(v, 520, 150, 60, ['60 − 15 = 45 cm']), fila(v, 520, 340, 60, ['sombra', '=', ['30 × 180', '45'], '=', { t: '120', caja: VER }])],
    R1 = [fila(v, 520, 150, 60, ['60 + 15 = 75 cm']), fila(v, 520, 340, 60, ['sombra', '=', ['30 × 180', '75'], '=', { t: '72', caja: ROJ }])],
    R2 = [fila(v, 520, 150, 56, ['60 + 20 = 80 cm']), fila(v, 520, 340, 60, ['sombra', '=', ['30 × 180', '80'], '=', { t: '67,5', caja: ROJ }])],
    R3 = [fila(v, 520, 150, 60, ['60 − 45 = 15 cm']), fila(v, 520, 340, 60, ['sombra', '=', ['30 × 180', '15'], '=', { t: '360', caja: ROJ }])], RR = [R0, R1, R2, R3], T0 = [[tB + .4, 94.9], [tDa + .5, 97.8], [t80 - .2, t675 - .1], [tPega, t360 - .1]];
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDa - .08 ? 0 : t < tDc - .1 ? 1 : t < tDd - .1 ? 2 : 3; RR.forEach((R, j) => R.forEach((F, k) => F.forEach((g, i) => j === d ? tenue(g, t, T0[j][k] + i * .12, .05) : esc(g, 0)))); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[tNoc, tPak, 17.46, tPero, 27.33, tPre, 34.14, 39.9, tS1, 53.77, tS2, tS3, tEsc, tDew, tAcer, tAhora, 87.88, tResp, tDa, tDc, tDd, tOut, 117.5].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Semejanza y escalas', portada: { bg0: '#2a2f55', bg1: '#b8743e', tema1: 'Semejanza', tema2: 'y escalas', tema1Size: 104, tema2Size: 88, historieta: 'El teatro de sombras', gancho1: 'Sombra gigante:', gancho2: '¿acercar o alejar?', pregunta: 'RETO 10 · PREGUNTA 04', artY: 690, artH: 560, art: portadaArt } });
