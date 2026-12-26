/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const op = (e, k) => e.setAttribute('opacity', cl(k).toFixed(3));
/* lingote dibujado (trapecio con brillo) y campana dibujada */
const lingI = (v, x, y, w, c) => { const g = grupo(v, x, y), hh = w * .32; s('path', { d: `M${-w / 2} ${hh / 2} L${-w * .4} ${-hh / 2} L${w * .4} ${-hh / 2} L${w / 2} ${hh / 2} Z`, fill: c, stroke: 'rgba(0,0,0,.25)', 'stroke-width': 2 }, g); s('path', { d: `M${-w * .36} ${-hh * .3} L${w * .36} ${-hh * .3}`, stroke: 'rgba(255,255,255,.55)', 'stroke-width': hh * .18, 'stroke-linecap': 'round' }, g); esc(g, 1); return g; };
const campI = (v, x, y, r, c = BRO) => { const g = grupo(v, x, y); s('path', { d: `M${-r} ${r * .9} Q${-r * .95} ${-r * .9} 0 ${-r} Q${r * .95} ${-r * .9} ${r} ${r * .9} Z`, fill: c, stroke: '#8a5a1a', 'stroke-width': r * .06 }, g); s('circle', { cx: 0, cy: r * 1.0, r: r * .16, fill: '#5a4a3a' }, g); s('path', { d: `M${-r * .55} ${-r * .3} Q${-r * .5} ${-r * .75} ${-r * .15} ${-r * .82}`, stroke: 'rgba(255,255,255,.6)', 'stroke-width': r * .08, fill: 'none', 'stroke-linecap': 'round' }, g); esc(g, 1); return g; };
const filaB = (v, x, y, n, w, c, gap = 8) => [...Array(n)].map((_, i) => lingI(v, x + (i - (n - 1) / 2) * (w + gap), y, w, c));

/* gancho: ¿la campana más pesada usa todo el metal? */
tira('El error típico', 146, 66, 'red', 0.06, tNob - .12);
{ const v = carta(.1, tNob - .12, .003, 246, 620), C = campI(v, 520, 200, 120), B1 = filaB(v, 330, 430, 6, 70, COB), B2 = filaB(v, 760, 430, 3, 70, '#b8c4cc'), q = caja(v, 520, 560, 740, 86, '¿usa todo el metal?', 50, ROJ);
  CUSTOM.push(t => { if (!DIn(t, 0, tNob)) return; esc(C, rs(t, 5.2) * (1 + .03 * Math.sin(t * 5)), 6 * Math.sin(t * 3)); [...B1, ...B2].forEach((g, i) => esc(g, rs(t, 5.4 + i * .06))); esc(q, rs(t, 6.0)); }); }
tira('Nobsa, Boyacá', 150, 76, 'gold', tNob, tTeo - .12); tira('Fundición de campanas de <b>bronce</b>', 280, 50, 'azul', tNob + .3, tTeo - .12);
{ const v = carta(tNob + .5, tTeo - .12, -.002, 380, 520), A = num1(v, 270, 120, 'cobre', 44, COB), Bq = num1(v, 770, 120, 'estaño', 44, '#5a6a78'), L1 = filaB(v, 270, 220, 3, 80, COB), L2 = filaB(v, 770, 220, 2, 80, '#b8c4cc'), Mas = num1(v, 520, 220, '+', 80, INK), Fl = num1(v, 520, 330, '↓', 70, INK), Cp = campI(v, 520, 440, 60);
  CUSTOM.push(t => { if (!DIn(t, tNob, tTeo)) return; esc(A, rs(t, tNob + .6)); esc(Bq, rs(t, tNob + .7)); L1.forEach((g, i) => esc(g, rs(t, tNob + .7 + i * .1))); L2.forEach((g, i) => esc(g, rs(t, tNob + .9 + i * .1))); esc(Mas, rs(t, tNob + .8)); esc(Fl, rs(t, tHor)); esc(Cp, rs(t, tHor + .3) * (1 + .03 * Math.sin(t * 6))); }); }
tira('La campana de una <b>escuela rural</b>', 130, 52, 'red', tTeo, tRec - .1);
{ const v = carta(tTeo + .06, tRec - .1, .002, 225, 560), Cp = campI(v, 520, 230, 140), Q = num1(v, 520, 470, 'la más pesada posible', 52, INK);
  CUSTOM.push(t => { if (!DIn(t, tTeo, tRec)) return; esc(Cp, rs(t, tTeo + .5), 5 * Math.sin(t * 2.5)); esc(Q, rs(t, tTeo + 2.0)); }); }
/* la receta y el metal de la mesa */
tira('La receta del bronce', 130, 58, 'gold', tRec, tMes - .1);
{ const v = carta(tRec + .06, tMes - .1, -.002, 225, 600), L1 = filaB(v, 300, 200, 4, 80, COB), D = num1(v, 560, 200, ':', 90, INK), L2 = filaB(v, 720, 200, 1, 80, '#b8c4cc'), F = fila(v, 520, 380, 76, [{ t: '4 kg', caja: COB }, ':', { t: '1 kg', caja: ESTN }]), q = num1(v, 520, 510, 'cobre por cada estaño', 42, '#5a5048');
  CUSTOM.push(t => { if (!DIn(t, tRec, tMes)) return; L1.forEach((g, i) => esc(g, rs(t, t4c + i * .2))); esc(D, rs(t, t4c + 1.0)); L2.forEach(g => esc(g, rs(t, t4c + 1.6))); F.forEach((g, i) => tenue(g, t, t4c + .2 + i * .9, .1)); esc(q, rs(t, t4c + 2.2)); }); }
tira('En la mesa', 130, 64, 'azul', tMes, tPre - .1);
{ const v = carta(tMes + .06, tPre - .1, .002, 225, 640), A = fila(v, 520, 110, 72, [{ t: '60 kg', caja: COB }, 'de cobre']), Ab = [...Array(12)].map((_, i) => lingI(v, 190 + i * 60, 220, 52, COB)), Bf = fila(v, 520, 340, 72, [{ t: '18 kg', caja: ESTN }, 'de estaño']), Bb = [...Array(4)].map((_, i) => lingI(v, 430 + i * 60, 450, 52, '#b8c4cc')), q = caja(v, 520, 560, 760, 76, 'al fundir no se pierde metal', 40, VER);
  CUSTOM.push(t => { if (!DIn(t, tMes, tPre)) return; A.forEach((g, i) => esc(g, rs(t, tMes + .4 + i * .2))); Ab.forEach((g, i) => esc(g, rs(t, tMes + .6 + i * .05))); Bf.forEach((g, i) => esc(g, rs(t, tMes + 2.0 + i * .2))); Bb.forEach((g, i) => esc(g, rs(t, tMes + 2.2 + i * .06))); esc(q, rs(t, tFun + .1)); }); }
/* la pregunta y las opciones */
tira('¿Cuántos kg tiene la campana<br>más pesada <b>sin romper la receta</b>?', 136, 44, 'azul', tPre, tP0 - .08);
{ const v = carta(tPre + .05, tP0 - .06, .002, 278, 250), Cp = campI(v, 520, 120, 80), Q = num1(v, 720, 140, '? kg', 70, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tPre, tP0)) return; esc(Cp, rs(t, tPre + .3), 5 * Math.sin(t * 3)); esc(Q, rs(t, tPre + .8) * (1 + .06 * Math.sin(t * 5))); }); }
op4([['A', '90 kg'], ['B', '78 kg'], ['C', '75 kg'], ['D', '72 kg']], tO, tP0, { y: 560, gap: 182, z: 70 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* paso 1: el cobre que pide todo el estaño */
tira('PASO 1 · cobre que pide <b>todo</b> el estaño', 126, 50, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 215, 700), F = fila(v, 520, 100, 84, ['18', '×', '4', '=', { t: '72 kg', caja: COB }]), L = num1(v, 140, 290, 'pide', 40, INK), L2 = num1(v, 140, 420, 'hay', 40, INK),
    b1 = s('rect', { x: 220, y: 255, width: 0, height: 70, rx: 14, fill: COB }, v), b2 = s('rect', { x: 220, y: 385, width: 0, height: 70, rx: 14, fill: '#e0a07a' }, v), v1 = num1(v, 0, 290, '72', 44, '#fff'), v2 = num1(v, 0, 420, '60', 44, '#fff'), fal = s('rect', { x: 220 + 600, y: 385, width: 120, height: 70, rx: 14, fill: 'none', stroke: ROJ, 'stroke-width': 6, 'stroke-dasharray': '12 8', opacity: 0 }, v), Lf = num1(v, 880, 500, 'faltan 12', 38, ROJ), q = caja(v, 520, 610, 760, 80, 'el cobre se acaba primero', 44, ROJ);
  const W1 = 720, W2 = 600; CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; [palabra('dieciocho', t72), palabra('por', t72), palabra('cuatro', t72), palabra('setenta', t72), palabra('setenta', t72) + .5].forEach((a, i) => tenue(F[i], t, a - .08, .1)); esc(L, rs(t, palabra('setenta', t72))); const k1 = U(palabra('setenta', t72), palabra('setenta', t72) + .8, t), k2 = U(tSol + .2, tSol + 1.0, t); b1.setAttribute('width', (W1 * k1).toFixed(1)); b2.setAttribute('width', (W2 * k2).toFixed(1)); v1._p = [220 + W1 * k1 - 50, 290]; esc(v1, k1 > .3 ? 1 : 0); v2._p = [220 + W2 * k2 - 50, 420]; esc(v2, k2 > .3 ? 1 : 0); esc(L2, rs(t, tSol + .1)); op(fal, U(tSol + 1.0, tSol + 1.4, t)); esc(Lf, rs(t, tSol + 1.2)); esc(q, rs(t, tAca)); }); }
/* paso 2: el cobre manda */
tira('PASO 2 · el <b>cobre</b> manda', 126, 56, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, .002, 215, 640), F = fila(v, 520, 120, 84, ['60', '÷', '4', '=', { t: '15 kg', caja: ESTN }]), q = num1(v, 520, 250, 'de estaño entran en la mezcla', 42, '#4a5a68'), G = [...Array(15)].map((_, i) => lingI(v, 160 + (i % 8) * 102, 380 + Math.floor(i / 8) * 90, 70, '#b8c4cc')), S3 = [...Array(3)].map((_, i) => lingI(v, 920 - i * 0, 470 - i * 26, 70, '#d8dde2'));
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; [t15 - .2, t15 + .3, t15 + .7, t15 + 1.3, t15 + 1.8].forEach((a, i) => tenue(F[i], t, a - .08, .1)); esc(q, rs(t, t15 + 2.0)); G.forEach((g, i) => esc(g, rs(t, tMan + i * .08))); S3.forEach((g, i) => { esc(g, rs(t, t15 + 2.4 + i * .1)); g.setAttribute('opacity', .35); }); }); }
/* paso 3: lo que entra en la mezcla */
tira('PASO 3 · sumamos lo que <b>entra</b>', 126, 56, 'gold', tS3, tTal - .06);
{ const v = carta(tS3 + .06, tTal - .06, -.002, 215, 640), F = fila(v, 520, 120, 84, ['60', '+', '15', '=', { t: '75 kg', caja: BRO }]), Cp = campI(v, 520, 380, 130), L = num1(v, 520, 580, 'la campana más pesada', 42, INK);
  CUSTOM.push(t => { if (!DIn(t, tS3, tTal)) return; [t75 - .1, t75 + .45, t75 + .8, t75 + 1.4, t75 + 1.8].forEach((a, i) => tenue(F[i], t, a - .08, .1)); esc(Cp, rs(t, t75 + 1.9) * (1 + .03 * Math.sin(t * 5)), 4 * Math.sin(t * 2.4)); esc(L, rs(t, t75 + 2.3)); }); }
/* turno: arriba despejado */
tira('En el taller', 130, 64, 'gold', tTal, tYes - .06);
/* sobra estaño; Yesid lo echa todo */
tira('Sobra <b>estaño</b>', 130, 64, 'azul', tYes, tAvi - .06);
{ const v = carta(tYes + .06, tAvi - .06, .002, 222, 420), F = fila(v, 520, 130, 84, ['18', '−', '15', '=', { t: '3 kg', caja: ESTN }]), S3 = filaB(v, 520, 300, 3, 90, '#b8c4cc', 20);
  CUSTOM.push(t => { if (!DIn(t, tYes, tAvi)) return; F.forEach((g, i) => tenue(g, t, tYes + .4 + i * .25, .1)); S3.forEach((g, i) => esc(g, rs(t, tYes + 1.8 + i * .15) * (1 + .05 * Math.sin(t * 6 + i)))); }); }
tira('Yesid echa <b>todo</b> el metal', 130, 56, 'red', tAvi, tYa - .06);
{ const v = carta(tAvi + .06, tYa - .06, -.002, 222, 420), F = fila(v, 520, 150, 84, ['60', '+', '18', '=', { t: '78 kg', caja: ROJ }]), L = num1(v, 520, 320, 'todo el metal', 50, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tAvi, tYa)) return; [t78 - .1, t78 + .2, t78 + .45, t78 + .8, t78 + 1.0].forEach((a, i) => tenue(F[i], t, a - .08, .1)); esc(L, rs(t, t78 + 1.0)); }); }
tira('¿Sigue la receta?', 130, 64, 'azul', tYa, tCam - .06);
{ const v = carta(tYa + .06, tCam - .06, .002, 222, 480), F = fila(v, 520, 120, 76, ['60 : 18', '≈', '3,3 : 1']), G = fila(v, 520, 300, 76, ['3,3 : 1', '≠', { t: '4 : 1', caja: VER }]), X1 = equis(v, 520, 300, 40);
  CUSTOM.push(t => { if (!DIn(t, tYa, tCam)) return; F.forEach((g, i) => tenue(g, t, tYa + .5 + i * .3, .1)); G.forEach((g, i) => tenue(g, t, tYa + 1.8 + i * .3, .1)); esc(X1, rs(t, tYa + 2.6)); }); }
tira('Receta <b>rota</b>', 130, 64, 'red', tCam, tResp - .1);
{ const v = carta(tCam + .06, tResp - .1, -.002, 222, 520), F1 = fila(v, 520, 110, 60, ['receta:', ['4', '5'], '=', { t: '80 % cobre', caja: VER }]), F2 = fila(v, 520, 270, 60, ['Yesid:', ['60', '78'], '≈', { t: '77 % cobre', caja: ROJ }]), q = caja(v, 520, 430, 820, 76, 'más cobre… o empezar de nuevo', 42, TUR);
  CUSTOM.push(t => { if (!DIn(t, tCam, tResp)) return; F1.forEach((g, i) => tenue(g, t, tCam + .6 + i * .3, .1)); F2.forEach((g, i) => tenue(g, t, tCam + 2.0 + i * .3, .1)); esc(q, rs(t, tToc + .2)); }); }

/* respuesta, descartes y el truco */
respZ([['A', '90 kg'], ['B', '78 kg'], ['C', '75 kg'], ['D', '72 kg']], 'C', 114, 44, tResp, { C: tRc - .3, A: tDa, B: tDb, D: tDd }, fin);
razones(Z, [['C · el cobre manda: <b>60 + 15 = 75 kg</b> ✔', tRc - .3, tDa - .08, 'gold'], ['A · 90 pide <b>72 kg</b> de cobre, y solo hay 60', tDa, tDb - .1, 'red'], ['B · 78 usa todo y <b>rompe la receta</b>', tDb, tDd - .1, 'red'], ['D · el estaño es <b>un quinto</b>, no un cuarto', tDd, tTru - .1, 'red'], ['El truco: <b>el menor manda</b>', tTru, fin, 'gold']], 206, 46);
{ const v = carta(tResp + .12, fin, .002, 296, 620), FC = [fila(v, 520, 130, 64, ['15', '×', '5 kg', '=', { t: '75 kg', caja: VER }]), fila(v, 520, 290, 48, ['15 grupos de 4 + 1'])], FA = [fila(v, 520, 130, 64, ['90', '×', ['4', '5'], '=', { t: '72 kg', caja: ROJ }]), fila(v, 520, 300, 54, ['72 kg', '>', '60 kg', 'de cobre'])], FB = [fila(v, 520, 130, 64, ['60 : 18', '≠', '4 : 1']), fila(v, 520, 290, 48, ['sobra estaño'])], FD = [fila(v, 520, 130, 64, ['4 + 1', '=', '5 partes']), fila(v, 520, 300, 64, ['estaño', '=', ['1', '5'], '≠', ['1', '4']])];
  const FT = [fila(v, 520, 90, 52, ['cobre:', '60 ÷ 4 =', { t: '15', caja: COB }]), fila(v, 520, 210, 52, ['estaño:', '18 ÷ 1 =', { t: '18', caja: ESTN }]), fila(v, 520, 330, 52, ['el menor manda:', { t: '15', caja: VER }]), fila(v, 520, 460, 60, ['15', '×', '5 kg', '=', { t: '75 kg', caja: BRO }])];
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDa - .08 ? 0 : t < tDb - .1 ? 1 : t < tDd - .1 ? 2 : t < tTru - .1 ? 3 : 4;
    FC.forEach((F, j) => F.forEach((g, i) => d === 0 ? tenue(g, t, [tRc + .1, tRc + 1.2][j] + i * .15, .05) : esc(g, 0))); FA.forEach((F, j) => F.forEach((g, i) => d === 1 ? tenue(g, t, [tDa + .6, tDa + 2.6][j] + i * .15, .05) : esc(g, 0))); FB.forEach((F, j) => F.forEach((g, i) => d === 2 ? tenue(g, t, [tDb + .8, tDb + 2.2][j] + i * .15, .05) : esc(g, 0))); FD.forEach((F, j) => F.forEach((g, i) => d === 3 ? tenue(g, t, [tDd + 2.0, tQui - .3][j] + i * .15, .05) : esc(g, 0)));
    FT.forEach((F, j) => F.forEach((g, i) => d === 4 ? tenue(g, t, [tDiv + .2, tDiv + 1.4, tMen + .2, t15b + .2][j] + i * .15, .05) : esc(g, 0))); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[tNob, tHor, tTeo, tLun, tRec, tMes - .3, tFun, tPre, tO[0], tS1, tS2, tS3, tTal, tYes, tAvi, tYa, tCam, tToc, tResp, tDb, tDd, tDd + 3.1, tTru, tOut].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Fracciones, decimales y razones', portada: { bg0: '#b8502c', bg1: '#e8a818', tema1: 'Fracciones, decimales', tema2: 'y razones', tema1Size: 80, tema2Size: 76, historieta: 'La campana del lunes', gancho1: '¿Por qué sobra', gancho2: 'metal?', pregunta: 'RETO 12 · PREGUNTA 02', artY: 690, artH: 560, art: portadaArt, viva: { dir: 'caja', sello: '¡CLONC!' } } });
