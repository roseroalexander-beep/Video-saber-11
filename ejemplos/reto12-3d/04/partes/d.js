/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const op = (e, k) => e.setAttribute('opacity', cl(k).toFixed(3));
const GRI = '#6f7f8a';
/* expresión en renglón con potencias: expr(v, xc, y, z, ['T', '=', { t: '20', c }, { b: '(½)', e: 't/10', c }]) */
const expr = (v, xc, y, z, L, o = {}) => { const sp = o.sp ?? z * .2, Wd = L.map(p => p.e ? anT(p.b, z) + anT(p.e, z * .56) + z * .06 : anT(p.t ?? p, z)), T = Wd.reduce((a, b) => a + b, 0) + sp * (L.length - 1); let x = xc - T / 2;
  return L.map((p, i) => { const c0 = x + Wd[i] / 2; x += Wd[i] + sp; return p.caja ? caja(v, c0, y, Wd[i] + z * .5, z * 1.42, p.t, z, p.caja) : p.e ? pot(v, c0, y, p.b, p.e, z, p.c || INK) : num1(v, c0, y, p.t ?? p, z, p.c || o.c || INK); }); };
/* termómetro: termo(v, x, arriba, alto, color) → g.set(k 0–1) */
const termo = (v, x, y0, hh, c = ROJ) => { const g = grupo(v, 0, 0); esc(g, 1); s('rect', { x: x - 24, y: y0, width: 48, height: hh + 20, rx: 24, fill: '#fffdf6', stroke: INK, 'stroke-width': 6 }, g); for (let i = 1; i < 10; i++) s('line', { x1: x + 24, x2: x + (i % 2 ? 40 : 52), y1: y0 + hh * i / 10, y2: y0 + hh * i / 10, stroke: INK, 'stroke-width': 4 }, g);
  const f = s('rect', { x: x - 12, y: y0 + hh, width: 24, height: 30, rx: 12, fill: c }, g), b = s('circle', { cx: x, cy: y0 + hh + 34, r: 40, fill: c, stroke: INK, 'stroke-width': 6 }, g);
  g.set = (k, col) => { const H = (hh - 12) * cl(k); f.setAttribute('y', (y0 + hh + 8 - H).toFixed(1)); f.setAttribute('height', (H + 24).toFixed(1)); if (col) { f.setAttribute('fill', col); b.setAttribute('fill', col); } }; g.set(0); return g; };
/* taza humeante */
const taza = (v, x, y, r) => { const g = grupo(v, x, y); esc(g, 1); s('ellipse', { cx: 0, cy: r * .95, rx: r * 1.5, ry: r * .26, fill: '#e8e2d6', stroke: INK, 'stroke-width': 5 }, g); s('path', { d: `M${-r} ${-r * .2} L${r} ${-r * .2} Q${r * .95} ${r * .85} 0 ${r * .88} Q${-r * .95} ${r * .85} ${-r} ${-r * .2} Z`, fill: '#fffdf6', stroke: INK, 'stroke-width': 6 }, g); s('ellipse', { cx: 0, cy: -r * .2, rx: r, ry: r * .2, fill: '#b8641e', stroke: INK, 'stroke-width': 5 }, g); s('path', { d: `M${r * .92} ${r * .05} q${r * .55} ${r * .05} ${r * .3} ${r * .45} q${-r * .15} ${r * .18} ${-r * .45} ${r * .12}`, fill: 'none', stroke: INK, 'stroke-width': 6 }, g);
  g.hum = [0, 1, 2].map(i => s('path', { d: `M${(i - 1) * r * .45} ${-r * .45} q${r * .2} ${-r * .3} 0 ${-r * .6} q${-r * .2} ${-r * .3} 0 ${-r * .6}`, fill: 'none', stroke: '#9aa6ae', 'stroke-width': 7, 'stroke-linecap': 'round' }, g)); return g; };
const humea = (g, t, k = 1) => g.hum.forEach((p, i) => { p.setAttribute('transform', `translate(0 ${(-12 * ((t * .8 + i * .33) % 1)).toFixed(1)})`); op(p, k * (.9 - .8 * ((t * .8 + i * .33) % 1))); });
/* columnas apiladas: gris = la sala (20), naranja = la diferencia */
const columnas = (v, xs, yb, esc0, difs, o = {}) => xs.map((x, i) => { const g = grupo(v, 0, 0); esc(g, 1); const w = o.w ?? 150, hg = 20 * esc0, hd = difs[i] * esc0;
  const gr = s('rect', { x: x - w / 2, y: yb - hg, width: w, height: hg, rx: 8, fill: '#a8b4bc', stroke: GRI, 'stroke-width': 4 }, g), na = s('rect', { x: x - w / 2, y: yb - hg - hd, width: w, height: hd, rx: 8, fill: NAR, stroke: '#b85a10', 'stroke-width': 4 }, g);
  const L20 = num1(v, x, yb - hg / 2, '20', o.z20 ?? 40, '#fff'), Ld = num1(v, x, yb - hg - hd / 2, String(difs[i]), o.zd ?? 50, '#fff'), Lm = num1(v, x, yb + 42, ['min 0', 'min 10', 'min 20'][i], 32, INK), Lt = num1(v, x, yb - hg - hd - 32, String(20 + difs[i]), 36, INK);
  return { g, gr, na, L20, Ld, Lm, Lt, crece: k => { na.setAttribute('height', (hd * cl(k)).toFixed(1)); na.setAttribute('y', (yb - hg - hd * cl(k)).toFixed(1)); } }; });
const mitadF = (v, x1, x2, y, c = NAR) => { const g = grupo(v, 0, 0); esc(g, 1); s('path', { d: `M${x1 + 20} ${y} Q${(x1 + x2) / 2} ${y - 70} ${x2 - 30} ${y - 6}`, fill: 'none', stroke: c, 'stroke-width': 7, 'stroke-linecap': 'round' }, g); s('path', { d: `M${x2 - 58} ${y - 22} L${x2 - 28} ${y - 4} L${x2 - 52} ${y + 20}`, fill: 'none', stroke: c, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); num1(g, (x1 + x2) / 2, y - 74, '÷ 2', 36, c); return g; };

/* gancho: ¿se enfría a la mitad? */
tira('El error típico', 146, 66, 'red', 0.06, tBit - .12);
{ const v = carta(.1, tBit - .12, .003, 246, 620), A = termo(v, 300, 60, 330, ROJ), Bt = termo(v, 760, 60, 330, AZU), LA = num1(v, 300, 520, '84 °C', 56, ROJ), LB = num1(v, 760, 520, '¿42 °C?', 56, AZU), q = caja(v, 520, 572, 820, 86, '¿se enfría a la mitad cada 10 min?', 42, ROJ);
  const fl = s('path', { d: 'M420 220 H620 M590 196 L622 220 L590 244', fill: 'none', stroke: INK, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, v), l10 = num1(v, 520, 180, '10 min', 40, INK);
  CUSTOM.push(t => { if (!DIn(t, 0, tBit)) return; A.set(.84); Bt.set(lp(.84, .42, U(1.8, 3.2, t))); esc(LB, rs(t, 3.1) * (1 + .04 * Math.sin(t * 6))); op(fl, U(1.4, 1.8, t)); op(l10, U(1.5, 1.9, t)); esc(q, rs(t, 3.6)); }); }
/* Bitaco y la sala de cata */
tira('Bitaco, Valle del Cauca', 150, 70, 'gold', tBit, tExp - .12); tira('Sala de cata · <b>7:00 a. m.</b>', 278, 50, 'azul', tBit + .3, tExp - .12);
{ const v = carta(tBit + .5, tExp - .12, -.002, 372, 540), Sx = s('g', {}, v);
  [[-40, 330, 1180, 210, '#4f9a3e'], [-80, 380, 1240, 240, '#3f8a34'], [-60, 440, 1200, 260, '#2f7a2a']].forEach(([x, y, w, hh, c], i) => { s('path', { d: `M${x} ${y + 200} Q${x + w * .25} ${y - hh * .6} ${x + w * .5} ${y} T${x + w} ${y - 30} V${y + 200} Z`, fill: c }, Sx); for (let k = 0; k < 6; k++) s('path', { d: `M${x + 40} ${y + 30 + k * 26} Q${x + w * .35} ${y - hh * .35 + k * 26} ${x + w * .6} ${y + 10 + k * 22} T${x + w} ${y - 10 + k * 24}`, fill: 'none', stroke: 'rgba(170,230,100,.5)', 'stroke-width': 7 }, Sx); });
  const sol = grupo(v, 870, 110); esc(sol, 1); s('circle', { r: 56, fill: '#ffd84a' }, sol); for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; s('line', { x1: 72 * Math.cos(a), y1: 72 * Math.sin(a), x2: 98 * Math.cos(a), y2: 98 * Math.sin(a), stroke: '#ffc23a', 'stroke-width': 9, 'stroke-linecap': 'round' }, sol); }
  const T1 = taza(v, 520, 250, 80), q = caja(v, 520, 470, 640, 78, 'Doña Esmeralda · catadora', 42, VER), tMue = palabra('muestra', tEsm);
  CUSTOM.push(t => { if (!DIn(t, tBit, tExp)) return; esc(sol, rs(t, tBit + .7), t * 12); esc(T1, rs(t, tBit + 1.0) * (t > tMue && t < tMue + .8 ? 1 + .1 * Math.sin((t - tMue) * 12) : 1)); humea(T1, t); esc(q, rs(t, tEsm + .2)); }); }
/* el lote de exportación */
tira('Mañana sale el lote', 130, 58, 'red', tExp, tSal - .1);
{ const v = carta(tExp + .06, tSal - .1, .002, 225, 600), cx = grupo(v, 260, 260); esc(cx, 1); s('rect', { x: -120, y: -100, width: 240, height: 200, rx: 10, fill: '#d2a874', stroke: INK, 'stroke-width': 6 }, cx); s('rect', { x: -120, y: -30, width: 240, height: 60, fill: VER }, cx); tx(cx, 0, 16, 'TÉ', 44, '#fff'); s('line', { x1: -120, x2: 120, y1: -100, y2: -100, stroke: '#8a6a40', 'stroke-width': 10 }, cx);
  const av = grupo(v, 790, 250); esc(av, 1); s('path', { d: 'M-140 0 L120 -14 Q160 -12 160 0 Q160 12 120 14 L-140 0 Z M-10 -8 L-70 -110 L-30 -110 L50 -8 Z M-10 8 L-70 110 L-30 110 L50 8 Z M-120 -4 L-150 -60 L-125 -60 L-95 -4 Z', fill: AZU, stroke: INK, 'stroke-width': 5, 'stroke-linejoin': 'round' }, av);
  const fl = s('path', { d: 'M430 260 H600 M570 236 L602 260 L570 284', fill: 'none', stroke: INK, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, v), lx = num1(v, 520, 440, 'exportación', 50, AZU), q = caja(v, 520, 530, 760, 80, '¿viaja? → lo decide la cata', 44, TUR), tCa = palabra('cata', tExp);
  CUSTOM.push(t => { if (!DIn(t, tExp, tSal)) return; esc(cx, rs(t, tExp + .2)); op(fl, U(tExp + .8, tExp + 1.2, t)); av._p = [790 + 30 * U(tExp + 1.0, tSal, t), 250 - 20 * U(tExp + 1.0, tSal, t)]; esc(av, rs(t, tExp + 1.0)); esc(lx, rs(t, tExp + 1.3)); esc(q, rs(t, tCa - .1)); }); }
/* la sala está a 20 °C */
tira('La sala está a <b>20 °C</b>', 130, 60, 'gold', tSal, tMod - .1);
{ const v = carta(tSal + .06, tMod - .1, -.002, 225, 560), Tm = termo(v, 380, 50, 380, GRI), L = num1(v, 700, 250, '20 °C', 120, GRI), L2 = num1(v, 700, 380, 'temperatura de la sala', 34, INK);
  CUSTOM.push(t => { if (!DIn(t, tSal, tMod)) return; Tm.set(.2 * U(tSal + .2, tSal + .9, t)); esc(L, rs(t, palabra('veinte', tSal) - .05)); esc(L2, rs(t, tSal + 1.0)); }); }
/* el modelo: T = 20 + 64·(½)^(t/10) */
tira('Temperatura del té', 130, 60, 'gold', tMod, tHam - .1);
{ const v = carta(tMod + .06, tHam - .1, .002, 215, 700), E = expr(v, 520, 190, 92, ['T', '=', { t: '20', c: GRI }, '+', { t: '64', c: NAR }, '·', { b: '(½)', e: 't/10', c: TUR }]);
  const L1 = expr(v, 520, 380, 40, [{ t: 'T:', c: INK }, { t: 'temperatura del té (°C)', c: '#4a5a68' }]), L2 = expr(v, 520, 450, 40, [{ t: 't:', c: INK }, { t: 'tiempo en minutos', c: '#4a5a68' }]), L3 = expr(v, 520, 560, 38, [{ t: '20', c: GRI }, { t: '= la sala', c: GRI }, { t: '   ' }, { t: '64', c: NAR }, { t: '= lo que sobra', c: NAR }]);
  const tA = [tMod + .3, tMod + .3, palabra('veinte', tFor), palabra('mas', tFor), palabra('sesenta', tFor), palabra('por', tFor), palabra('medio', tFor)], tEl = palabra('elevado', tFor), tMi = palabra('minutos', tFor);
  CUSTOM.push(t => { if (!DIn(t, tMod, tHam)) return; E.forEach((g, i) => tenue(g, t, tA[i] - .08, .1)); esc(E[6], t > tA[6] - .08 ? rs(t, tA[6] - .08) * (t > tEl && t < tEl + 1 ? 1 + .06 * Math.sin((t - tEl) * 10) : 1) : 0); L1.forEach(g => esc(g, rs(t, tMod + .6))); L2.forEach(g => esc(g, rs(t, tMi - .1))); L3.forEach(g => esc(g, rs(t, tMi + .9))); }); }
/* la afirmación de Hamilton */
tira('Hamilton, su ayudante, afirma:', 130, 50, 'azul', tHam, tO[0] - .1);
{ const v = carta(tHam + .06, tO[0] - .1, -.002, 225, 600), gb = grupo(v, 520, 220); esc(gb, 1); s('path', { d: 'M-460 -150 H460 Q490 -150 490 -120 V100 Q490 130 460 130 H-200 L-290 210 L-260 130 H-460 Q-490 130 -490 100 V-120 Q-490 -150 -460 -150 Z', fill: '#fffdf6', stroke: INK, 'stroke-width': 7 }, gb);
  const l1 = num1(gb, 0, -60, '«Cada 10 minutos, la temperatura', 50, INK), l2 = expr(gb, 0, 40, 54, [{ t: 'se reduce' }, { t: 'a la mitad»', c: ROJ }]), q = caja(v, 520, 520, 520, 96, '¿Tiene razón?', 60, ROJ), tMi2 = palabra('mitad', tMit);
  CUSTOM.push(t => { if (!DIn(t, tHam, tO[0])) return; esc(gb, rs(t, tHam + .5)); esc(l1, 1); esc(l2[0], 1); esc(l2[1], t > tMi2 - .1 ? rs(t, tMi2 - .1) * (1 + .05 * Math.sin(t * 7)) : .0001); esc(q, rs(t, tTie) * (1 + .03 * Math.sin(t * 6))); }); }
/* la pregunta y las opciones */
tira('¿Tiene razón Hamilton?', 136, 52, 'azul', tO[0], tP0 - .08);
{ const v = carta(tO[0] + .05, tP0 - .06, .002, 232, 220); expr(v, 520, 110, 70, ['T', '=', { t: '20', c: GRI }, '+', { t: '64', c: NAR }, '·', { b: '(½)', e: 't/10', c: TUR }]).forEach(g => esc(g, 1)); }
opL([['A', 'Sí: en la expresión aparece el factor <b>½</b> cada 10 minutos', tO[0], tO[1]], ['B', 'Sí: primero baja <b>32 °C</b> y luego <b>16 °C</b>', tO[1], tO[2]], ['C', 'No: baja <b>32 °C</b> cada 10 minutos', tO[2], tO[3]], ['D', 'No: se reduce a la mitad la <b>diferencia</b> con los 20 °C de la sala', tO[3], tP0]], tP0, { y: 476, hh: 108, z: 35 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* paso 1: minuto 0 */
tira('PASO 1 · minuto <b>0</b>', 126, 56, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 215, 700), E1 = expr(v, 450, 120, 70, ['T(0)', '=', { t: '20', c: GRI }, '+', { t: '64', c: NAR }, '·', { b: '(½)', e: '0', c: TUR }]), E2 = expr(v, 450, 300, 70, [{ b: '(½)', e: '0', c: TUR }, '=', { t: '1', c: TUR }]), E3 = expr(v, 450, 480, 70, ['T(0)', '=', { t: '20', c: GRI }, '+', { t: '64', c: NAR }, '=', { t: '84 °C', caja: VER }]), Tm = termo(v, 950, 90, 440, ROJ);
  const tU = palabra('uno', tCer), t3 = [palabra('veinte', t84), palabra('mas', t84), palabra('sesenta', t84), palabra('ochenta', t84)];
  CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; E1.forEach(g => esc(g, rs(t, tS1 + .4))); E2.forEach((g, i) => tenue(g, t, i < 2 ? palabra('medio', tCer) - .1 : tU - .1, .1)); E3.forEach((g, i) => tenue(g, t, [t3[0], t3[0], t3[0], t3[1], t3[2], t3[3], t3[3]][i] - .08, .1)); Tm.set(.84 * U(t3[3] - .2, t3[3] + .5, t)); }); }
/* paso 2: minuto 10 */
tira('PASO 2 · minuto <b>10</b>', 126, 56, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, .002, 215, 700), E1 = expr(v, 450, 110, 64, ['T(10)', '=', { t: '20', c: GRI }, '+', { t: '64', c: NAR }, '·', { b: '(½)', e: '1', c: TUR }]), E2 = expr(v, 450, 270, 70, ['T(10)', '=', { t: '20', c: GRI }, '+', { t: '32', c: NAR }, '=', { t: '52 °C', caja: VER }]);
  const E3 = expr(v, 450, 430, 56, [{ t: 'la mitad:', c: AZU }, '84', '÷', '2', '=', { t: '42', c: AZU }]), q = caja(v, 450, 590, 420, 96, '52 ≠ 42', 64, ROJ), Tm = termo(v, 950, 90, 440, ROJ), gh = s('line', { x1: 900, x2: 1000, y1: 90 + 440 + 8 - 428 * .42, y2: 90 + 440 + 8 - 428 * .42, stroke: AZU, 'stroke-width': 6, 'stroke-dasharray': '12 8', opacity: 0 }, v);
  const t2 = [palabra('veinte', t52), palabra('mas', t52), palabra('treinta', t52), palabra('cincuenta', t52)], t4 = palabra('mitad', t42), t4b = palabra('cuarenta', t42);
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; E1.forEach(g => esc(g, rs(t, tS2 + .3))); E2.forEach((g, i) => tenue(g, t, [t2[0], t2[0], t2[0], t2[1], t2[2], t2[3], t2[3]][i] - .08, .1)); E3.forEach((g, i) => tenue(g, t, (i < 5 ? t4 : t4b) - .08, .1)); esc(q, rs(t, tNo - .05) * (1 + .03 * Math.sin(t * 7))); Tm.set(lp(.84, .52, U(t2[3] - .3, t2[3] + .5, t))); op(gh, U(t4b - .1, t4b + .3, t)); }); }
/* paso 3: lo que se reduce a la mitad es la diferencia con la sala */
tira('PASO 3 · ¿qué se reduce a la <b>mitad</b>?', 126, 50, 'gold', tS3, tCat - .06);
{ const v = carta(tS3 + .06, tCat - .06, -.002, 215, 700), K = columnas(v, [230, 520, 810], 590, 5.2, DIFS), M1 = mitadF(v, 230 + 60, 520 - 40, 590 - 104 - 32 * 5.2 - 20), M2 = mitadF(v, 520 + 60, 810 - 40, 590 - 104 - 16 * 5.2 - 20), Lf = caja(v, 520, 650, 560, 70, 'el 20 se queda fijo', 40, GRI), Ld = num1(v, 520, 40, 'diferencia con la sala', 40, NAR);
  CUSTOM.push(t => { if (!DIn(t, tS3, tCat)) return; K.forEach((c, i) => { esc(c.g, 1); c.crece(U(tSer[i] - .1, tSer[i] + .35, t)); esc(c.Ld, rs(t, tSer[i])); esc(c.L20, rs(t, tS3 + .3)); esc(c.Lm, rs(t, tS3 + .2)); esc(c.Lt, rs(t, tSer[i] + .3)); op(c.gr, t > tFij ? .7 + .3 * Math.sin(t * 7) : 1); }); esc(M1, rs(t, tSer[1] - .1)); esc(M2, rs(t, tSer[2] - .1)); esc(Ld, rs(t, tDif)); esc(Lf, rs(t, tFij)); }); }
/* turno de la película (la sala de cata): arriba queda despejado */
tira('En la sala de cata', 130, 64, 'gold', tCat, tAce - .06);
/* la gráfica: se acerca a 20 °C, sin bajar de ahí */
tira('Se acerca a <b>20 °C</b>… sin bajar de ahí', 130, 52, 'red', tAce, tPer - .06);
{ const v = carta(tAce + .06, tPer - .06, .002, 215, 700), x0 = 140, y0 = 560, X = m => x0 + m * 13.2, Y = T => y0 - T * 5.4;
  s('line', { x1: x0, x2: X(62), y1: y0, y2: y0, stroke: INK, 'stroke-width': 5 }, v); s('line', { x1: x0, x2: x0, y1: y0, y2: Y(92), stroke: INK, 'stroke-width': 5 }, v); [0, 10, 20, 30, 40, 50, 60].forEach(m => { s('line', { x1: X(m), x2: X(m), y1: y0, y2: y0 + 12, stroke: INK, 'stroke-width': 4 }, v); tx(v, X(m), y0 + 46, String(m), 30, INK); }); tx(v, X(60), y0 + 86, 'min', 28, '#4a5a68'); [20, 40, 60, 80].forEach(T => tx(v, x0 - 16, Y(T) + 10, String(T), 28, '#4a5a68', { 'text-anchor': 'end' })); tx(v, x0 + 10, Y(92) - 6, '°C', 30, '#4a5a68', { 'text-anchor': 'start' });
  const sal = s('line', { x1: x0, x2: X(62), y1: Y(20), y2: Y(20), stroke: GRI, 'stroke-width': 6, 'stroke-dasharray': '14 10', opacity: 0 }, v), ls = num1(v, X(48), Y(20) + 40, 'sala: 20 °C', 34, GRI);
  let d = ''; for (let m = 0; m <= 60; m += 1) d += (m ? ' L' : 'M') + X(m).toFixed(1) + ' ' + Y(TE(m)).toFixed(1); const cu = s('path', { d, fill: 'none', stroke: ROJ, 'stroke-width': 9, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': 1 }, v);
  const PT = [0, 10, 20].map(m => punt(v, X(m), Y(TE(m)), 12, ROJ)), VL = [0, 10, 20].map(m => num1(v, X(m) + 46, Y(TE(m)) - 26, String(TE(m)), 36, INK)), q = caja(v, 640, 170, 520, 82, 'nunca baja de 20 °C', 44, TUR), tN = palabra('nunca', tAce);
  CUSTOM.push(t => { if (!DIn(t, tAce, tPer)) return; op(sal, U(palabra('veinte', tAce) - .2, palabra('veinte', tAce) + .2, t)); esc(ls, rs(t, palabra('veinte', tAce))); traza(cu, U(tAce + .2, tN, t)); PT.forEach((p, i) => esc(p, rs(t, tAce + .3 + i * .4))); VL.forEach((p, i) => esc(p, rs(t, tAce + .4 + i * .4))); esc(q, rs(t, tN) * (1 + .03 * Math.sin(t * 6))); }); }
/* Hamilton confía en su mitad: espera 42, el té está a 52 */
tira('Hamilton confía en su mitad', 130, 54, 'azul', tPer, tVas - .1);
{ const v = carta(tPer + .06, tVas - .1, -.002, 215, 700), A = termo(v, 300, 70, 380, AZU), Bt = termo(v, 740, 70, 380, ROJ), LA = num1(v, 300, 590, 'espera 42 °C', 46, AZU), LB = num1(v, 740, 590, 'real: 52 °C', 46, ROJ), q = caja(v, 520, 660, 760, 70, '¡10 °C más de lo que esperaba!', 40, ROJ);
  const fu = grupo(v, 740, 34); esc(fu, 1); [-50, 0, 50].forEach((x, i) => s('path', { d: `M${x} 30 Q${x - 26} 0 ${x} -40 Q${x + 26} 0 ${x} 30 Z`, fill: ['#ffb020', '#f05a1e', '#ffb020'][i] }, fu)); const t42 = palabra('cuarenta', tSor), t52b = palabra('cincuenta', tEst);
  CUSTOM.push(t => { if (!DIn(t, tPer, tVas)) return; A.set(.42 * U(t42 - .2, t42 + .4, t)); esc(LA, rs(t, t42)); esc(Bt, rs(t, t52b - .4)); Bt.set(.52 * U(t52b - .2, t52b + .4, t)); esc(LB, rs(t, t52b)); esc(fu, t > t52b ? rs(t, t52b + .2) * (1 + .12 * Math.sin(t * 13)) : 0); esc(q, rs(t, tQuem)); }); }
/* el vaso de agua, a la temperatura de la sala */
tira('El vaso de agua', 130, 60, 'gold', tVas, tResp - .1);
{ const v = carta(tVas + .06, tResp - .1, .002, 215, 640), gv = grupo(v, 330, 300); esc(gv, 1); s('path', { d: 'M-110 -170 L110 -170 L85 170 L-85 170 Z', fill: 'rgba(200,232,248,.6)', stroke: INK, 'stroke-width': 7, 'stroke-linejoin': 'round' }, gv); s('path', { d: 'M-100 -90 L100 -90 L85 165 L-85 165 Z', fill: '#7cc4ec' }, gv);
  const Tm = termo(v, 720, 80, 400, GRI), L = num1(v, 720, 600, '20 °C', 64, GRI), tS = palabra('sala', tVas);
  const L2 = num1(v, 330, 560, 'la temperatura de la sala', 34, INK);
  CUSTOM.push(t => { if (!DIn(t, tVas, tResp)) return; esc(gv, rs(t, tVas + .3)); Tm.set(.2 * U(palabra('temperatura', tVas) - .1, palabra('temperatura', tVas) + .5, t)); esc(L, rs(t, tS - .1)); esc(L2, rs(t, tS)); }); }

/* respuesta y descartes */
respZ([['A', 'factor ½'], ['B', '−32, −16'], ['C', '−32 siempre'], ['D', 'diferencia ÷ 2']], 'D', 114, 40, tResp, { D: tResp + .3, A: tDa, B: tDb, C: tDc }, fin);
razones(Z, [['D · la <b>diferencia</b> con la sala se reduce a la mitad ✔', tResp + .3, tDa - .08, 'gold'], ['A · el ½ solo multiplica al <b>64</b>, no al 20', tDa, tDb - .1, 'red'], ['B · bajadas ciertas, pero <b>52 ≠ 42</b>', tDb, tDc - .1, 'red'], ['C · de 10 a 20 min baja <b>16</b>, no 32', tDc, fin, 'red']], 206, 42);
{ const v = carta(tResp + .12, fin, .002, 296, 620), K = columnas(v, [250, 520, 790], 470, 3.6, DIFS, { w: 130, z20: 30, zd: 38 }), M1 = mitadF(v, 250 + 50, 520 - 40, 470 - 72 - 32 * 3.6 - 16), M2 = mitadF(v, 520 + 50, 790 - 40, 470 - 72 - 16 * 3.6 - 16);
  const EA = expr(v, 520, 170, 72, ['T', '=', { t: '20', c: GRI }, '+', { t: '64', c: NAR }, '·', { b: '(½)', e: 't/10', c: TUR }]), bA = s('path', { d: '', fill: 'none', stroke: NAR, 'stroke-width': 7, 'stroke-linecap': 'round' }, v), lA = num1(v, 640, 330, 'el ½ actúa aquí', 40, NAR), xA = num1(v, 300, 330, 'no se parte', 40, GRI);
  const FB = expr(v, 520, 170, 80, ['84', '→', '52', '→', '36']), dB = [num1(v, 400, 260, '−32', 44, VER), num1(v, 640, 260, '−16', 44, VER)], EB = expr(v, 520, 420, 62, ['84', '÷', '2', '=', { t: '42', c: AZU }, { t: '≠', c: ROJ }, { t: '52', c: ROJ }]);
  const EC = expr(v, 520, 200, 80, [{ t: 'T(10) − T(20)', c: INK }]), EC2 = expr(v, 520, 360, 80, ['52', '−', '36', '=', { t: '16 °C', caja: VER }]), XC = expr(v, 520, 500, 56, [{ t: 'no 32', c: ROJ }]);
  const tA2 = palabra('factor', tDa), tB2 = palabra('bajadas', tDb), tB3 = palabra('temperatura', tDb), tC2 = palabra('diez', tDc), tC3 = palabra('dieciseis', tDc);
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDa - .08 ? 0 : t < tDb - .1 ? 1 : t < tDc - .1 ? 2 : 3;
    K.forEach((c, i) => { const on = d === 0; esc(c.g, on ? 1 : 0); [c.Ld, c.L20, c.Lm, c.Lt].forEach(e => esc(e, on ? 1 : 0)); c.crece(on ? 1 : 0); }); esc(M1, d === 0 ? rs(t, tResp + .6) : 0); esc(M2, d === 0 ? rs(t, tResp + .9) : 0);
    EA.forEach((g, i) => esc(g, d === 1 ? (i === 2 ? 1 + .05 * Math.sin(t * 6) : 1) : 0)); if (d === 1) { const a = EA[4]._p, b = EA[6]._p; bA.setAttribute('d', `M${a[0] - 40} 240 Q${a[0] - 40} 268 ${(a[0] + b[0]) / 2} 268 Q${b[0] + 70} 268 ${b[0] + 70} 240`); } op(bA, d === 1 ? U(tA2, tA2 + .4, t) : 0); esc(lA, d === 1 ? rs(t, tA2 + .2) : 0); esc(xA, d === 1 ? rs(t, tA2 + .8) : 0);
    FB.forEach((g, i) => esc(g, d === 2 ? rs(t, tDb + .2 + i * .15) : 0)); dB.forEach((g, i) => esc(g, d === 2 ? rs(t, tB2 + i * .3) : 0)); EB.forEach((g, i) => d === 2 ? tenue(g, t, tB3 - .1 + (i > 4 ? .5 : 0), .05) : esc(g, 0));
    EC.forEach(g => esc(g, d === 3 ? rs(t, tC2 - .2) : 0)); EC2.forEach((g, i) => d === 3 ? tenue(g, t, tC2 + .3 + i * .2, .05) : esc(g, 0)); XC.forEach(g => esc(g, d === 3 ? rs(t, tC3 + .5) : 0)); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[tBit, tEsm, tExp, tSal, tMod, 23.6, tHam, tTie, tO[0], 43.6, 48.1, tO[3], tS1, tS2, 72.0, tS3, 82.9, tCat, tAce, tPer, tSor, tEst, tVas, tResp, tDa, 119.5, tDc, tOut, 139.0].forEach(x => sfx('whoosh', x - .28, .2));
tSer.forEach(x => sfx('pop', x, .5)); tSer2.forEach(x => sfx('pop', x, .55));
finish({ EN, tOut, tema: 'Funciones exponenciales y logarítmicas', portada: { bg0: '#1f7a4a', bg1: '#e88a2a', tema1: 'Funciones exponenciales', tema2: 'y logarítmicas', tema1Size: 72, tema2Size: 72, historieta: 'La cata de Bitaco', gancho1: '¿La mitad', gancho2: 'de qué?', pregunta: 'RETO 12 · PREGUNTA 04', artY: 690, artH: 560, art: portadaArt, viva: { dir: 'caja', sello: '¡QUEMA!' } } });
