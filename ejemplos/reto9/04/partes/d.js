/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
/* la alfombra en el plano: rectángulo 5 × 4 con borde de 1 m (s = píxeles por metro) */
const figura = (v, cx, cy, q) => { const g = grupo(v, cx, cy), W = 5 * q, H = 4 * q, o = s('rect', { x: -W / 2, y: -H / 2, width: W, height: H, fill: ROJ, stroke: INK, 'stroke-width': 5 }, g), i = s('rect', { x: -W / 2 + q, y: -H / 2 + q, width: W - 2 * q, height: H - 2 * q, fill: TUR, stroke: CRE, 'stroke-width': 4 }, g);
  const fr = [[-W / 2, -H / 2, W, q, NAR], [-W / 2, H / 2 - q, W, q, NAR], [-W / 2, -H / 2 + q, q, H - 2 * q, AZU], [W / 2 - q, -H / 2 + q, q, H - 2 * q, AZU]].map(([x, y, w, h, c]) => s('rect', { x, y, width: w, height: h, fill: c, opacity: 0 }, g)), es = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => s('rect', { x: a < 0 ? -W / 2 : W / 2 - q, y: b < 0 ? -H / 2 : H / 2 - q, width: q, height: q, fill: '#ff2a2a', opacity: 0 }, g)), pe = s('rect', { x: -W / 2 + q / 2, y: -H / 2 + q / 2, width: W - q, height: H - q, fill: 'none', stroke: AMB, 'stroke-width': 8, 'stroke-dasharray': '18 12', opacity: 0 }, g);
  return { g, o, i, fr, es, pe, W, H }; };
const vis1 = (e, k) => e.setAttribute('opacity', k);

/* gancho: perímetro × ancho cuenta dos veces las esquinas */
tira('El error típico', 146, 66, 'red', 0.06, tLug - .12);
{ const v = carta(.1, tLug - .12, .003, 246, 640), F = figura(v, 380, 270, 90), c = caja(v, 800, 170, 420, 84, 'perímetro × ancho', 40, AMB), q = num1(v, 830, 300, '¿esquinas?', 54, ROJ), x2 = caja(v, 830, 400, 140, 80, '×2', 56, ROJ), b = caja(v, 520, 580, 760, 84, '¿quién contó dos veces?', 50, ROJ);
  CUSTOM.push(t => { if (!DIn(t, 0, tLug)) return; esc(F.g, rs(t, .2)); vis1(F.pe, t > 1.0 ? 1 : 0); F.es.forEach((e, i) => vis1(e, t > 1.5 + i * .15 ? .6 + .35 * Math.sin(t * 8) : 0)); esc(c, rs(t, .6)); esc(q, rs(t, 1.6)); esc(x2, rs(t, 2.2) * (1 + .06 * Math.sin(t * 8))); esc(b, rs(t, 4.6)); }); }
tira('Fez, Marruecos', 150, 76, 'gold', tLug, tCen - .12); tira('<b>3:00 p. m.</b> · taller de alfombras', 280, 62, 'azul', tTel, tCen - .12);

/* lo que falta */
tira('Falta <b>el borde rojo</b>', 130, 70, 'red', tCen, tDat - .1);
{ const v = carta(tCen + .06, tDat - .1, -.003, 222, 640), R = [['centro', 'listo', VER], ['borde rojo', 'falta', ROJ], ['lana roja', '0 ovillos', ROJ], ['tienda', 'cierra 4:00 p. m.', NAo], ['camión', 'esta noche', AZU]].map(([a, b, c], i) => [num1(v, 280, 70 + i * 120, a, 50, INK), caja(v, 700, 70 + i * 120, 420, 82, b, 44, c)]), T = [14.3, 15.6, 17.0, 18.2, 19.2];
  CUSTOM.push(t => { if (!DIn(t, tCen, tDat)) return; R.forEach((r, i) => r.forEach(g => esc(g, rs(t, T[i])))); }); }
/* la alfombra con sus medidas */
tira('La <b>alfombra</b>', 130, 70, 'gold', tDat, tPro - .1);
{ const v = carta(tDat + .06, tPro - .1, .003, 222, 640), F = figura(v, 520, 320, 100), l5 = num1(v, 520, 80, '5 m', 56, INK), l4 = num1(v, 860, 320, '4 m', 56, INK), l1 = caja(v, 300, 560, 300, 76, 'borde: 1 m', 44, ROJ), c1 = cota(v, 270, 110, 770, 110, INK);
  CUSTOM.push(t => { if (!DIn(t, tDat, tPro)) return; esc(F.g, rs(t, tDat + .3)); esc(l5, rs(t, 22.1)); c1.setAttribute('opacity', t > 22.1 ? 1 : 0); esc(l4, rs(t, 22.7)); esc(l1, rs(t, 24.2)); vis1(F.i, 1); }); }
/* tres procedimientos */
tira('Tres <b>procedimientos</b>', 130, 70, 'gold', tPro, tPre - .1);
{ const v = carta(tPro + .06, tPre - .1, -.002, 222, 680), F = figura(v, 520, 170, 52), R = [['1', 'área total − área del centro', tP1x], ['2', '2 franjas 5 × 1 + 2 franjas 2 × 1', tP2x], ['3', 'perímetro × ancho', tP3x]].map(([n, a, t0], i) => [caja(v, 110, 400 + i * 100, 80, 80, n, 50, [VER, AZU, AMB][i]), num1(v, 590, 400 + i * 100, a, 42, INK), t0]);
  CUSTOM.push(t => { if (!DIn(t, tPro, tPre)) return; esc(F.g, rs(t, tPro + .2)); const k = t < tP2x ? 0 : t < tP3x ? 1 : 2; vis1(F.i, t > tP1x && k === 0 ? (Math.sin(t * 6) > 0 ? .4 : 1) : 1); F.fr.forEach(e => vis1(e, k === 1 ? .85 : 0)); vis1(F.pe, k === 2 ? 1 : 0); R.forEach(([a, b, t0]) => { esc(a, rs(t, t0)); esc(b, rs(t, t0 + .3)); }); }); }
/* la pregunta y las opciones */
tira('¿Cuáles <b>sirven</b>?', 118, 64, 'azul', tPre, tP0 - .08);
{ const v = carta(tPre + .05, tP0 - .06, .002, 212, 300), C = [1, 2, 3].map((n, i) => caja(v, 290 + i * 230, 150, 180, 110, `${n} ?`, 64, [VER, AZU, AMB][i]));
  CUSTOM.push(t => { if (!DIn(t, tPre, tP0)) return; C.forEach((g, i) => esc(g, rs(t, 40.8 + i * .35))); }); }
op4([['A', 'solo el 1'], ['B', 'el 1 y el 2'], ['C', 'el 1 y el 3'], ['D', 'los 3']], tO, tP0, { y: 548, gap: 182, z: 60 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);

/* pasos: la figura a la izquierda y las cuentas a la derecha */
const PS = [[tS1, tS2, 'PASO 1 · <b>restar</b>', [['centro: 3 × 2 =', '6 m²', VER, [55.55, 56.41]], ['total: 5 × 4 =', '20 m²', AZU, [59.58, 59.82]], ['borde: 20 − 6 =', '14 m²', ROJ, [60.3, 61.57]]], 'i'], [tS2, tS3, 'PASO 2 · <b>franjas</b>', [['2 × (5 × 1) =', '10 m²', NAR, [63.94, 64.71]], ['2 × (2 × 1) =', '4 m²', AZU, [65.32, 66.26]], ['10 + 4 =', '14 m²', ROJ, [67.03, 67.59]]], 'fr'], [tS3, tTur - .1, 'PASO 3 · <b>perímetro</b>', [['2 × (5 + 4) =', '18 m', AMB, [69.63, 70.17]], ['18 × 1 =', '18 m²', AMB, [71.03, 71.88]], ['18 ≠ 14', '✗', ROJ, [72.7, 72.8]]], 'pe']];
PS.forEach(([a, b, ti, L, modo], k) => { tira(ti, 126, 62, 'gold', a, b - .06); const v = carta(a + .06, b - .06, k % 2 ? .002 : -.002, 212, 700), F = figura(v, 520, 190, 70), R = L.map(([x, y, c], i) => [num1(v, 430, 440 + i * 110, x, 56, INK), caja(v, 820, 440 + i * 110, 230, 88, y, 56, c)]), cent = num1(v, 520, 190, '3 × 2', 44, CRE);
  CUSTOM.push(t => { if (!DIn(t, a, b)) return; esc(F.g, 1); vis1(F.i, modo === 'i' ? (t > 53 && t < 57.5 ? .55 + .45 * Math.sin(t * 6) : 1) : 1); esc(cent, modo === 'i' ? rs(t, 55.5) : 0); F.fr.forEach((e, i) => vis1(e, modo === 'fr' ? (t > (i < 2 ? 63.9 : 65.3) ? .9 : 0) : 0)); vis1(F.pe, modo === 'pe' && t > 69.5 ? 1 : 0); F.es.forEach(e => vis1(e, modo === 'pe' && t > 72.7 ? .5 + .4 * Math.sin(t * 8) : 0)); R.forEach(([x, y], i) => { tenue(x, t, L[i][3][0], .05); tenue(y, t, L[i][3][1], .05); }); }); });
/* tTur–tTur1 · turno de la película: arriba queda despejado */

/* Idris y el número más grande */
tira('Idris compra para <b>18 m²</b>', 130, 70, 'red', tIdr, tTej - .06);
{ const v = carta(tIdr + .06, tTej - .06, .003, 222, 560), R = [['compra', '18 m²', ROJ, 83.32], ['necesita', '14 m²', VER, 84.4], ['sobran', '18 − 14 = 4 m²', NAR, 85.75]].map(([a, b, c, t0], i) => [num1(v, 240, 110 + i * 150, a, 56, INK), caja(v, 690, 110 + i * 150, 480, 100, b, 58, c), t0]);
  CUSTOM.push(t => { if (!DIn(t, tIdr, tTej)) return; R.forEach(([a, b, t0]) => { esc(a, rs(t, t0)); esc(b, rs(t, t0 + .2)); }); }); }
tira('El borde <b>se cierra</b>', 130, 70, 'gold', tTej, tDia - .1);
{ const v = carta(tTej + .06, tDia - .1, -.002, 222, 520), F = figura(v, 330, 250, 56), a = caja(v, 780, 170, 380, 92, 'tejido: 14 m² ✔', 46, VER), b = caja(v, 780, 330, 380, 92, 'sobran: 4 m²', 46, NAR);
  CUSTOM.push(t => { if (!DIn(t, tTej, tDia)) return; esc(F.g, rs(t, tTej + .2)); vis1(F.o, 1); esc(a, rs(t, tCie + .1)); esc(b, rs(t, tMon + .9)); }); }
tira('Al día siguiente: <b>38 °C</b>', 130, 70, 'red', tDia, tResp - .1);
{ const v = carta(tDia + .06, tResp - .1, .003, 222, 600), th = grupo(v, 200, 300), tb = s('rect', { x: -26, y: -220, width: 52, height: 300, rx: 26, fill: '#fff', stroke: INK, 'stroke-width': 6 }, th), bb = s('circle', { cy: 110, r: 50, fill: ROJ, stroke: INK, 'stroke-width': 6 }, th), lq = s('rect', { x: -14, y: 80, width: 28, height: 0, fill: ROJ }, th), n = num1(v, 200, 40, '38 °C', 64, ROJ), L = [['4 m² de lana', NAR, 96.0], ['bufanda', ROJ, 97.97], ['gorro', ROJ, 98.47], ['guantes', ROJ, 98.84]].map(([a, c, t0], i) => [caja(v, 650, 90 + i * 120, 440, 92, a, 46, c), t0]); void tb; void bb;
  CUSTOM.push(t => { if (!DIn(t, tDia, tResp)) return; esc(th, rs(t, tDia + .2)); const h = 260 * cl((t - 95.2) / 1.0); lq.setAttribute('y', 80 - h); lq.setAttribute('height', h); esc(n, rs(t, 96.0)); L.forEach(([g, t0]) => esc(g, rs(t, t0))); }); }

/* respuesta y descartes */
respZ([['A', 'solo 1'], ['B', '1 y 2'], ['C', '1 y 3'], ['D', 'los 3']], 'B', 114, 44, tResp, { B: tV - .3, A: tDa, C: tDc, D: tDd }, fin);
razones(Z, [['B · el 1 y el 2 dan <b>14 m²</b> ✔', tV - .3, tDa - .08, 'gold'], ['A · el 2 <b>también</b> cubre el borde', tDa, tDc - .1, 'red'], ['C · el 3 cuenta <b>doble</b> las esquinas', tDc, tDd - .1, 'red'], ['D · <b>14 ≠ 18</b>: no dan lo mismo', tDd, fin, 'red']], 206, 54);
{ const v = carta(tResp + .12, fin, .002, 296, 638), Bq = [fila(v, 520, 150, 76, ['1:', '20 − 6', '=', { t: '14', caja: VER }]), fila(v, 520, 330, 76, ['2:', '10 + 4', '=', { t: '14', caja: VER }])], A = [fila(v, 520, 170, 72, ['2:', '10 + 4', '=', { t: '14 ✔', caja: VER }]), fila(v, 520, 380, 56, ['sin repetir', 'las esquinas'], { c: INK })], C = [fila(v, 520, 170, 72, ['18', '=', '14', '+', { t: '4 esquinas', caja: ROJ }])], D = [fila(v, 520, 120, 66, ['1 →', { t: '14', caja: VER }]), fila(v, 520, 280, 66, ['2 →', { t: '14', caja: VER }]), fila(v, 520, 440, 66, ['3 →', { t: '18', caja: ROJ }])];
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDa - .08 ? 0 : t < tDc - .1 ? 1 : t < tDd - .1 ? 2 : 3; Bq.forEach((F, j) => F.forEach(g => d === 0 ? tenue(g, t, tV + j * .3, .05) : esc(g, 0))); A.forEach((F, j) => F.forEach(g => d === 1 ? tenue(g, t, [105.2, 106.8][j], .05) : esc(g, 0))); C.forEach(F => F.forEach(g => d === 2 ? tenue(g, t, 109.5, .05) : esc(g, 0))); D.forEach((F, j) => F.forEach(g => d === 3 ? tenue(g, t, [112.5, 112.8, 113.2][j], .05) : esc(g, 0))); }); }

/* ---------- sonido ---------- */
[tLug, tTel, tSam, tCen, tTie, tDat, tPro, tP1x, tP2x, tP3x, tPre, tOpc, tS1, 56.8, tS2, 65.6, tS3, tTur, tIdr, tTej, 89.3, tMon, tDia, tBar, tNad, tResp, tDa, tDc, tDd, tOut, 119.4, 121.6].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Perímetro y área de figuras planas', portada: { bg0: '#7a3a2a', bg1: '#e8a060', tema1: 'Perímetro y área', tema2: 'de figuras planas', tema1Size: 88, tema2Size: 84, historieta: 'La alfombra del hotel', gancho1: '¿Quién contó dos veces', gancho2: 'las esquinas?', pregunta: 'RETO 9 · PREGUNTA 04', artY: 690, artH: 560, art: portadaArt } });
