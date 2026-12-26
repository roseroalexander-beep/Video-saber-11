/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const op = (e, k) => e.setAttribute('opacity', cl(k).toFixed(3));
const N1 = (...a) => { const q = num1(...a); esc(q, 1); return q; };
/* línea del tiempo: años a1..a2 entre x0 y x1; marcas y saltos en arco */
const linea = (v, x0, x1, y, a1, a2, o = {}) => { const g = grupo(v, 0, 0); esc(g, 1); const X = a => x0 + (a - a1) / (a2 - a1) * (x1 - x0);
  s('line', { x1: x0 - 10, y1: y, x2: x1 + 24, y2: y, stroke: INK, 'stroke-width': 5, 'stroke-linecap': 'round' }, g); s('path', { d: `M${x1 + 24} ${y - 10} L${x1 + 42} ${y} L${x1 + 24} ${y + 10} Z`, fill: INK }, g);
  const salto = (a, b, c, alto, w = 6) => s('path', { d: `M${X(a)} ${y} Q${(X(a) + X(b)) / 2} ${y - alto} ${X(b)} ${y}`, fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 }, g);
  const marca = (a, c, lbl, dy = 44, z = 28) => { const m = grupo(g, X(a), y); s('circle', { cx: 0, cy: 0, r: 11, fill: c, stroke: INK, 'stroke-width': 3 }, m); if (lbl) tx(m, 0, dy, lbl, z, c === GRI ? GRI : INK); return m; };
  return Object.assign(g, { X, salto, marca }); };
/* reloj de ciclo: un dial que gira, con el número de años en el centro */
const dial = (v, x, y, r, c, n) => { const g = grupo(v, x, y); s('circle', { cx: 0, cy: 0, r, fill: '#fffdf6', stroke: c, 'stroke-width': 10 }, g); for (let k = 0; k < n; k++) { const a = k / n * 2 * PI; s('line', { x1: (r - 16) * Math.sin(a), y1: -(r - 16) * Math.cos(a), x2: (r - 4) * Math.sin(a), y2: -(r - 4) * Math.cos(a), stroke: c, 'stroke-width': 4 }, g); }
  const ag = s('line', { x1: 0, y1: 0, x2: 0, y2: -(r - 24), stroke: INK, 'stroke-width': 7, 'stroke-linecap': 'round' }, g); punt(g, 0, 0, 9, INK); tx(g, 0, r * .48, String(n), r * .42, c); tx(g, 0, r + 46, 'años', 34, INK);
  return Object.assign(g, { gira: a => ag.setAttribute('transform', `rotate(${(a * 180 / PI).toFixed(1)})`) }); };
/* cigarra dibujada (ícono) */
const cigarra = (v, x, y, S, ala) => { const g = grupo(v, x, y); for (const q of [-1, 1]) s('path', { d: `M0 -10 Q${q * 70} -40 ${q * 90} 30 Q${q * 40} 20 0 6 Z`, fill: ala, 'fill-opacity': .45, stroke: INK, 'stroke-width': 3 }, g); s('ellipse', { cx: 0, cy: 10, rx: 22, ry: 46, fill: '#2a2420', stroke: INK, 'stroke-width': 3 }, g); for (const q of [-1, 1]) s('circle', { cx: q * 16, cy: -30, r: 9, fill: ROJ }, g); g.setAttribute('transform', `translate(${x} ${y}) scale(${S})`); g._s = S; return g; };
/* gancho: ¿se encuentran cuando sumas sus años? */
tira('El error típico', 146, 66, 'red', 0.06, tIll - .12);
{ const v = carta(.1, tIll - .12, .003, 246, 620), d1 = dial(v, 240, 250, 120, NAR, 13), d2 = dial(v, 800, 250, 120, ROS, 17), F = fila(v, 520, 520, 64, [{ t: '13', c: NAR }, '+', { t: '17', c: ROS }, '=', { t: '30 ?', caja: ROJ }]);
  esc(d1, 1); esc(d2, 1); CUSTOM.push(t => { if (!DIn(t, 0, tIll)) return; d1.gira(t * 1.3); d2.gira(t * .9); F.forEach((g, i) => tenue(g, t, 2.2 + i * .25, .1)); }); }
/* Illinois, primavera 2024: el bosque zumba */
tira('Illinois · primavera 2024', 150, 62, 'gold', tIll, tHan - .12); tira('El bosque zumba', 278, 52, 'azul', tZum, tHan - .12);
{ const v = carta(tIll + .5, tHan - .12, -.002, 372, 520), c1 = cigarra(v, 300, 250, 1.6, NAR), c2 = cigarra(v, 740, 250, 1.6, ROS), q = caja(v, 520, 450, 520, 80, 'salen de la tierra', 44, VER);
  CUSTOM.push(t => { if (!DIn(t, tIll, tHan)) return; for (const [c, x, k] of [[c1, 300, 0], [c2, 740, 1]]) c.setAttribute('transform', `translate(${x + 8 * Math.sin(t * 3 + k)} ${250 - 6 * Math.abs(Math.sin(t * 9 + k))}) scale(${1.6 * rs(t, tIll + .4 + k * .3)})`); esc(q, rs(t, tSal)); }); }
/* Hannah, entomóloga, las cuenta con Luisa: palitos de conteo */
tira('Hannah y Luisa cuentan cigarras', 130, 52, 'azul', tHan, tGru - .1);
{ const v = carta(tHan + .06, tGru - .1, .002, 225, 520), P = [...Array(5)].map((_, j) => { const g = s('g', {}, v); for (let i = 0; i < 4; i++) s('line', { x1: 150 + j * 170 + i * 28, y1: 160, x2: 150 + j * 170 + i * 28, y2: 300, stroke: INK, 'stroke-width': 9, 'stroke-linecap': 'round' }, g); s('line', { x1: 130 + j * 170, y1: 280, x2: 250 + j * 170, y2: 180, stroke: ROJ, 'stroke-width': 9, 'stroke-linecap': 'round' }, g); return g; }), q = N1(v, 520, 420, 'entomóloga · estudiante de Cali', 40, GRI);
  CUSTOM.push(t => { if (!DIn(t, tHan, tGru)) return; P.forEach((g, j) => op(g, U(tHan + .3 + j * .5, tHan + .5 + j * .5, t))); op(q, U(tHan + 1.2, tHan + 1.6, t)); }); }
/* hay dos grupos: uno cada 13 años, otro cada 17 */
tira('Hay 2 grupos', 130, 62, 'gold', tGru, tJun - .1);
{ const v = carta(tGru + .06, tJun - .1, -.002, 225, 560), d1 = dial(v, 260, 260, 150, NAR, 13), d2 = dial(v, 780, 260, 150, ROS, 17);
  CUSTOM.push(t => { if (!DIn(t, tGru, tJun)) return; esc(d1, rs(t, t13 - .2)); esc(d2, rs(t, t17 - .2)); d1.gira(Math.max(0, t - t13) * 2.4); d2.gira(Math.max(0, t - t17) * 1.84); }); }
/* 2024: salieron juntos; cada grupo conserva su ciclo; Luisa quiere volver */
tira('2024: ¡salida doble!', 130, 62, 'red', tJun, tPre - .1);
{ const v = carta(tJun + .06, tPre - .1, .002, 225, 540), L = linea(v, 140, 900, 300, 2024, 2100), m0 = L.marca(2024, ORO, '2024', 54, 40), a1 = L.salto(2024, 2037, NAR, 120), a2 = L.salto(2024, 2041, ROS, 180), q1 = N1(v, 760, 140, 'cada uno con su ciclo', 38, INK), q = caja(v, 520, 450, 560, 80, 'Luisa quiere volver', 42, MOR), qq = N1(v, 760, 220, '¿?', 64, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tJun, tPre)) return; esc(m0, rs(t, tJun + .2)); traza(a1, U(palabra('ciclo', tJun) - .2, palabra('ciclo', tJun) + .5, t)); traza(a2, U(palabra('ciclo', tJun), palabra('ciclo', tJun) + .7, t)); op(q1, U(palabra('conserva', tJun), palabra('conserva', tJun) + .4, t)); esc(q, rs(t, tLui + .2)); esc(qq, rs(t, palabra('doble', tLui))); }); }
/* la pregunta y las opciones */
tira('¿La próxima salida doble?', 136, 50, 'azul', tPre, tP0 - .08);
{ const v = carta(tPre + .05, tP0 - .06, .002, 232, 300), L = linea(v, 120, 900, 180, 2024, 2260), m0 = L.marca(2024, ORO, '2024', 48, 34), q = N1(v, 700, 110, '¿después de 2024?', 40, ROJ); esc(m0, 1); CUSTOM.push(t => { if (!DIn(t, tPre, tP0)) return; esc(q, rs(t, palabra('despues', tPre))); }); }
op4([['A', '2041'], ['B', '2054'], ['C', '2232'], ['D', '2245']], tO, tP0, { y: 560, gap: 182, z: 60 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* paso 1: saltos de 13 y de 17 desde 2024 */
tira('PASO 1 · saltos de <b>13</b> y de <b>17</b>', 126, 48, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 215, 650), L = linea(v, 90, 960, 330, 2024, 2080), m0 = L.marca(2024, ORO, '2024', 54, 32);
  const Y13 = [2037, 2050, 2063, 2076], Y17 = [2041, 2058, 2075], A13 = Y13.map((a, i) => L.salto(a - 13, a, NAR, 110)), A17 = Y17.map((a, i) => L.salto(a - 17, a, ROS, 200)), M13 = Y13.map(a => L.marca(a, NAR, String(a), 48, 28)), M17 = Y17.map(a => L.marca(a, ROS, String(a), -30, 28));
  const F1 = fila(v, 520, 500, 44, [{ t: '2024 + múltiplo de 13', c: NAR }]), F2 = fila(v, 520, 580, 44, [{ t: '2024 + múltiplo de 17', c: ROS }]);
  const tA = [palabra('dos', tA37), palabra('dos', tA37 + 1.4), palabra('dos', tA37 + 2.6), tMul13 + .8];
  CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; esc(m0, 1); A13.forEach((a, i) => traza(a, U(tA[i] - .4, tA[i] + .1, t))); M13.forEach((m, i) => esc(m, rs(t, tA[i]))); A17.forEach((a, i) => traza(a, U(tMul17 + i * .5, tMul17 + .5 + i * .5, t))); M17.forEach((m, i) => esc(m, rs(t, tMul17 + .5 + i * .5))); F1.forEach(g => tenue(g, t, tMul13, .1)); F2.forEach(g => tenue(g, t, tMul17, .1)); }); }
/* paso 2: múltiplo de 13 y de 17 → mínimo común múltiplo */
tira('PASO 2 · el <b>mínimo común múltiplo</b>', 126, 46, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, .002, 215, 650), F1 = fila(v, 520, 120, 44, ['años que pasan:', { t: 'múltiplo de 13', c: NAR }, 'y', { t: 'de 17', c: ROS }]), F2 = fila(v, 520, 240, 58, ['mcm(', { t: '13', c: NAR }, ',', { t: '17', c: ROS }, ')']), c1 = caja(v, 520, 350, 480, 80, '13 y 17 son primos', 42, AZU), F3 = fila(v, 520, 480, 66, [{ t: '13', c: NAR }, '×', { t: '17', c: ROS }, '=', { t: '221', caja: ROJ }]);
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; F1.forEach((g, i) => tenue(g, t, tAmb + .3 + i * .25, .1)); F2.forEach(g => tenue(g, t, tMcm, .1)); esc(c1, rs(t, tPri)); F3.forEach((g, i) => tenue(g, t, (i < 3 ? palabra('trece', tPri + 1.5) : t221) - .1 + (i < 3 ? i * .2 : 0), .1)); }); }
/* paso 3: 2024 + 221 */
tira('PASO 3 · sumamos a <b>2024</b>', 126, 52, 'gold', tS3, tBos - .06);
{ const v = carta(tS3 + .06, tBos - .06, -.002, 215, 620), L = linea(v, 100, 950, 330, 2024, 2260), m0 = L.marca(2024, ORO, '2024', 54, 32), ar = L.salto(2024, 2245, ROJ, 230, 9), m1 = L.marca(2245, ROJ, '2245', 54, 40), lb = N1(v, (L.X(2024) + L.X(2245)) / 2, 160, '+ 221', 48, ROJ), F = fila(v, 520, 520, 64, ['2024 + 221', '=', { t: '2245', caja: ROJ }]);
  CUSTOM.push(t => { if (!DIn(t, tS3, tBos)) return; esc(m0, 1); traza(ar, U(tSum, tSum + 1.2, t)); esc(lb, rs(t, tSum + .6)); esc(m1, rs(t, t2245)); F.forEach((g, i) => tenue(g, t, i ? t2245 - .1 : tSum + .2, .1)); }); }
/* turno de la película (en el bosque): arriba queda despejado */
tira('En el bosque', 130, 64, 'gold', tBos, tLu - .06);
/* humor: la cuenta de Luisa */
tira('La cuenta de Luisa', 130, 60, 'red', tLu, tRev - .1);
{ const v = carta(tLu + .06, tRev - .1, .002, 215, 560), F1 = fila(v, 520, 160, 64, [{ t: '13', c: NAR }, '+', { t: '17', c: ROS }, '=', { t: '30', c: ROJ }]), F2 = fila(v, 520, 300, 58, ['2024 + 30', '=', { t: '2054', caja: ROJ }]), q = caja(v, 520, 440, 620, 84, '«volver a Illinois»', 46, MOR);
  CUSTOM.push(t => { if (!DIn(t, tLu, tRev)) return; F1.forEach((g, i) => tenue(g, t, t30 - .2 + i * .15, .1)); F2.forEach(g => tenue(g, t, t2054 - .2, .1)); esc(q, rs(t, palabra('volver', t2054))); }); }
tira('Hannah revisa', 130, 60, 'azul', tRev, tSil - .1);
{ const v = carta(tRev + .06, tSil - .1, -.002, 215, 600), F1 = fila(v, 440, 170, 54, ['30 ÷ 13', '=', '2,3…']), F2 = fila(v, 440, 290, 54, ['30 ÷ 17', '=', '1,7…']), X1 = equis(v, 860, 170, 34), X2 = equis(v, 860, 290, 34), q = caja(v, 520, 440, 760, 84, 'en 2054 no sale ningún grupo', 42, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tRev, tSil)) return; F1.forEach(g => tenue(g, t, palabra('trece', tNo) - .2, .1)); F2.forEach(g => tenue(g, t, palabra('diecisiete', tNo) - .2, .1)); esc(X1, rs(t, palabra('trece', tNo) + .4)); esc(X2, rs(t, palabra('diecisiete', tNo) + .4)); esc(q, rs(t, tNin)); }); }
tira('Un bosque en silencio', 130, 60, 'red', tSil, tResp - .1);

/* respuesta y descartes; el truco */
respZ([['A', '2041'], ['B', '2054'], ['C', '2232'], ['D', '2245']], 'D', 114, 40, tResp, { D: tResp + .3, A: tDa, B: tDb, C: tDc }, fin);
razones(Z, [['D · 2245 − 2024 = 221 = 13 × 17 ✔', tResp + .3, tDa - .08, 'gold'], ['A · en 2041 sale el de 17, el de 13 <b>no</b>', tDa, tDb - .1, 'red'], ['B · suma los ciclos: ese año <b>no sale ninguno</b>', tDb, tDc - .1, 'red'], ['C · 16 × 13: <b>un ciclo de menos</b>', tDc, tTru - .1, 'red'], ['El truco · réstale 2024: ÷ 13 y ÷ 17 exactos', tTru, fin, 'gold']], 206, 38);
{ const v = carta(tResp + .12, fin, .002, 296, 560), CA = [['2245 − 2024', '221', '221 ÷ 13 = 17 ✔', '221 ÷ 17 = 13 ✔', VER], ['2041 − 2024', '17', '17 ÷ 13 ✗', '17 ÷ 17 = 1 ✔', ROJ], ['2054 − 2024', '30', '30 ÷ 13 ✗', '30 ÷ 17 ✗', ROJ], ['2232 − 2024', '208', '208 ÷ 13 = 16 ✔', '208 ÷ 17 ✗', ROJ], ['respuesta − 2024', '?', '÷ 13 exacto', '÷ 17 exacto', AZU]];
  const G = CA.map(([a, b, c, d, col]) => { const F1 = fila(v, 520, 130, 56, [a, '=', { t: b, caja: col }]), F2 = fila(v, 520, 300, 48, [{ t: c, c: c.includes('✗') ? ROJ : VER }]), F3 = fila(v, 520, 420, 48, [{ t: d, c: d.includes('✗') ? ROJ : VER }]); return [F1, F2, F3]; });
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDa - .08 ? 0 : t < tDb - .1 ? 1 : t < tDc - .1 ? 2 : t < tTru - .1 ? 3 : 4, t0 = [tResp + .8, tDa + .9, tDb + .9, tDc + .9, tTru + .6][d];
    G.forEach((L, j) => L.forEach((F, r) => F.forEach(g => j === d ? tenue(g, t, t0 + r * .5, .05) : esc(g, 0)))); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[tIll, tZum, tHan, tGru, tJun, tLui, tPre, tO[0], tO[2], tS1, tS2, tS3, tBos, tLu, tRev, tSil, tResp, tDb, tDc, tTru, tOut].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Sucesiones y patrones numéricos', portada: { bg0: '#4a9a3a', bg1: '#e07a20', tema1: 'Sucesiones y', tema2: 'patrones numéricos', tema1Size: 84, tema2Size: 76, historieta: 'Las cigarras de Illinois', gancho1: '¿Cuándo vuelven', gancho2: 'a encontrarse?', pregunta: 'RETO 12 · PREGUNTA 10', artY: 690, artH: 560, art: portadaArt, viva: { dir: 'caja', sello: '¡221 años!' } } });
