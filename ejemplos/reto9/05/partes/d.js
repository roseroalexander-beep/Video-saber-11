/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
/* fila de 5 sillas numeradas (dibujo de la zona); devuelve las sillas y un resaltador de parejas */
const sillas = (v, cx, cy, w = 120, c = BOR) => { const g = grupo(v, cx, cy), S = [1, 2, 3, 4, 5].map(k => { const q = grupo(g, (k - 3) * w * 1.15, 0); s('rect', { x: -w / 2, y: -w * .55, width: w, height: w * .7, rx: 16, fill: c }, q); s('rect', { x: -w / 2, y: w * .1, width: w, height: w * .3, rx: 10, fill: '#5a1020' }, q); const n = num1(q, 0, -w * .2, `${k}`, w * .42, CRE); esc(n, 1); return q; }); esc(g, 1); return { g, S }; };
const arco = (v, x1, x2, y, c, h = 60) => s('path', { d: `M${x1} ${y} Q${(x1 + x2) / 2} ${y - h} ${x2} ${y}`, fill: 'none', stroke: c, 'stroke-width': 9, 'stroke-linecap': 'round' }, v);

/* gancho: ¿moneda al aire? */
tira('El error típico', 146, 66, 'red', 0.06, tLug - .12);
{ const v = carta(.1, tLug - .12, .003, 246, 640), mo = grupo(v, 520, 220), c1 = s('circle', { r: 120, fill: AMB, stroke: '#b4852a', 'stroke-width': 10 }, mo), n1 = num1(mo, 0, 0, 'juntos', 44, INK), a = caja(v, 260, 470, 340, 90, 'juntos 50 %', 46, AZU), b = caja(v, 780, 470, 380, 90, 'separados 50 %', 46, NAR), x = caja(v, 520, 580, 560, 84, 'no es 50-50', 54, ROJ); void c1;
  CUSTOM.push(t => { if (!DIn(t, 0, tLug)) return; const f = Math.cos(t * 5); mo.setAttribute('transform', `translate(520,${220 - 40 * Math.abs(Math.sin(t * 2.5))}) scale(${f * rs(t, .2)},${rs(t, .2)})`); n1.setAttribute('opacity', f > 0 ? 1 : 0); esc(a, rs(t, 1.0)); esc(b, rs(t, 1.6)); esc(x, rs(t, 2.4) * (1 + .05 * Math.sin(t * 8))); }); }
tira('Sincelejo', 150, 76, 'gold', tLug, tAmi - .12); tira('<b>9:00 p. m.</b> · faltan 5 minutos', 280, 62, 'azul', tPel, tAmi - .12);
/* 2 amigos, 1 balde */
tira('2 amigos · <b>1 balde</b>', 130, 70, 'gold', tAmi, tSil - .1);
{ const v = carta(tAmi + .06, tSil - .1, -.003, 222, 540), A = [grupo(v, 250, 230), grupo(v, 790, 230)], ba = grupo(v, 520, 250), bk = s('path', { d: 'M-70 -80 L70 -80 L50 90 L-50 90 Z', fill: ROJ }, ba), bw = [...Array(4)].map((_, i) => s('rect', { x: -60 + i * 34, y: -80, width: 14, height: 170, fill: CRE, opacity: .9 }, ba)), cr = [...Array(9)].map((_, i) => s('circle', { cx: -55 + i * 14, cy: -92 - 10 * Math.sin(i * 1.3), r: 16, fill: '#fff2c8' }, ba)), sin = caja(v, 520, 470, 860, 96, 'separados: alguien sin crispetas', 50, ROJ);
  A.forEach((q, i) => { s('circle', { cy: -70, r: 42, fill: i ? TUR : AMB }, q); s('path', { d: 'M-60 70 Q-60 -10 0 -10 Q60 -10 60 70 Z', fill: i ? TUR : AMB }, q); }); void bk; void bw; void cr;
  CUSTOM.push(t => { if (!DIn(t, tAmi, tSil)) return; A.forEach((q, i) => esc(q, 1.9 * rs(t, 14.6 + i * .5))); esc(ba, 1.5 * rs(t, tBal + .2)); A.forEach((q, i) => { if (t > tSep + .2) q.setAttribute('transform', `translate(${q._p[0] + (i ? 1 : -1) * 60 * cl((t - tSep - .2) / .5)},${q._p[1]}) scale(1.9)`); }); esc(sin, rs(t, tSep + .3)); }); }
/* 5 sillas libres, 2 al azar */
tira('5 sillas libres · <b>2 al azar</b>', 130, 64, 'azul', tSil, tPre - .1);
{ const v = carta(tSil + .06, tPre - .1, .003, 222, 640), F = sillas(v, 520, 170, 130), dd = [caja(v, 290, 380, 300, 90, '?', 60, AZU), caja(v, 750, 380, 300, 90, '?', 60, NAR)], q = num1(v, 520, 520, '«separados es más probable»', 46, INK), qq = caja(v, 520, 600, 380, 70, 'afirma Renata', 40, MOR);
  CUSTOM.push(t => { if (!DIn(t, tSil, tPre)) return; F.S.forEach((g, i) => esc(g, rs(t, 24.3 + i * .15))); const k = Math.floor((t - tAza) * 3); dd.forEach((g, i) => esc(g, rs(t, tAza + .1 + i * .2))); if (t > tAza && t < tRen) F.S.forEach((g, i) => g.setAttribute('opacity', (i === k % 5 || i === (k * 3 + 2) % 5) ? 1 : .45)); else F.S.forEach(g => g.setAttribute('opacity', 1)); esc(q, rs(t, 31.0)); esc(qq, rs(t, tRen + .2)); }); }
/* la pregunta y las opciones */
tira('¿Es <b>verdadera</b>?', 118, 64, 'azul', tPre, tP0 - .08);
opL([['A', 'No: solo 2 resultados, <b>igual de probables</b>', tO[0], tO[1]], ['B', 'No: <b>8</b> formas de quedar juntos, <b>10</b> parejas', tO[1], tO[2]], ['C', 'Sí: de 10 parejas, solo <b>2</b> son vecinas', tO[2], tO[3]], ['D', 'Sí: de 10 parejas, solo <b>4</b> son vecinas', tO[3], tP0]], tP0, { y: 300, hh: 120, z: 40 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);

/* paso 1: contar las parejas */
tira('PASO 1 · <b>todas</b> las parejas', 126, 62, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 212, 700), F1 = fila(v, 520, 110, 84, ['5', '×', '4', '=', '20']), F2 = fila(v, 520, 270, 84, ['20', '÷', '2', '=', { t: '10 parejas', caja: AZU }]), q = [caja(v, 300, 450, 300, 90, '1 y 2', 56, MOR), num1(v, 520, 450, '=', 70, INK), caja(v, 740, 450, 300, 90, '2 y 1', 56, MOR)], L = PAR.map(([i, j], k) => caja(v, 115 + (k % 5) * 202, 580 + Math.floor(k / 5) * 90, 180, 74, `${i}·${j}`, 42, (j - i === 1) ? VER : '#8a6a7a'));
  CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; F1.forEach((g, i) => tenue(g, t, [62.0, 62.4, 62.6, 63.3, 63.6][i], .05)); F2.forEach((g, i) => tenue(g, t, [64.4, 64.6, 64.8, 67.4, 67.66][i], .05)); q.forEach((g, i) => esc(g, rs(t, 65.6 + i * .5))); L.forEach((g, i) => esc(g, rs(t, 67.7 + i * .08))); }); }
/* paso 2: antes del turno, solo el título */
tira('PASO 2 · las <b>vecinas</b>', 126, 62, 'gold', tS2, tV[0] - .35);
/* tV[0]–tS3 · turno de la película: arriba queda despejado */
/* paso 3: comparar */
tira('PASO 3 · <b>comparamos</b>', 126, 62, 'gold', tS3, tFab - .06);
{ const v = carta(tS3 + .06, tFab - .06, .002, 212, 700), a = num1(v, 260, 120, 'vecinas', 56, VER), b = num1(v, 260, 300, 'separadas', 56, NAR), A = caja(v, 700, 120, 380, 110, '4 de 10', 66, VER), Bq = caja(v, 700, 300, 380, 110, '6 de 10', 66, NAR), b1 = s('rect', { x: 120, y: 450, width: 0, height: 70, rx: 18, fill: VER }, v), b2 = s('rect', { x: 120, y: 540, width: 0, height: 70, rx: 18, fill: NAR }, v), p1 = num1(v, 0, 485, '40 %', 44, CRE), p2 = num1(v, 0, 575, '60 %', 44, CRE), cm = caja(v, 520, 692, 520, 80, '60 % > 40 %', 52, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tS3, tFab)) return; esc(a, rs(t, tVec)); esc(A, rs(t, 78.4)); esc(b, rs(t, tSepb)); esc(Bq, rs(t, 80.1)); const w1 = 800 * .4 * cl((t - 78.5) / .6), w2 = 800 * .6 * cl((t - 80.2) / .6); b1.setAttribute('width', w1); b2.setAttribute('width', w2); p1.setAttribute('transform', `translate(${Math.max(190, 120 + w1 - 70)},485)`); p2.setAttribute('transform', `translate(${Math.max(190, 120 + w2 - 70)},575)`); p1.setAttribute('opacity', t > 79 ? 1 : 0); p2.setAttribute('opacity', t > 80.8 ? 1 : 0); esc(cm, rs(t, tMed + .4)); }); }
/* la moneda de Fabricio */
tira('La moneda de <b>Fabricio</b>', 130, 70, 'red', tFab, tPer - .06);
{ const v = carta(tFab + .06, tPer - .06, -.003, 222, 560), m = grupo(v, 290, 220), mc = s('circle', { r: 110, fill: AMB, stroke: '#b4852a', 'stroke-width': 10 }, m), mt = num1(m, 0, 0, '50 %', 56, INK), x1 = equis(v, 290, 220, 140, 20), r = [caja(v, 760, 150, 380, 96, 'vecinas 40 %', 48, VER), caja(v, 760, 290, 380, 96, 'separadas 60 %', 48, NAR)], tx = num1(v, 520, 470, 'la fila no es una moneda', 48, ROJ); void mc;
  CUSTOM.push(t => { if (!DIn(t, tFab, tPer)) return; const f = Math.cos(t * 6); m.setAttribute('transform', `translate(290,220) scale(${f * rs(t, tFab + .2)},${rs(t, tFab + .2)})`); mt.setAttribute('opacity', f > 0 ? 1 : 0); esc(x1, rs(t, 88.9)); r.forEach((g, i) => esc(g, rs(t, 89.3 + i * .3))); esc(tx, rs(t, 89.9)); }); }
/* la pareja (1, 5): una de las 6 separadas */
tira('Pareja <b>1·5</b>: separada', 130, 70, 'gold', tPer, tLuc - .06);
{ const v = carta(tPer + .06, tLuc - .06, .003, 222, 600), F = sillas(v, 520, 160, 130), A1 = arco(v, 520 - 2 * 150, 520 + 2 * 150, 60, ROJ, 90), L = SEP.map(([i, j], k) => caja(v, 160 + (k % 3) * 360, 400 + Math.floor(k / 3) * 110, 300, 86, `${i}·${j}`, 50, (i === 1 && j === 5) ? ROJ : NAR));
  CUSTOM.push(t => { if (!DIn(t, tPer, tLuc)) return; F.S.forEach((g, i) => { esc(g, rs(t, tPer + .2 + i * .1)); g.setAttribute('opacity', (i === 0 || i === 4) ? 1 : t > tMedio ? .55 : 1); }); A1.setAttribute('opacity', t > tS5 + .3 ? 1 : 0); L.forEach((g, i) => esc(g, rs(t, tMedio + .2 + i * .15) * (SEP[i][0] === 1 && SEP[i][1] === 5 ? 1 + .05 * Math.sin(t * 8) : 1))); }); }
/* mientras pasa el balde: 6 de 10 parejas dejan a alguien en medio */
tira('<b>6 de 10</b>: alguien en medio', 130, 64, 'gold', tLuc, tResp - .1);
{ const v = carta(tLuc + .06, tResp - .1, -.002, 222, 600), G = PAR.map(([i, j], k) => { const sep = j - i > 1, q = grupo(v, 120 + (k % 5) * 200, 160 + Math.floor(k / 5) * 220); s('rect', { x: -92, y: -72, width: 184, height: 144, rx: 20, fill: sep ? '#ffe2c8' : '#d8f0dc', stroke: sep ? NAR : VER, 'stroke-width': 6 }, q); esc(num1(q, 0, -22, `${i}·${j}`, 54, sep ? NAo : VER), 1); esc(num1(q, 0, 38, sep ? `${j - i - 1} en medio` : 'juntos', 30, INK), 1); return q; }), tot = caja(v, 520, 560, 560, 80, 'P(separados) = 6/10', 50, NAR);
  CUSTOM.push(t => { if (!DIn(t, tLuc, tResp)) return; G.forEach((g, i) => esc(g, rs(t, tLuc + .3 + i * .12) * (PAR[i][0] === 1 && PAR[i][1] === 5 && t > 107 ? 1 + .05 * Math.sin(t * 8) : 1))); esc(tot, rs(t, 101.0)); }); }

/* respuesta y descartes */
respZ([['A', '50-50'], ['B', '8 y 10'], ['C', '2 vecinas'], ['D', '4 vecinas']], 'D', 114, 44, tResp, { D: tRv - .3, A: tDa, B: tDb, C: tDc }, fin);
razones(Z, [['D · <b>4 de 10</b> vecinas: 40 % < 60 % ✔', tRv - .3, tDa - .08, 'gold'], ['A · un resultado tiene <b>4</b> parejas; el otro, <b>6</b>', tDa, tDb - .1, 'red'], ['B · el <b>8</b> cuenta el orden; el <b>10</b> no', tDb, tDc - .1, 'red'], ['C · olvida <b>2</b> parejas vecinas', tDc, fin, 'red']], 206, 54);
{ const v = carta(tResp + .12, fin, .002, 296, 638), D = [fila(v, 520, 150, 74, ['vecinas', '=', { t: '4/10', caja: VER }]), fila(v, 520, 330, 74, ['separadas', '=', { t: '6/10', caja: NAR }])], A = [fila(v, 520, 150, 70, ['juntos:', { t: '4 parejas', caja: VER }]), fila(v, 520, 330, 70, ['separados:', { t: '6 parejas', caja: NAR }])], Bq = [fila(v, 520, 150, 66, ['4 × 2 =', { t: '8', caja: MOR }, 'con orden']), fila(v, 520, 330, 66, ['20 ÷ 2 =', { t: '10', caja: AZU }, 'sin orden'])], C = [fila(v, 520, 170, 60, ['1·2', '2·3', '3·4', '4·5'], { c: VER }), fila(v, 520, 360, 70, ['son', { t: '4', caja: VER }, ', no 2'])];
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDa - .08 ? 0 : t < tDb - .1 ? 1 : t < tDc - .1 ? 2 : 3; D.forEach((F, j) => F.forEach(g => d === 0 ? tenue(g, t, tRv + j * .3, .05) : esc(g, 0))); A.forEach((F, j) => F.forEach(g => d === 1 ? tenue(g, t, [116.5, 117.7][j], .05) : esc(g, 0))); Bq.forEach((F, j) => F.forEach(g => d === 2 ? tenue(g, t, [121.7, 124.6][j], .05) : esc(g, 0))); C.forEach((F, j) => F.forEach(g => d === 3 ? tenue(g, t, [127.0, 128.5][j], .05) : esc(g, 0))); }); }

/* ---------- sonido ---------- */
[tLug, tPel, tAmi, tBal, tSep, tSil, tRen, tPre, ...tO, tS1, tEnt, tV[0], tS3, tSala, tFab, tPer, tMedio, tLuc, tPri, tTer, tLle + .7, tPar, 110.9, tResp, tDb, tDb2, tDc, tOut, 133.4, 137.4].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Probabilidad de eventos', portada: { bg0: '#3a1430', bg1: '#c8504a', tema1: 'Probabilidad', tema2: 'de eventos', tema1Size: 96, tema2Size: 92, historieta: 'Dos sillas en el cine', gancho1: 'Juntos o separados:', gancho2: 'no es 50-50', pregunta: 'RETO 9 · PREGUNTA 05', artY: 690, artH: 560, art: portadaArt } });
