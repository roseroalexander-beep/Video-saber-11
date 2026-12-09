/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
/* foto esquemática: rectángulo sepia (con o sin margen blanco), escala q píxeles por cm */
const foto = (v, cx, cy, w, hh, q, m = 0, o = {}) => { const g = grupo(v, cx, cy); esc(g, 1); const W = w * q, H = hh * q, M = m * q; s('rect', { x: -W / 2, y: -H / 2, width: W, height: H, rx: 6, fill: m ? '#fffdf6' : '#9a6a3a', stroke: o.st || SEP, 'stroke-width': 4 }, g); if (m) s('rect', { x: -W / 2 + M, y: -H / 2 + M, width: W - 2 * M, height: H - 2 * M, fill: '#9a6a3a' }, g); const r = (W - 2 * M) * .22; s('circle', { cx: 0, cy: -H * .08, r, fill: '#d8b894', opacity: .85 }, g); s('path', { d: `M${-r * 1.7} ${(H - 2 * M) / 2 - 4} Q0 ${-H * .08 + r * .6} ${r * 1.7} ${(H - 2 * M) / 2 - 4} Z`, fill: '#e8d8bc', opacity: .85 }, g); return g; };
const flechaZ = (v, x1, y1, x2, y2, c = INK, w = 7) => { const a = Math.atan2(y2 - y1, x2 - x1), p = s('path', { d: `M${x1} ${y1} L${x2} ${y2} M${x2 - 18 * Math.cos(a - .5)} ${y2 - 18 * Math.sin(a - .5)} L${x2} ${y2} L${x2 - 18 * Math.cos(a + .5)} ${y2 - 18 * Math.sin(a + .5)}`, fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, v); return p; };
const cotaZ = (v, x1, x2, y, tx, c = INK, z = 34) => { const g = grupo(v, 0, 0); esc(g, 1); s('path', { d: `M${x1} ${y - 10} L${x1} ${y + 10} M${x1} ${y} L${x2} ${y} M${x2} ${y - 10} L${x2} ${y + 10}`, stroke: c, 'stroke-width': 4, fill: 'none' }, g); esc(num1(g, (x1 + x2) / 2, y + z * .9, tx, z, c), 1); return g; };

/* gancho: hacer y deshacer en el orden contrario */
tira('El error típico', 146, 66, 'red', 0.06, tLug - .12);
{ const v = carta(.1, tLug - .12, .003, 246, 640), F1 = fila(v, 520, 90, 54, ['foto', '→', { t: '+6', caja: OCR }, '→', { t: '×3', caja: SEP }, '→', '72']), t1 = num1(v, 520, 190, 'para deshacer:', 44, INK), F2 = fila(v, 470, 290, 54, ['72', '→', { t: '÷3', caja: VER }, '→', { t: '−6', caja: VER }]), F3 = fila(v, 470, 410, 54, ['72', '→', { t: '−6', caja: ROJ }, '→', { t: '÷3', caja: ROJ }]), ok = chulo(v, 880, 290, 36), no = equis(v, 880, 410, 30, 14), x = caja(v, 520, 545, 560, 84, 'al revés, o fallas', 50, ROJ);
  CUSTOM.push(t => { if (!DIn(t, 0, tLug)) return; F1.forEach((g, i) => esc(g, rs(t, .2 + i * .1))); esc(t1, rs(t, 1.0)); F2.forEach((g, i) => esc(g, rs(t, 1.4 + i * .1))); F3.forEach((g, i) => esc(g, rs(t, 2.0 + i * .1))); esc(ok, rs(t, 2.4)); esc(no, rs(t, 2.6)); esc(x, rs(t, 3.0) * (1 + .05 * Math.sin(t * 8))); }); }
tira('Oaxaca', 150, 76, 'gold', tLug, tAmp - .12); tira('<b>6:00 p. m.</b> · abre a las <b>6:30</b>', 280, 60, 'azul', tMed, tAmp - .12);
/* la ampliación ya está; falta la original */
{ const v = carta(tAmp + .06, tCit - .1, -.003, 222, 600), A = foto(v, 330, 280, 72, 90, 4.2, 9), ok = chulo(v, 500, 110, 34), B1 = foto(v, 780, 330, 18, 24, 4.2), q = num1(v, 780, 150, '?', 90, ROJ), l1 = num1(v, 330, 520, 'ampliación', 40, SEP), l2 = num1(v, 780, 520, 'original', 40, SEP);
  CUSTOM.push(t => { if (!DIn(t, tAmp, tCit)) return; esc(A, rs(t, tAmp + .2)); esc(ok, rs(t, 13.6)); esc(l1, rs(t, tAmp + .4)); esc(B1, rs(t, tOri)); esc(l2, rs(t, tOri + .2)); esc(q, rs(t, tNic) * (1 + .06 * Math.sin(t * 6))); }); }
tira('Nicanor · <b>78 años</b> · viene en camino', 130, 56, 'gold', tNic, tCit - .1);
/* el marco, sin haber medido */
tira('El marco, <b>sin medir</b> la foto', 130, 62, 'red', tCit, tMg - .1);
{ const v = carta(tCit + .06, tMg - .1, .003, 222, 520), M = s('rect', { x: 400, y: 60, width: 240, height: 300, rx: 10, fill: 'none', stroke: SEP, 'stroke-width': 26 }, v), q = num1(v, 520, 230, '?', 120, ROJ), c = cotaZ(v, 413, 627, 420, 'ancho = ?', ROJ, 40);
  CUSTOM.push(t => { if (!DIn(t, tCit, tMg)) return; M.setAttribute('opacity', rs(t, tMar)); esc(q, rs(t, tSin)); esc(c, rs(t, tSin + .4)); }); }
/* el procedimiento: margen de 3 cm por lado y ampliación ×3 hasta 72 cm */
tira('Lo que se hizo', 130, 64, 'gold', tMg, tPre - .1);
{ const v = carta(tMg + .06, tOpc - .1, -.002, 212, 650), q = 5.0, O1 = foto(v, 120, 300, 18, 24, q), c1 = cotaZ(v, 120 - 45, 120 + 45, 390, '¿?', ROJ, 40), O2 = foto(v, 330, 300, 24, 30, q, 3), c2 = cotaZ(v, 330 - 60, 330 - 45, 405, '3', OCR, 34), c3 = cotaZ(v, 330 + 45, 330 + 60, 405, '3', OCR, 34), f1 = flechaZ(v, 172, 300, 262, 300, OCR), f2 = flechaZ(v, 400, 300, 640, 300, SEP), k3 = caja(v, 520, 245, 110, 70, '×3', 44, SEP), O3 = foto(v, 830, 300, 72, 90, q * .9, 9), c4 = cotaZ(v, 830 - 162, 830 + 162, 535, '72 cm', INK, 44), L = ['original', 'con margen', 'ampliación'].map((tx, i) => num1(v, [120, 330, 830][i], 64, tx, 38, SEP));
  CUSTOM.push(t => { if (!DIn(t, tMg, tOpc)) return; esc(O1, rs(t, tMg + .2)); esc(L[0], rs(t, tMg + .3)); f1.setAttribute('opacity', t > 28.6 ? 1 : 0); esc(O2, rs(t, 28.7)); esc(L[1], rs(t, 28.8)); esc(c2, rs(t, t3)); esc(c3, rs(t, t3 + .25)); f2.setAttribute('opacity', t > tDes + .6 ? 1 : 0); esc(k3, rs(t, tTri)); esc(O3, rs(t, 33.0)); esc(L[2], rs(t, 33.1)); esc(c4, rs(t, t72n) * (t < t72n + 1 ? 1 + .05 * Math.sin(t * 9) : 1)); esc(c1, rs(t, tPre + .9)); }); }
/* la pregunta y las opciones */
tira('¿Ancho de la <b>original</b>, sin margen?', 118, 58, 'azul', tPre, tP0 - .08);
opL([['A', '<b>18</b> cm', tO[0], tO[1]], ['B', '<b>21</b> cm', tO[1], tO[2]], ['C', '<b>22</b> cm', tO[2], tO[3]], ['D', '<b>24</b> cm', tO[3], tP0]], tP0, { y: 290, hh: 120, z: 56 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* turno 52,9–59: la película dobla la tira de 72 en tres; arriba queda despejado */

/* paso 2: deshacer el margen */
tira('PASO 2 · deshacemos el <b>margen</b>', 126, 58, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, -.002, 212, 650), R1 = fila(v, 520, 60, 44, ['paso 1:', '72 ÷ 3 =', { t: '24', caja: VER }]), O2 = foto(v, 520, 270, 24, 30, 7.4, 3), cl1 = cotaZ(v, 520 - 88.8, 520 - 66.6, 410, '3', OCR, 34), cl2 = cotaZ(v, 520 + 66.6, 520 + 88.8, 410, '3', OCR, 34), F1 = fila(v, 520, 500, 60, ['3 + 3 =', { t: '6', caja: OCR }]), F2 = fila(v, 520, 600, 64, ['24 − 6 =', { t: '18', caja: SEP }]);
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; R1.forEach((g, i) => esc(g, rs(t, tS2 + .2 + i * .1))); esc(O2, rs(t, tPri)); esc(cl1, rs(t, tIzq)); esc(cl2, rs(t, tDer)); F1.forEach((g, i) => tenue(g, t, [tIzq + .2, t6][i], .08)); F2.forEach((g, i) => tenue(g, t, [tRes, t18][i], .08)); }); }
/* paso 3: comprobar hacia adelante */
tira('PASO 3 · comprobamos <b>hacia adelante</b>', 126, 56, 'gold', tS3, tArc - .06);
{ const v = carta(tS3 + .06, tArc - .06, .002, 212, 520), F = fila(v, 520, 150, 62, [{ t: '18', caja: SEP }, '+ 6 =', { t: '24', caja: OCR }]), G2 = fila(v, 520, 300, 62, [{ t: '24', caja: OCR }, '× 3 =', { t: '72', caja: VER }]), ok = chulo(v, 860, 300, 40);
  CUSTOM.push(t => { if (!DIn(t, tS3, tArc)) return; F.forEach((g, i) => tenue(g, t, [tF18, tF6, tF24][i], .08)); G2.forEach((g, i) => tenue(g, t, [tPor - .1, tPor, tF72][i], .08)); esc(ok, rs(t, tF72 + .3)); }); }
/* medias y zapatos */
tira('Como las <b>medias</b> y los <b>zapatos</b>', 130, 60, 'gold', tArc, tSau - .06);
{ const v = carta(tArc + .06, tSau - .06, -.003, 222, 560), media = (x, y) => { const g = grupo(v, x, y); esc(g, 1); s('path', { d: 'M-18 -50 L18 -50 L18 10 Q18 30 40 30 L52 30 Q62 30 62 42 Q62 52 50 52 L-2 52 Q-18 52 -18 36 Z', fill: '#e8e0f0', stroke: MOR, 'stroke-width': 5 }, g); s('rect', { x: -18, y: -50, width: 36, height: 12, fill: MOR }, g); return g; }, zapato = (x, y) => { const g = grupo(v, x, y); esc(g, 1); s('path', { d: 'M-40 -10 L0 -10 Q10 -10 18 4 L48 12 Q64 16 64 30 L64 40 L-40 40 Z', fill: SEP }, g); s('rect', { x: -44, y: 36, width: 112, height: 10, rx: 4, fill: INK }, g); return g; };
  const L1 = num1(v, 150, 120, 'poner', 42, INK), a1 = media(360, 120), f1 = flechaZ(v, 450, 120, 560, 120), b1 = zapato(660, 120), L2 = num1(v, 150, 290, 'quitar', 42, INK), a2 = zapato(360, 290), f2 = flechaZ(v, 450, 290, 560, 290), b2 = media(660, 290), M1 = fila(v, 520, 450, 48, [{ t: '+6', caja: OCR }, 'luego', { t: '×3', caja: SEP }, '·', { t: '÷3', caja: VER }, 'luego', { t: '−6', caja: VER }]);
  CUSTOM.push(t => { if (!DIn(t, tArc, tSau)) return; esc(L1, rs(t, tMedi - .3)); esc(a1, rs(t, tMedi)); f1.setAttribute('opacity', t > tZap - .1 ? 1 : 0); esc(b1, rs(t, tZap)); esc(L2, rs(t, tUlt2)); esc(a2, rs(t, tUlt2 + .3)); f2.setAttribute('opacity', t > tPri2 ? 1 : 0); esc(b2, rs(t, tPri2 + .2)); M1.forEach((g, i) => esc(g, rs(t, 77.9 + i * .08))); }); }
/* el marco de Saúl */
tira('El marco de <b>Saúl</b>', 130, 70, 'red', tSau, tPue - .06);
{ const v = carta(tSau + .06, tPue - .06, .003, 222, 520), F1 = fila(v, 520, 130, 66, ['72 − 6 =', { t: '66', caja: ROJ }]), F2 = fila(v, 520, 280, 66, ['66 ÷ 3 =', { t: '22', caja: ROJ }]), x = caja(v, 520, 420, 640, 84, 'deshizo en el orden de ida', 44, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tSau, tPue)) return; F1.forEach((g, i) => tenue(g, t, [t6b - .2, t6b + .4][i], .08)); F2.forEach((g, i) => tenue(g, t, [tDiv, t22][i], .08)); esc(x, rs(t, 85.4)); }); }
/* marco de 22 contra foto de 18: sobran 4; luego el de 18 encaja */
tira('Llega la <b>original</b>', 130, 66, 'gold', tPue, tPon - .2);
{ const v = carta(tPue + .06, tPon - .2, .003, 222, 480), F = foto(v, 360, 230, 18, 24, 9), c = cotaZ(v, 360 - 81, 360 + 81, 400, '18 cm', SEP, 40), q = num1(v, 720, 230, '¿qué marco?', 50, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tPue, tPon)) return; esc(F, rs(t, tEnt + .3)); esc(c, rs(t, tSob)); esc(q, rs(t, tSob + .3)); }); }
tira('Marco contra foto', 130, 66, 'gold', tPon - .2, tTod - .1);
{ const v = carta(tPon - .1, tTod - .1, -.002, 222, 560), q = 24, b = (y, w, c, tx) => { const g = grupo(v, 0, 0); esc(g, 1); s('rect', { x: 520 - w * q / 2, y: y - 34, width: w * q, height: 68, rx: 12, fill: c }, g); esc(num1(g, 520, y, tx, 34, CRE), 1); return g; }, MS2 = b(110, 22, ROJ, 'marco de Saúl · 22 cm'), FO = b(220, 18, SEP, 'foto · 18 cm'), gap = s('rect', { x: 520 + 216, y: 180, width: 48, height: 80, fill: 'none', stroke: ROJ, 'stroke-width': 5, 'stroke-dasharray': '8 6' }, v), gap2 = s('rect', { x: 520 - 264, y: 180, width: 48, height: 80, fill: 'none', stroke: ROJ, 'stroke-width': 5, 'stroke-dasharray': '8 6' }, v), so = fila(v, 520, 330, 54, ['22 − 18 =', { t: '4 cm', caja: ROJ }, 'de sobra']), MC2 = b(440, 18, VER, 'marco de Citlali · 18 cm'), ok = chulo(v, 960, 440, 30);
  CUSTOM.push(t => { if (!DIn(t, tPue, tTod)) return; esc(MS2, rs(t, tPon)); esc(FO, rs(t, tSob)); const z = t > tBai ? 1 : 0; gap.setAttribute('opacity', z * (.6 + .4 * Math.sin(t * 7))); gap2.setAttribute('opacity', z * (.6 + .4 * Math.sin(t * 7))); so.forEach((g, i) => esc(g, rs(t, tSobr + i * .12))); esc(MC2, rs(t, t18b)); esc(ok, rs(t, tEnc)); }); }
/* ida y vuelta */
tira('Ida y vuelta', 130, 66, 'gold', tTod, tResp - .1);
{ const v = carta(tTod + .06, tResp - .1, .002, 222, 560), I = fila(v, 520, 120, 56, [{ t: '18', caja: SEP }, '→ +6 →', { t: '24', caja: OCR }, '→ ×3 →', { t: '72', caja: VER }]), V = fila(v, 520, 330, 56, [{ t: '18', caja: SEP }, '← −6 ←', { t: '24', caja: OCR }, '← ÷3 ←', { t: '72', caja: VER }]), l1 = num1(v, 520, 210, 'ida', 36, SEP), l2 = num1(v, 520, 420, 'vuelta: al revés', 36, VER);
  CUSTOM.push(t => { if (!DIn(t, tTod, tResp)) return; I.forEach((g, i) => esc(g, rs(t, tTod + .2 + i * .15))); esc(l1, rs(t, tTod + .6)); V.forEach((g, i) => esc(g, rs(t, tDer2 + (4 - i) * .15))); esc(l2, rs(t, tDer2 + .8)); }); }

/* respuesta y descartes */
respZ([['A', '18 cm'], ['B', '21 cm'], ['C', '22 cm'], ['D', '24 cm']], 'A', 114, 44, tResp, { A: tRa - .3, B: tDb, C: tDc, D: tDd }, fin);
razones(Z, [['A · 72 ÷ 3 = 24 y 24 − 6 = <b>18</b> ✔', tRa - .3, tDb - .08, 'gold'], ['B · quita <b>un</b> margen, y son <b>dos</b>', tDb, tDc - .1, 'red'], ['C · resta 6 cuando ya estaba <b>ampliada</b>', tDc, tDd - .1, 'red'], ['D · <b>24</b> es el ancho con margen', tDd, fin, 'red']], 206, 52);
{ const v = carta(tResp + .12, fin, .002, 296, 638), A = [fila(v, 520, 170, 66, ['72 ÷ 3 =', { t: '24', caja: OCR }]), fila(v, 520, 330, 66, ['24 − 6 =', { t: '18', caja: SEP }])], Bq = [fila(v, 520, 170, 66, ['24 − 3 =', { t: '21', caja: ROJ }]), fila(v, 520, 330, 56, ['faltó', { t: '3 cm', caja: OCR }, 'del otro lado'])],
    C = [fila(v, 520, 130, 46, ['ampliado, cada margen:', { t: '3 × 3 = 9', caja: OCR }]), fila(v, 520, 280, 56, ['72 − 9 − 9 =', { t: '54', caja: VER }]), fila(v, 520, 430, 56, ['54 ÷ 3 =', { t: '18', caja: SEP }, ', no 22'])], D = [fila(v, 520, 170, 62, [{ t: '24', caja: OCR }, '= 3 + 18 + 3']), fila(v, 520, 330, 56, ['falta quitar el', { t: 'margen', caja: OCR }])];
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDb - .08 ? 0 : t < tDc - .1 ? 1 : t < tDd - .1 ? 2 : 3; A.forEach((F, j) => F.forEach(g => d === 0 ? tenue(g, t, tRa + j * .3, .05) : esc(g, 0))); Bq.forEach((F, j) => F.forEach(g => d === 1 ? tenue(g, t, tDb + .2 + j * .5, .05) : esc(g, 0))); C.forEach((F, j) => F.forEach(g => d === 2 ? tenue(g, t, [tDc2, 116.0, t9 - .2][j], .05) : esc(g, 0))); D.forEach((F, j) => F.forEach(g => d === 3 ? tenue(g, t, [tDd + .3, 121.7][j], .05) : esc(g, 0))); }); }

/* ---------- sonido ---------- */
[tLug, tMed, tAmp, tJoy, tNic, tCit, tMg, tDes, t72, tPre, tOpc, tO[2], tS1, tS2, tS3, tArc, tSau, tPue, tPon, tNad, tEnc - .5, tTod, tDer2, tResp, tDc, tDd, tOut, 131.0].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Semejanza y escalas', portada: { bg0: '#4a3018', bg1: '#c8862a', tema1: 'Semejanza', tema2: 'y escalas', tema1Size: 96, tema2Size: 92, historieta: 'La fotografía del archivo', gancho1: 'Deshazlo al revés,', gancho2: 'o fallas', pregunta: 'RETO 9 · PREGUNTA 07', artY: 690, artH: 560, art: portadaArt } });
