/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const op = (e, k) => e.setAttribute('opacity', cl(k).toFixed(3));
/* esquema de la rueda: suelo, patas, circunferencia (radio 30 m, centro a 34 m), cabinas que giran y plataforma a 4 m; S = px por metro */
const rueda = (v, cx, gy, S, o = {}) => { const g = grupo(v, 0, 0); esc(g, 1); const cy = gy - CEN * S, R = RAD * S;
  s('rect', { x: cx - 300, y: gy, width: 600, height: 16, rx: 8, fill: '#8ab04a' }, g); s('rect', { x: cx - 300, y: gy + 12, width: 600, height: 10, rx: 5, fill: '#6a8a3a' }, g);
  for (const q of [-1, 1]) s('line', { x1: cx + q * 17 * S, y1: gy, x2: cx, y2: cy, stroke: '#8a3a2a', 'stroke-width': 9, 'stroke-linecap': 'round' }, g);
  const aro = s('circle', { cx, cy, r: R, fill: 'none', stroke: INK, 'stroke-width': 6 }, g), rad = [...Array(10)].map(() => s('line', { x1: cx, y1: cy, x2: cx, y2: cy, stroke: GRI, 'stroke-width': 2.5 }, g));
  const pla = s('rect', { x: cx + R * .18, y: gy - HMN * S, width: 70, height: 7, fill: '#6a4a32' }, g); for (let i = 0; i < 6; i++) s('rect', { x: cx + R * .18 + 70 + i * 8, y: gy - HMN * S + i * HMN * S / 6, width: 8, height: 4, fill: '#6a4a32' }, g);
  const cabs = [...Array(10)].map((_, k) => { const c = s('g', {}, g); s('rect', { x: -13, y: -22, width: 26, height: 22, rx: 5, fill: k ? '#d8202e' : '#f2c230', stroke: INK, 'stroke-width': 2.5 }, c); s('rect', { x: -9, y: -18, width: 18, height: 8, fill: '#cfe6f4' }, c); return c; });
  const eje = punt(g, cx, cy, 10, ROJ);
  const set = a => { cabs.forEach((c, k) => { const b = a + k * 2 * PI / 10, x = cx + R * Math.cos(b), y = cy - R * Math.sin(b); c.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); rad[k].setAttribute('x2', x.toFixed(1)); rad[k].setAttribute('y2', y.toFixed(1)); }); };
  set(o.a ?? -PI / 2); return Object.assign(g, { set, cx, cy, gy, R, S, aro, eje, cabs, pla }); };
/* gráfica de la altura del sensor: h(t) = 34 − 30·cos(2πt/4), 2 vueltas (0 a 8 min) */
const grafica = (v, x0, y0, W, H, o = {}) => { const g = grupo(v, 0, 0); esc(g, 1); const X = t => x0 + t / 8 * W, Y = h => y0 - h / 70 * H;
  s('line', { x1: x0, y1: y0, x2: x0 + W + 30, y2: y0, stroke: INK, 'stroke-width': 4 }, g); s('line', { x1: x0, y1: y0, x2: x0, y2: y0 - H - 30, stroke: INK, 'stroke-width': 4 }, g);
  s('path', { d: `M${x0 + W + 30} ${y0 - 9} L${x0 + W + 46} ${y0} L${x0 + W + 30} ${y0 + 9} Z`, fill: INK }, g); s('path', { d: `M${x0 - 9} ${y0 - H - 30} L${x0} ${y0 - H - 46} L${x0 + 9} ${y0 - H - 30} Z`, fill: INK }, g);
  for (const m of [0, 2, 4, 6, 8]) { s('line', { x1: X(m), y1: y0, x2: X(m), y2: y0 + 10, stroke: INK, 'stroke-width': 3 }, g); esc(num1(g, X(m), y0 + 36, String(m), 26, INK), 1); }
  for (const h of [20, 40, 60]) { s('line', { x1: x0 - 10, y1: Y(h), x2: x0, y2: Y(h), stroke: INK, 'stroke-width': 3 }, g); esc(num1(g, x0 - 34, Y(h) + 9, String(h), 24, GRI), 1); }
  esc(num1(g, x0 + W + 34, y0 + 40, 'min', 26, GRI), 1); esc(num1(g, x0 + 100, y0 - H - 18, 'altura (m)', 26, GRI), 1);
  let d = ''; for (let i = 0; i <= 200; i++) { const t = 8 * i / 200, hh = CEN - RAD * Math.cos(2 * PI * t / 4); d += (i ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(hh).toFixed(1); }
  const cur = s('path', { d, fill: 'none', stroke: ROJ, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 }, g), dot = punt(g, X(0), Y(HMN), 11, ROJ);
  const lin = (h, c) => s('line', { x1: x0, y1: Y(h), x2: x0 + W, y2: Y(h), stroke: c, 'stroke-width': 4, 'stroke-dasharray': '12 10', opacity: 0 }, g);
  return Object.assign(g, { X, Y, cur, dot, l64: lin(HMX, ROJ), l4: lin(HMN, VER), l34: lin(CEN, AZU), pon(k) { traza(cur, k); const t = 8 * cl(k), hh = CEN - RAD * Math.cos(2 * PI * t / 4); dot.setAttribute('cx', X(t).toFixed(1)); dot.setAttribute('cy', Y(hh).toFixed(1)); } }); };
/* gancho: ¿el radio es la mitad de la altura máxima? */
tira('El error típico', 146, 66, 'red', 0.06, tVie - .12);
{ const v = carta(.1, tVie - .12, .003, 246, 640), E = rueda(v, 360, 600, 7.6), q = caja(v, 760, 150, 420, 96, '¿radio = 64 ÷ 2?', 46, ROJ), top = num1(v, 760, 300, 'altura máx.: 64 m', 36, INK), ln = raya(v, 360, 600 - HMX * 7.6, 360, 600, ROJ, 8, { 'stroke-dasharray': '1' });
  CUSTOM.push(t => { if (!DIn(t, 0, tVie)) return; E.set(-PI / 2 + t * .35); esc(q, rs(t, .5)); esc(top, rs(t, 1.6)); traza(ln, U(2.0, 3.2, t)); }); }
/* Viena: la rueda tiene más de 100 años y hoy está en prueba */
tira('Viena · tarde de otoño', 150, 66, 'gold', tVie, tFra - .12); tira('Prueba antes de abrir', 278, 52, 'azul', tVie + .3, tFra - .12);
{ const v = carta(tVie + .5, tFra - .12, -.002, 372, 520), E = rueda(v, 300, 470, 5.8), cent = num1(v, 760, 220, '+100', 120, ROJ), an = num1(v, 760, 290, 'años girando', 40, INK), q = caja(v, 760, 400, 330, 84, 'en prueba', 44, AZU);
  CUSTOM.push(t => { if (!DIn(t, tVie, tFra)) return; E.set(-PI / 2 + t * .3); esc(cent, rs(t, palabra('cien', tRue))); esc(an, rs(t, palabra('cien', tRue) + .3)); esc(q, rs(t, palabra('prueba', tRue))); }); }
/* el sensor: registra la altura de una cabina durante 2 vueltas a velocidad constante */
tira('El sensor de una cabina', 130, 56, 'azul', tFra, tGra - .1);
{ const v = carta(tFra + .06, tGra - .1, .002, 225, 600), E = rueda(v, 330, 560, 6.6), h1 = num1(v, 800, 190, 'altura h', 40, GRI), hv = num1(v, 800, 280, '', 84, ROJ), c1 = caja(v, 800, 400, 380, 76, '2 vueltas', 42, AZU), c2 = caja(v, 800, 500, 380, 76, 'velocidad constante', 34, VER);
  CUSTOM.push(t => { if (!DIn(t, tFra, tGra)) return; const a = -PI / 2 + Math.max(0, t - tFra - .8) * .55; E.set(a); const hh = CEN + RAD * Math.sin(a); hv._t.textContent = hh.toFixed(0) + ' m'; esc(h1, rs(t, palabra('sensor', tFra))); esc(hv, rs(t, palabra('sensor', tFra) + .3)); esc(c1, rs(t, palabra('vueltas', tGir))); esc(c2, rs(t, palabra('constante', tGir))); }); }
/* la gráfica: sube hasta 64, baja hasta 4, cada 4 minutos */
tira('La gráfica del sensor', 130, 56, 'gold', tGra, tAno - .1);
{ const v = carta(tGra + .06, tAno - .1, -.002, 225, 620), G = grafica(v, 150, 540, 780, 400), L64 = num1(v, 0, 0, '64 m', 40, ROJ), L4 = num1(v, 0, 0, '4 m', 40, VER), br = s('g', { opacity: 0 }, v);
  s('path', { d: `M${G.X(2)} ${G.Y(HMX) - 24} L${G.X(2)} ${G.Y(HMX) - 40} L${G.X(6)} ${G.Y(HMX) - 40} L${G.X(6)} ${G.Y(HMX) - 24}`, fill: 'none', stroke: AZU, 'stroke-width': 5 }, br); esc(num1(br, G.X(4), G.Y(HMX) - 54, '4 min', 38, AZU), 1);
  L64._p = [G.X(4), G.Y(HMX) + 40]; L4._p = [G.X(6), G.Y(HMN) - 16];
  CUSTOM.push(t => { if (!DIn(t, tGra, tAno)) return; G.pon(U(tGra + .2, t4m + .4, t)); op(G.l64, U(t64 - .1, t64 + .3, t)); op(G.l4, U(t4 - .1, t4 + .3, t)); esc(L64, rs(t, t64)); esc(L4, rs(t, t4)); op(br, U(t4m - .2, t4m + .3, t)); }); }
/* el informe de seguridad: 2 datos */
tira('Informe de seguridad', 130, 60, 'azul', tAno, tPre - .1);
{ const v = carta(tAno + .06, tPre - .1, .002, 225, 560), f = grupo(v, 520, 280); esc(f, 1); s('rect', { x: -400, y: -230, width: 800, height: 470, rx: 18, fill: '#fffdf6', stroke: INK, 'stroke-width': 6 }, f); s('rect', { x: -400, y: -230, width: 800, height: 86, rx: 18, fill: ROJ }, f); esc(num1(f, 0, -172, 'RIESENRAD · PRUEBA', 40, CRE), 1);
  const r1 = fila(f, 0, -40, 50, ['Centro:', { t: '___ m', c: GRI }]), r2 = fila(f, 0, 90, 50, ['Radio:', { t: '___ m', c: GRI }]), cur = s('rect', { x: 120, y: -78, width: 6, height: 50, fill: ROJ }, f);
  CUSTOM.push(t => { if (!DIn(t, tAno, tPre)) return; esc(f, rs(t, tAno + .1)); r1.forEach(g => tenue(g, t, palabra('datos', tAno) - .1, .1)); r2.forEach(g => tenue(g, t, palabra('datos', tAno) + .3, .1)); op(cur, Math.sin(t * 8) > 0 ? 1 : 0); }); }
/* la pregunta y las opciones */
tira('¿Centro y radio de la rueda?', 136, 50, 'azul', tPre, tP0 - .08);
{ const v = carta(tPre + .05, tP0 - .06, .002, 232, 300), E = rueda(v, 520, 280, 3.6), q1 = num1(v, 800, 120, 'centro: ¿?', 40, ROJ), q2 = num1(v, 800, 190, 'radio: ¿?', 40, AZU); CUSTOM.push(t => { if (!DIn(t, tPre, tP0)) return; E.set(-PI / 2 + t * .3); esc(q1, rs(t, palabra('centro', tPre))); esc(q2, rs(t, palabra('radio', tPre))); }); }
op4([['A', 'centro 32 m · radio 32 m'], ['B', 'centro 34 m · radio 30 m'], ['C', 'centro 34 m · radio 60 m'], ['D', 'centro 30 m · radio 30 m']], tO, tP0, { y: 560, gap: 182, z: 46 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* paso 1: los extremos de la gráfica */
tira('PASO 1 · los <b>extremos</b> de la gráfica', 126, 46, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 215, 640), G = grafica(v, 150, 540, 780, 410), L64 = num1(v, 0, 0, 'máximo: 64 m', 40, ROJ), L4 = num1(v, 0, 0, 'mínimo: 4 m', 40, VER); L64._p = [G.X(4) + 10, G.Y(HMX) - 40]; L4._p = [G.X(4) + 10, G.Y(HMN) - 18];
  const pM = s('circle', { cx: G.X(2), cy: G.Y(HMX), r: 22, fill: 'none', stroke: ROJ, 'stroke-width': 6, opacity: 0 }, v), pm = s('circle', { cx: G.X(4), cy: G.Y(HMN), r: 22, fill: 'none', stroke: VER, 'stroke-width': 6, opacity: 0 }, v);
  CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; G.pon(1); op(G.l64, U(tExt, tExt + .4, t)); op(G.l4, U(tExt + 1.4, tExt + 1.8, t)); op(pM, U(tExt - .2, tExt + .2, t) * (.6 + .4 * Math.sin(t * 6))); op(pm, U(tExt + 1.2, tExt + 1.6, t) * (.6 + .4 * Math.sin(t * 6))); esc(L64, rs(t, palabra('sesenta', tExt))); esc(L4, rs(t, palabra('cuatro', tExt + .6))); }); }
/* paso 2: el diámetro es la distancia entre los extremos; el radio, la mitad */
tira('PASO 2 · <b>diámetro</b> y <b>radio</b>', 126, 52, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, .002, 215, 650), E = rueda(v, 270, 590, 7.0), dia = raya(v, E.cx, E.cy - E.R, E.cx, E.cy + E.R, NAR, 10), rad = raya(v, E.cx + 14, E.cy, E.cx + 14, E.cy + E.R, AZU, 10);
  const F1 = fila(v, 730, 230, 52, [{ t: 'diámetro', c: NAR }, '=', '64 − 4']), F2 = fila(v, 730, 320, 60, ['=', { t: '60 m', caja: NAR }]), F3 = fila(v, 730, 450, 52, [{ t: 'radio', c: AZU }, '=', '60 ÷ 2']), F4 = fila(v, 730, 540, 60, ['=', { t: '30 m', caja: AZU }]);
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; E.set(-PI / 2 + .2); traza(dia, U(tDia, tDia + .8, t)); traza(rad, U(tRad, tRad + .6, t)); F1.forEach(g => tenue(g, t, tDia + .5, .1)); F2.forEach(g => tenue(g, t, t60 + .6, .1)); F3.forEach(g => tenue(g, t, tRad + .2, .1)); F4.forEach(g => tenue(g, t, t30 - .1, .1)); }); }
/* paso 3: el centro está a mitad de camino entre 64 y 4 */
tira('PASO 3 · el <b>centro</b>, a mitad de camino', 126, 46, 'gold', tS3, tRue2 - .06);
{ const v = carta(tS3 + .06, tRue2 - .06, -.002, 215, 650), G = grafica(v, 120, 560, 470, 420), F1 = fila(v, 800, 250, 48, [{ t: 'centro', c: ROJ }, '=']), F2 = fila(v, 800, 340, 50, ['(64 + 4) ÷ 2']), F3 = fila(v, 800, 430, 50, ['= 68 ÷ 2']), F4 = fila(v, 800, 530, 60, ['=', { t: '34 m', caja: ROJ }]), L34 = num1(v, 0, 0, '34', 36, AZU); L34._p = [G.X(8) + 40, G.Y(CEN) + 12];
  CUSTOM.push(t => { if (!DIn(t, tS3, tRue2)) return; G.pon(1); op(G.l64, 1); op(G.l4, 1); op(G.l34, U(t34 - .1, t34 + .4, t)); esc(L34, rs(t, t34)); F1.forEach(g => tenue(g, t, tMit, .1)); F2.forEach(g => tenue(g, t, t68 - .2, .1)); F3.forEach(g => tenue(g, t, palabra('sesenta', t68 + .5), .1)); F4.forEach(g => tenue(g, t, t34 - .1, .1)); }); }
/* turno de la película (en la rueda): arriba queda despejado */
tira('En la rueda', 130, 64, 'gold', tRue2, tEdi - .06);
/* humor: la cuenta de don Edilson */
tira('La cuenta de don Edilson', 130, 56, 'red', tEdi, tInv - .1);
{ const v = carta(tEdi + .06, tInv - .1, .002, 215, 650), E = rueda(v, 280, 600, 7.4), mal = s('circle', { cx: 280, cy: 600 - 32 * 7.4, r: 32 * 7.4, fill: 'none', stroke: ROJ, 'stroke-width': 6, 'stroke-dasharray': '16 12', opacity: 0 }, v), cero = s('circle', { cx: 280, cy: 600, r: 20, fill: ROJ, opacity: 0 }, v);
  const F1 = fila(v, 780, 180, 52, ['64 ÷ 2', '=', { t: '32', c: ROJ }]), F2 = fila(v, 780, 270, 40, [{ t: 'radio 32 · centro 32', c: ROJ }]), F3 = fila(v, 780, 380, 46, ['32 − 32', '=', { t: '0 m', caja: ROJ }]), F4 = fila(v, 780, 520, 46, ['34 − 30', '=', { t: '4 m', caja: VER }]), X = equis(v, 860, 380, 46);
  CUSTOM.push(t => { if (!DIn(t, tEdi, tInv)) return; E.set(-PI / 2 + (t - tEdi) * .35); F1.forEach(g => tenue(g, t, t32, .1)); F2.forEach(g => tenue(g, t, palabra('radio', t32) - .1, .1)); op(mal, U(palabra('centro', t32), palabra('centro', t32) + .5, t)); F3.forEach(g => tenue(g, t, tSeg, .1)); op(cero, U(palabra('suelo', tSeg) - .2, palabra('suelo', tSeg) + .2, t) * (.6 + .4 * Math.sin(t * 7))); esc(X, rs(t, tPasa + .3)); F4.forEach(g => tenue(g, t, tPasa + .2, .1)); }); }
tira('Franziska lo invita a subir', 130, 52, 'azul', tInv, tResp - .1);
{ const v = carta(tInv + .06, tResp - .1, .002, 225, 460), gb = grupo(v, 520, 200); esc(gb, 1); s('path', { d: 'M-460 -110 H460 Q490 -110 490 -80 V80 Q490 110 460 110 H120 L60 170 L70 110 H-460 Q-490 110 -490 80 V-80 Q-490 -110 -460 -110 Z', fill: '#fffdf6', stroke: INK, 'stroke-width': 7 }, gb); const q1 = num1(gb, 0, -25, '«Bitte, don Edilson…', 52, INK), q2 = num1(gb, 0, 55, '¡por la escalera!»', 56, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tInv, tResp)) return; esc(gb, rs(t, tInv + .3)); esc(q1, 1); esc(q2, rs(t, palabra('escalera', tInv))); }); }

/* respuesta y descartes */
respZ([['A', 'c 32 · r 32'], ['B', 'c 34 · r 30'], ['C', 'c 34 · r 60'], ['D', 'c 30 · r 30']], 'B', 114, 36, tResp, { B: tResp + .3, A: tDa, C: tDc, D: tDd }, fin);
razones(Z, [['B · centro a mitad de 64 y 4 · radio, mitad de 60 ✔', tResp + .3, tDa - .08, 'gold'], ['A · usa solo 64: la cabina bajaría a <b>0 m</b>', tDa, tDc - .1, 'red'], ['C · 60 es el <b>diámetro</b>, no el radio', tDc, tDd - .1, 'red'], ['D · el centro se mide desde el suelo: <b>4 + 30</b>', tDd, fin, 'red']], 206, 40);
{ const v = carta(tResp + .12, fin, .002, 296, 580), gy = 520, S = 6.2, cx = 300, aro = s('circle', { cx, cy: gy - CEN * S, r: RAD * S, fill: 'none', stroke: VER, 'stroke-width': 7 }, v), su = s('rect', { x: cx - 280, y: gy, width: 560, height: 14, rx: 7, fill: '#8ab04a' }, v), ce = punt(v, cx, gy - CEN * S, 10, ROJ), bot = punt(v, cx, gy - HMN * S, 9, VER);
  const FB = fila(v, 760, 240, 46, ['centro', '=', { t: '34', caja: VER }]), FB2 = fila(v, 760, 340, 46, ['radio', '=', { t: '30', caja: VER }]), FA = fila(v, 760, 290, 46, ['32 − 32', '=', { t: '0 m', caja: ROJ }]), FC = fila(v, 760, 290, 46, ['34 − 60', '=', { t: '−26 m', caja: ROJ }]), FD = fila(v, 760, 290, 46, ['4 + 30', '=', { t: '34', caja: VER }]);
  const caso = [[CEN, RAD, VER], [32, 32, ROJ], [CEN, 60, ROJ], [30, 30, ROJ]];
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDa - .08 ? 0 : t < tDc - .1 ? 1 : t < tDd - .1 ? 2 : 3, [c, r, col] = caso[d], k = d === 2 ? Math.min(1, U(tDc + .3, tDc + 1.2, t)) : 1, rr = d === 2 ? lp(RAD, 60, k) : r;
    aro.setAttribute('cy', (gy - c * S).toFixed(1)); aro.setAttribute('r', (rr * S).toFixed(1)); aro.setAttribute('stroke', col); ce.setAttribute('cy', (gy - c * S).toFixed(1)); bot.setAttribute('cy', (gy - (c - rr) * S).toFixed(1)); bot.setAttribute('fill', col); aro.setAttribute('clip-path', '');
    [[FB, FB2], [FA], [FC], [FD]].forEach((L, j) => L.forEach(F => F.forEach((g, i) => j === d ? tenue(g, t, [tResp + .8, tDa + 1.0, tDc + 1.2, tDd + 1.0][d] + i * .15 + (F === FB2 ? .6 : 0), .05) : esc(g, 0)))); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[tVie, tRue, tFra, tGir, tGra, tAno, tPre, tO[0], tO[2], tS1, tS2, tS3, tRue2, tEdi, tSeg, tAga, tInv, tResp, tDa, tDc, tDd, tOut].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Funciones trigonométricas: periodo y amplitud', portada: { bg0: '#e8782a', bg1: '#c8102e', tema1: 'Funciones trigonométricas', tema2: 'periodo y amplitud', tema1Size: 74, tema2Size: 70, historieta: 'La rueda de Viena', gancho1: 'La rueda no', gancho2: 'toca el suelo', pregunta: 'RETO 12 · PREGUNTA 09', artY: 690, artH: 560, art: portadaArt, viva: { dir: 'caja', sello: '¡4 m!' } } });
