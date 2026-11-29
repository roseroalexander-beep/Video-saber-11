/* Video 03 · Reto 2 · Pregunta 3 · Porcentajes encadenados (biblioteca de Túquerres)
   Paleta «Neblina andina» · Papel recortado · respuesta C */
const VIDEO = {
  dur: 134.3,
  css: { '--ink': '#22333B', '--inkrgb': '34,51,59', '--shadow': '34,51,59', '--cream': '#fbf3e3', '--data': '#4F772D', '--hi': '#F6BD60' },
};
SENTS[0].es = 'Sube 25 %, baja 20 %:';
SENTS[14].es = 'Aumentar 25 % es multiplicar por 1,25:';
SENTS[15].es = '1.600 × 1,25 da 2.000 libros en febrero.';
SENTS[20].es = '2.000 × 0,8 da 1.600.';
SENTS[30].es = '+25 % − 20 % da +5 %, y anota 1.680.';
const EN = ["Up 25%, down 20%:", "a tie?", "In Túquerres, the town hall will give the library more budget only if March loans beat January's, and Clemencia must hand in the figure this very afternoon.",
  "The public library of Túquerres, in Nariño, lent 1,600 books in January.", "In February, loans rose 25% compared to January.", "And in March they fell 20% compared to February.",
  "How many books did the library lend in March?", "A says 2,000.", "B, 1,680.", "C, 1,600.", "And D, 1,280.", "Pause and try it.", "Step 1:", "January is the base, 1,600 books.",
  "Increasing 25% means multiplying by 1.25:", "1,600 × 1.25 gives 2,000 books in February.", "Step 2:", "now the base changes.", "March's 20% is computed on February's 2,000, not on January.",
  "Decreasing 20% means multiplying by 0.8:", "2,000 × 0.8 gives 1,600.", "Step 3:", "we compare.", "March, 1,600; January, 1,600.", "Exactly equal.", "At the desk:",
  "the 400 extra books that came in February left in March, because 20% of 2,000 is exactly 400.", "The library didn't grow:", "it went back to the starting point, and the extra budget can't be requested with this figure.",
  "But Bayron, the student who helps in the reading room, does the quick math:", "+25% − 20% gives +5%, and he writes down 1,680.", "With his number, the library would ask for money that real loans don't justify.",
  "The answer is C:", "1,600.", "A stops at February and forgets the March drop.", "B is Bayron's mistake:", "percentages don't subtract, because each one is computed on a different base.",
  "And D applies the 20% to January, skipping February's increase.", "What topic do you want to see solved?", "Write it in the comments.", "Save the playlist for your reviews, and follow AlexRMate.",
  "Follow the link to get Saber 11 math study material."];
const INK = '#22333B', WOOD = '#A0522D', RUANA = '#C8102E', VERDE = '#4F772D', GOLD = '#e8ad2e', RED = '#c94336', CREAM = '#fbf3e3', LAMP = '#F6BD60';
const tw = (p, after = 0) => { const w = WORDS.find(w => w[0].startsWith(p) && w[1] >= after - .05); return w ? w[1] : after; };
const SN = i => SENTS[i];
const tP0 = SN(11).t0, tP1 = SN(11).t1 + .3;
const tJan = tw('mil', SN(3).t0), tFeb = tw('veinticinco', SN(4).t0), tMar = tw('veinte', SN(5).t0), tP1s = SN(12).t0, t125 = SN(14).t0, t2000 = tw('dos', SN(15).t0 + 1.5),
  tP2 = SN(16).t0, tBase = SN(17).t0, tSob = SN(18).t0, t08 = SN(19).t0, t1600b = tw('mil', SN(20).t0 + 1.2), tP3 = SN(21).t0, tCmp = SN(23).t0, tIg = SN(24).t0,
  tInt = SN(25).t0, t400 = tw('cuatrocientos', SN(26).t0), t400b = tw('cuatrocientos', t400 + .5), tNo = SN(27).t0, tPres = tw('presupuesto', SN(28).t0), tBay = SN(29).t0, t5 = SN(30).t0, t1680 = tw('mil', t5 + 1),
  tDin = SN(31).t0, tAns = SN(32).t0, tA = SN(34).t0, tB = SN(35).t0, tD = SN(37).t0, tOut = SN(38).t0, tLink = SN(41).t0;
const mtime = t => (t >= tP0 && t < tP1) ? tP0 : t;

/* ======================= ESCENA ======================= */
function makeScene(svg, opt = {}) {
  const cam = s('g', {}, svg);
  s('rect', { x: -400, y: -300, width: 1810, height: 1100, fill: '#f4ecdc' }, cam);
  // ventana con montañas y neblina
  const win = s('g', {}, cam); const cp = s('clipPath', { id: 'wc' + opt.id }, svg); s('rect', { x: 640, y: 60, width: 330, height: 230, rx: 8 }, cp);
  const wv = s('g', { 'clip-path': `url(#wc${opt.id})` }, win);
  s('rect', { x: 640, y: 60, width: 330, height: 230, fill: '#dde9e3' }, wv);
  s('path', { d: 'M620 250 L700 150 L760 190 L830 110 L900 170 L990 140 L990 300 L620 300 Z', fill: '#8fae8a' }, wv);
  s('path', { d: 'M620 270 L720 210 L800 240 L880 200 L990 230 L990 300 L620 300 Z', fill: '#6d955f' }, wv);
  const fog = []; for (let k = 0; k < 4; k++) fog.push(s('ellipse', { rx: 130, ry: 24, fill: '#ffffff', opacity: .6 }, wv));
  const rain = s('g', { stroke: '#ffffff', 'stroke-width': 2, opacity: .5 }, wv); const rl = []; for (let k = 0; k < 24; k++) rl.push(s('line', {}, rain));
  s('rect', { x: 640, y: 60, width: 330, height: 230, rx: 8, fill: 'none', stroke: WOOD, 'stroke-width': 12 }, win);
  s('line', { x1: 805, x2: 805, y1: 60, y2: 290, stroke: WOOD, 'stroke-width': 8 }, win);
  // estantes con lomos de libros
  const sh = s('g', { style: 'filter:drop-shadow(5px 7px 4px rgba(34,51,59,.22))' }, cam); const R = rng(9);
  for (let r = 0; r < 3; r++) { const y = 70 + r * 100; s('rect', { x: 30, y: y + 78, width: 570, height: 12, fill: WOOD }, sh); let x = 40; while (x < 590) { const w = 14 + R() * 14, hh = 50 + R() * 26; s('rect', { x, y: y + 78 - hh, width: w, height: hh, fill: ['#c8553d', '#4f772d', '#f6bd60', '#3d5a80', '#9c6b43', '#e07a5f', '#81b29a'][Math.floor(R() * 7)] }, sh); x += w + 2; } }
  const lampG = s('ellipse', { cx: 330, cy: 20, rx: 260, ry: 140, fill: 'rgba(246,189,96,.18)' }, cam);
  // piso
  s('rect', { x: -400, y: 600, width: 1810, height: 400, fill: '#d9c3a0' }, cam);
  for (let k = 0; k < 14; k++) s('line', { x1: -100 + k * 90, x2: -160 + k * 90, y1: 600, y2: 760, stroke: '#cbb38e', 'stroke-width': 3 }, cam);
  // pilas de paquetes de 100 libros
  const PX = [30, 265, 500], LAB = ['ENE', 'FEB', 'MAR'];
  const piles = PX.map((px, k) => {
    const g = s('g', {}, cam); const bs = [];
    for (let i = 0; i < 22; i++) { const r = Math.floor(i / 4), c = i % 4; const b = s('g', {}, g); s('rect', { x: 0, y: 0, width: 50, height: 27, rx: 4, fill: '#fbf3e3', stroke: INK, 'stroke-width': 2.5 }, b); s('line', { x1: 5, x2: 45, y1: 13, y2: 13, stroke: '#c9b79a', 'stroke-width': 2.5 }, b); b._home = [px + c * 55, 566 - r * 31]; bs.push(b); }
    const lb = s('text', { x: px + 108, y: 628, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, g, LAB[k]);
    const val = s('text', { x: px + 108, y: 666, 'text-anchor': 'middle', 'font-size': 32, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, g, '');
    const q = s('text', { x: px + 108, y: 520, 'text-anchor': 'middle', 'font-size': 90, 'font-weight': 700, fill: RED, 'font-family': 'Poppins' }, g, '?');
    return { g, bs, val, q, lb };
  });
  const eqS = s('text', { x: 0, y: 470, 'text-anchor': 'middle', 'font-size': 80, 'font-weight': 700, fill: '#1f7a4d', 'font-family': 'Poppins' }, cam, '=');
  const leg = s('text', { x: 30, y: 710, 'font-size': 26, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, cam, '1 paquete = 100 libros');
  // mostrador
  const ctr = s('g', { style: 'filter:drop-shadow(6px 9px 5px rgba(34,51,59,.28))' }, cam);
  // personajes (detrás del mostrador va Clemencia)
  const cle = makePerson(cam, { skin: '#d6a27c', skinD: '#bd8963', hair: '#b9b4ad', coat: RUANA, coatD: '#a50d26', pants: '#3d405b', glasses: true, scarf: '#f6bd60', seed: 2.2, hairD: 'M-25 -34 Q-24 -64 2 -63 Q28 -60 26 -34 Q14 -50 -6 -48 Q-18 -44 -25 -30 Z' });
  const cnt = s('g', {}, cam);
  s('rect', { x: 770, y: 470, width: 240, height: 140, rx: 6, fill: WOOD }, cnt); s('rect', { x: 758, y: 458, width: 262, height: 22, rx: 6, fill: '#8a4423' }, cnt);
  const sign = s('g', {}, cnt); s('rect', { x: 790, y: 510, width: 200, height: 56, rx: 8, fill: '#fbf3e3' }, sign); s('text', { x: 890, y: 548, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, sign, 'PRÉSTAMOS');
  const bay = makePerson(cam, { skin: '#c98d64', skinD: '#ad7552', hair: '#1c1412', coat: VERDE, coatD: '#3e5f24', pants: '#3d5a80', seed: 4.4, hairD: 'M-25 -38 Q-20 -64 6 -62 Q28 -58 25 -40 Q12 -48 -2 -46 Q-16 -44 -25 -32 Z' });
  // hoja de cifra / sobre del presupuesto
  const paper = s('g', { style: 'filter:drop-shadow(6px 9px 5px rgba(34,51,59,.28))' }, cam);
  s('rect', { x: -150, y: -90, width: 300, height: 180, rx: 10, fill: '#fffdf7', stroke: INK, 'stroke-width': 3 }, paper);
  const pT1 = s('text', { x: 0, y: -40, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, paper, '');
  const pT2 = s('text', { x: 0, y: 14, 'text-anchor': 'middle', 'font-size': 40, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, paper, '');
  const pSt = s('g', {}, paper); const pSr = s('rect', { x: -116, y: 32, width: 232, height: 48, rx: 8, fill: 'none', 'stroke-width': 5 }, pSt); const pS = s('text', { x: 0, y: 66, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 700, 'font-family': 'Poppins' }, pSt, '');
  const qm = s('text', { 'font-size': 64, 'font-weight': 700, fill: RED, 'font-family': 'Poppins' }, cam, '?');
  const clock = s('g', {}, cam); s('circle', { cx: 560, cy: 40, r: 0, fill: 'none' }, clock);

  return function upd(S, t) {
    fog.forEach((f, k) => { f.setAttribute('cx', 600 + ((t * (10 + k * 4) + k * 120) % 520)); f.setAttribute('cy', 140 + k * 40 + Math.sin(t + k) * 6); });
    rl.forEach((l, k) => { const x = 650 + (k * 37) % 320, y = 60 + ((t * 260 + k * 53) % 240); l.setAttribute('x1', x); l.setAttribute('y1', y); l.setAttribute('x2', x - 4); l.setAttribute('y2', y + 16); }); rain.setAttribute('opacity', S.rain ?? .45);
    lampG.setAttribute('opacity', .8 + .2 * Math.sin(t * 2.3));
    // pilas
    piles.forEach((P, k) => {
      const st = S.piles[k] || { n: 0 };
      P.bs.forEach((b, i) => {
        const tin = st.tin ? st.tin + i * (st.dt ?? .06) : -99, pin = clamp((t - tin) / .3);
        let vis = i < st.n ? pin : 0; const [hx, hy] = b._home;
        let x = hx, y = hy - 60 * (1 - backOut(pin)), rot = (1 - pin) * 20;
        const isNew = st.coral && i >= st.coral[0] && i < st.coral[1];
        b.firstChild.setAttribute('fill', isNew ? '#f4a28c' : st.ghost && i >= st.ghost ? 'rgba(255,255,255,.3)' : '#fbf3e3');
        b.firstChild.setAttribute('stroke-dasharray', st.ghost && i >= st.ghost ? '5 4' : 'none');
        if (st.out && i >= st.out[0] && i < st.out[1]) { const q = clamp((t - st.tout - (i - st.out[0]) * .12) / .8); x += q * 300; y -= Math.sin(q * Math.PI) * 140 + q * 30; rot += q * 200; vis *= 1 - clamp((q - .7) / .3); }
        b.setAttribute('opacity', vis); T(b, `translate(${x} ${y}) rotate(${rot} 19 10)`);
      });
      P.val.textContent = st.val || ''; P.val.setAttribute('fill', st.valc || INK); P.q.setAttribute('opacity', st.q ? .9 + .1 * Math.sin(t * 6) : 0);
      P.g.setAttribute('opacity', st.hide ? 0 : 1);
      T(P.g, st.pulse ? `translate(${PX[k] + 108} 520) scale(${1 + .04 * Math.sin(t * 8)}) translate(${-PX[k] - 108} -520)` : '');
    });
    eqS.setAttribute('opacity', S.eq || 0); eqS.setAttribute('x', 373); if (S.eq) T(eqS, `translate(0 ${-6 * Math.abs(Math.sin(t * 4))})`);
    const C = S.cle || {}, B = S.bay || {};
    cle(Object.assign({ x: 900, y: 600, sc: 1.2 }, C), t);
    bay(Object.assign({ x: 1200, y: 660, sc: 1.15 }, B), t); bay.g.setAttribute('opacity', B.hide ? 0 : 1);
    paper.setAttribute('opacity', S.paper || 0); if (S.paper) { T(paper, `translate(${S.pX ?? 820} ${S.pY ?? 330}) rotate(${S.pR ?? -3}) scale(${.6 + .4 * Math.min(1, S.paper)})`); pT1.textContent = S.p1 || ''; pT2.textContent = S.p2 || ''; pT2.setAttribute('font-size', (S.p2 || '').length > 14 ? 28 : 40); pT2.setAttribute('fill', S.p2c || INK); pSt.setAttribute('opacity', S.ps || 0); pSr.setAttribute('stroke', S.psc || RED); pS.setAttribute('fill', S.psc || RED); pS.textContent = S.psT || ''; }
    qm.setAttribute('opacity', S.qm || 0); if (S.qm) { qm.setAttribute('x', S.qmX || 840); qm.setAttribute('y', (S.qmY || 300) - 10 * Math.abs(Math.sin(t * 6))); }
    const z = S.zoom || 1; T(cam, `translate(505 360) scale(${z}) translate(${-(S.zx ?? 505)} ${-(S.zy ?? 360)}) translate(${jit(t, 4, 1.2)} 0)`);
  };
}

/* ======================= ARMADO ======================= */
boot(VIDEO);
const BG = h('div', { id: 'bg', style: 'background:linear-gradient(180deg,#E3EFE6 0%,#FAF6EC 60%,#E3EFE6 100%)' }, ST);
const bgs = s('svg', { width: 1080, height: 1920, style: 'position:absolute;left:0;top:0' }); BG.appendChild(bgs);
s('path', { d: 'M0 900 L180 760 L330 840 L520 700 L700 820 L880 740 L1080 860 L1080 1920 L0 1920 Z', fill: '#cfe2d4', opacity: .7 }, bgs);
const bgFog = []; for (let k = 0; k < 3; k++) bgFog.push(s('ellipse', { rx: 260, ry: 40, fill: '#ffffff', opacity: .5 }, bgs));
CUSTOM.push(t => bgFog.forEach((f, k) => { f.setAttribute('cx', ((t * (14 + k * 5) + k * 400) % 1600) - 260); f.setAttribute('cy', 780 + k * 50); }));
h('div', { id: 'lija' }, ST);
const TOP = h('div', { class: 'abs', style: 'left:0;top:0;width:1080px;height:960px;z-index:12' }, ST);
const MW = h('div', { id: 'movieW' }, ST);
const MV = s('svg', { id: 'movie', width: 1010, height: 720, viewBox: '0 0 1010 720' }); MW.appendChild(MV);
const scene = makeScene(MV, { id: 'm' });

const bayW = walker([[tBay - .2, tBay + 2.4, 1150, 750]], 1150);
CUSTOM.push(t0 => {
  const t = mtime(t0), S = { piles: [{}, {}, {}] };
  const P = S.piles;
  // enero
  if (t >= tJan - .1) P[0] = { n: 16, tin: tJan, val: '1.600' };
  if (t >= tFeb - .1) P[1] = { n: 20, tin: tFeb, val: '2.000', coral: [16, 20], dt: .05 };
  if (t >= tMar - .1 && t < tP2) P[2] = { n: 0, q: true };
  if (t < tJan) { P[0] = { n: 16, tin: -99, val: '1.600' }; P[1] = { hide: true }; P[2] = { hide: true }; }
  if (t < 13.5 && t > 5) { P[0].hide = false; }
  // paso 1: el 25 % son 4 paquetes
  if (t > tP1s && t < tP2) { P[1].pulse = t > t2000 - .5; P[1].valc = t > t2000 ? '#b07d10' : INK; P[2] = { n: 0, q: true }; }
  // paso 2: base 2.000, se van 4
  if (t >= tP2) { P[2] = { n: 20, tin: tBase + .2, dt: .03, val: t > t1600b ? '1.600' : t > tBase ? '2.000' : '', coral: t < t08 ? [0, 20] : [16, 20], out: [16, 20], tout: t1600b - 1.2 }; if (t > t1600b) P[2].valc = '#b07d10'; }
  if (t > tP3 && t < tInt) { S.eq = clamp((t - tCmp) / .3); P[0].valc = P[2].valc = '#1f7a4d'; P[1].hide = t > tCmp - .2; }
  if (t > tInt && t < tBay) { P[1].coral = [16, 20]; P[1].pulse = t > t400 && t < t400 + 2; P[2].pulse = t > t400b && t < t400b + 2; S.eq = 0; }
  // Bayron: +5 % → 16,8 paquetes
  if (t > t1680 && t < tAns) { P[2] = { n: 17, tin: -99, val: '1.680 ✗', valc: RED, ghost: 16, coral: [16, 17] }; }
  if (t > tAns) { P[2] = { n: 16, tin: -99, val: '1.600 ✔', valc: '#1f7a4d' }; S.eq = 0; }
  // Clemencia
  S.cle = { x: 900, face: -1, mood: 0, handR: [30, 16], handL: [40, 22] };
  if (t < 13.5) { S.cle.mood = -1; S.cle.handR = [50, -10]; S.paper = t < 5 ? 0 : clamp((t - 6) / .4); S.p1 = 'ALCALDÍA'; S.p2 = 'marzo > enero ?'; S.pX = 840; S.pY = 330; }
  if (t > SN(6).t0 && t < tP0 + 1) { S.qm = 1; S.qmX = 860; S.qmY = 300; S.cle.mood = -1; S.cle.handR = [20, -40]; }
  if (t > tP1s && t < tInt) { S.cle.mood = t > tIg ? 1 : 0; S.cle.handR = [60, -30 + 8 * Math.sin(t * 4)]; }
  if (t > tInt && t < tBay) { S.cle.mood = t > tNo ? -1 : 0; if (t > tPres) { S.paper = clamp((t - tPres) / .4); S.p1 = 'PRESUPUESTO EXTRA'; S.p2 = 'marzo = enero'; S.ps = clamp((t - tPres - .8) / .25); S.psT = 'NO APLICA'; S.psc = RED; S.pX = 830; S.pY = 330; } }
  // Bayron
  const bw = bayW(t); S.bay = { x: bw.x, d: bw.d, moving: bw.moving, face: -1, hide: t < tBay - .3 && !(t > SN(6).t0 && t < tP0 + 1), mood: 0 };
  if (t > SN(6).t0 && t < tP0 + 1) { S.bay = { x: 750, face: -1, mood: -1, handR: [20, -40] }; }
  if (t > tBay && t < tAns) { S.bay.mood = 1; S.bay.handR = [50, -20 + 6 * Math.sin(t * 9)]; if (t > t5) { S.paper = clamp((t - t5) / .4); S.p1 = 'Cuenta de Bayron'; S.p2 = '+25 % − 20 % = +5 %'; S.p2c = RED; S.pX = 700; S.pY = 250; S.ps = clamp((t - t1680) / .25); S.psT = '1.680 ✗'; S.psc = RED; } if (t > tDin) S.cle.mood = 2; }
  if (t > tAns && t < tOut) { S.paper = 1; S.p1 = 'CIFRA DE MARZO'; S.p2 = '1.600 libros'; S.p2c = '#1f7a4d'; S.ps = clamp((t - tAns - .5) / .25); S.psT = 'CORRECTO ✔'; S.psc = '#1f7a4d'; S.pX = 800; S.pY = 300; S.cle.mood = 1; S.bay.mood = t > tB && t < tD ? -1 : 1; S.bay.x = 750; S.bay.hide = false; }
  if (t > tOut) { S.cle.mood = 1; S.bay.mood = 1; S.bay.x = 750; S.bay.hide = false; S.bay.face = 1; S.cle.handR = [30, -90 + 10 * Math.sin(t * 7)]; S.bay.handR = [30, -90 + 10 * Math.sin(t * 7 + 1)]; }
  S.rain = t > tInt && t < tBay ? .7 : .35;
  scene(S, t);
});

/* ======================= ARRIBA ======================= */
const Z = TOP;
{ const b = SN(3).t0 - .2;
  pc(strip(Z, 'Túquerres, Nariño · biblioteca pública', 540, 170, 46, 'teal'), SN(2).t0, b);
  pc(strip(Z, '+ presupuesto', 540, 290, 110, '', { style: `color:${VERDE}` }), tw('presupuesto', SN(2).t0), b);
  pc(strip(Z, 'solo si MARZO > ENERO', 540, 470, 76, 'gold'), tw('marzo', SN(2).t0), b);
  pc(strip(Z, 'Clemencia entrega la cifra hoy', 540, 640, 54, 'ink'), tw('clemencia', SN(2).t0), b);
}
// meses
const M = [['ENERO', '1.600 libros', ''], ['FEBRERO', '+25 %', 'sobre enero'], ['MARZO', '−20 %', 'sobre febrero']];
const mt = [SN(3).t0, SN(4).t0, SN(5).t0];
M.forEach(([m, v, n], i) => {
  const x = 190 + i * 350, c = h('div', { class: 'abs strip fr', style: `left:${x - 160}px;top:170px;width:320px;height:250px;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1` }, Z,
    `<div style="font-size:40px;color:${VERDE}">${m}</div><div style="font-size:${i ? 92 : 56}px;color:${i === 2 ? RED : i === 1 ? '#1f7a4d' : INK};margin:8px 0">${v}</div><div style="font-size:30px;color:#6b7a80">${n}</div>`);
  const ws = [[mt[i] - .1, SN(6).t0 - .2], [tP1s - .1, tP3 - .2]];
  pc(c, mt[i] - .1, 1e9); win(c, ws, .3);
});
const arrows = h('div', { class: 'abs', style: 'left:0;top:268px;width:1080px;font:700 60px/1 Poppins;color:#22333B' }, Z, '<span style="position:absolute;left:345px">→</span><span style="position:absolute;left:695px">→</span>');
win(arrows, [[SN(4).t0, SN(6).t0 - .2], [tP1s, tP3 - .2]], .3);
// opciones
const OPTS = [['A', '2.000'], ['B', '1.680'], ['C', '1.600'], ['D', '1.280']];
const qO = strip(Z, '¿Cuántos libros en marzo?', 540, 160, 62, 'teal'); pc(qO, SN(6).t0, tP0 - .1);
const tOptIn = [SN(7).t0, SN(8).t0, SN(9).t0, SN(10).t0];
const optHTML = (L, v) => `<span style="display:inline-block;width:1.15em;height:1.15em;line-height:1.15em;border-radius:50%;background:#22333B;color:#fbf3e3;text-align:center;margin-right:.3em;font-size:.8em;vertical-align:middle">${L}</span>${v}`;
OPTS.forEach(([L, v], i) => pc(strip(Z, optHTML(L, v), i % 2 ? 780 : 300, 300 + Math.floor(i / 2) * 250, 110, ''), tOptIn[i], tP0 - .1));
OPTS.forEach(([L, v], i) => {
  const w = strip(Z, optHTML(L, v), i % 2 ? 780 : 300, 190 + Math.floor(i / 2) * 210, 96, '');
  const tj = { A: tA, B: tB, C: tAns, D: tD }[L];
  pc(w, tAns - .1 + i * .08, tOut - .3, { extra: t => { const k = clamp((t - tj) / .35); if (L === 'C') { w._e.style.background = k > 0 ? GOLD : CREAM; return ` scale(${1 + .08 * k})`; } w._e.style.background = k > .5 ? '#f6c9c2' : CREAM; const f = clamp((t - tj - 2.5) / .5); w._e.style.opacity = 1 - .45 * f; return ` scale(${1 - .1 * f})`; } });
});
{ const b = tOut - .3;
  pc(strip(Z, 'A: se queda en febrero', 540, 650, 52, 'red'), tA + .2, tB - .2);
  pc(strip(Z, 'B: los % no se restan', 540, 650, 56, 'red'), tB + .2, tD - .2);
  pc(strip(Z, 'cada % tiene su propia base', 540, 770, 46, 'ink'), tw('base', tB), tD - .2);
  pc(strip(Z, 'D: −20 % sobre enero (sin el aumento)', 540, 650, 44, 'red'), tD + .2, b);
}
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);
// paso 1
{ const a = tP1s, b = tP2 - .2;
  pc(h('div', { class: 'chip frs', style: 'left:110px;top:470px;font-size:42px;background:#4F772D;color:#fbf3e3' }, Z, 'PASO 1 · FEBRERO'), a, b);
  pc(strip(Z, 'base: enero = 1.600', 760, 470, 46, ''), SN(13).t0, b);
  pc(strip(Z, '+25 % → × 1,25', 540, 580, 80, ''), t125, b);
  pc(strip(Z, '1.600 × 1,25 = <span id="c2k">2.000</span>', 540, 730, 84, 'gold'), SN(15).t0, b); sfx('ding', t2000, .7);
  { const el = Z.querySelector('#c2k'); CUSTOM.push(t => { if (t < t2000 - .6) { el.textContent = '?'; return; } const p = outCubic(prog(t, t2000 - .6, .8)); el.textContent = p >= 1 ? '2.000' : num(Math.round(lerp(1600, 2000, p) / 10) * 10); }); }
}
// paso 2
{ const a = tP2, b = tP3 - .25;
  pc(h('div', { class: 'chip frs', style: 'left:110px;top:470px;font-size:42px;background:#22333B;color:#fbf3e3' }, Z, 'PASO 2 · MARZO'), a, b);
  pc(strip(Z, '¡La base cambia!', 790, 466, 50, 'red'), tBase, b, { rot: .08 }); sfx('err', tBase, .6);
  pc(strip(Z, '20 % de 2.000 (febrero)', 540, 580, 62, ''), tSob, b);
  pc(strip(Z, '−20 % → × 0,8', 540, 690, 62, ''), t08, b);
  pc(strip(Z, '2.000 × 0,8 = 1.600', 540, 810, 70, 'gold'), SN(20).t0, b); sfx('ding', t1600b, .7);
}
// paso 3
{ const a = tP3, b = tInt - .25;
  pc(h('div', { class: 'chip frs', style: 'left:330px;top:160px;font-size:42px;background:#e8ad2e;color:#22333B' }, Z, 'PASO 3 · COMPARAR'), a, b);
  pc(strip(Z, 'Marzo 1.600', 245, 330, 62, ''), tCmp, b); pc(strip(Z, '=', 540, 315, 100, 'gold'), tw('enero', tCmp), b); pc(strip(Z, 'Enero 1.600', 835, 330, 62, ''), tw('enero', tCmp), b);
  pc(strip(Z, '¡Exactamente iguales!', 540, 540, 90, 'teal'), tIg, b); sfx('ding', tIg, .8);
  pc(strip(Z, 'marzo NO supera a enero', 540, 720, 60, 'red'), tIg + .9, b);
}
// interpretación
{ const a = tInt, b = tBay - .25;
  pc(strip(Z, `febrero: <span style="color:#1f7a4d">+400</span> libros`, 540, 170, 70, ''), t400, b);
  pc(strip(Z, `marzo: <span style="color:${RED}">−400</span> libros`, 540, 300, 70, ''), tw('marzo', t400), b);
  pc(strip(Z, '20 % de 2.000 = 400', 540, 440, 76, 'gold'), t400b - .5, b);
  pc(strip(Z, 'volvió al punto de partida', 540, 600, 60, 'teal'), tNo, b);
  pc(strip(Z, 'sin presupuesto extra', 540, 730, 64, 'red'), tPres, b);
}
// Bayron
{ const a = tBay, b = tAns - .25;
  pc(strip(Z, 'Bayron, el estudiante', 540, 170, 54, 'teal'), tw('bayron', a), b);
  pc(strip(Z, '“cuenta rápida”', 540, 280, 50, ''), tw('rapida', a), b);
  pc(strip(Z, `+25 % − 20 % = <span style="color:${RED}">+5 %</span> ✗`, 540, 400, 84, ''), t5, b); sfx('err', t5 + .5, .6);
  pc(strip(Z, `1.600 × 1,05 = <span style="color:${RED}">1.680</span>`, 540, 560, 80, ''), t1680, b);
  pc(strip(Z, 'pediría dinero sin justificación', 540, 720, 54, 'red'), tDin, b);
}
buildOutro({ t0: tOut, t3: SN(40).t0, t5: tw('sigue', SN(40).t0), tLink });
buildSubs(SENTS.map((x, i) => i === 41 ? Object.assign({}, x, { es: '' }) : x), EN, { from: 5 });
buildHeader('Porcentajes: descuentos y aumentos');
buildCover({
  bg0: '#E3EFE6', bg1: '#FAF6EC', tema1: 'Porcentajes:', tema2: 'descuentos y aumentos', tema2Size: 70, historieta: 'la biblioteca de Clemencia',
  gancho1: 'Sube 25 %, baja 20 %:', gancho2: '¿empate?', pregunta: 'RETO 2 · PREGUNTA 3', artY: 690, artH: 560, artView: '0 40 1010 680',
  art: svg => { const sc = makeScene(svg, { id: 'c' }); return t => sc({ piles: [{ n: 16, tin: -99, val: '1.600' }, { n: 20, tin: -99, val: '2.000', coral: [16, 20] }, { n: 0, q: true }], cle: { face: -1, mood: -1, handR: [20, -40] }, bay: { hide: true }, qm: 1, qmX: 860, qmY: 290 }, t); },
});
document.fonts.ready.then(() => { window.READY = true; });
