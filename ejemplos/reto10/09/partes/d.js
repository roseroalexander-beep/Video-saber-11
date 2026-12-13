/* ============================== zona de arriba: solo la matemática ============================== */
//@ZON
//@ZON2
const op = (e, k) => e.setAttribute('opacity', cl(k).toFixed(3));
/* el grabado dibujado en SVG. modo: 1,1 = como el pedido; −1,1 = espejo (eje vertical); 1,−1 y −1,−1 = de cabeza. brillo = aro en el sol */
const mot = (sx, sy, W, H, brillo = 0, ink = '#2a1c12') => { const rays = [...Array(10)].map((_, k) => { const a = k * PI / 5, x = .78 * W, y = .22 * H, r1 = .11 * W, r2 = .155 * W; return `<line x1="${x + Math.cos(a) * r1}" y1="${y + Math.sin(a) * r1}" x2="${x + Math.cos(a) * r2}" y2="${y + Math.sin(a) * r2}" stroke="${ink}" stroke-width="${.022 * W}" stroke-linecap="round"/>`; }).join('');
  return `<rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="${W * .03}" fill="#f6f1e4" stroke="${ink}" stroke-width="${W * .02}"/><g transform="translate(${W / 2} ${H / 2}) scale(${sx} ${sy}) translate(${-W / 2} ${-H / 2})">`
    + (brillo ? `<circle cx="${.78 * W}" cy="${.22 * H}" r="${.2 * W}" fill="#ffd84a" opacity="${brillo}"/>` : '') + `<circle cx="${.78 * W}" cy="${.22 * H}" r="${.08 * W}" fill="${ink}"/>${rays}`
    + `<path d="M${.2 * W} ${.86 * H} V${.38 * H}" stroke="#2f6a3a" stroke-width="${.07 * W}" stroke-linecap="round"/><path d="M${.2 * W} ${.66 * H} H${.12 * W} V${.5 * H} M${.2 * W} ${.58 * H} H${.28 * W} V${.45 * H}" stroke="#2f6a3a" stroke-width="${.045 * W}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<ellipse cx="${.55 * W}" cy="${.58 * H}" rx="${.12 * W}" ry="${.085 * H}" fill="${TUR}"/><circle cx="${.67 * W}" cy="${.5 * H}" r="${.05 * W}" fill="${TUR}"/><polygon points="${.71 * W},${.48 * H} ${.79 * W},${.5 * H} ${.71 * W},${.53 * H}" fill="${ORO}"/><circle cx="${.68 * W}" cy="${.49 * H}" r="${.009 * W}" fill="#fff"/><polygon points="${.45 * W},${.58 * H} ${.34 * W},${.5 * H} ${.35 * W},${.64 * H}" fill="${TUR}"/>`
    + `<path d="M${.06 * W} ${.88 * H} H${.94 * W}" stroke="${ink}" stroke-width="${.02 * W}"/></g>`; };
const motG = (v, x, y, W, H, sx, sy, br = 0) => { const g = grupo(v, x + W / 2, y + H / 2); const q = s('g', { transform: `translate(${-W / 2} ${-H / 2})` }, g); q.innerHTML = mot(sx, sy, W, H, br); g._q = q; return g; };
const motH = (sx, sy) => `<svg width="300" height="225" viewBox="0 0 300 225" style="display:block">${mot(sx, sy, 300, 225)}</svg>`;
const flechaC = (v, x1, y, x2, txt, c = INK) => { const g0 = grupo(v, (x1 + x2) / 2, y - 30), g = s('g', { transform: `translate(${-(x1 + x2) / 2} ${-(y - 30)})` }, g0); s('path', { d: `M${x1} ${y} Q${(x1 + x2) / 2} ${y - 60} ${x2} ${y}`, stroke: c, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, g); s('path', { d: `M${x2 - 18} ${y - 18} L${x2} ${y} L${x2 - 22} ${y + 6}`, stroke: c, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, g); tx(g, (x1 + x2) / 2, y - 66, txt, 30, c); return g0; };

/* gancho: si la plancha es igual a la lámina, sale al revés */
tira('El error típico', 146, 66, 'red', 0.06, tMed - .12);
{ const v = carta(.1, tMed - .12, .003, 246, 560), A = motG(v, 30, 110, 400, 300, 1, 1), B = motG(v, 610, 110, 400, 300, -1, 1), a1 = num1(v, 230, 470, 'plancha idéntica', 42, INK), b1 = num1(v, 810, 470, 'sale al revés', 42, ROJ), F = flechaC(v, 440, 290, 600, 'imprimir'), X = equis(v, 960, 70, 26, 11);
  CUSTOM.push(t => { if (!DIn(t, 0, tMed)) return; esc(A, rs(t, 4.3)); esc(a1, rs(t, 4.4)); esc(F, rs(t, 4.8)); esc(B, rs(t, 5.0)); esc(b1, rs(t, 5.1)); esc(X, rs(t, 5.3)); }); }
tira('Bezerros, Brasil', 150, 70, 'gold', tMed, tMan - .12); tira('Taller de grabado · <b>mediodía</b>', 280, 52, 'azul', tMed + .3, tMan - .12);
/* el pedido: la lámina, con sus tres detalles; y cómo se imprime */
tira('El pedido para la feria', 130, 56, 'azul', tMan, tCual - .1);
{ const v = carta(tMan + .05, tCual - .1, -.002, 225, 660), L = motG(v, 60, 50, 420, 320, 1, 1), K = [['cactus: izquierda', tCac, '#2f6a3a'], ['pájaro: mira a la derecha', tPaj, TUR], ['sol: arriba, a la derecha', tSol, INK]].map(([q, a, c], i) => [num1(v, 760, 120 + i * 90, q, 36, c), a]),
    P10 = grupo(v, 505, 520), P1i = s('g', { transform: 'translate(-505 -520)' }, P10), P1 = P10; s('rect', { x: 120, y: 450, width: 190, height: 130, rx: 10, fill: '#2a1c12' }, P1i); s('rect', { x: 700, y: 450, width: 190, height: 130, rx: 10, fill: '#f6f1e4', stroke: INK, 'stroke-width': 5 }, P1i); tx(P1i, 215, 615, 'plancha con tinta', 28, INK); tx(P1i, 795, 615, 'papel', 28, INK);
    const F2 = flechaC(v, 330, 520, 680, 'se voltea como una página', ROJ), BS = num1(v, 520, 640, 'borde superior sobre borde superior', 32, TUR), AX = s('line', { x1: 505, y1: 430, x2: 505, y2: 600, stroke: ROJ, 'stroke-width': 4, 'stroke-dasharray': '10 8', opacity: 0 }, v);
  CUSTOM.push(t => { if (!DIn(t, tMan, tCual)) return; esc(L, rs(t, tMan + .3)); K.forEach(([g, a]) => esc(g, rs(t, a))); esc(P1, rs(t, tTin)); esc(F2, rs(t, tPag - .3)); op(AX, U(tPag, tPag + .4, t)); esc(BS, rs(t, tBor)); }); }
/* la pregunta y las cuatro planchas */
tira('¿Cuál plancha debe tallar?', 136, 56, 'azul', tCual, tP0 - .08);
op4([['A', motH(1, 1)], ['B', motH(-1, 1)], ['C', motH(1, -1)], ['D', motH(-1, -1)]], tO, tP0, { y: 250, gap: 290, hh: 270, z: 40 });
pauseCard(ST, tP0, tP1 - .05); sfx('tick', tP0, 1);
/* paso 1: sigue el sol */
tira('PASO 1 · sigue un solo detalle: <b>el sol</b>', 126, 52, 'gold', tS1, tS2 - .06);
{ const v = carta(tS1 + .06, tS2 - .06, -.002, 215, 520), L = motG(v, 280, 40, 480, 360, 1, 1, .55), q = num1(v, 520, 460, 'en la lámina: arriba, a la derecha', 42, INK);
  CUSTOM.push(t => { if (!DIn(t, tS1, tS2)) return; esc(L, 1); L._q.querySelector('circle').setAttribute('opacity', (.3 + .35 * Math.sin(t * 5)).toFixed(2)); esc(q, rs(t, tLam)); }); }
/* paso 2: voltear como una página = espejo sobre un eje vertical: (x, y) → (−x, y) */
tira('PASO 2 · voltear = <b>espejo</b> sobre un eje vertical', 126, 46, 'gold', tS2, tS3 - .06);
{ const v = carta(tS2 + .06, tS3 - .06, .002, 215, 600), A = motG(v, 50, 60, 400, 300, 1, 1, .45), B = motG(v, 590, 60, 400, 300, -1, 1, .45), AX = s('line', { x1: 520, y1: 30, x2: 520, y2: 390, stroke: ROJ, 'stroke-width': 6, 'stroke-dasharray': '16 10' }, v), ax = num1(v, 520, 420, 'eje', 30, ROJ),
    k1 = num1(v, 520, 470, 'arriba sigue arriba', 40, VER), k2 = num1(v, 520, 520, 'izquierda ↔ derecha', 40, ROJ), F = fila(v, 520, 570, 40, ['sol:', '(3, 2)', '→', { t: '(−3, 2)', caja: TUR }]);
  CUSTOM.push(t => { if (!DIn(t, tS2, tS3)) return; esc(A, 1); op(AX, U(52.0, 52.5, t)); esc(ax, rs(t, 52.2)); esc(B, rs(t, 53.0)); esc(k1, rs(t, tArr)); esc(k2, rs(t, tInt)); F.forEach((g, i) => esc(g, rs(t, tEsp + i * .2))); }); }
/* paso 3: así queda la plancha */
tira('PASO 3 · la plancha', 126, 58, 'gold', tS3, TUR0 - .5);
{ const v = carta(tS3 + .06, TUR0 - .5, -.002, 215, 560), L = motG(v, 60, 60, 440, 330, -1, 1, .45), K = [['sol: arriba, a la izquierda', tSol3, INK], ['cactus: a la derecha', tCac3, '#2f6a3a'], ['pájaro: mira a la izquierda', tPaj3, TUR]].map(([q, a, c], i) => [num1(v, 780, 140 + i * 100, q, 34, c), a]), ok = chulo(v, 780, 470, 30, VER, 12);
  CUSTOM.push(t => { if (!DIn(t, tS3, TUR0)) return; esc(L, rs(t, tPl)); K.forEach(([g, a]) => esc(g, rs(t, a))); esc(ok, rs(t, 67.4)); }); }
/* turno de la película: arriba queda despejado */
tira('En el taller', 130, 64, 'gold', TUR0, TUR1 - .5);
/* la plancha de Raíssa */
tira('La plancha de <b>Raíssa</b>', 130, 60, 'red', tPero, tResp - .1);
{ const v = carta(tPero + .05, tResp - .1, .002, 225, 560), A = motG(v, 50, 80, 400, 300, 1, 1), B = motG(v, 590, 80, 400, 300, -1, 1), a1 = num1(v, 250, 430, 'su plancha: igual a la lámina', 32, INK), b1 = num1(v, 790, 430, 'lo que imprime', 32, ROJ), F = flechaC(v, 455, 200, 585, 'imprimir'), X = equis(v, 960, 110, 24, 10),
    k = num1(v, 520, 510, 'todo en espejo: el pájaro va hacia atrás', 38, ROJ);
  CUSTOM.push(t => { if (!DIn(t, tPero, tResp)) return; esc(A, rs(t, 78.5)); esc(a1, rs(t, 79.1)); esc(F, rs(t, tImp)); esc(B, rs(t, 82.4)); esc(b1, rs(t, 82.6)); esc(X, rs(t, 83.2)); esc(k, rs(t, tPaj4)); }); }

/* respuesta y descartes */
respZ([['A', 'idéntica'], ['B', 'en espejo'], ['C', 'de cabeza'], ['D', 'de cabeza']], 'B', 114, 36, tResp, { A: tDa, B: tDb - .3, C: tDc, D: tDc + .2 }, fin);
razones(Z, [['B · al voltearla, el sol queda arriba a la derecha ✔', tDb - .3, tDa - .08, 'gold'], ['A · sale en espejo, como la de Raíssa', tDa, tDc - .1, 'red'], ['C y D · de cabeza: el sol termina abajo', tDc, tTruco - .1, 'red'], ['Truco: voltea la plancha y sigue al sol', tTruco, fin, 'gold']], 206, 40);
{ const v = carta(tResp + .12, fin, .002, 296, 520), S = [[[-1, 1], [1, 1], VER], [[1, 1], [-1, 1], ROJ], [[1, -1], [-1, -1], ROJ], [[-1, 1], [1, 1], VER]].map(([p, q, c]) => [motG(v, 50, 60, 360, 270, p[0], p[1], .4), motG(v, 630, 60, 360, 270, q[0], q[1], .4), c]), F = flechaC(v, 430, 200, 620, 'voltear'), L1 = num1(v, 230, 380, 'plancha', 34, INK), L2 = num1(v, 810, 380, 'papel', 34, INK);
  const mk = [chulo(v, 810, 450, 30, VER, 12), equis(v, 810, 450, 26, 11), equis(v, 810, 450, 26, 11), chulo(v, 810, 450, 30, VER, 12)], T0 = [tDb - .1, tDa + .3, tDc + .3, tTruco + .2];
  CUSTOM.push(t => { if (t < tResp || t > tOut + .6) return; const d = t < tDa - .08 ? 0 : t < tDc - .1 ? 1 : t < tTruco - .1 ? 2 : 3; S.forEach(([a, b], j) => { esc(a, j === d ? rs(t, T0[j]) : 0); esc(b, j === d ? rs(t, T0[j] + .5) : 0); }); mk.forEach((g, j) => esc(g, j === d ? rs(t, T0[j] + .8) : 0)); [F, L1, L2].forEach(g => esc(g, rs(t, tResp + .4))); }); }

/* ---------- sonido: barridos en los cortes ---------- */
[tMed, tMan, tCual, tO[0], tS1, tS2, tS3, TUR0, tPero, tResp, tDa, tDc, tTruco, tOut].forEach(x => sfx('whoosh', x - .28, .2));
finish({ EN, tOut, tema: 'Plano cartesiano: desplazamientos y puntos cardinales', portada: { bg0: '#3a2414', bg1: '#0b8a96', tema1: 'Plano cartesiano:', tema2: 'desplazamientos y puntos cardinales', tema1Size: 76, tema2Size: 46, historieta: 'El grabado al revés', gancho1: 'Para imprimir,', gancho2: 'talla al revés', pregunta: 'RETO 10 · PREGUNTA 09', artY: 690, artH: 560, art: portadaArt } });
