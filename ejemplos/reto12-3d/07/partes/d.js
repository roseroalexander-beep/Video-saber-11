/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const op = (e, k) => e.setAttribute('opacity', cl(k).toFixed(3));
/* puerta a escala (1 m = E px) con su marco; devuelve esquinas y piezas animables */
const puerta = (v, x0, yb, E, o = {}) => { const g = grupo(v, 0, 0); esc(g, 1); const w = PA * E, hh = PH * E; s('rect', { x: x0 - 14, y: yb - hh - 14, width: w + 28, height: hh + 14, rx: 6, fill: '#6a4428' }, g); s('rect', { x: x0, y: yb - hh, width: w, height: hh, fill: o.fondo || '#fbeedc', stroke: INK, 'stroke-width': 4 }, g); s('line', { x1: x0 - 60, x2: x0 + w + 60, y1: yb, y2: yb, stroke: INK, 'stroke-width': 6 }, g);
  const dg = raya(g, x0, yb, x0 + w, yb - hh, AZU, 9); traza(dg, 0); return Object.assign(g, { w, hh, dg, x0, yb }); };
const disco = (v, cx, cy, r, c = '#bfe0ee') => { const g = grupo(v, cx, cy); esc(g, 1); g.c = s('ellipse', { cx: 0, cy: 0, rx: r, ry: r, fill: c, stroke: '#c89a30', 'stroke-width': 8 }, g); g.d = s('line', { x1: -r, x2: r, y1: 0, y2: 0, stroke: ROJ, 'stroke-width': 7, 'stroke-dasharray': '14 10', opacity: 0 }, g); g.r = r; return g; };
const E0 = 120;
/* gancho: más alto que la puerta… ¿no pasa? */
tira('El error típico', 146, 66, 'red', 0.06, tRos - .12);
{ const v = carta(.1, tRos - .12, .003, 246, 620), Pt = puerta(v, 240, 560, 200), D = disco(v, 720, 560 - 250, 250); const qq = caja(v, 520, 70, 760, 84, '¿más alto que la puerta = no pasa?', 40, ROJ);
  const h1 = s('line', { x1: 600, x2: 1000, y1: 560 - 480, y2: 560 - 480, stroke: GRI, 'stroke-width': 4, 'stroke-dasharray': '10 8' }, v);
  CUSTOM.push(t => { if (!DIn(t, 0, tRos)) return; esc(Pt, rs(t, .2)); esc(D, rs(t, .6)); op(h1, U(1.4, 1.8, t)); esc(qq, rs(t, 3.6)); }); }
/* Rosario: esta noche hay milonga */
tira('Rosario, Argentina', 150, 70, 'gold', tRos, tDia - .12); tira('Esta noche: <b>milonga</b>', 278, 52, 'azul', tRos + .3, tDia - .12);
{ const v = carta(tRos + .5, tDia - .12, -.002, 372, 540), bd = grupo(v, 520, 230); esc(bd, 1); for (const s0 of [-1, 1]) { s('rect', { x: s0 > 0 ? 120 : -240, y: -90, width: 120, height: 180, rx: 14, fill: '#1a1a1a', stroke: INK, 'stroke-width': 5 }, bd); for (let k = 0; k < 8; k++) s('circle', { cx: (s0 > 0 ? 150 : -210) + (k % 2) * 60, cy: -60 + Math.floor(k / 2) * 40, r: 9, fill: '#f4ead8' }, bd); } const pl = s('path', { d: '', fill: '#c8102e', stroke: INK, 'stroke-width': 4 }, bd);
  const q = caja(v, 520, 450, 520, 80, 'estreno: espejo circular', 40, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tRos, tDia)) return; esc(bd, rs(t, tRos + .6)); const w = 100 + 40 * Math.sin(t * 3); let d = `M${-w / 2 - 20} -80`; for (let k = 0; k <= 8; k++) d += ` L${-w / 2 - 20 + k * (w + 40) / 8} ${k % 2 ? -90 : -70}`; d += ` L${w / 2 + 20} 80`; for (let k = 8; k >= 0; k--) d += ` L${-w / 2 - 20 + k * (w + 40) / 8} ${k % 2 ? 90 : 70}`; pl.setAttribute('d', d + 'Z'); esc(q, rs(t, tEsp)); }); }
/* el espejo: 2,5 m de diámetro, grosor despreciable */
tira('El espejo circular', 130, 60, 'gold', tDia, tNes - .1);
{ const v = carta(tDia + .06, tNes - .1, .002, 215, 640), D = disco(v, 400, 320, 230), L = num1(v, 400, 270, '2,5 m', 64, ROJ), ed = s('rect', { x: 820, y: 90, width: 12, height: 460, rx: 6, fill: '#c89a30' }, v), Le = num1(v, 826, 600, 'grosor ≈ 0', 34, INK);
  CUSTOM.push(t => { if (!DIn(t, tDia, tNes)) return; esc(D, rs(t, tDia + .1)); op(D.d, U(tDia + .2, tDia + .8, t)); esc(L, rs(t, tDia + .5)); op(ed, U(palabra('delgado', tDia), palabra('delgado', tDia) + .4, t)); esc(Le, rs(t, palabra('grosor', tDia))); }); }
/* los transportadores */
tira('Néstor y Romina, transportadores', 130, 48, 'azul', tNes, tPue - .1);
{ const v = carta(tNes + .06, tPue - .1, -.002, 225, 420), A = caja(v, 290, 180, 380, 100, 'Néstor', 56, AZU), Bq = caja(v, 750, 180, 380, 100, 'Romina', 56, VER), L = num1(v, 520, 320, 'bajan el espejo del camión', 40, INK);
  CUSTOM.push(t => { if (!DIn(t, tNes, tPue)) return; esc(A, rs(t, tNes + .1)); esc(Bq, rs(t, palabra('romina', tNes))); esc(L, rs(t, tCami - .3)); }); }
/* la puerta: 1 m × 2,40 m */
tira('La puerta', 130, 64, 'gold', tPue, tRig - .1);
{ const v = carta(tPue + .06, tRig - .1, .002, 215, 700), Pt = puerta(v, 450, 640, 230), c1 = s('g', { opacity: 0 }, v), c2 = s('g', { opacity: 0 }, v); cota(c1, 450, 670, 450 + 230, 670, AZU); cota(c2, 450 - 60, 640, 450 - 60, 640 - 552, ROJ); const L1 = num1(v, 565, 700 - 2, '1 m', 40, AZU), L2 = num1(v, 300, 370, '2,40 m', 48, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tPue, tRig)) return; esc(Pt, rs(t, tPue + .2)); op(c1, U(tAnc - .2, tAnc + .2, t)); esc(L1, rs(t, tAnc)); op(c2, U(tAlt - .2, tAlt + .2, t)); esc(L2, rs(t, tAlt)); }); }
/* rígido: se inclina, no se dobla */
tira('El espejo es <b>rígido</b>', 130, 60, 'red', tRig, tPro - .1);
{ const v = carta(tRig + .06, tPro - .1, -.002, 225, 520), A = disco(v, 280, 230, 140), ok = chulo(v, 280, 430, 40, VER), La = num1(v, 280, 490, 'inclinar', 40, VER), b = s('path', { d: 'M640 120 Q760 260 640 380 M900 120 Q780 260 900 380', fill: 'none', stroke: '#c89a30', 'stroke-width': 14, 'stroke-linecap': 'round' }, v), X = equis(v, 770, 250, 110, 18, ROJ), Lb = num1(v, 770, 490, 'doblar', 40, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tRig, tPro)) return; esc(A, rs(t, tRig + .2), 25 * Math.sin(t * 2)); A.c.setAttribute('rx', (140 * (.55 + .45 * Math.abs(Math.cos(t * 1.5)))).toFixed(1)); esc(ok, rs(t, tInc)); esc(La, rs(t, tInc)); op(b, U(palabra('doblar', tInc) - .2, palabra('doblar', tInc) + .1, t)); esc(X, rs(t, palabra('doblar', tInc) + .2)); esc(Lb, rs(t, palabra('doblar', tInc))); }); }
/* la pregunta y las opciones */
tira('¿Qué procedimiento decide si pasa?', 136, 46, 'azul', tPro, tP0 - .08);
{ const v = carta(tPro + .05, tP0 - .06, .002, 226, 236), Pt = puerta(v, 360, 210, 75), D = disco(v, 640, 210 - 94, 94); }
opL([['A', 'Comparar el diámetro con la <b>diagonal</b> de la puerta', tO[0], tO[1]], ['B', 'Comparar el diámetro con la <b>altura</b> de la puerta', tO[1], tO[2]], ['C', 'Comparar el <b>área</b> del espejo con la de la puerta', tO[2], tO[3]], ['D', 'Comparar el <b>contorno</b> del espejo con el de la puerta', tO[3], tP0]], tP0, { y: 486, hh: 104, z: 36 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* paso 1: de canto, importa la línea más larga del espejo: el diámetro */
tira('PASO 1 · el espejo entra <b>de canto</b>', 126, 50, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 215, 640), D = disco(v, 520, 280, 230), L = num1(v, 520, 230, '2,5 m', 60, ROJ), q = caja(v, 520, 580, 700, 80, 'línea más larga: el diámetro', 40, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; esc(D, 1); const k = U(tCan - .3, tCan + .8, t); D.c.setAttribute('ry', (230 * (1 - .96 * k)).toFixed(1)); op(D.d, U(tLar - .2, tLar + .2, t)); esc(L, rs(t, t25 + .4)); esc(q, rs(t, tLar)); }); }
/* paso 2: la línea más larga de la puerta, la diagonal, con Pitágoras */
tira('PASO 2 · la diagonal de la puerta', 126, 50, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, .002, 215, 700), Pt = puerta(v, 130, 650, 240), L1 = num1(v, 250, 690, '1', 40, AZU), L2 = num1(v, 90, 370, '2,4', 40, ROJ), Ld = num1(v, 300, 360, 'd', 54, AZU);
  const F1 = fila(v, 720, 200, 62, ['d²', '=', { t: '1²', c: AZU }, '+', { t: '2,4²', c: ROJ }]), F2 = fila(v, 720, 330, 62, ['d²', '=', { t: '6,76', c: INK }]), F3 = fila(v, 720, 470, 62, ['d', '=', '√6,76']), F4 = fila(v, 720, 590, 70, ['d', '=', { t: '2,6 m', caja: VER }]);
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; esc(Pt, 1); traza(Pt.dg, U(tDgn - .1, tDgn + .7, t)); esc(Ld, rs(t, tDgn + .5)); esc(L1, rs(t, tS2 + .4)); esc(L2, rs(t, tS2 + .6)); F1.forEach((g, i) => tenue(g, t, [tPit, tPit, tCua, palabra('mas', tCua), palabra('dos', tCua)][i] - .08, .1)); F2.forEach(g => tenue(g, t, t676 - .08, .1)); F3.forEach(g => tenue(g, t, tRai - .08, .1)); F4.forEach(g => tenue(g, t, t26 - .08, .1)); }); }
/* paso 3: comparamos */
tira('PASO 3 · comparamos', 126, 56, 'gold', tS3, tSal - .06);
{ const v = carta(tS3 + .06, tSal - .06, -.002, 215, 520), F1 = fila(v, 520, 200, 110, [{ t: '2,5', c: ROJ }, '<', { t: '2,6', c: AZU }]), L = num1(v, 520, 320, 'diámetro          diagonal', 36, INK), q = caja(v, 520, 430, 300, 90, '✓ pasa', 56, VER);
  CUSTOM.push(t => { if (!DIn(t, tS3, tSal)) return; F1.forEach((g, i) => tenue(g, t, [tMen, palabra('menor', tMen), palabra('dos', tMen + 1)][i] - .08, .12)); esc(L, rs(t, tMen + .2)); esc(q, rs(t, tMen + 2.4)); }); }
/* turno de la película (en el salón): arriba queda despejado */
tira('En el salón', 130, 64, 'gold', tSal, tAnt - .06);
/* humor: la cuenta de Néstor con la altura */
tira('Néstor mide la <b>altura</b>', 130, 56, 'red', tAnt, tSer - .1);
{ const v = carta(tAnt + .06, tSer - .1, .002, 215, 640), Pt = puerta(v, 160, 600, 200), L = num1(v, 100, 360, '2,40', 40, ROJ), F1 = fila(v, 680, 240, 62, [{ t: '2,5', c: ROJ }, '−', '2,40', '=', '0,10 m']), q = caja(v, 680, 400, 560, 90, '«¡le faltan 10 cm!»', 46, ROJ), Q = num1(v, 680, 520, '¿y si se inclina?', 40, AZU);
  CUSTOM.push(t => { if (!DIn(t, tAnt, tSer)) return; esc(Pt, rs(t, tAnt + .2)); esc(L, rs(t, palabra('dos', tMide) - .05)); F1.forEach((g, i) => tenue(g, t, tNo + i * .15, .1)); esc(q, rs(t, tFal)); esc(Q, rs(t, tFal + 1.4)); }); }
tira('¡Va a cortar una puerta de 100 años!', 130, 46, 'red', tSer, tQui - .1);
{ const v = carta(tSer + .06, tQui - .1, -.002, 215, 560), Pt = puerta(v, 380, 520, 160), sw = grupo(v, 700, 200); esc(sw, 1); s('path', { d: 'M-160 -20 L120 -30 L120 20 L-160 30 Z', fill: '#d8dee2', stroke: INK, 'stroke-width': 5 }, sw); for (let k = 0; k < 14; k++) s('path', { d: `M${-160 + k * 20} 30 l10 14 l10 -14`, fill: '#d8dee2', stroke: INK, 'stroke-width': 3 }, sw); s('rect', { x: 120, y: -50, width: 70, height: 90, rx: 20, fill: '#8a4a22', stroke: INK, 'stroke-width': 5 }, sw); const X = equis(v, 460, 300, 150, 26, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tSer, tQui)) return; esc(Pt, rs(t, tSer + .2)); esc(sw, rs(t, tSerW), -10 + 8 * Math.sin(t * 9)); esc(X, rs(t, tCien)); }); }
tira('Romina le muestra la <b>diagonal</b>', 130, 52, 'azul', tQui, tResp - .1);
{ const v = carta(tQui + .06, tResp - .1, .002, 215, 640), Pt = puerta(v, 140, 600, 200), F1 = fila(v, 680, 300, 80, [{ t: '2,4', c: ROJ }, '<', { t: '2,5', c: '#c89a30' }, '<', { t: '2,6', c: AZU }]), L = num1(v, 680, 400, 'altura · espejo · diagonal', 34, INK), q = caja(v, 680, 520, 360, 84, 'el marco se salva', 40, VER);
  CUSTOM.push(t => { if (!DIn(t, tQui, tResp)) return; esc(Pt, 1); traza(Pt.dg, U(tMue - .2, tMue + .6, t)); F1.forEach((g, i) => esc(g, rs(t, tMue + .4 + i * .12))); esc(L, rs(t, tMue + 1.0)); esc(q, rs(t, tSal2)); }); }

/* respuesta y descartes */
respZ([['A', 'diagonal'], ['B', 'altura'], ['C', 'área'], ['D', 'contorno']], 'A', 114, 44, tResp, { A: tResp + .3, B: tDb, C: tDc, D: tDd }, fin);
razones(Z, [['A · el diámetro cabe por la <b>diagonal</b>: 2,5 < 2,6 ✔', tResp + .3, tDb - .08, 'gold'], ['B · la altura sirve para pasarlo <b>derecho</b>; se puede inclinar', tDb, tDc - .1, 'red'], ['C · el área sirve para <b>cubrir</b>; el espejo pasa de canto', tDc, tDd - .1, 'red'], ['D · el contorno mide el <b>borde</b>, no el espacio al pasar', tDd, fin, 'red']], 206, 40);
{ const v = carta(tResp + .12, fin, .002, 296, 580), Pt = puerta(v, 160, 540, 190), sg = raya(v, 160 + 10, 540 - 10, 160 + 180, 540 - 446, ROJ, 6), vt = raya(v, 160 + 95, 540, 160 + 95, 540 - 456, ROJ, 8);
  const FA = fila(v, 690, 260, 72, [{ t: '2,5', c: ROJ }, '<', { t: '2,6', c: AZU }]), FB = fila(v, 690, 260, 64, [{ t: '2,40', c: INK }, '<', { t: '2,5', c: ROJ }]), LB = num1(v, 690, 380, 'solo de pie, sin inclinar', 36, ROJ);
  const FC = [fila(v, 690, 200, 46, ['espejo:', 'π · 1,25²', '≈', '4,91 m²']), fila(v, 690, 300, 46, ['puerta:', '1 · 2,4', '=', '2,4 m²'])], LC = num1(v, 690, 410, 'cubrir ≠ pasar de canto', 36, ROJ);
  const FD = [fila(v, 690, 200, 46, ['espejo:', 'π · 2,5', '≈', '7,85 m']), fila(v, 690, 300, 46, ['puerta:', '2 · (1 + 2,4)', '=', '6,8 m'])], LD = num1(v, 690, 410, 'el borde no es el paso', 36, ROJ);
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDb - .08 ? 0 : t < tDc - .1 ? 1 : t < tDd - .1 ? 2 : 3; esc(Pt, d < 2 ? 1 : 0); traza(Pt.dg, d === 0 ? U(tResp + .4, tResp + 1.0, t) : 0); op(sg, d === 0 ? U(tResp + 1.0, tResp + 1.4, t) : 0); op(vt, d === 1 ? U(tDb + .4, tDb + .8, t) : 0); traza(sg, 1); traza(vt, 1);
    FA.forEach(g => esc(g, d === 0 ? rs(t, tResp + 1.2) : 0)); FB.forEach(g => esc(g, d === 1 ? rs(t, tDb + .6) : 0)); esc(LB, d === 1 ? rs(t, palabra('derecho', tDb)) : 0); FC.forEach((F, j) => F.forEach(g => esc(g, d === 2 ? rs(t, tDc + .5 + j * .4) : 0))); esc(LC, d === 2 ? rs(t, palabra('canto', tDc)) : 0); FD.forEach((F, j) => F.forEach(g => esc(g, d === 3 ? rs(t, tDd + .5 + j * .4) : 0))); esc(LD, d === 3 ? rs(t, palabra('borde', tDd)) : 0); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[tRos, tMil, tDia, tNes, tPue, tRig, tPro, tO[0], tO[2], tO[3], tS1, tS2, tS3, tSal, tAnt, tNo, tSer, tQui, tSal2, tResp, tDc, tDd, tOut].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Teorema de Pitágoras', portada: { bg0: '#c8102e', bg1: '#f2c230', tema1: 'Teorema', tema2: 'de Pitágoras', tema1Size: 90, tema2Size: 84, historieta: 'El espejo de la milonga', gancho1: 'Un espejo más alto', gancho2: 'que la puerta', pregunta: 'RETO 12 · PREGUNTA 07', artY: 690, artH: 560, art: portadaArt, viva: { dir: 'caja', sello: '¡ENTRA!' } } });
