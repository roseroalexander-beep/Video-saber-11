/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
/* hexágono de panal (icono de colmena) */
const hexa = (v, x, y, r, c = MIc, o = 1) => s('path', { d: [...Array(6)].map((_, k) => `${k ? 'L' : 'M'}${(x + r * Math.cos(k * Math.PI / 3 + Math.PI / 6)).toFixed(1)} ${(y + r * Math.sin(k * Math.PI / 3 + Math.PI / 6)).toFixed(1)}`).join(' ') + 'Z', fill: c, stroke: '#b07808', 'stroke-width': 2, opacity: o }, v);

/* gancho: promediar los promedios da 24 y faltan 120 kg */
tira('El error típico', 146, 66, 'red', 0.06, tLug - .12);
{ const v = carta(.1, tLug - .12, .003, 246, 640), F1 = fila(v, 520, 100, 56, ['(30 + 24 + 18) ÷ 3 =', { t: '24', caja: ROJ }]), F2 = fila(v, 520, 250, 56, ['24 × 60 =', { t: '1440', caja: ROJ }, 'kg']), F3 = fila(v, 520, 390, 56, ['en la bodega:', { t: '1320', caja: MIE }, 'kg']), x = caja(v, 520, 545, 560, 90, 'faltan 120 kg', 54, ROJ);
  CUSTOM.push(t => { if (!DIn(t, 0, tLug)) return; F1.forEach((g, i) => esc(g, rs(t, .3 + i * .2))); F2.forEach((g, i) => esc(g, rs(t, 1.3 + i * .15))); F3.forEach((g, i) => esc(g, rs(t, 2.0 + i * .15))); esc(x, rs(t, 2.8) * (1 + .05 * Math.sin(t * 8))); }); }
tira('Socorro, Santander', 150, 72, 'gold', tLug, tEul - .12); tira('<b>Mediodía</b> · llega el comprador', 280, 56, 'azul', tAbe, tEul - .12);
/* la promesa: miel por colmena */
tira('Lo que prometa, <b>lo entrega</b>', 130, 62, 'red', tEul, tAso - .1);
{ const v = carta(tEul + .06, tAso - .1, -.003, 222, 520), H1 = [...Array(7)].map((_, k) => hexa(v, 520 + (k ? 74 * Math.cos(k * Math.PI / 3) : 0), 190 + (k ? 74 * Math.sin(k * Math.PI / 3) : 0), 40, MIc, 0)), q = num1(v, 520, 190, '?', 64, INK), L = num1(v, 520, 380, 'kg de miel por colmena', 48, MIE), P = caja(v, 520, 460, 520, 70, 'en promedio', 40, VER);
  CUSTOM.push(t => { if (!DIn(t, tEul, tAso)) return; H1.forEach((h, k) => h.setAttribute('opacity', cl((t - tEul - .3 - k * .1) / .3))); esc(q, rs(t, 15.4)); esc(L, rs(t, 15.6)); esc(P, rs(t, tPro)); }); }
/* la tabla de los tres apiarios */
tira('Tres apiarios', 130, 66, 'gold', tAso, tPre - .1);
{ const v = carta(tAso + .06, tOpc - .1, .002, 212, 700), Hd = [num1(v, 200, 70, 'apiario', 38, '#7a6a50'), num1(v, 520, 70, 'colmenas', 38, '#7a6a50'), num1(v, 840, 70, 'kg por colmena', 38, '#7a6a50')], lin = s('rect', { x: 40, y: 100, width: 960, height: 4, fill: '#e0d4b8' }, v), R = AP.map(([n, c, k], i) => { const y = 190 + i * 150, nm = num1(v, 200, y, n, 50, INK), cc = caja(v, 520, y, 140, 84, `${c}`, 56, AZU), kk = caja(v, 840, y, 140, 84, `${k}`, 56, MIE), H = [...Array(c / 5)].map((_, j) => hexa(v, 420 + (j % 6) * 20 - 330, y + 48 + Math.floor(j / 6) * 18, 9, MIc, 0)); return [nm, cc, kk, H]; });
  CUSTOM.push(t => { if (!DIn(t, tAso, tOpc)) return; Hd.forEach((g, i) => esc(g, rs(t, tAso + .3 + i * .1))); lin.setAttribute('opacity', t > tAso + .3 ? 1 : 0); R.forEach(([nm, cc, kk, H], i) => { const [a, b, c2] = [[tRob, 24.7, t30], [tLom, 29.6, t24], [tRio, 32.96, t18]][i]; esc(nm, rs(t, a)); esc(cc, rs(t, b)); esc(kk, rs(t, c2)); H.forEach((h, j) => h.setAttribute('opacity', cl((t - b - j * .05) / .2))); }); }); }
tira('¿Promedio por colmena de <b>toda</b> la asociación?', 118, 50, 'azul', tPre, tP0 - .08);
opL([['A', '<b>24</b> kg', tO[0], tO[1]], ['B', '<b>22</b> kg', tO[1], tO[2]], ['C', '<b>20</b> kg', tO[2], tO[3]], ['D', '<b>18</b> kg', tO[3], tP0]], tP0, { y: 290, hh: 120, z: 60 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* paso 1: toda la miel */
tira('PASO 1 · <b>toda</b> la miel', 126, 60, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 212, 700), R = [[10, 30, 300, tR1], [20, 24, 480, tR2], [30, 18, 540, tR3]].map(([a, b, c, t0], i) => { const y = 100 + i * 140, F = fila(v, 380, y, 60, [`${a} × ${b} =`, { t: `${c}`, caja: MIE }]), bar = s('rect', { x: 640, y: y - 30, width: 0, height: 60, rx: 12, fill: MIc }, v); return [F, bar, c, t0]; }), lin = s('rect', { x: 120, y: 500, width: 800, height: 5, fill: INK }, v), T = fila(v, 520, 590, 70, ['total:', { t: '1320 kg', caja: VER }]);
  CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; R.forEach(([F, bar, c, t0]) => { F.forEach((g, i) => tenue(g, t, t0 + i * .5, .08)); bar.setAttribute('width', 360 * c / 540 * cl((t - t0 - .5) / .6)); }); lin.setAttribute('opacity', t > tTot - .3 ? 1 : 0); T.forEach((g, i) => esc(g, rs(t, tTot + i * .3))); }); }
/* turno 62,5–68: la película cuenta las 60 colmenas; arriba queda despejado */

/* paso 3: repartir */
tira('PASO 3 · <b>repartimos</b>', 126, 60, 'gold', tS3, tMon - .06);
{ const v = carta(tS3 + .06, tMon - .06, .002, 212, 560), R1 = fila(v, 520, 70, 44, ['paso 2:', '10 + 20 + 30 =', { t: '60', caja: AZU }, 'colmenas']), F = fila(v, 520, 260, 80, [[1320, 60], '=', { t: '22', caja: VER }]), l = num1(v, 520, 450, 'kg por colmena', 46, MIE);
  CUSTOM.push(t => { if (!DIn(t, tS3, tMon)) return; R1.forEach((g, i) => esc(g, rs(t, tS3 + .3 + i * .1))); F.forEach((g, i) => tenue(g, t, [tDiv, t22 - .2, t22][i], .08)); esc(l, rs(t, t22 + .3)); }); }
/* en la montaña: la balanza de los pesos (promedio ponderado) */
tira('En la montaña: <b>pesa más El Río</b>', 130, 54, 'gold', tMon, tNor - .06);
{ const v = carta(tMon + .06, tNor - .06, -.002, 212, 600), X = k => 120 + (k - 16) * 50, ax = s('path', { d: `M${X(16)} 400 L${X(32)} 400`, stroke: INK, 'stroke-width': 5 }, v), tk = [18, 20, 22, 24, 26, 28, 30].map(k => num1(v, X(k), 440, `${k}`, 30, '#7a6a50')), St = [[30, 2], [24, 4], [18, 6]].map(([k, n]) => [...Array(n)].map((_, j) => hexa(v, X(k), 375 - j * 34, 18, MIc, 0))), fu = s('path', { d: `M${X(22)} 404 L${X(22) - 30} 470 L${X(22) + 30} 470 Z`, fill: VER }, v), f2 = num1(v, X(22), 520, '22 · equilibrio', 40, VER), m24 = s('path', { d: `M${X(24)} 120 L${X(24)} 395`, stroke: ROJ, 'stroke-width': 4, 'stroke-dasharray': '10 8' }, v), l24 = num1(v, X(24) + 70, 120, '24 ✗', 40, ROJ), cap5 = num1(v, 860, 60, '⬢ = 5 colmenas', 30, '#7a6a50');
  CUSTOM.push(t => { if (!DIn(t, tMon, tNor)) return; ax.setAttribute('opacity', t > tMon + .2 ? 1 : 0); tk.forEach((g, i) => esc(g, rs(t, tMon + .3 + i * .05))); esc(cap5, rs(t, tMon + .4)); St.forEach((S, i) => S.forEach((h, j) => h.setAttribute('opacity', cl((t - [75.9, 76.4, 77.3][i] - j * .08) / .2)))); fu.setAttribute('opacity', cl((t - tMen) / .3)); esc(f2, rs(t, tMen + .2)); m24.setAttribute('opacity', t > 79.2 ? 1 : 0); esc(l24, rs(t, 79.2)); }); }
/* la cuenta de Norberto */
tira('La cuenta de <b>Norberto</b>', 130, 66, 'red', tNor, tBod - .06);
{ const v = carta(tNor + .06, tBod - .06, .003, 222, 560), F1 = fila(v, 520, 120, 58, ['(30 + 24 + 18) ÷ 3 =', { t: '24', caja: ROJ }]), F2 = fila(v, 520, 290, 64, ['24 × 60 =', { t: '1440', caja: ROJ }, 'kg']), q = caja(v, 520, 440, 560, 80, 'promedio de promedios', 44, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tNor, tBod)) return; F1.forEach((g, i) => tenue(g, t, [tSum + .2, t24b][i], .08)); F2.forEach((g, i) => tenue(g, t, [t1440 + .1, 92.4, 93.0][i], .08)); esc(q, rs(t, 88.0)); }); }
/* lo prometido contra lo que hay */
tira('Prometido contra <b>bodega</b>', 130, 62, 'gold', tBod, tTac - .1);
{ const v = carta(tBod + .06, tTac - .1, -.002, 222, 600), q = .5, B1 = s('rect', { x: 80, y: 90, width: 0, height: 90, rx: 14, fill: ROJ }, v), t1 = num1(v, 80 + 1440 * q / 2, 135, 'prometido · 1440 kg', 38, CRE), B2 = s('rect', { x: 80, y: 230, width: 0, height: 90, rx: 14, fill: MIE }, v), t2 = num1(v, 80 + 1320 * q / 2, 275, 'bodega · 1320 kg', 38, CRE), gp = s('rect', { x: 80 + 1320 * q, y: 222, width: 120 * q, height: 106, rx: 10, fill: 'none', stroke: ROJ, 'stroke-width': 6, 'stroke-dasharray': '12 8' }, v), F = fila(v, 520, 440, 62, ['1440 − 1320 =', { t: '120 kg', caja: ROJ }]), fa = num1(v, 520, 540, 'faltan', 44, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tBod, tTac)) return; B1.setAttribute('width', 1440 * q * cl((t - tBod - .2) / .6)); esc(t1, t > tBod + .8 ? 1 : 0); B2.setAttribute('width', 1320 * q * cl((t - 95.4) / .6)); esc(t2, t > 96.0 ? 1 : 0); gp.setAttribute('opacity', t > tFal ? .6 + .4 * Math.sin(t * 7) : 0); F.forEach((g, i) => esc(g, rs(t, tFal + .2 + i * .2))); esc(fa, rs(t, 98.2)); }); }
/* Eulalia corrige */
tira('Eulalia <b>corrige</b>', 130, 66, 'gold', tTac, tResp - .1);
{ const v = carta(tTac + .06, tResp - .1, .003, 222, 520), A = caja(v, 330, 140, 220, 110, '24', 80, '#9a9a9a'), x = s('path', { d: 'M230 140 L430 140', stroke: ROJ, 'stroke-width': 12, 'stroke-linecap': 'round' }, v), f = num1(v, 520, 140, '→', 70, INK), B1 = caja(v, 710, 140, 220, 110, '22', 80, VER), F = fila(v, 520, 340, 62, ['22 × 60 =', { t: '1320 kg', caja: MIE }]), ok = chulo(v, 900, 340, 36);
  CUSTOM.push(t => { if (!DIn(t, tTac, tResp)) return; esc(A, rs(t, tTac + .2)); x.setAttribute('opacity', t > 109.5 ? 1 : 0); esc(f, rs(t, tEsc - .2)); esc(B1, rs(t, tEsc + .2)); F.forEach((g, i) => esc(g, rs(t, tFir + i * .2))); esc(ok, rs(t, tFir + .7)); }); }

/* respuesta y descartes */
respZ([['A', '24 kg'], ['B', '22 kg'], ['C', '20 kg'], ['D', '18 kg']], 'B', 114, 46, tResp, { B: tRb - .3, A: tDa, C: tDc, D: tDd }, fin);
razones(Z, [['B · 1320 ÷ 60 = <b>22</b> ✔', tRb - .3, tDa - .08, 'gold'], ['A · le da el mismo peso a <b>10</b> que a <b>30</b>', tDa, tDc - .1, 'red'], ['C · promedia <b>colmenas</b>, no miel', tDc, tDd - .1, 'red'], ['D · 18 es la <b>moda</b>', tDd, fin, 'red']], 206, 52);
{ const v = carta(tResp + .12, fin, .002, 296, 638), Bq = [fila(v, 520, 170, 66, [[1320, 60], '=', { t: '22', caja: VER }])], A = [fila(v, 520, 150, 52, ['(30 + 24 + 18) ÷ 3 =', { t: '24', caja: ROJ }]), fila(v, 520, 320, 50, ['10 colmenas pesan igual que 30'])], C = [fila(v, 520, 150, 56, ['(10 + 20 + 30) ÷ 3 =', { t: '20', caja: ROJ }]), fila(v, 520, 320, 50, ['son colmenas, no kilos'])], D = [fila(v, 520, 150, 56, ['18 kg: en', { t: '30', caja: AZU }, 'colmenas']), fila(v, 520, 320, 50, ['el valor más frecuente = moda'])];
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDa - .08 ? 0 : t < tDc - .1 ? 1 : t < tDd - .1 ? 2 : 3; Bq.forEach(F => F.forEach(g => d === 0 ? tenue(g, t, tRb, .05) : esc(g, 0))); A.forEach((F, j) => F.forEach(g => d === 1 ? tenue(g, t, [tDa + .3, 120.3][j], .05) : esc(g, 0))); C.forEach((F, j) => F.forEach(g => d === 2 ? tenue(g, t, [122.9, 125.3][j], .05) : esc(g, 0))); D.forEach((F, j) => F.forEach(g => d === 3 ? tenue(g, t, [127.6, tMod + .4][j], .05) : esc(g, 0))); }); }

/* ---------- sonido ---------- */
[tLug, tAbe, tEul, tEnt, tAso, tLom, tRio, tPre, tOpc, tO[2], tS1, tS2, tS3, tMon, tNor, t1440, tBod, tFal, tExp, tNar - .3, tTac, tAfa, tResp, tDc, tDd, tOut, 138.0].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Promedio, mediana y moda', portada: { bg0: '#2e5a26', bg1: '#d8920a', tema1: 'Promedio,', tema2: 'mediana y moda', tema1Size: 96, tema2Size: 80, historieta: 'La miel de los tres apiarios', gancho1: 'Faltan 120 kilos', gancho2: 'de miel', pregunta: 'RETO 9 · PREGUNTA 09', artY: 690, artH: 560, art: portadaArt } });
