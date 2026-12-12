/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const op = (e, k) => e.setAttribute('opacity', cl(k).toFixed(3));
/* chip de código: círculo de color con el número (como en el reto) */
const codigo = (v, x, y, n, r = 34) => { const g = grupo(v, x, y); s('circle', { r, fill: COLV[n - 1] }, g); tx(g, 0, r * .36, String(n), r * 1.05, '#fff'); esc(g, 1); return g; };
/* camiseta con número (la etiqueta) */
const camiseta = (v, x, y, n, w = 150, c = ROJ) => { const g = grupo(v, x, y); s('path', { d: `M${-w * .28} ${-w * .5} L${-w * .55} ${-w * .3} L${-w * .42} ${-w * .05} L${-w * .3} ${-w * .12} L${-w * .3} ${w * .5} L${w * .3} ${w * .5} L${w * .3} ${-w * .12} L${w * .42} ${-w * .05} L${w * .55} ${-w * .3} L${w * .28} ${-w * .5} Q0 ${-w * .32} ${-w * .28} ${-w * .5} Z`, fill: c, stroke: '#8a0a1e', 'stroke-width': 4 }, g); tx(g, 0, w * .26, String(n), w * .5, '#fff'); esc(g, 1); return g; };

/* gancho: la cuenta bien hecha no basta */
tira('El error típico', 146, 66, 'red', 0.06, tCae - .12);
{ const v = carta(.1, tCae - .12, .003, 246, 560), F = fila(v, 520, 160, 66, [{ t: 'cuenta ✓', caja: VER }, '⇏', { t: 'conclusión ✓', caja: ROJ }]), q = num1(v, 520, 380, '¿todo número se puede promediar?', 44, INK);
  CUSTOM.push(t => { if (!DIn(t, 0, tCae)) return; F.forEach((g, i) => esc(g, rs(t, 5.0 + i * .15))); esc(q, rs(t, 5.4) * (1 + .03 * Math.sin(t * 6))); }); }
tira('Sogamoso, Boyacá', 150, 76, 'gold', tCae, tDoc - .12); tira('Clínica veterinaria · <b>cae la tarde</b>', 280, 52, 'azul', tCae + .3, tDoc - .12);
/* el resumen del día y los códigos */
tira('El resumen del día → <b>pedir vacunas</b>', 130, 52, 'azul', tDoc, tCad - .1);
tira('Cada vacuna tiene un <b>código</b>', 130, 58, 'gold', tCad, tHoy - .1);
{ const v = carta(tDoc + .05, tHoy - .1, -.002, 225, 640), FIL = [0, 1, 2].map(i => { const g = grupo(v, 0, 0); s('rect', { x: 150, y: 70 + i * 180, width: 740, height: 150, rx: 26, fill: '#f7f2e6', stroke: '#e6dcc6', 'stroke-width': 3 }, g); codigo(g, 250, 145 + i * 180, i + 1, 52); tx(g, 560, 145 + i * 180 + 22, NOMV[i], 64, COLV[i]); esc(g, 1); return g; }), Q = num1(v, 520, 320, '¿qué pedir?', 70, '#c9bfa6');
  CUSTOM.push(t => { if (!DIn(t, tDoc, tHoy)) return; esc(Q, t < tCad ? rs(t, tDoc + .3) : 0); FIL.forEach((g, i) => { const k = t < tCad ? 0 : rs(t, [tUno, tDos, tTres][i]); g.setAttribute('opacity', k > 0 ? 1 : 0); g.setAttribute('transform', `translate(${(1 - Math.min(1, k)) * 60} 0)`); }); }); }
/* el registro de hoy: seis perros */
tira('El registro de hoy: <b>6 perros</b>', 130, 56, 'azul', tHoy, tJul - .1);
const PERROS = [['Luna', 1, tLun], ['Max', 1, tMax], ['Toby', 1, tTob], ['Rocco', 3, tRoc], ['Kira', 3, tKir], ['Nala', 3, tNal]];
{ const v = carta(tHoy + .05, tJul - .1, .002, 225, 640), C = PERROS.map(([n, c], i) => { const x = 190 + (i % 3) * 330, y = 150 + Math.floor(i / 3) * 290, g = grupo(v, x, y); s('rect', { x: -140, y: -110, width: 280, height: 230, rx: 26, fill: '#f7f2e6', stroke: '#e6dcc6', 'stroke-width': 3 }, g); tx(g, 0, -40, n, 54, INK); const k = codigo(g, 0, 50, c, 50); esc(g, 1); return [g, k]; });
  CUSTOM.push(t => { if (!DIn(t, tHoy, tJul)) return; C.forEach(([g, k], i) => { esc(g, rs(t, PERROS[i][2] - .1)); esc(k, rs(t, i < 3 ? tLa1 : tLa3) * (1 + .05 * Math.sin(t * 6 + i))); }); }); }
/* la cuenta de Julián */
tira('La cuenta de <b>Julián</b>', 130, 62, 'red', tJul, tPre - .1);
{ const v = carta(tJul + .05, tPre - .1, -.002, 225, 640), F1 = fila(v, 520, 110, 58, ['1 + 1 + 1 + 3 + 3 + 3', '=', '12']), F2 = fila(v, 520, 250, 70, ['12', '÷', '6', '=', { t: '2', caja: CM, c: INK }]), A = grupo(v, 520, 450); s('rect', { x: -420, y: -80, width: 840, height: 160, rx: 30, fill: '#fff4d8', stroke: CM, 'stroke-width': 5 }, A); tx(A, -40, -8, '«vacuna promedio»:', 44, INK); codigo(A, 220, -22, 2, 38); tx(A, 0, 52, 'la del moquillo', 46, '#b07a08'); esc(A, 1); const Qm = num1(v, 860, 580, '?', 90, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tJul, tPre)) return; [tSum, 27.9, 28.0].forEach((a, i) => tenue(F1[i], t, a - .08, .1)); [tDiv, tDiv + .2, 28.64, 29.1, tDos2].forEach((a, i) => tenue(F2[i], t, a - .08, .1)); esc(A, rs(t, tProm) * (t > tMoq ? 1 + .03 * Math.sin(t * 6) : 1)); esc(Qm, rs(t, 33.6) * (1 + .1 * Math.sin(t * 5))); }); }
/* la pregunta y las opciones */
tira('¿Es válida la conclusión de Julián?', 136, 52, 'azul', tPre, tP0 - .08);
opL([['A', 'Sí, porque sumó los códigos y dividió entre el número de perros.', tO[0], tO[1]], ['B', 'Sí, porque el 2 está entre el código menor y el código mayor.', tO[1], tO[2]], ['C', 'No, porque antes debía ordenar los códigos de menor a mayor.', tO[2], tO[3]], ['D', 'No, porque los códigos nombran vacunas y no miden una cantidad.', tO[3], tP0]], tP0, { y: 250, hh: 150, z: 40 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* paso 1: la cuenta está bien */
tira('PASO 1 · revisamos la <b>cuenta</b>', 126, 58, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 215, 620), F1 = fila(v, 520, 120, 58, ['1 + 1 + 1 + 3 + 3 + 3', '=', { t: '12', caja: INK }]), F2 = fila(v, 520, 290, 80, ['12', '÷', '6', '=', { t: '2', caja: VER }]), ok = chulo(v, 520, 470, 46), q = num1(v, 520, 580, 'la cuenta está bien', 50, VER);
  CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; [56.03, tSuman, t12].forEach((a, i) => tenue(F1[i], t, a - .08, .1)); [t12b, tEntre, 58.29, tDa, tDos4].forEach((a, i) => tenue(F2[i], t, a - .08, .1)); esc(ok, rs(t, tBien)); esc(q, rs(t, tBien + .2)); }); }
/* paso 2: ¿qué significa cada número? */
tira('PASO 2 · ¿qué <b>significa</b> cada número?', 126, 54, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, .002, 215, 660), C3 = codigo(v, 200, 150, 3, 60), F = fila(v, 620, 150, 62, ['≠', '3 ×', { t: 'rabia', caja: CR }]), X = equis(v, 620, 150, 120, 16), J = camiseta(v, 230, 430, 3, 220), E1 = num1(v, 650, 400, 'es una etiqueta', 56, INK), E2 = num1(v, 650, 480, 'como el número', 44, '#5a6878'), E3 = num1(v, 650, 535, 'de la camiseta', 44, '#5a6878');
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; esc(C3, rs(t, tTr - .1)); F.forEach((g, i) => esc(g, rs(t, tTriple - .2 + i * .1))); esc(X, rs(t, 64.6)); esc(E1, rs(t, tEti)); esc(J, rs(t, tCam - .3), 5 * Math.sin(t * 3)); esc(E2, rs(t, 66.3)); esc(E3, rs(t, tCam)); }); }
/* paso 3: con etiquetas se cuenta */
tira('PASO 3 · con etiquetas, <b>se cuenta</b>', 126, 56, 'gold', tS3, tRab - .1);
{ const v = carta(tS3 + .06, tRab - .1, -.002, 215, 560), A = fila(v, 520, 140, 62, [{ t: 'promedio', caja: '#9aa4ac' }, '✗']), B = fila(v, 520, 330, 44, [{ t: '¿cuántas veces aparece cada código?', caja: TUR }]), X = equis(v, 340, 140, 0, 0);
  void X; CUSTOM.push(t => { if (!DIn(t, tS3, tRab)) return; A.forEach((g, i) => esc(g, rs(t, tCon + .2 + i * .4))); B.forEach(g => esc(g, rs(t, tCuen))); }); }
/* turno de la película (la bandeja cuenta las vacunas): arriba queda despejado */
tira('El conteo de hoy', 130, 64, 'gold', tRab, tCli - .5);
/* en la clínica: el pedido correcto (frecuencias) */
tira('En la clínica: lo que hay que <b>reponer</b>', 130, 52, 'azul', tCli, tPero - .06);
const barrasF = (v, x0, y0, w, hh, vals, o = {}) => { const g = grupo(v, 0, 0); esc(g, 1); const bw = w / 3 * .55, X = i => x0 + w / 3 * (i + .5), Y = q => y0 + hh - q / 6 * hh; s('path', { d: `M${x0} ${y0 - 10} L${x0} ${y0 + hh} L${x0 + w} ${y0 + hh}`, fill: 'none', stroke: INK, 'stroke-width': 4 }, g);
  const Bs = vals.map((q, i) => { const r = s('rect', { x: X(i) - bw / 2, y: Y(q), width: bw, height: hh - Y(q) + y0, rx: 8, fill: COLV[i] }, g), l = tx(g, X(i), Y(q) - 12, String(q), 52, COLV[i]), n = tx(g, X(i), y0 + hh + 48, NOMV[i], 38, INK); void n; return { r, l, q }; });
  g.k = u => Bs.forEach((b, i) => { const k = cl(typeof u === 'function' ? u(i) : u), q = b.q * k; b.r.setAttribute('y', Y(q)); b.r.setAttribute('height', Math.max(0, hh + y0 - Y(q))); b.l.setAttribute('y', Y(q) - 12); b.l.setAttribute('opacity', k > .95 ? 1 : 0); }); return g; };
{ const v = carta(tCli + .06, tPero - .06, .002, 215, 640), G = barrasF(v, 150, 60, 740, 380, FR), M = num1(v, 520, 600, 'moquillo: 0 perros hoy', 46, '#b07a08');
  CUSTOM.push(t => { if (!DIn(t, tCli, tPero)) return; G.k(i => (t - [tRep3, tNoM, tRep3b][i] + .1) / .45); esc(M, rs(t, tNoM + .3)); }); }
/* el pedido de Julián: solo moquillo */
tira('El pedido de <b>Julián</b>', 130, 62, 'red', tPero, tCuando - .06);
{ const v = carta(tPero + .06, tCuando - .06, -.002, 215, 640), G = barrasF(v, 150, 60, 740, 380, [0, 6, 0]), X1 = equis(v, 150 + 740 / 6, 380, 40), X3 = equis(v, 150 + 740 * 5 / 6, 380, 40), M = num1(v, 520, 600, 'mañana: rabia → ¡no hay!', 46, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tPero, tCuando)) return; G.k(i => (t - tSolo - i * .1) / .5); esc(X1, rs(t, tNinR)); esc(X3, rs(t, tNinR + .2)); esc(M, rs(t, 90.7)); }); }
/* humor: el promedio apunta a la vacuna que nadie usó */
tira('¿Vacuna promedio?', 130, 62, 'azul', tCuando, tResp - .1);
{ const v = carta(tCuando + .06, tResp - .1, .002, 240, 440), F = fila(v, 520, 130, 70, ['promedio', '=', { t: '2', caja: CM, c: INK }]), q = num1(v, 520, 310, 'moquillo: ningún perro', 52, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tCuando, tResp)) return; F.forEach((g, i) => esc(g, rs(t, 93.9 + i * .12))); esc(q, rs(t, 94.6), 2 * Math.sin(t * 9)); }); }

/* respuesta y descartes */
respZ([['A', 'sumó'], ['B', 'entre'], ['C', 'ordenar'], ['D', 'nombran']], 'D', 114, 36, tResp, { A: tAB, B: tAB + .1, C: tDc, D: tDd - .3 }, fin);
razones(Z, [['D · los códigos <b>nombran</b>, no miden ✔', tDd - .3, tAB - .08, 'gold'], ['A y B · revisan la <b>operación</b>, no el sentido', tAB, tDc - .1, 'red'], ['C · ordenar tampoco: <b>el del medio da 2</b>', tDc, fin, 'red']], 206, 44);
{ const v = carta(tResp + .12, fin, .002, 296, 620),
    D0 = [grupo(v, 0, 0)].map(g => { s('rect', { x: 60, y: 40, width: 440, height: 300, rx: 26, fill: '#eef5fb', stroke: CR, 'stroke-width': 4 }, g); tx(g, 280, 100, 'código', 50, CR); codigo(g, 280, 200, 3, 50); tx(g, 280, 300, '= parvovirus', 38, INK); s('rect', { x: 540, y: 40, width: 440, height: 300, rx: 26, fill: '#eef8f0', stroke: VER, 'stroke-width': 4 }, g); tx(g, 760, 100, 'cantidad', 50, VER); tx(g, 760, 225, '3', 110, VER); tx(g, 760, 300, '= tres perros', 38, INK); esc(g, 1); return g; })[0],
    D1 = [fila(v, 520, 110, 60, ['12 ÷ 6 = 2', { t: 'cuenta ✓', caja: VER }]), fila(v, 520, 270, 60, ['2 → moquillo', { t: 'sentido ✗', caja: ROJ }])],
    D2 = [fila(v, 520, 100, 70, [{ t: '1', caja: CR }, { t: '1', caja: CR }, { t: '1', caja: CR }, { t: '3', caja: CP }, { t: '3', caja: CP }, { t: '3', caja: CP }]), fila(v, 520, 270, 60, ['del medio:', '(1 + 3) ÷ 2', '=', { t: '2', caja: CM, c: INK }]), num1(v, 520, 430, 'moquillo otra vez', 52, ROJ)], fl = s('path', { d: 'M440 165 Q520 205 600 165', fill: 'none', stroke: INK, 'stroke-width': 7, 'stroke-linecap': 'round' }, v);
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tAB - .08 ? 0 : t < tDc - .1 ? 1 : 2;
    esc(D0, d === 0 ? rs(t, tDd + .3) : 0); D1.forEach((F, j) => F.forEach((g, i) => d === 1 ? tenue(g, t, [tOp - .4, tSent - .5][j] + i * .3, .05) : esc(g, 0))); D2[0].forEach((g, i) => d === 2 ? esc(g, rs(t, [109.49, 109.91, 110.39, 111.06, 111.35, 111.63][i])) : esc(g, 0)); D2[1].forEach((g, i) => d === 2 ? tenue(g, t, tMed - .1 + i * .2, .05) : esc(g, 0)); esc(D2[2], d === 2 ? rs(t, tMoq3) : 0); op(fl, d === 2 ? U(tMed - .3, tMed, t) : 0); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[6.68, 10.0, 14.36, 19.89, 25.54, 30.89, 34.39, 36.34, 44.7, tS1, tS2, tS3, tRab, tCli, tPero, 86.55, tMan, tCuando, tResp, tAB, tDc, 112.6, tOut, 121.5].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Promedio, mediana y moda', portada: { bg0: '#0f6f6a', bg1: '#e89a4a', tema1: 'Promedio,', tema2: 'mediana y moda', tema1Size: 96, tema2Size: 76, historieta: 'La vacuna promedio', gancho1: '¿Todo número', gancho2: 'se puede promediar?', pregunta: 'RETO 10 · PREGUNTA 03', artY: 690, artH: 560, art: portadaArt } });
