/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
/* celda braille: 2 columnas × 3 filas; P = posiciones con punto; n = mostrar los números 1–6 */
const celda = (v, cx, cy, r, P = [], o = {}) => { const g = grupo(v, cx, cy); esc(g, 1); const W = r * 5.2, H = r * 7.6; s('rect', { x: -W / 2, y: -H / 2, width: W, height: H, rx: r * .9, fill: o.f || '#fffdf6', stroke: o.st || TIN, 'stroke-width': Math.max(3, r * .18) }, g); const D = [1, 2, 3, 4, 5, 6].map(p => { const x = (p > 3 ? 1 : -1) * r * 1.2, y = ((p - 1) % 3 - 1) * r * 2.3, c = s('circle', { cx: x, cy: y, r, fill: P.includes(p) ? (o.c || TIN) : 'none', stroke: P.includes(p) ? 'none' : 'rgba(30,42,64,.28)', 'stroke-width': Math.max(2, r * .12), 'stroke-dasharray': P.includes(p) ? '' : `${r * .4} ${r * .3}` }, g); if (o.n) { const t = num1(g, x + (p > 3 ? 1 : -1) * r * 1.9, y, `${p}`, r * 1.1, '#8a94a8'); esc(t, 1); } return c; }); g.D = D; g.pon = (Q, col) => D.forEach((c, i) => { const on = Q.includes(i + 1); c.setAttribute('fill', on ? (col || o.c || TIN) : 'none'); c.setAttribute('stroke', on ? 'none' : 'rgba(30,42,64,.28)'); }); return g; };
const palabraBR = (v, cx, cy, txt, r, o = {}) => { const L = [...txt], sep = r * 6.6; return L.map((ch, i) => { const x = cx + (i - (L.length - 1) / 2) * sep, c = celda(v, x, cy, r, BR[ch] || [], o), l = num1(v, x, cy + r * 6, ch.toUpperCase(), r * 2.6, CORAL); esc(l, 1); return [c, l]; }); };

/* gancho: 2⁶ = 64, y la celda vacía sobra */
tira('El error típico', 146, 66, 'red', 0.06, tLug - .12);
{ const v = carta(.1, tLug - .12, .003, 246, 640), F = fila(v, 520, 110, 70, ['2⁶ =', { t: '64', caja: TIN }, 'piezas']), C0 = celda(v, 300, 330, 26, [], { st: ROJ }), l0 = num1(v, 300, 460, 'celda vacía', 40, ROJ), x0 = equis(v, 300, 330, 70, 16), F2 = fila(v, 720, 330, 70, ['64 − 1 =', { t: '63', caja: CORAL }]), x = caja(v, 520, 555, 600, 84, 'la condición del final', 46, ROJ);
  CUSTOM.push(t => { if (!DIn(t, 0, tLug)) return; F.forEach((g, i) => esc(g, rs(t, .3 + i * .15))); esc(C0, rs(t, 1.3)); esc(l0, rs(t, 1.5)); esc(x0, rs(t, 1.9)); F2.forEach((g, i) => esc(g, rs(t, 2.3 + i * .15))); esc(x, rs(t, 3.0) * (1 + .05 * Math.sin(t * 8))); }); }
tira('Guayaquil', 150, 76, 'gold', tLug, tImp - .12); tira('<b>2:00 p. m.</b> · llueve', 280, 60, 'azul', tLug + .3, tImp - .12);
/* Evelio lee con los dedos: una palabra en braille */
tira('Braille: se lee <b>con los dedos</b>', 130, 60, 'gold', tImp, tMic - .1);
{ const v = carta(tImp + .06, tMic - .1, -.003, 222, 520), W1 = palabraBR(v, 520, 190, 'hola', 22), q = num1(v, 520, 430, 'puntos en relieve', 44, TIN);
  CUSTOM.push(t => { if (!DIn(t, tImp, tMic)) return; W1.forEach(([c, l], i) => { esc(c, rs(t, tDed + i * .35)); esc(l, rs(t, tDed + .2 + i * .35)); }); esc(q, rs(t, tCie)); }); }
tira('Micaela · <b>9 años</b> · llega a las <b>4:00</b>', 130, 56, 'gold', tMic, tFal - .1);
/* faltan las piezas */
tira('Faltan <b>las piezas</b>', 130, 66, 'red', tFal, tBra - .1);
{ const v = carta(tFal + .06, tBra - .1, .003, 222, 420), Q = [0, 1, 2, 3, 4].map(i => { const g = grupo(v, 160 + i * 180, 200); esc(g, 1); s('rect', { x: -60, y: -80, width: 120, height: 160, rx: 18, fill: 'none', stroke: TIN, 'stroke-width': 6, 'stroke-dasharray': '14 10' }, g); esc(num1(g, 0, 0, '?', 80, CORAL), 1); return g; });
  CUSTOM.push(t => { if (!DIn(t, tFal, tBra)) return; Q.forEach((g, i) => esc(g, rs(t, tPie + i * .15))); }); }
/* la celda: 6 posiciones, con o sin punto; la vacía es el espacio */
tira('Una celda, <b>6 posiciones</b>', 130, 62, 'gold', tBra, tPre - .1);
{ const v = carta(tBra + .06, tPre - .06, -.002, 212, 690), C = celda(v, 270, 320, 34, [], { n: true }), E = [['a', 640, 190], ['c', 800, 190], ['m', 960, 190]].map(([ch, x, y]) => { const c = celda(v, x - 80, y, 16, BR[ch]), l = num1(v, x - 80, y + 92, ch, 40, CORAL); esc(l, 1); return [c, l]; }), V = celda(v, 800, 470, 22, [], { st: ROJ }), lv = num1(v, 800, 590, 'espacio: no cuenta', 38, ROJ), xv = equis(v, 800, 470, 60, 12);
  CUSTOM.push(t => { if (!DIn(t, tBra, tPre)) return; esc(C, rs(t, tCel)); const k = Math.floor((t - tPun) * 3); C.pon(t > tPun && t < tSin ? [1, 2, 3, 4, 5, 6].filter(p => ((k * 7 + p * 3) % 5) < 2) : [], CORAL); E.forEach(([c, l], i) => { esc(c, rs(t, tCad + .3 + i * .3)); esc(l, rs(t, tCad + .4 + i * .3)); }); esc(V, rs(t, tSin + .2)); esc(lv, rs(t, tEsp)); esc(xv, rs(t, tNoc + .2)); }); }
/* la pregunta y las opciones */
tira('¿Cuántos caracteres con <b>una celda</b>?', 118, 58, 'azul', tPre, tP0 - .08);
opL([['A', '<b>12</b>', tO[0], tO[1]], ['B', '<b>36</b>', tO[1], tO[2]], ['C', '<b>63</b>', tO[2], tO[3]], ['D', '<b>64</b>', tO[3], tP0]], tP0, { y: 290, hh: 120, z: 60 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* turno 55,2–61,5: el punzón de la máquina muestra «con punto» y «sin punto»; arriba queda despejado */

/* paso 2: cada posición duplica */
tira('PASO 2 · se <b>multiplican</b>', 126, 60, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, .002, 212, 680), F = fila(v, 520, 70, 56, ['2', '×', '2', '×', '2', '×', '2', '×', '2', '×', '2', '=', { t: '2⁶', caja: TIN }]), G2 = [...Array(64)].map((_, k) => { const x = 140 + (k % 16) * 50, y = 190 + Math.floor(k / 16) * 64; return s('rect', { x: x - 18, y: y - 24, width: 36, height: 48, rx: 8, fill: '#e8ecf4', opacity: 0 }, v); }), N = num1(v, 520, 520, '', 110, CORAL), lb = num1(v, 520, 620, 'celdas distintas', 40, TIN);
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; let n = 0; tD.forEach((x, i) => { if (t >= x - .05) n = 2 ** (i + 1); }); F.forEach((g, i) => esc(g, rs(t, i < 11 ? (i % 2 ? tD[Math.ceil(i / 2) - 1] + .1 : tD[i / 2]) : tDup))); G2.forEach((r, k) => { r.setAttribute('opacity', k < n ? 1 : .12); r.setAttribute('fill', k < n / 2 ? '#e8ecf4' : k < n ? '#ffd8cc' : '#e8ecf4'); }); N._t.textContent = n ? `${n}` : ''; esc(N, n ? 1 + .06 * Math.sin((t - tD[0]) * 9) * (t < 71 ? 1 : 0) : 0); esc(lb, rs(t, tD[5] + .2)); }); }
/* paso 3: la celda vacía no cuenta */
tira('PASO 3 · volvemos al <b>enunciado</b>', 126, 56, 'gold', tS3, tImp2 - .06);
{ const v = carta(tS3 + .06, tImp2 - .06, -.002, 212, 560), C = celda(v, 300, 230, 34, [], { st: ROJ }), l = num1(v, 300, 400, 'celda vacía = espacio', 36, ROJ), x = equis(v, 300, 230, 90, 16), F = fila(v, 740, 230, 70, ['64 − 1 =', { t: '63', caja: CORAL }]), ok = num1(v, 740, 400, 'caracteres', 44, TIN);
  CUSTOM.push(t => { if (!DIn(t, tS3, tImp2)) return; esc(C, rs(t, tS3 + .4)); esc(l, rs(t, tVac)); esc(x, rs(t, tVac + .6)); F.forEach((g, i) => tenue(g, t, [t64m, t63][i], .08)); esc(ok, rs(t, t63 + .3)); }); }
/* en la imprenta: 63 alcanzan */
tira('<b>63</b> caracteres alcanzan para…', 130, 60, 'gold', tImp2, tPri - .06);
{ const v = carta(tImp2 + .06, tPri - .06, .003, 222, 560), A = palabraBR(v, 520, 120, 'abc', 16), B1 = [['á', [1, 2, 3, 5, 6]], ['é', [2, 3, 4, 6]], ['í', [3, 4]], ['ó', [3, 4, 6]], ['ú', [2, 3, 4, 5, 6]]].map(([ch, P], i) => { const c = celda(v, 200 + i * 160, 300, 16, P), l = num1(v, 200 + i * 160, 396, ch, 40, CORAL); esc(l, 1); return [c, l]; }), S1 = [['.', [3]], [',', [2]], ['¿', [2, 6]], ['¡', [2, 3, 5]]].map(([ch, P], i) => { const c = celda(v, 260 + i * 170, 480, 12, P), l = num1(v, 330 + i * 170, 480, ch, 50, CORAL); esc(l, 1); return [c, l]; });
  CUSTOM.push(t => { if (!DIn(t, tImp2, tPri)) return; A.forEach(([c, l], i) => { esc(c, rs(t, tLet + i * .15)); esc(l, rs(t, tLet + .1 + i * .15)); }); B1.forEach(([c, l], i) => { esc(c, rs(t, tVoc + i * .12)); esc(l, rs(t, tVoc + .1 + i * .12)); }); S1.forEach(([c, l], i) => { esc(c, rs(t, tSig + i * .12)); esc(l, rs(t, tSig + .1 + i * .12)); }); }); }
/* el pedido de Priscila: 64 = 63 + 1 */
tira('El pedido de <b>Priscila</b>', 130, 66, 'red', tPri, tRec - .06);
{ const v = carta(tPri + .06, tRec - .06, -.003, 222, 560), F = fila(v, 520, 110, 70, [{ t: '64', caja: ROJ }, 'piezas']), G2 = fila(v, 520, 260, 64, ['=', { t: '63', caja: CORAL }, 'caracteres', '+', { t: '1', caja: TIN }]), C = celda(v, 520, 440, 26, [], { st: TIN }), l = num1(v, 680, 440, '¿y esta?', 46, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tPri, tRec)) return; F.forEach((g, i) => esc(g, rs(t, tPid + .3 + i * .1))); G2.forEach((g, i) => esc(g, rs(t, tUlt + i * .15))); esc(C, rs(t, tLuz)); esc(l, rs(t, tBus) * (1 + .05 * Math.sin(t * 7))); }); }
/* el espacio */
tira('La pieza 64: <b>el espacio</b>', 130, 62, 'gold', tRec, tMic2 - .1);
{ const v = carta(tRec + .06, tMic2 - .1, .003, 222, 560), C = celda(v, 300, 270, 34, [], { st: TIN }), l = num1(v, 300, 440, '0 puntos', 44, TIN), F = fila(v, 720, 200, 46, ['separa', 'las', 'palabras']), W1 = palabraBR(v, 720, 330, 'hola', 10), q = caja(v, 520, 500, 520, 74, 'no es un carácter', 42, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tRec, tMic2)) return; esc(C, rs(t, tRec + .3)); esc(l, rs(t, tToc)); F.forEach((g, i) => esc(g, rs(t, tEsp2 + i * .1))); W1.forEach(([c, ll], i) => { esc(c, rs(t, tEsp2 + .4 + i * .1)); esc(ll, rs(t, tEsp2 + .5 + i * .1)); }); esc(q, rs(t, 108.3)); }); }
/* Micaela lee su nombre */
tira('Micaela lee <b>su nombre</b>', 130, 62, 'gold', tMic2, tResp - .1);
{ const v = carta(tMic2 + .06, tResp - .1, -.002, 222, 420), W1 = palabraBR(v, 520, 190, 'micaela', 16);
  CUSTOM.push(t => { if (!DIn(t, tMic2, tResp)) return; W1.forEach(([c, l], i) => { esc(c, rs(t, tDed2 + i * .22)); esc(l, rs(t, tNom + i * .1)); }); }); }

/* respuesta y descartes */
respZ([['A', '12'], ['B', '36'], ['C', '63'], ['D', '64']], 'C', 114, 48, tResp, { C: tRc - .3, A: tDa, B: tDb, D: tDd }, fin);
razones(Z, [['C · 2⁶ − 1 = <b>63</b> ✔', tRc - .3, tDa - .08, 'gold'], ['A · <b>suma</b> 2 + 2 + …, y se multiplica', tDa, tDb - .1, 'red'], ['B · 6² = 36, pero es <b>2⁶</b>', tDb, tDd - .1, 'red'], ['D · cuenta el <b>espacio</b>', tDd, fin, 'red']], 206, 54);
{ const v = carta(tResp + .12, fin, .002, 296, 638), C = [fila(v, 520, 170, 66, ['2⁶ =', { t: '64', caja: TIN }]), fila(v, 520, 330, 66, ['64 − 1 =', { t: '63', caja: CORAL }])], A = [fila(v, 520, 170, 60, ['2 + 2 + 2 + 2 + 2 + 2 =', { t: '12', caja: ROJ }]), fila(v, 520, 330, 60, ['2 × 2 × 2 × 2 × 2 × 2 =', { t: '64', caja: TIN }])], Bq = [fila(v, 520, 170, 66, ['6² = 6 × 6 =', { t: '36', caja: ROJ }]), fila(v, 520, 330, 66, ['2⁶ =', { t: '64', caja: TIN }])], D = [fila(v, 520, 170, 60, [{ t: '64', caja: ROJ }, 'incluye el espacio']), fila(v, 520, 330, 66, ['64 − 1 =', { t: '63', caja: CORAL }])];
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDa - .08 ? 0 : t < tDb - .1 ? 1 : t < tDd - .1 ? 2 : 3; C.forEach((F, j) => F.forEach(g => d === 0 ? tenue(g, t, tRc + j * .3, .05) : esc(g, 0))); A.forEach((F, j) => F.forEach(g => d === 1 ? tenue(g, t, [tDa + .3, 124.0][j], .05) : esc(g, 0))); Bq.forEach((F, j) => F.forEach(g => d === 2 ? tenue(g, t, [tDb2, 129.9][j], .05) : esc(g, 0))); D.forEach((F, j) => F.forEach(g => d === 3 ? tenue(g, t, [tDd + .4, 133.5][j], .05) : esc(g, 0))); }); }

/* ---------- sonido ---------- */
[tLug, tImp, tCie, tMic, tFal, tBra, tNo, tPre, tOpc, tO[2], tS1, tS2, tS3, tImp2, tPri, tCaj, tUlt, tRec, tToc, tCue2, tMaq, tMic2, tNom, tResp, tDb, tDd, tOut, 141.5].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Conteo: combinaciones, permutaciones y conjuntos', portada: { bg0: '#1e3a6a', bg1: '#e8705a', tema1: 'Conteo: combinaciones,', tema2: 'permutaciones y conjuntos', tema1Size: 62, tema2Size: 62, historieta: 'Las letras que se tocan', gancho1: '64 piezas', gancho2: 'y una sobra', pregunta: 'RETO 9 · PREGUNTA 08', artY: 690, artH: 560, art: portadaArt } });
