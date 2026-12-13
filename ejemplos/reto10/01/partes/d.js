/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const PIz = Math.PI;
/* balanza: platos con su texto; g.pon(ángulo en grados) inclina la viga */
const balanza = (v, cx, cy, A, Bq) => { const g = grupo(v, cx, cy); esc(g, 1); s('path', { d: 'M-70 250 L70 250 L22 214 L12 20 L-12 20 L-22 214 Z', fill: INK }, g); const vi = s('g', {}, g); s('rect', { x: -330, y: -11, width: 660, height: 22, rx: 11, fill: INK }, vi); s('circle', { r: 24, fill: AMB, stroke: INK, 'stroke-width': 6 }, g);
  const P = [A, Bq].map((L, i) => { const p = s('g', {}, g); s('path', { d: 'M0 0 L-130 140 M0 0 L130 140', stroke: '#5d7386', 'stroke-width': 5 }, p); s('path', { d: 'M-175 140 Q0 205 175 140 Z', fill: AMB, stroke: '#c48a12', 'stroke-width': 4 }, p); L.forEach(([t, z, c], k) => tx(p, 0, 252 + k * 50, t, z, c)); return p; });
  g.pon = a => { vi.setAttribute('transform', `rotate(${a})`); P.forEach((p, i) => { const k = i ? 1 : -1, r = a * PIz / 180; p.setAttribute('transform', `translate(${(310 * k * Math.cos(r)).toFixed(1)} ${(310 * k * Math.sin(r)).toFixed(1)})`); }); }; g.pon(0); return g; };
/* gráfica de barras: vals con colores por especie; g.k(u) hace crecer las barras (u: función de la barra o número) */
const barras = (v, x, y, w, hh, vals, o = {}) => { const g = grupo(v, x, y); esc(g, 1); const mx = o.max || 20, n = vals.length, bw = w / n * .56, Y = q => hh - q / mx * hh, X = i => w / n * (i + .5), z = o.z || 30;
  for (let q = 0; q <= mx; q += 5) { s('line', { x1: 0, x2: w, y1: Y(q), y2: Y(q), stroke: '#d9d0bb', 'stroke-width': q ? 2 : 0 }, g); if (o.ejes !== false) tx(g, -16, Y(q) + z * .35, String(q), z * .9, '#5a6878', { 'text-anchor': 'end' }); }
  s('path', { d: `M0 ${-10} L0 ${hh} L${w + 10} ${hh}`, fill: 'none', stroke: INK, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  const B = vals.map((q, i) => { const c = (o.col || COLE)[i], r = s('rect', { x: X(i) - bw / 2, y: Y(q), width: bw, height: hh - Y(q), rx: 6, fill: c, stroke: o.borde || 'none', 'stroke-width': o.borde ? 5 : 0 }, g), l = tx(g, X(i), Y(q) - 10, String(q), z * 1.15, o.cn || INK), nb = o.nom !== false ? tx(g, X(i), hh + z * 1.2, (o.noms || NOME)[i], z * .85, INK) : null; void nb; return { r, l, q }; });
  g.k = u => B.forEach((b, i) => { const k = cl(typeof u === 'function' ? u(i) : u), q = b.q * k; b.r.setAttribute('y', Y(q)); b.r.setAttribute('height', Math.max(0, hh - Y(q))); b.l.setAttribute('y', Y(q) - 10); b.l.setAttribute('opacity', k > .95 ? 1 : 0); }); g.B = B; g.X = X; g.Y = Y; return g; };
const chipE = (v, x, y, k, z = 40) => { const g = grupo(v, x, y); esc(g, 1); s('rect', { x: -z * .45, y: -z * .45, width: z * .9, height: z * .9, rx: z * .2, fill: COLE[k] }, g); tx(g, z * .65, z * .35, ESP[k][0], z, INK, { 'text-anchor': 'start' }); return g; };
const letraO = (v, x, y, L, z = 40, c = INK) => { const g = grupo(v, x, y); esc(g, 1); s('circle', { r: z * .82, fill: c }, g); tx(g, 0, z * .36, L, z, CRE); return g; };

/* gancho: ¿más animales = más comida? */
tira('El error típico', 146, 66, 'red', 0.06, tLug - .12);
{ const v = carta(.1, tLug - .12, .003, 246, 640), B1 = balanza(v, 520, 170, [['12', 64, INK], ['pingüinos', 40, INK]], [['3', 64, INK], ['nutrias', 40, INK]]), q = caja(v, 520, 585, 560, 92, '¿quién come más?', 52, ROJ);
  CUSTOM.push(t => { if (!DIn(t, 0, tLug)) return; B1.pon(9 * Math.sin(t * 2.2)); esc(q, rs(t, 1.0) * (1 + .04 * Math.sin(t * 6))); }); }
tira('Valencia, España', 150, 76, 'gold', tLug, tNue - .12); tira('<b>8:30</b> de la mañana', 280, 62, 'azul', tLug + .3, tNue - .12);
/* lo que viene: una gráfica vacía, kilos por especie */
tira('Para la cocina: <b>la gráfica</b>', 130, 58, 'azul', tNue, tTab - .1);
{ const v = carta(tCom - .1, tTab - .1, -.002, 225, 690), T1 = num1(v, 520, 66, 'kg de comida al día', 52, INK), G = barras(v, 150, 150, 800, 400, [20, 20, 20, 20], { col: ['#e8eef0', '#e8eef0', '#e8eef0', '#e8eef0'], borde: '#b8c4cc', nom: true, z: 34 }), Q = [0, 1, 2, 3].map(i => num1(v, 150 + G.X(i), 360, '?', 96, ROJ)), P2 = caja(v, 520, 630, 640, 80, 'una barra por especie', 44, TUR);
  G.B.forEach(b => { b.l.setAttribute('display', 'none'); b.r.setAttribute('stroke-dasharray', '14 10'); }); G.k(1);
  CUSTOM.push(t => { if (!DIn(t, tCom, tTab)) return; esc(T1, rs(t, tCom + .1)); Q.forEach((g, i) => esc(g, rs(t, tGra + i * .15) * (1 + .06 * Math.sin(t * 5 + i)))); esc(P2, rs(t, tEsp - .3)); }); }
/* la tabla del enunciado */
tira('Su tabla', 130, 62, 'gold', tTab, tPre - .1);
tablaG(tTab + .05, tPre - .1, 225, 640, { cab: ['Especie', ['N.º de', 'animales'], ['kg por', 'animal']], X: [250, 640, 900], zC: 40, zF: 78, zT: 58, cF: COLE, filas: ESP.map(([n, a, k]) => [n, String(a), String(k)]), tN: [[tNut, tNut + .05, t6], [tPin, tPin + .05, t1k], [tLeo, tLeo + .05, t8], [tRay, tRay + .05, t2k]], act: t => t < tNut ? -1 : t < tPin ? 0 : t < tLeo ? 1 : t < tRay ? 2 : 3 });
/* la pregunta y las 4 gráficas */
tira('¿Qué gráfica muestra los <b>kg al día</b><br>de cada especie?', 136, 46, 'azul', tPre, tP0 - .08);
{ const v = carta(tO[0] - .25, tP0 - .06, .002, 282, 650), C4 = ['A', 'B', 'C', 'D'].map((L, i) => { const x0 = 20 + (i % 2) * 510, y0 = 8 + (i >> 1) * 320, q = grupo(v, 0, 0); esc(q, 1); s('rect', { x: x0, y: y0, width: 490, height: 312, rx: 18, fill: '#ffffff', stroke: '#dfe6ea', 'stroke-width': 3 }, q); const G = barras(q, x0 + 64, y0 + 50, 400, 196, OPS[L], { z: 25, noms: ['Nutrias', 'Pingüinos', 'Leones', 'Rayas'] }); letraO(q, x0 + 450, y0 + 40, L, 30); return [q, G]; });
  CUSTOM.push(t => { if (!DIn(t, tO[0] - .3, tP0)) return; C4.forEach(([q, G], i) => { esc(q, rs(t, tO[i] - .05)); G.k(k => (t - tO[i] - .1 - k * .2) / .45); q.setAttribute('opacity', t > tO[i] - .05 ? (t < (tO[i + 1] || tP0) ? 1 : .75) : 0); }); }); }
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* paso 1: la palabra «cada» pide multiplicar */
tira('PASO 1 · la palabra <b>cada</b>', 126, 60, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 220, 640), F1 = fila(v, 520, 100, 62, ['6 kilos', { t: 'cada', caja: ROJ }, 'una']), fl = s('path', { d: 'M520 170 L520 240 M488 210 L520 244 L552 210', fill: 'none', stroke: INK, 'stroke-width': 9, 'stroke-linecap': 'round' }, v), F2 = fila(v, 520, 330, 48, [{ t: 'Total', caja: INK }, '=', { t: 'animales', caja: TUR }, '×', { t: 'kg de cada uno', caja: AMB, c: INK }]), H = caja(v, 520, 520, 820, 86, '«cada» → casi siempre multiplicar', 44, VER);
  CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; F1.forEach((g, i) => esc(g, rs(t, tS1 + .9 + i * .15) * (i === 1 && t > tCad ? 1 + .07 * Math.sin(t * 8) : 1))); fl.setAttribute('opacity', t > tMul - .3 ? 1 : 0); const T2 = [tMul, tMul + .3, tAxk, 51.2, 51.7]; F2.forEach((g, i) => tenue(g, t, T2[i], .1)); esc(H, rs(t, tCad + .2)); }); }
/* paso 2: fila por fila */
tira('PASO 2 · <b>fila por fila</b>', 126, 60, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, .002, 215, 700), TF = [[54.97, 55.14, 55.28, 55.6, tFr[0]], [57.22, 57.65, 58.36, 58.45, tFr[1]], [59.91, 60.07, 60.23, 60.5, tFr[2]], [62.25, 62.52, 62.7, 63.0, tFr[3]]];
  const RW = ESP.map(([n, a, k], j) => [chipE(v, 60, 100 + j * 168, j, 40), fila(v, 740, 100 + j * 168, 68, [String(a), '×', String(k), '=', { t: `${a * k} kg`, caja: COLE[j] }])]);
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; RW.forEach(([c, F], j) => { tenue(c, t, tF[j] - .1, .15); F.forEach((g, i) => tenue(g, t, TF[j][i] - .08, .1)); }); }); }
/* paso 3: la gráfica con esas alturas */
tira('PASO 3 · la gráfica con <b>esas alturas</b>', 126, 56, 'gold', tS3, tCoc2 - .06);
{ const v = carta(tS3 + .06, tCoc2 - .06, -.002, 215, 700), G = barras(v, 140, 70, 820, 460, TOT, { z: 38 }), L = letraO(v, 870, 640, 'C', 44, VER), ok = chulo(v, 960, 640, 34), tt = num1(v, 520, 650, 'es la gráfica', 50, INK);
  CUSTOM.push(t => { if (!DIn(t, tS3, tCoc2)) return; G.k(k => (t - tS3 - .7 - k * .35) / .5); esc(tt, rs(t, tAlt)); esc(L, rs(t, tAlt + .3)); esc(ok, rs(t, tAlt + .6)); }); }
/* turno de la película (la báscula): arriba queda despejado */
tira('En la cocina', 130, 64, 'gold', tCoc2, t56 - .06);
/* 56 kilos antes de las 9 */
tira('Antes de las <b>9:00</b>', 130, 60, 'azul', t56, tTres - .06);
{ const v = carta(t56 + .06, tTres - .06, .002, 240, 420), F = fila(v, 520, 150, 70, [{ t: '18', caja: COLE[0] }, '+', { t: '12', caja: COLE[1] }, '+', { t: '16', caja: COLE[2] }, '+', { t: '10', caja: COLE[3] }, '=', { t: '56 kg', caja: INK }]), q = num1(v, 520, 320, 'de pescado al día', 48, INK);
  CUSTOM.push(t => { if (!DIn(t, t56, tTres)) return; F.forEach((g, i) => esc(g, rs(t, t56 + .1 + i * .1) * (i === 8 && t > 75.4 ? 1 + .05 * Math.sin(t * 7) : 1))); esc(q, rs(t, 75.8)); }); }
/* la balanza de nuevo: 3 nutrias pesan más que 12 pingüinos */
tira('Más animales <b>≠</b> más comida', 130, 60, 'gold', tTres, tPau - .06);
{ const v = carta(tTres + .06, tPau - .06, -.002, 230, 640), B2 = balanza(v, 520, 170, [['18 kg', 60, COLE[0]], ['3 nutrias', 38, INK]], [['12 kg', 60, COLE[1]], ['12 pingüinos', 38, INK]]);
  CUSTOM.push(t => { if (!DIn(t, tTres, tPau)) return; B2.pon(lp(0, 10, U(tMas - .3, tMas + .4, t)) + (t > tMas + .4 ? 1.2 * Math.sin((t - tMas) * 6) * Math.exp(-(t - tMas) * 1.5) : 0)); }); }
/* la gráfica de Pau: copió la columna de animales */
tira('La gráfica de <b>Pau</b>', 126, 64, 'red', tPau, tUno - .06);
{ const v = carta(tPau + .06, tUno - .06, .002, 215, 700), G = barras(v, 140, 90, 820, 400, OPS.B, { z: 36, borde: ROJ }), et = caja(v, 520, 40, 680, 64, 'copió: n.º de animales', 40, ROJ), ar = caja(v, 520, 600, 900, 76, 'el grupo más grande → el balde más grande', 38, INK), GH = s('rect', { x: 140 + G.X(2) - 819 / 4 * .56 / 2, y: 90 + G.Y(16), width: 820 / 4 * .56, height: G.Y(2) - G.Y(16), rx: 6, fill: 'none', stroke: VER, 'stroke-width': 5, 'stroke-dasharray': '12 9' }, v), n16 = num1(v, 140 + G.X(2), 90 + G.Y(16) - 14, '16', 44, VER), X1 = equis(v, 140 + G.X(2), 90 + G.Y(2) - 70, 34);
  CUSTOM.push(t => { if (!DIn(t, tPau, tUno)) return; G.k(k => (t - tPau - .4 - k * .25) / .45); esc(et, rs(t, tCop)); esc(ar, rs(t, tGru) * (t > tBal ? 1 + .04 * Math.sin(t * 7) : 1)); const g2 = t > tNec - .1 ? 1 : 0; GH.setAttribute('opacity', g2 * (.6 + .4 * Math.sin(t * 6))); esc(n16, rs(t, tNec)); esc(X1, rs(t, t16 + .1)); }); }
/* lo que faltaba (y el balde) */
tira('Faltaban <b>14 kg</b>', 130, 62, 'red', tUno, tResp - .1);
{ const v = carta(tUno + .06, tResp - .1, -.003, 250, 440), F = fila(v, 520, 130, 70, ['16 kg', '−', '2 kg', '=', { t: '14 kg', caja: ROJ }]), y0 = caja(v, 520, 320, 420, 100, '…y el balde', 60, AMB, INK);
  CUSTOM.push(t => { if (!DIn(t, tUno, tResp)) return; F.forEach((g, i) => esc(g, rs(t, tUno + .2 + i * .12))); esc(y0, rs(t, tLle + .1, .35), -6 + 3 * Math.sin(t * 3)); }); }

/* respuesta y descartes */
respZ([['A', '6·1·8·2'], ['B', '3·12·2·5'], ['C', '18·12·16·10'], ['D', '9·13·10·7']], 'C', 114, 40, tResp, { A: tDa, B: tDb, C: tCe - .3, D: tDd }, fin);
razones(Z, [['C · <b>animales × kg</b> de cada uno ✔', tCe - .3, tDa - .08, 'gold'], ['A · lo que come <b>una sola</b> nutria', tDa, tDb - .1, 'red'], ['B · los <b>animales</b> no son kilos', tDb, tDd - .1, 'red'], ['D · <b>suma</b> animales y kilos', tDd, fin, 'red']], 206, 50);
{ const v = carta(tResp + .12, fin, .002, 296, 638), GC = barras(v, 150, 70, 740, 360, TOT, { z: 32 }), FC = fila(v, 520, 560, 44, ['3×6', '·', '12×1', '·', '2×8', '·', '5×2']),
    A = [fila(v, 520, 160, 62, [{ t: '6 kg', caja: COLE[0] }, '→', 'para', { t: '1 nutria', caja: TUR }]), fila(v, 520, 330, 62, ['3 nutrias:', '3 × 6 =', { t: '18 kg', caja: VER }]), fila(v, 520, 490, 50, ['6 kg', { t: 'no alcanzan', caja: ROJ }])],
    Bq = [fila(v, 520, 170, 60, ['2 leones marinos', '≠', { t: '2 kg', caja: ROJ }]), fila(v, 520, 340, 62, ['2 × 8 =', { t: '16 kg', caja: VER }])],
    D = [fila(v, 520, 170, 70, ['3 + 6 =', { t: '9', caja: ROJ }]), fila(v, 520, 360, 70, ['3 × 6 =', { t: '18', caja: VER }])], xD = equis(v, 820, 170, 36), oD = chulo(v, 820, 360, 38);
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDa - .08 ? 0 : t < tDb - .1 ? 1 : t < tDd - .1 ? 2 : 3;
    GC.setAttribute('opacity', d === 0 ? 1 : 0); GC.k(d === 0 ? (k => (t - tCe - k * .3) / .45) : 0); FC.forEach((g, i) => d === 0 ? tenue(g, t, tCe + 1.2 + i * .12, .05) : esc(g, 0));
    A.forEach((F, j) => F.forEach(g => d === 1 ? tenue(g, t, [tDa + .2, tSeis, 102.5][j], .05) : esc(g, 0))); Bq.forEach((F, j) => F.forEach(g => d === 2 ? tenue(g, t, [105.0, tNoK][j], .05) : esc(g, 0))); D.forEach((F, j) => F.forEach(g => d === 3 ? tenue(g, t, [tSum - .2, tMlt][j], .05) : esc(g, 0))); esc(xD, d === 3 ? rs(t, 111.1) : 0); esc(oD, d === 3 ? rs(t, tMlt + .3) : 0); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[tLug, 9.4, tNur, tGra, tTab, tNut, tPin, tLeo, tRay, tPre, tO[0], tO[2], tS1, tCad - .4, tAxk, tS2, tF[0], tF[1], tF[2], tF[3], tS3, tCoc2, t56, 76.0, tTres, tPau, tGru, tCop, tUno, 94.6, 96.0, 97.0, tDa, tDb, tDd, tOut, 117.4].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Lectura de tablas y gráficas estadísticas', portada: { bg0: '#0f5f78', bg1: '#2aa6c0', tema1: 'Lectura de tablas', tema2: 'y gráficas estadísticas', tema1Size: 88, tema2Size: 64, historieta: 'La comida del acuario', gancho1: '¿Más animales,', gancho2: 'más comida?', pregunta: 'RETO 10 · PREGUNTA 01', artY: 690, artH: 560, art: portadaArt } });
