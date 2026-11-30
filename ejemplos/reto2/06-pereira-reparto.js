/* Video 06 · Reto 2 · Pregunta 6 · Reparto del premio de robótica (Pereira)
   Paleta «Coliseo de robótica» · Papel recortado · respuesta A */
const VIDEO = {
  dur: 121.0,
  css: { '--ink': '#2A2350', '--inkrgb': '42,35,80', '--shadow': '42,35,80', '--cream': '#fbf3e3', '--data': '#1FB5C9', '--hi': '#F2B705' },
};
SENTS[0].es = '¿Repartir el 40 % o el 60 %?';
SENTS[6].es = 'multiplicar 1.800.000 × 0,6 y dividir el resultado entre 3.';
SENTS[8].es = 'multiplicarlo × 0,4 y dividir entre 3.';
SENTS[19].es = '1.800.000 × 0,6 = 1.080.000 pesos.';
SENTS[25].es = 'Pero Dilan, el tesorero, ve el 40 en el acta y multiplica × 0,4:';
const EN = ["Split the 40% or the 60%?", "In Pereira, a school robotics team just won 1,800,000 pesos, and if they get the math wrong, the next robot runs out of parts.",
  "Manuela, Juan Pablo and Dilan won the robotics tournament.", "They decided to use 40% of the prize to buy materials and split the rest equally among the 3.",
  "Which procedure gives the money each member receives?", "A:", "multiply 1,800,000 × 0.6 and divide the result by 3.", "B:", "multiply it × 0.4 and divide by 3.", "C:",
  "divide it by 3 and subtract 40 from the result.", "And D:", "divide it by 4, because the prize is shared among the 3 members and the materials.", "Pause and try it.", "Step 1:",
  "if 40% goes to materials, what gets shared is the rest:", "100 − 40, 60%.", "Step 2:", "taking 60% means multiplying by 0.6.", "1,800,000 × 0.6 = 1,080,000 pesos.", "Step 3:",
  "we divide by 3:", "360,000 pesos each.", "In the workshop:", "720,000 pesos go to motors, sensors and batteries for the next robot, and each member gets 360,000.",
  "But Dilan, the treasurer, sees the 40 in the minutes and multiplies × 0.4:", "he gets 240,000 for each one.", "Coach Orlando stops him in time:",
  "Dilan was about to share out exactly the materials money.", "The answer is A.", "B is Dilan's mistake:", "he shares the 40%, which was for materials.", "C subtracts 40 pesos, not 40%.",
  "And D treats the materials as a fourth member, but 40% is not a fourth.", "What topic do you want to see solved?", "Write it in the comments.", "Save the playlist for your reviews, and follow AlexRMate.",
  "Follow the link to get Saber 11 math study material."];
const INK = '#2A2350', CIAN = '#1FB5C9', TROF = '#F2B705', RED = '#C8102E', GOLD = '#e8ad2e', CREAM = '#fbf3e3', OK = '#1f7a4d', LILA = '#ECE4FA';
const tw = (p, after = 0) => { const w = WORDS.find(w => w[0].startsWith(p) && w[1] >= after - .05); return w ? w[1] : after; };
const SN = i => SENTS[i];
const tP0 = SN(13).t0, tP1 = SN(13).t1 + .3;
const tP1s = SN(14).t0, tMat = tw('materiales', SN(15).t0), t60 = SN(16).t0, tP2 = SN(17).t0, t06 = tw('cero', SN(18).t0), t1080 = tw('mil', SN(19).t0 + 1.8), tP3 = SN(20).t0, tDiv = SN(21).t0, t360 = SN(22).t0,
  tInt = SN(23).t0, t720 = SN(24).t0, tRec = tw('recibe', t720), tDil = SN(25).t0, t04 = tw('cero', tDil), t240 = SN(26).t0, tOrl = SN(27).t0, tPla = SN(28).t0,
  tAns = SN(29).t0, tB = SN(30).t0, tC = SN(32).t0, tD = SN(33).t0, tOut = SN(34).t0, tLink = SN(37).t0;
const mtime = t => (t >= tP0 && t < tP1) ? tP0 : t;

/* ======================= ESCENA ======================= */
function makeScene(svg, opt = {}) {
  const cam = s('g', {}, svg);
  s('rect', { x: -400, y: -300, width: 1810, height: 1100, fill: '#ddd2f3' }, cam);
  // gradas y pancartas
  for (let r = 0; r < 4; r++) s('rect', { x: -100, y: 40 + r * 46, width: 1210, height: 30, fill: ['#cbbde9', '#c2b2e4', '#b9a7de', '#b09cd8'][r] }, cam);
  const crowd = s('g', {}, cam); const R = rng(3); const heads = []; for (let i = 0; i < 70; i++) { const x = R() * 1010, y = 54 + Math.floor(R() * 4) * 46; heads.push([s('circle', { cx: x, cy: y, r: 9, fill: ['#8d6e63', '#c98d64', '#e8b996', '#6d4c41'][Math.floor(R() * 4)] }, crowd), y, R() * 6]); }
  const bann = s('g', {}, cam); s('rect', { x: 330, y: 228, width: 350, height: 56, rx: 8, fill: INK }, bann); s('text', { x: 505, y: 266, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: TROF, 'font-family': 'Poppins' }, bann, 'TORNEO DE ROBÓTICA');
  const spots = s('g', {}, cam); const sp = [0, 1, 2].map(k => s('path', { fill: 'rgba(31,181,201,.16)' }, spots));
  // escenario
  s('rect', { x: -100, y: 560, width: 1210, height: 300, fill: '#8e7cc3' }, cam); s('rect', { x: -100, y: 552, width: 1210, height: 14, fill: '#6f5fa8' }, cam);
  // cheque gigante
  const chk = s('g', { style: 'filter:drop-shadow(6px 9px 5px rgba(42,35,80,.3))' }, cam);
  s('rect', { x: 30, y: 300, width: 300, height: 140, rx: 10, fill: '#fffdf7', stroke: INK, 'stroke-width': 3 }, chk);
  s('text', { x: 180, y: 344, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, chk, 'PREMIO');
  const chkT = s('text', { x: 180, y: 400, 'text-anchor': 'middle', 'font-size': 44, 'font-weight': 700, fill: OK, 'font-family': 'Poppins' }, chk, '$1.800.000');
  // trofeo
  const trof = s('g', { style: 'filter:drop-shadow(6px 9px 5px rgba(42,35,80,.3))' }, cam);
  s('rect', { x: 880, y: 470, width: 100, height: 90, fill: '#6f5fa8' }, trof); s('path', { d: 'M895 470 L965 470 L955 450 L905 450 Z', fill: '#c9930a' }, trof);
  s('path', { d: 'M900 450 Q930 370 960 450 Z', fill: TROF }, trof); s('path', { d: 'M895 380 Q930 440 965 380 Z', fill: TROF }, trof); s('rect', { x: 893, y: 372, width: 74, height: 14, rx: 6, fill: TROF }, trof);
  // robot
  const rob = s('g', { style: 'filter:drop-shadow(5px 7px 4px rgba(42,35,80,.3))' }, cam);
  s('rect', { x: -40, y: -70, width: 80, height: 58, rx: 10, fill: CIAN }, rob); s('rect', { x: -28, y: -112, width: 56, height: 40, rx: 8, fill: '#a7e3ec' }, rob);
  const eyes = [s('circle', { cx: -12, cy: -92, r: 6, fill: INK }, rob), s('circle', { cx: 12, cy: -92, r: 6, fill: INK }, rob)];
  s('line', { x1: 0, y1: -112, x2: 0, y2: -130, stroke: INK, 'stroke-width': 3 }, rob); const ant = s('circle', { cx: 0, cy: -132, r: 6, fill: RED }, rob);
  const wh = [s('circle', { cx: -24, cy: -8, r: 12, fill: INK }, rob), s('circle', { cx: 24, cy: -8, r: 12, fill: INK }, rob)];
  const arm = s('path', { fill: 'none', stroke: '#7b8794', 'stroke-width': 7, 'stroke-linecap': 'round' }, rob);
  // caja de materiales
  const box = s('g', { style: 'filter:drop-shadow(6px 9px 5px rgba(42,35,80,.3))' }, cam);
  s('rect', { x: -70, y: -70, width: 140, height: 80, rx: 6, fill: '#dcc092', stroke: INK, 'stroke-width': 3 }, box);
  s('text', { x: 0, y: -22, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, box, 'MATERIALES');
  const boxT = s('text', { x: 0, y: 2, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700, fill: CIAN, 'font-family': 'Poppins' }, box, '');
  const parts = s('g', {}, box); const pIc = ['⚙', '🔋', '📡'].map((c, k) => s('text', { x: -40 + k * 40, y: -80, 'text-anchor': 'middle', 'font-size': 30 }, parts, c));
  // personajes
  const P = {
    orl: makePerson(cam, { skin: '#c99272', skinD: '#ad7a5c', hair: '#5a5a5a', coat: '#3d5a80', coatD: '#2f4864', pants: '#2b2d42', glasses: true, beard: true, seed: 1.1 }),
    man: makePerson(cam, { skin: '#e8b996', skinD: '#cf9c7a', hair: '#3b2219', coat: CIAN, coatD: '#178fa0', pants: INK, pony: true, seed: 2.2 }),
    jp: makePerson(cam, { skin: '#c98d64', skinD: '#ad7552', hair: '#1c1412', coat: TROF, coatD: '#c9930a', pants: INK, seed: 3.3 }),
    dil: makePerson(cam, { skin: '#a8714f', skinD: '#8f5d40', hair: '#141010', coat: RED, coatD: '#a50d26', pants: INK, glasses: true, seed: 4.4, hairD: 'M-25 -38 Q-20 -64 6 -62 Q28 -58 25 -40 Q12 -48 -2 -46 Q-16 -44 -25 -32 Z' }),
  };
  const env = {}; ['man', 'jp', 'dil'].forEach(k => { const g = s('g', {}, P[k].held); s('rect', { x: -6, y: -30, width: 50, height: 32, rx: 4, fill: '#fffdf7', stroke: INK, 'stroke-width': 2 }, g); s('path', { d: 'M-6 -30 L19 -12 L44 -30', fill: 'none', stroke: INK, 'stroke-width': 2 }, g); const tx = s('text', { x: 19, y: -38, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700, fill: OK, 'font-family': 'Poppins' }, g, ''); g._t = tx; env[k] = g; });
  const conf = s('g', {}, cam); const cf = []; const R2 = rng(12); for (let i = 0; i < 60; i++) cf.push([s('rect', { width: 10, height: 6, fill: [TROF, CIAN, RED, '#fff'][i % 4] }, conf), R2() * 1010, R2() * 2, R2() * 6.28]);
  const bubble = s('g', {}, cam); s('rect', { x: -110, y: -50, width: 220, height: 70, rx: 18, fill: '#fffdf7', stroke: INK, 'stroke-width': 3 }, bubble); s('path', { d: 'M-20 20 L-40 50 L10 20 Z', fill: '#fffdf7', stroke: INK, 'stroke-width': 3 }, bubble); const bT = s('text', { x: 0, y: 2, 'text-anchor': 'middle', 'font-size': 34, 'font-weight': 700, fill: RED, 'font-family': 'Poppins' }, bubble, '');
  const qm = s('text', { 'font-size': 60, 'font-weight': 700, fill: RED, 'font-family': 'Poppins' }, cam, '?');
  return function upd(S, t) {
    heads.forEach(([c, y, p]) => c.setAttribute('cy', y - Math.abs(Math.sin(t * (S.cheer ? 8 : 2) + p)) * (S.cheer ? 8 : 2)));
    sp.forEach((p, k) => { const x = 200 + k * 300 + Math.sin(t * .9 + k * 2) * 120; p.setAttribute('d', `M${300 + k * 200} -20 L${x - 90} 600 L${x + 90} 600 Z`); });
    chk.setAttribute('opacity', S.check ?? 1);
    const rx = S.robX ?? 780; T(rob, `translate(${rx} ${560 - Math.abs(Math.sin(t * 4)) * 4}) rotate(${Math.sin(t * 2) * 3})`);
    ant.setAttribute('fill', Math.sin(t * 8) > 0 ? RED : TROF); const aa = Math.sin(t * 3) * 30; arm.setAttribute('d', `M40 -50 L${62 + Math.cos(aa * Math.PI / 180) * 10} ${-74 + Math.sin(t * 3) * 10} L${80} ${-90 + Math.sin(t * 3) * 14}`);
    box.setAttribute('opacity', S.box || 0); if (S.box) { T(box, `translate(${S.boxX ?? 700} ${540}) scale(${.7 + .3 * Math.min(1, S.box)})`); boxT.textContent = S.boxT || ''; parts.setAttribute('opacity', S.parts || 0); }
    const pos = { orl: 100, man: 270, jp: 410, dil: 550 };
    for (const k in P) { const st = Object.assign({ x: pos[k], y: 650, sc: 1.2, face: 1 }, (S.ppl || {})[k] || {}); P[k](st, t); P[k].g.setAttribute('opacity', st.hide ? 0 : 1); }
    ['man', 'jp', 'dil'].forEach(k => { const e = (S.env || {})[k]; env[k].setAttribute('opacity', e ? 1 : 0); if (e) { env[k]._t.textContent = e; env[k]._t.setAttribute('fill', S.envBad ? RED : OK); } });
    conf.setAttribute('opacity', S.conf || 0); if (S.conf) cf.forEach(([r, x, v, a], i) => { const y = ((t * (120 + v * 60) + i * 37) % 760) - 40; r.setAttribute('x', x + Math.sin(t * 2 + a) * 20); r.setAttribute('y', y); r.setAttribute('transform', `rotate(${t * 200 + i * 30} ${x} ${y})`); });
    bubble.setAttribute('opacity', S.bub || 0); if (S.bub) { T(bubble, `translate(${S.bubX || 200} ${S.bubY || 260}) scale(${.6 + .4 * Math.min(1, S.bub)})`); bT.textContent = S.bubT || ''; }
    qm.setAttribute('opacity', S.qm || 0); if (S.qm) { qm.setAttribute('x', S.qmX || 560); qm.setAttribute('y', (S.qmY || 360) - 10 * Math.abs(Math.sin(t * 6))); }
    T(cam, `translate(${jit(t, 4, 1.2)} 0)`);
  };
}

/* ======================= ARMADO ======================= */
boot(VIDEO);
const BG = h('div', { id: 'bg', style: 'background:linear-gradient(180deg,#ECE4FA 0%,#FFF7EA 60%,#ECE4FA 100%)' }, ST);
const bgs = s('svg', { width: 1080, height: 1920, style: 'position:absolute;left:0;top:0' }); BG.appendChild(bgs);
const gears = []; [[90, 860, 70], [990, 820, 90], [880, 980, 50]].forEach(([x, y, r], k) => { const g = s('g', { opacity: .18 }, bgs); s('circle', { cx: 0, cy: 0, r, fill: 'none', stroke: INK, 'stroke-width': 18 }, g); for (let j = 0; j < 10; j++) s('rect', { x: -9, y: -r - 20, width: 18, height: 26, fill: INK, transform: `rotate(${j * 36})` }, g); gears.push([g, x, y, k]); });
CUSTOM.push(t => gears.forEach(([g, x, y, k]) => T(g, `translate(${x} ${y}) rotate(${t * (k % 2 ? -20 : 25)})`)));
h('div', { id: 'lija' }, ST);
const TOP = h('div', { class: 'abs', style: 'left:0;top:0;width:1080px;height:960px;z-index:12' }, ST);
const MW = h('div', { id: 'movieW' }, ST);
const MV = s('svg', { id: 'movie', width: 1010, height: 720, viewBox: '0 0 1010 720' }); MW.appendChild(MV);
const scene = makeScene(MV, { id: 'm' });

CUSTOM.push(t0 => {
  const t = mtime(t0), S = { ppl: {}, env: {} };
  const happy = { mood: 1 };
  S.ppl.orl = { mood: 0 }; S.ppl.man = { mood: 1 }; S.ppl.jp = { mood: 1 }; S.ppl.dil = { mood: 1 };
  if (t < 12.5) { S.conf = 1; S.cheer = 1; ['man', 'jp', 'dil'].forEach((k, i) => S.ppl[k].handR = [30, -90 + 10 * Math.sin(t * 8 + i)]); }
  if (t > SN(2).t0 && t < SN(3).t0) { const nm = ['manuela', 'juan', 'dilan'].map(w => tw(w, SN(2).t0)); ['man', 'jp', 'dil'].forEach((k, i) => { if (t > nm[i] && t < nm[i] + 1.2) { S.ppl[k].lift = 14 * Math.sin(Math.PI * clamp((t - nm[i]) / .6)); S.ppl[k].handR = [30, -90]; } }); }
  if (t > tw('materiales', SN(3).t0) - .2) { S.box = clamp((t - tw('materiales', SN(3).t0) + .2) / .4); S.boxT = '40 %'; }
  if (t > SN(4).t0 && t < tP0 + 1) { S.qm = 1; S.qmX = 560; S.qmY = 380; S.ppl.dil.mood = -1; S.ppl.dil.handR = [20, -40]; S.ppl.orl.mood = -1; }
  if (t > tP1s && t < tInt) { S.boxT = t > tMat ? '720.000' : '40 %'; S.ppl.orl.handR = [50, -30]; }
  if (t > t360 && t < tDil) { ['man', 'jp', 'dil'].forEach(k => S.env[k] = '360 mil'); }
  if (t > tInt && t < tDil) { S.boxT = '720.000'; S.parts = clamp((t - t720 - 1) / .5); S.robX = 780 + 40 * Math.sin(t); S.ppl.orl.mood = 1; }
  if (t > tDil && t < tAns) { S.boxT = '720.000'; S.ppl.dil = { mood: 1, x: 620, handR: [60, -10] }; S.box = 1; S.boxX = 760; S.parts = 0;
    if (t > t240) { ['man', 'jp', 'dil'].forEach(k => S.env[k] = '240 mil'); S.envBad = true; S.boxT = '$0 ✗'; }
    if (t > tOrl) { S.bub = clamp((t - tOrl) / .3); S.bubT = '¡ALTO, Dilan!'; S.bubX = 200; S.bubY = 270; S.ppl.orl.handR = [60, -60]; S.ppl.orl.mood = 2; S.ppl.dil.mood = 2; } }
  if (t > tAns && t < tOut) { ['man', 'jp', 'dil'].forEach(k => S.env[k] = '360 mil'); S.boxT = '720.000 ✔'; S.parts = 1; S.ppl.dil.mood = t > tB && t < tC ? -1 : 1; S.ppl.orl.mood = 1; }
  if (t > tOut) { S.conf = 1; ['man', 'jp', 'dil', 'orl'].forEach((k, i) => { S.ppl[k].mood = 1; S.ppl[k].handR = [30, -90 + 10 * Math.sin(t * 7 + i)]; }); S.parts = 1; S.boxT = '720.000'; }
  scene(S, t);
});

/* ======================= ARRIBA ======================= */
const Z = TOP;
{ const b = SN(2).t0 - .2;
  pc(strip(Z, 'Pereira · torneo de robótica escolar', 540, 170, 48, 'teal'), 5, b);
  pc(strip(Z, '$1.800.000', 540, 280, 150, 'gold'), tw('mil', 3.3) - .4, b); sfx('ding', tw('mil', 3.3), .7);
  pc(strip(Z, 'si hacen mal la cuenta…', 540, 500, 56, ''), tw('cuenta', 3.3), b);
  pc(strip(Z, 'el próximo robot se queda sin piezas', 540, 620, 50, 'red'), tw('robot', 3.3), b);
}
{ const b = SN(4).t0 - .25;
  pc(strip(Z, 'Manuela · Juan Pablo · Dilan', 540, 170, 58, 'teal'), SN(2).t0, b);
  pc(strip(Z, `40 % → <span style="color:${CIAN}">materiales</span>`, 540, 320, 80, ''), tw('cuarenta', SN(3).t0), b);
  pc(strip(Z, 'el resto → partes iguales entre 3', 540, 480, 60, 'gold'), tw('resto', SN(3).t0), b);
}
// opciones
const OPT = [['A', '1.800.000 × 0,6 ÷ 3'], ['B', '1.800.000 × 0,4 ÷ 3'], ['C', '1.800.000 ÷ 3 − 40'], ['D', '1.800.000 ÷ 4']];
const oH = (L, v) => `<span style="display:inline-block;width:1.2em;height:1.2em;line-height:1.2em;border-radius:50%;background:#2A2350;color:#fbf3e3;text-align:center;margin-right:.35em;font-size:.85em">${L}</span>${v}`;
pc(strip(Z, '¿Cuánto recibe cada uno?', 540, 150, 58, 'teal'), SN(4).t0, tP0 - .1);
const tOI = [SN(5).t0, SN(7).t0, SN(9).t0, SN(11).t0];
OPT.forEach(([L, v], i) => pc(strip(Z, oH(L, v), 540, 280 + i * 150, 68, ''), tOI[i], tP0 - .1));
OPT.forEach(([L, v], i) => {
  const w = strip(Z, oH(L, v), 540, 170 + i * 122, 60, '');
  const tj = { A: tAns, B: tB, C: tC, D: tD }[L];
  pc(w, tAns - .1 + i * .08, tOut - .3, { extra: t => { const k = clamp((t - tj) / .35); if (L === 'A') { w._e.style.background = k > 0 ? GOLD : CREAM; return ` scale(${1 + .06 * k})`; } w._e.style.background = k > .5 ? '#f6c9c2' : CREAM; const f = clamp((t - tj - 2.3) / .5); w._e.style.opacity = 1 - .45 * f; return ` scale(${1 - .08 * f})`; } });
});
{ const b = tOut - .3;
  pc(strip(Z, 'A: 60 % ÷ 3 = 360.000 cada uno ✔', 540, 700, 52, 'gold'), tAns + .2, tB - .2);
  pc(strip(Z, 'B: reparte la plata de materiales', 540, 700, 52, 'red'), tB + .2, tC - .2);
  pc(strip(Z, 'C: resta 40 pesos, no el 40 %', 540, 700, 52, 'red'), tC + .2, tD - .2);
  pc(strip(Z, 'D: 40 % no es una cuarta parte (25 %)', 540, 700, 46, 'red'), tD + .2, b);
}
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);
// bloques de 10 % (180.000)
const BR = [...Array(10)].map((_, i) => h('div', { class: 'abs strip frs', style: `left:0;top:0;width:92px;height:116px;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1` }, Z, `<div style="font-size:34px">10 %</div><div style="font-size:18px;margin-top:6px;color:#6b6585">180 mil</div>`));
const bHome = i => [44 + i * 100, 300], bMat = i => [70 + (i % 2) * 100, 470 + Math.floor(i / 2) * 124], bRep = i => { const j = i - 4, col = Math.floor(j / 2), r = j % 2; return [380 + col * 230, 470 + r * 124]; };
const bDil = i => i < 3 ? [380 + i * 230 + 50, 532] : [380 + 230 + 50, 300];
const BW = [[tP1s - .1, tInt - .2], [tDil - .1, tAns - .2]];
const labMat = strip(Z, `<span style="color:${CIAN}">materiales 720.000</span>`, 170, 730, 34, ''), labs = ['Manuela', 'Juan Pablo', 'Dilan'].map((n, k) => strip(Z, n, 430 + k * 230, 730, 32, ''));
CUSTOM.push(t => BR.forEach((b, i) => {
  const vis = BW.some(([a, c]) => t >= a && t < c + .3); const fo = BW.reduce((o, [a, c]) => Math.max(o, Math.min(clamp((t - a) / .3), clamp((c + .3 - t) / .3))), 0);
  b.style.visibility = vis ? 'visible' : 'hidden'; b.style.opacity = fo;
  const isMat = i < 4; let [x, y] = bHome(i);
  const k1 = inOut(prog(t, tMat + (isMat ? i * .08 : 0), .8)), k2 = inOut(prog(t, tDiv + (i - 4) * .06, .8));
  if (t > tDil - .1) { const [dx, dy] = isMat ? bDil(i) : bRep(i); const kd = inOut(prog(t, t04 + i * .06, .9)); const [mx, my] = isMat ? bMat(i) : bRep(i); x = lerp(mx, dx, isMat ? kd : 0); y = lerp(my, dy, isMat ? kd : 0); if (!isMat) { b.style.opacity = fo * .35; } }
  else if (isMat) { const [mx, my] = bMat(i); x = lerp(x, mx, k1); y = lerp(y, my, k1); }
  else if (t > tDiv) { const [rx, ry] = bRep(i); x = lerp(x, rx, k2); y = lerp(y, ry, k2); }
  b.style.background = isMat ? (t > tMat ? '#bfeaf0' : CREAM) : (t > t60 ? '#f6dc86' : CREAM);
  if (t > tDil && isMat && t > t240) b.style.background = '#f6c9c2';
  b.style.transform = `translate(${x}px,${y}px) rotate(${jit(t, i * 3, .02) + Math.sin(Math.PI * (k1 + k2)) * .1}rad)`;
}));
win(labMat, [[tMat + .5, tInt - .2]], .3); labs.forEach(l => win(l, [[tDiv + .6, tInt - .2], [t240, tAns - .2]], .3));
{ const a = tP1s, b = tP2 - .2;
  pc(h('div', { class: 'chip frs', style: 'left:60px;top:150px;font-size:40px;background:#1FB5C9;color:#2A2350' }, Z, 'PASO 1 · LO QUE SE REPARTE'), a, b);
  pc(strip(Z, '100 % − 40 % = 60 %', 720, 470, 66, 'gold'), t60, b); sfx('ding', t60, .6);
}
{ const a = tP2, b = tP3 - .2;
  pc(h('div', { class: 'chip frs', style: 'left:60px;top:150px;font-size:40px;background:#2A2350;color:#fbf3e3' }, Z, 'PASO 2 · EL 60 %'), a, b);
  pc(strip(Z, '60 % → × 0,6', 720, 440, 62, ''), t06 - .3, b);
  pc(strip(Z, '1.800.000 × 0,6 =', 720, 570, 56, ''), SN(19).t0, b);
  const r = strip(Z, '<span id="c1080">?</span>', 720, 680, 84, 'gold'); pc(r, SN(19).t0 + .2, b); sfx('ding', t1080, .7);
  CUSTOM.push(t => { const el = r.querySelector('#c1080'); if (t < t1080 - .6) { el.textContent = '?'; return; } const p = outCubic(prog(t, t1080 - .6, .8)); el.textContent = p >= 1 ? '1.080.000' : num(Math.round(lerp(0, 1080000, p) / 1000) * 1000); });
}
{ const a = tP3, b = tInt - .25;
  pc(h('div', { class: 'chip frs', style: 'left:60px;top:150px;font-size:40px;background:#e8ad2e;color:#2A2350' }, Z, 'PASO 3 · ENTRE 3'), a, b);
  pc(strip(Z, '1.080.000 ÷ 3 = 360.000', 540, 820, 64, 'gold'), t360 - .2, b); sfx('ding', t360, .9);
}
{ const a = tInt, b = tDil - .25;
  pc(strip(Z, `<span style="color:${CIAN}">720.000</span> → motores, sensores, baterías`, 540, 200, 50, ''), t720, b);
  pc(strip(Z, '360.000 para cada integrante', 540, 340, 66, 'gold'), tRec, b);
  pc(strip(Z, '720.000 + 3 × 360.000 = 1.800.000 ✔', 540, 500, 52, 'teal'), tRec + 1.2, b);
}
{ const a = tDil, b = tAns - .25;
  pc(h('div', { class: 'chip frs', style: 'left:60px;top:150px;font-size:40px;background:#C8102E;color:#fbf3e3' }, Z, 'EL ERROR DE DILAN'), a, b);
  pc(strip(Z, `1.800.000 × 0,4 ÷ 3 = <span style="color:${RED}">240.000</span>`, 540, 860 - 40, 52, ''), t240 - .2, b); sfx('err', t240, .7);
  pc(strip(Z, '¡era la plata de los materiales!', 540, 160 + 80, 52, 'red'), tPla, b);
}
buildOutro({ t0: tOut, t3: SN(36).t0, t5: tw('sigue', SN(36).t0), tLink });
buildSubs(SENTS.map((x, i) => i === 37 ? Object.assign({}, x, { es: '' }) : x), EN, { from: 5 });
buildHeader('Porcentajes: descuentos y aumentos');
buildCover({
  bg0: '#ECE4FA', bg1: '#FFF7EA', tema1: 'Porcentajes:', tema2: 'descuentos y aumentos', tema2Size: 70, historieta: 'el premio del equipo de robótica',
  gancho1: '¿Repartir el 40 %', gancho2: 'o el 60 %?', ganchoSize: 106, pregunta: 'RETO 2 · PREGUNTA 6', artY: 690, artH: 560, artView: '0 60 1010 660',
  art: svg => { const sc = makeScene(svg, { id: 'c' }); return t => sc({ conf: 1, cheer: 1, box: 1, boxT: '¿40 %?', ppl: { orl: { mood: 0 }, man: { mood: 1, handR: [30, -90 + 10 * Math.sin(t * 8)] }, jp: { mood: 1, handR: [30, -90 + 10 * Math.sin(t * 8 + 1)] }, dil: { mood: -1, handR: [20, -40] } }, qm: 1, qmX: 580, qmY: 380 }, t); },
});
document.fonts.ready.then(() => { refitAll(); window.READY = true; });
