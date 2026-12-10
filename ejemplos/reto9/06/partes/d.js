/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const PIz = Math.PI;
/* torta (diagrama circular) en SVG: P = [[valor %, destino k]]; u(t) = cuánto de cada porción está dibujado */
const arcoD = (r, a0, a1) => { if (a1 - a0 >= 2 * PIz - 1e-4) return `M${r} 0 A${r} ${r} 0 1 1 ${-r} 0 A${r} ${r} 0 1 1 ${r} 0 Z`; const L = a1 - a0 > PIz ? 1 : 0; return `M0 0 L${(r * Math.cos(a0)).toFixed(1)} ${(r * Math.sin(a0)).toFixed(1)} A${r} ${r} 0 ${L} 1 ${(r * Math.cos(a1)).toFixed(1)} ${(r * Math.sin(a1)).toFixed(1)} Z`; };
const torta = (v, cx, cy, r, P, o = {}) => { const g = grupo(v, cx, cy); esc(g, 1); s('circle', { r: r + 6, fill: 'rgba(36,48,30,.08)' }, g); let a0 = -PIz / 2; const S = P.map(([val, k]) => { const a1 = a0 + val / 100 * 2 * PIz, p = s('path', { d: arcoD(r, a0, a1), fill: COL[k], stroke: CRE, 'stroke-width': 5 }, g), am = (a0 + a1) / 2, fu = val < 9, lab = val > 0 && o.lab !== false ? num1(g, Math.cos(am) * r * (fu ? 1.2 : .6), Math.sin(am) * r * (fu ? 1.2 : .6), `${val}`, o.z || Math.min(44, r * .3), fu ? INK : CRE) : null; if (lab) esc(lab, 1); const q = { p, lab, a0, a1 }; a0 = a1; return q; });
  g.dibuja = u => S.forEach((q, i) => { const k = typeof u === 'function' ? u(i) : u; q.p.setAttribute('d', k > .001 ? arcoD(r, q.a0, q.a0 + (q.a1 - q.a0) * k) : 'M0 0'); if (q.lab) q.lab.setAttribute('opacity', k > .9 ? 1 : 0); }); return g; };
/* barra apilada: P = [[valor, destino k, texto]] sobre un ancho W */
const barra = (v, x0, y, W, hh, P, tot = 100) => { const g = grupo(v, 0, 0); esc(g, 1); let x = x0; const S = P.map(([val, k, tx]) => { const w = W * val / tot, q = grupo(g, x + w / 2, y); esc(q, 1); s('rect', { x: -w / 2 + 2, y: -hh / 2, width: w - 4, height: hh, rx: 12, fill: COL[k] }, q); if (tx) esc(num1(q, 0, 0, tx, Math.min(40, hh * .5), CRE), 1); x += w; return q; }); g.S = S; return g; };
const chipD = (v, x, y, k, z = 34) => { const g = grupo(v, x, y); esc(g, 1); s('rect', { x: -14, y: -14, width: 28, height: 28, rx: 7, fill: COL[k] }, g); const n = num1(g, 22 + anT(NOM[k], z) / 2, 0, NOM[k], z, INK); esc(n, 1); return g; };

/* gancho: el mismo 35 % sobre dos totales distintos */
tira('El error típico', 146, 66, 'red', 0.06, tLug - .12);
{ const v = carta(.1, tLug - .12, .003, 246, 640), big = num1(v, 520, 120, '35 %', 120, NAR), F1 = fila(v, 520, 300, 64, ['35 % de', { t: '80 kg', caja: VER }, '=', { t: '28 kg', caja: NAR }]), F2 = fila(v, 520, 430, 64, ['35 % de', { t: '100 kg', caja: CAF }, '=', { t: '35 kg', caja: NAR }]), x = caja(v, 520, 565, 660, 86, 'no es el mismo 35 %', 50, ROJ);
  CUSTOM.push(t => { if (!DIn(t, 0, tLug)) return; esc(big, rs(t, .3) * (1 + .04 * Math.sin(t * 5))); F1.forEach((g, i) => esc(g, rs(t, .9 + i * .15))); F2.forEach((g, i) => esc(g, rs(t, 1.6 + i * .15))); esc(x, rs(t, 2.5) * (1 + .05 * Math.sin(t * 8))); }); }
tira('Soacha', 150, 76, 'gold', tLug, tCaj - .12); tira('<b>11:00</b> de la mañana', 280, 62, 'azul', tLug + .3, tCaj - .12); tira('Llegan al <b>mediodía</b>', 150, 70, 'azul', tJac, tCar - .12);
/* una puerta entra, cuatro salen */
{ const v = carta(tCaj + .06, tJac - .1, -.003, 200, 600), e = caja(v, 150, 300, 230, 110, 'entra', 54, INK), A = [0, 1, 2, 3].map(k => { const y = 90 + k * 140, p = s('path', { d: `M270 300 C470 300 470 ${y} 600 ${y}`, fill: 'none', stroke: COL[k], 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-dasharray': 520, 'stroke-dashoffset': 520 }, v); return [p, chipD(v, 640, y, k, 54)]; });
  CUSTOM.push(t => { if (!DIn(t, tCaj, tJac)) return; esc(e, rs(t, tCaj + .2)); A.forEach(([p, c], k) => { const u = cl((t - tSal - k * .25) / .5); p.setAttribute('stroke-dashoffset', 520 * (1 - u)); esc(c, rs(t, tSal + .3 + k * .25)); }); }); }
/* el cartel tiene que mostrar TODO */
{ const v = carta(tCar + .06, tMes - .1, .003, 360, 520), A = caja(v, 520, 110, 920, 110, 'destino de TODO lo donado', 50, VER), B1 = num1(v, 520, 270, '= 100 %', 96, INK), Q = caja(v, 520, 420, 640, 90, 'si algo falta, preguntan', 46, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tCar, tMes)) return; esc(A, rs(t, tCar + .4)); esc(B1, rs(t, tTod) * (1 + .05 * Math.sin(t * 7) * (t < tTod + 1 ? 1 : 0))); esc(Q, rs(t, tFal + .2)); }); }
/* este mes: 80 % aptos y 20 % compostaje; de los aptos: 50, 35 y 15 */
tira('Este mes', 130, 64, 'gold', tMes, tPre - .1);
{ const v = carta(tMes + .06, tOpc - .1, -.002, 222, 690), t1 = num1(v, 520, 70, 'todo lo recibido = 100 %', 44, INK), B1 = barra(v, 60, 160, 920, 96, [[80, 1, '80 % aptos'], [20, 3, '20 %']]), cm = num1(v, 890, 240, 'compostaje', 34, CAF), gu = s('path', { d: 'M62 220 L62 280 L80 300 L960 300 L978 280 L978 220', fill: 'none', stroke: VER, 'stroke-width': 0, 'stroke-dasharray': '10 10' }, v),
    t2 = num1(v, 520, 360, 'los aptos = 100 %', 44, VER), B2 = barra(v, 60, 450, 920, 96, [[50, 0, '50 %'], [35, 1, '35 %'], [15, 2, '15 %']]), L = [0, 1, 2].map(k => chipD(v, 80 + k * 330, 560, k, 36)), Q = s('path', { d: 'M60 220 L60 380 M796 220 L978 380', fill: 'none', stroke: 'rgba(63,138,58,.55)', 'stroke-width': 4, 'stroke-dasharray': '10 8' }, v);
  CUSTOM.push(t => { if (!DIn(t, tMes, tOpc)) return; esc(t1, rs(t, tMes + .2)); B1.S.forEach((g, i) => esc(g, rs(t, [t80, t20][i]))); esc(cm, rs(t, tCom)); gu.setAttribute('stroke-width', 0); esc(t2, rs(t, tApt + .1)); B2.S.forEach((g, i) => esc(g, rs(t, [t50, t35, t15][i]))); L.forEach((g, i) => esc(g, rs(t, [t50, t35, t15][i] + .3))); Q.setAttribute('opacity', t > tApt ? 1 : 0); }); }
/* la pregunta y las cuatro tortas */
tira('¿Qué diagrama muestra el destino de <b>todos</b>?', 118, 54, 'azul', tPre, tP0 - .08);
{ const v = carta(tOpc + .06, tP0 - .06, .002, 190, 740), L = [0, 1, 2, 3].map(k => chipD(v, 40 + k * 262, 50, k, 36)), T = ['A', 'B', 'C', 'D'].map((le, i) => { const cx = 270 + (i % 2) * 500, cy = 235 + Math.floor(i / 2) * 320, q = grupo(v, cx, cy); esc(q, 1); const P = OPS[le].map((val, k) => [val, k]).filter(([val]) => val > 0), tt = torta(q, 60, 0, 140, P, { z: 40 }), c = s('circle', { cx: -150, cy: -110, r: 34, fill: i === 3 ? INK : INK }, q), l = num1(q, -150, -110, le, 40, CRE); esc(l, 1); void c; return [q, tt]; });
  CUSTOM.push(t => { if (!DIn(t, tOpc, tP0)) return; L.forEach((g, i) => esc(g, rs(t, tOpc + .3 + i * .45))); T.forEach(([q, tt], i) => { esc(q, rs(t, tO[i] - .05)); tt.dibuja(k => cl((t - tO[i] - .1 - k * .45) / .5)); q.setAttribute('opacity', t > tO[i] - .05 ? (t < (tO[i + 1] || tP0) ? 1 : .8) : 0); }); }); }
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* turno 57–62: la báscula de la película hace el paso 1; arriba queda despejado */

/* paso 2: repartir solo los 80 kg */
tira('PASO 2 · repartimos solo <b>80 kg</b>', 126, 60, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, -.002, 212, 640), top = fila(v, 520, 70, 46, [{ t: '80 kg', caja: VER }, 'aptos', '·', { t: '20 kg', caja: CAF }, 'compostaje']), R = [['50 %', 0, '40 kg', t40], ['35 %', 1, '28 kg', t28], ['15 %', 2, '12 kg', t12]].map(([p, k, r], i) => fila(v, 470, 220 + i * 140, 62, [p, 'de 80 =', { t: r, caja: COL[k] }])), N = [0, 1, 2].map(k => chipD(v, 820, 220 + k * 140, k, 34));
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; top.forEach((g, i) => esc(g, rs(t, tSolo + i * .1))); const T0 = [[tMit, tMit + .1, t40 - .2, t40], [t35b, t35b + .3, 68.4, t28], [t15b, t15b + .15, 71.6, t12]]; R.forEach((F, j) => F.forEach((g, i) => tenue(g, t, T0[j][i], .08))); N.forEach((g, i) => esc(g, rs(t, [t40, t28, t12][i] + .25))); }); }
/* paso 3: comprobar y armar la torta */
tira('PASO 3 · <b>comprobamos</b>', 126, 60, 'gold', tS3, tBod - .06);
{ const v = carta(tS3 + .06, tBod - .06, .002, 212, 690), F = fila(v, 520, 80, 66, [{ t: '40', caja: NAR }, '+', { t: '28', caja: VER }, '+', { t: '12', caja: AZU }, '+', { t: '20', caja: CAF }, '=', { t: '100', caja: INK }]), TT = torta(v, 330, 420, 210, DES.map((val, k) => [val, k]), { z: 46 }), L = [0, 1, 2, 3].map(k => chipD(v, 640, 300 + k * 80, k, 38)), ok = caja(v, 800, 640, 300, 70, 'todo: 100 kg', 40, VER);
  CUSTOM.push(t => { if (!DIn(t, tS3, tBod)) return; const T0 = [tSum, tSum2 - .1, tSum2, tSum3 - .1, tSum3, tSum4 - .1, tSum4, tCien - .1, tCien]; F.forEach((g, i) => tenue(g, t, T0[i], .08)); const TS = [tSum, tSum2, tSum3, tSum4]; TT.dibuja(k => cl((t - TS[k]) / .5)); L.forEach((g, i) => esc(g, rs(t, TS[i] + .2))); esc(ok, rs(t, tCien + .3)); }); }
/* en la bodega: hogares es el 28 % de todo */
tira('En la bodega: <b>hogares</b>', 130, 64, 'gold', tBod, tMax - .06);
{ const v = carta(tBod + .06, tMax - .06, -.003, 222, 560), A = fila(v, 520, 110, 64, ['35 % de', { t: '80 kg', caja: VER }]), fl = s('path', { d: 'M520 170 L520 230 M490 205 L520 235 L550 205', fill: 'none', stroke: INK, 'stroke-width': 8, 'stroke-linecap': 'round' }, v), K = caja(v, 520, 300, 300, 100, '28 kg', 62, VER), Bq = fila(v, 520, 460, 64, ['=', { t: '28 %', caja: NAR }, 'de', { t: '100 kg', caja: CAF }]);
  CUSTOM.push(t => { if (!DIn(t, tBod, tMax)) return; A.forEach((g, i) => esc(g, rs(t, tBod + .5 + i * .15))); fl.setAttribute('opacity', t > 80.6 ? 1 : 0); esc(K, rs(t, 80.8)); Bq.forEach((g, i) => esc(g, rs(t, t28b - .15 + i * .15) * (i === 1 ? 1 + .05 * Math.sin(t * 8) : 1))); }); }
/* el cartel de Maxi: suma 100, pero sobre los 80 kg */
tira('El cartel de <b>Maxi</b>', 130, 70, 'red', tMax, tDon - .06);
{ const v = carta(tMax + .06, tDon - .06, .003, 222, 560), F = fila(v, 520, 110, 72, [{ t: '50', caja: NAR }, '+', { t: '35', caja: VER }, '+', { t: '15', caja: AZU }, '=', '100']), okm = chulo(v, 900, 110, 40), Q = caja(v, 520, 300, 700, 96, '% de los 80 kg aptos', 50, VER), X = caja(v, 520, 440, 760, 96, '¿y los 20 kg de compostaje?', 50, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tMax, tDon)) return; F.forEach((g, i) => esc(g, rs(t, [tCar2, 87.8, 88.0, 88.3, 88.83, 89.4, 89.58][i]))); esc(okm, rs(t, tSuma + .1)); esc(Q, rs(t, 90.6)); esc(X, rs(t, 91.0) * (1 + .04 * Math.sin(t * 8))); }); }
/* dos carteles, dos bases (barras; la película muestra los carteles) */
tira('Misma suma, <b>distinto total</b>', 130, 62, 'gold', tDon, tResp - .1);
{ const v = carta(tDon + .06, tResp - .1, -.002, 222, 650), l1 = num1(v, 520, 60, 'cartel de Maxi · base 80 kg', 40, INK), M = barra(v, 60, 140, 920, 90, [[50, 0, '50 %'], [35, 1, '35 %'], [15, 2, '15 %']]), hu = s('rect', { x: 60, y: 210, width: 920, height: 70, rx: 14, fill: 'none', stroke: ROJ, 'stroke-width': 5, 'stroke-dasharray': '14 10' }, v), hx = num1(v, 520, 245, 'compostaje: no está', 38, ROJ),
    l2 = num1(v, 520, 360, 'cartel de Jacinta · base 100 kg', 40, INK), J = barra(v, 60, 440, 920, 90, [[40, 0, '40 %'], [28, 1, '28 %'], [12, 2, '12 %'], [20, 3, '20 %']]), L = [0, 1, 2, 3].map(k => chipD(v, 40 + k * 262, 570, k, 32));
  CUSTOM.push(t => { if (!DIn(t, tDon, tResp)) return; esc(l1, rs(t, tDon + .2)); M.S.forEach((g, i) => esc(g, rs(t, tDon + .4 + i * .2))); const z = t > tNo - .2 ? 1 : 0; hu.setAttribute('opacity', z * (.6 + .4 * Math.sin(t * 6))); hx.setAttribute('opacity', z); esc(hx, z); esc(l2, rs(t, tJcam)); J.S.forEach((g, i) => esc(g, rs(t, tJcam + .3 + i * .25) * (i === 3 && t > tAho ? 1 + .06 * Math.sin(t * 8) : 1))); L.forEach((g, i) => esc(g, rs(t, tJcam + .9 + i * .15))); }); }

/* respuesta y descartes */
respZ([['A', '40·28·12·20'], ['B', '50·35·15'], ['C', '30·35·15·20'], ['D', '10·7·3·80']], 'A', 114, 40, tResp, { A: tRa - .3, B: tDb, C: tDc, D: tDd }, fin);
razones(Z, [['A · la base son los <b>100 kg</b> ✔', tRa - .3, tDb - .08, 'gold'], ['B · solo los <b>aptos</b>: falta el 20 %', tDb, tDc - .1, 'red'], ['C · le quita los <b>20</b> solo a comedores', tDc, tDd - .1, 'red'], ['D · reparte el <b>20</b> y manda el 80 a compostaje', tDd, fin, 'red']], 206, 50);
{ const v = carta(tResp + .12, fin, .002, 296, 638), TA = torta(v, 300, 320, 200, DES.map((val, k) => [val, k]), { z: 44 }), LA = [0, 1, 2, 3].map(k => chipD(v, 600, 200 + k * 80, k, 38)),
    Bq = [fila(v, 520, 170, 66, [{ t: '50', caja: NAR }, '+', { t: '35', caja: VER }, '+', { t: '15', caja: AZU }, '= 100 %']), fila(v, 520, 330, 58, ['de los', { t: '80 kg', caja: VER }, 'aptos']), fila(v, 520, 480, 58, ['falta', { t: '20 %', caja: CAF }, 'compostaje'])],
    C = [fila(v, 520, 150, 62, ['50 − 20 =', { t: '30', caja: NAR }]), fila(v, 520, 300, 56, ['35 % de 80 =', { t: '28', caja: VER }, ', no 35']), fila(v, 520, 450, 56, ['15 % de 80 =', { t: '12', caja: AZU }, ', no 15'])],
    D = [fila(v, 520, 150, 60, ['50 % de', { t: '20', caja: CAF }, '=', { t: '10', caja: NAR }]), fila(v, 520, 300, 60, ['35 % de 20 =', { t: '7', caja: VER }, '· 15 % =', { t: '3', caja: AZU }]), fila(v, 520, 450, 60, [{ t: '80', caja: VER }, 'aptos → compostaje ✗'])];
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDb - .08 ? 0 : t < tDc - .1 ? 1 : t < tDd - .1 ? 2 : 3; TA.setAttribute('opacity', d === 0 ? 1 : 0); TA.dibuja(d === 0 ? (k => cl((t - tRa - k * .3) / .5)) : 0); LA.forEach((g, i) => esc(g, d === 0 ? rs(t, tRa + .3 + i * .2) : 0));
    Bq.forEach((F, j) => F.forEach(g => d === 1 ? tenue(g, t, [tDb + .2, 110.6, 111.2][j], .05) : esc(g, 0))); C.forEach((F, j) => F.forEach(g => d === 2 ? tenue(g, t, [113.0, 114.6, 115.6][j], .05) : esc(g, 0))); D.forEach((F, j) => F.forEach(g => d === 3 ? tenue(g, t, [118.9, 119.5, 120.2][j], .05) : esc(g, 0))); }); }

/* ---------- sonido ---------- */
[tLug, tCaj, tJac, tCar, tMes, tApt, tPre, tOpc, tO[1], tO[2], tO[3], tS1, tS2, t35b, tS3, tBod, tMax, tCar2, tDon, tAhu, tPreg, tBus, tNo, tAbr, tAho, tResp, tDc, tDd, tOut, 128.0].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Porcentajes: descuentos y aumentos', portada: { bg0: '#2e5a2a', bg1: '#e8741a', tema1: 'Porcentajes:', tema2: 'descuentos y aumentos', tema1Size: 96, tema2Size: 66, historieta: 'El camino de los alimentos', gancho1: 'El 35 % que', gancho2: 'no es 35 %', pregunta: 'RETO 9 · PREGUNTA 06', artY: 690, artH: 560, art: portadaArt } });
