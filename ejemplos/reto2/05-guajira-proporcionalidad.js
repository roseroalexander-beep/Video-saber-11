/* Video 05 · Reto 2 · Pregunta 5 · Proporcionalidad en un parque solar (La Guajira)
   Paleta «Mediodía guajiro» · Plano geométrico · respuesta D */
const VIDEO = {
  dur: 142.6,
  css: { '--ink': '#1E2A4A', '--inkrgb': '30,42,74', '--shadow': '30,42,74', '--cream': '#fbf3e3', '--data': '#2B59C3', '--hi': '#F9A620' },
};
SENTS[23].es = '8 ÷ 1, 16 ÷ 2, 24 ÷ 3, 32 ÷ 4, 40 ÷ 5:';
SENTS[27].es = '40 ÷ 8 = 5, pero 76 ÷ 16 = 4,75.';
SENTS[39].es = 'La B falla porque el día 2 produjo menos que el día 1.';
const EN = ["Proportional isn't just growing.", "In La Guajira, the sun beats down and Yanelis must sign today the report that decides whether the solar park gets new investment:", "a single false statement and the report falls apart.",
  "A solar park in La Guajira recorded for 5 days the accumulated operating hours of its panels and the energy it produced.", "The accumulated hours were 8, 16, 24, 32 and 40.",
  "The energy of each day, in megawatt-hours:", "40, 36, 44, 30 and 42.", "And the accumulated energy:", "40, 76, 120, 150 and 192.", "Which of the statements is true?", "A:",
  "accumulated energy grows linearly with the days.", "B:", "each day's energy is directly proportional to the day number.", "C:", "accumulated energy is directly proportional to accumulated hours.",
  "And D:", "accumulated hours are directly proportional to the days elapsed.", "Pause and try it.", "Step 1:", "direct proportion means the quotient is always the same.", "Step 2:",
  "we divide hours by days.", "8 ÷ 1, 16 ÷ 2, 24 ÷ 3, 32 ÷ 4, 40 ÷ 5:", "always 8.", "Step 3:", "we test accumulated energy divided by hours.", "40 ÷ 8 = 5, but 76 ÷ 16 = 4.75.",
  "The quotient changes:", "there's no proportion.", "At the park:", "the panels work 8 hours every day; what changes is how much energy they get, depending on clouds and the dust the wind raises.",
  "Luis Ángel, the intern, sees that accumulated energy always rises, and writes that it grows in a straight line.", "Yanelis shows him the increases:", "36, 44, 30, 42.",
  "If it were linear, all the jumps would be equal.", "The answer is D.", "A is Luis Ángel's mistake:", "growing is not growing linearly.", "B fails because day 2 produced less than day 1.",
  "And C, because energy divided by hours doesn't always give the same.", "What topic do you want to see solved?", "Write it in the comments.", "Save the playlist for your reviews, and follow AlexRMate.",
  "Follow the link to get Saber 11 math study material."];
const INK = '#1E2A4A', COB = '#2B59C3', SOL = '#F9A620', WAYUU = '#C8102E', GOLD = '#e8ad2e', RED = '#c94336', CREAM = '#fbf3e3', OK = '#1f7a4d';
const tw = (p, after = 0) => { const w = WORDS.find(w => w[0].startsWith(p) && w[1] >= after - .05); return w ? w[1] : after; };
const SN = i => SENTS[i];
const H = [8, 16, 24, 32, 40], ED = [40, 36, 44, 30, 42], EA = [40, 76, 120, 150, 192];
const seq = (words, a) => { const r = []; for (const w of words) { const tt = tw(w, a); r.push(tt); a = tt + .05; } return r; };
const tH = seq(['ocho', 'dieciseis', 'veinticuatro', 'treinta', 'cuarenta'], SN(4).t0);
const tED = seq(['cuarenta', 'treinta', 'cuarenta', 'treinta', 'cuarenta'], SN(6).t0);
const tEA = seq(['cuarenta', 'setenta', 'ciento', 'ciento', 'ciento'], SN(8).t0);
const tP0 = SN(18).t0, tP1 = SN(18).t1 + .3;
const tP1s = SN(19).t0, tCoc = tw('cociente', SN(20).t0), tP2 = SN(21).t0, tDiv = seq(['ocho', 'dieciseis', 'veinticuatro', 'treinta', 'cuarenta'], SN(23).t0), t8 = SN(24).t0,
  tP3 = SN(25).t0, tE1 = tw('cuarenta', SN(27).t0), tE2 = tw('setenta', SN(27).t0), t475 = tw('cuatro', tE2 + 1), tCam = SN(28).t0, tNo = SN(29).t0,
  tInt = SN(30).t0, tNub = tw('nubes', SN(31).t0), tLA = SN(32).t0, tRec = tw('recta', tLA), tAum = SN(33).t0, tJ = seq(['treinta', 'cuarenta', 'treinta', 'cuarenta'], SN(34).t0), tLin = SN(35).t0,
  tAns = SN(36).t0, tA = SN(37).t0, tB = SN(39).t0, tC = SN(40).t0, tOut = SN(41).t0, tLink = SN(44).t0;
const mtime = t => (t >= tP0 && t < tP1) ? tP0 : t;
const dayAt = t => { let d = 0; tH.forEach((tt, i) => { if (t >= tt - .1) d = i + 1; }); return d; };

/* ======================= ESCENA ======================= */
function makeScene(svg, opt = {}) {
  const defs = s('defs', {}, svg);
  const gr = s('linearGradient', { id: 'sk' + opt.id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); s('stop', { offset: 0, 'stop-color': '#bfe6f7' }, gr); s('stop', { offset: 1, 'stop-color': '#fdf1dc' }, gr);
  const cam = s('g', {}, svg);
  s('rect', { x: -400, y: -300, width: 1810, height: 1100, fill: `url(#sk${opt.id})` }, cam);
  const sun = s('g', {}, cam); const sunC = s('circle', { r: 46, fill: '#ffd166' }, sun); const rays = s('g', { stroke: '#ffd98f', 'stroke-width': 7, 'stroke-linecap': 'round' }, sun);
  for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; s('line', { x1: Math.cos(a) * 60, y1: Math.sin(a) * 60, x2: Math.cos(a) * 86, y2: Math.sin(a) * 86 }, rays); }
  const cloud = s('g', {}, cam); [[0, 0, 40], [44, -16, 48], [92, 0, 38]].forEach(([dx, dy, r]) => s('circle', { cx: dx, cy: dy, r, fill: '#ffffff' }, cloud));
  // aerogeneradores lejanos
  const turb = []; [[120, 250], [230, 262], [880, 255]].forEach(([x, y]) => { const g = s('g', {}, cam); s('path', { d: `M${x - 4} ${y} L${x - 2} ${y - 120} L${x + 2} ${y - 120} L${x + 4} ${y} Z`, fill: '#e8eef5' }, g); const bl = s('g', {}, g); for (let k = 0; k < 3; k++) s('path', { d: 'M0 0 L-5 -54 L0 -58 L5 -54 Z', fill: '#f5f8fb', transform: `rotate(${k * 120})` }, bl); s('circle', { cx: x, cy: y - 120, r: 5, fill: '#cfd8e3' }, g); turb.push([bl, x, y - 120]); });
  s('path', { d: 'M-300 300 Q200 270 520 296 T1310 286 L1310 900 L-300 900 Z', fill: '#f4d9a8', style: 'filter:drop-shadow(0 -4px 4px rgba(30,42,74,.15))' }, cam);
  // paneles (3 filas en perspectiva)
  const panels = s('g', { style: 'filter:drop-shadow(5px 7px 4px rgba(30,42,74,.25))' }, cam); const glints = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const x = 60 + c * 110 + r * 30, y = 330 + r * 90, w = 96 - r * 0 + r * 8, hh = 46 + r * 10; s('line', { x1: x + w / 2, x2: x + w / 2, y1: y + hh, y2: y + hh + 26, stroke: '#7b8794', 'stroke-width': 5 }, panels); const p = s('path', { d: `M${x} ${y + hh} L${x + 14} ${y} L${x + w + 14} ${y} L${x + w} ${y + hh} Z`, fill: COB, stroke: '#1d3f8f', 'stroke-width': 2 }, panels); for (let k = 1; k < 3; k++) s('line', { x1: x + k * w / 3, y1: y + hh, x2: x + 14 + k * w / 3, y2: y, stroke: '#7fa3e8', 'stroke-width': 1.5 }, panels); glints.push(s('path', { d: `M${x + 20} ${y + hh - 6} L${x + 26} ${y + 6} L${x + 40} ${y + 6} L${x + 34} ${y + hh - 6} Z`, fill: '#ffffff', opacity: 0 }, panels)); }
  const dust = s('g', {}, cam); const dp = []; const R = rng(8); for (let i = 0; i < 40; i++) dp.push([s('circle', { r: 3 + R() * 6, fill: '#e2c08a' }, dust), R() * 1010, 300 + R() * 300, R()]);
  // pantalla de control
  const scr = s('g', { style: 'filter:drop-shadow(6px 9px 5px rgba(30,42,74,.3))' }, cam);
  s('rect', { x: 760, y: 60, width: 230, height: 220, rx: 14, fill: INK }, scr); s('rect', { x: 868, y: 280, width: 14, height: 90, fill: '#7b8794' }, scr);
  const sD = s('text', { x: 875, y: 112, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: SOL, 'font-family': 'Poppins' }, scr, '');
  const sH = s('text', { x: 875, y: 160, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 700, fill: '#fbf3e3', 'font-family': 'Poppins' }, scr, '');
  s('rect', { x: 780, y: 190, width: 190, height: 34, rx: 8, fill: 'none', stroke: '#fbf3e3', 'stroke-width': 3 }, scr);
  const bat = s('rect', { x: 784, y: 194, width: 0, height: 26, rx: 6, fill: '#52b788' }, scr);
  const sE = s('text', { x: 875, y: 262, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 700, fill: '#b7e4c7', 'font-family': 'Poppins' }, scr, '');
  // tablero de barras diarias
  const brd = s('g', { style: 'filter:drop-shadow(6px 9px 5px rgba(30,42,74,.3))' }, cam);
  s('rect', { x: 20, y: 40, width: 400, height: 240, rx: 14, fill: '#fffdf7', stroke: INK, 'stroke-width': 3 }, brd);
  const bTit = s('text', { x: 220, y: 78, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, brd, 'Energía del día (MWh)');
  const bars = ED.map((v, i) => { const g = s('g', {}, brd); const r = s('rect', { x: 50 + i * 72, width: 50, fill: SOL, rx: 4 }, g); const tx = s('text', { x: 75 + i * 72, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, g, v); const d = s('text', { x: 75 + i * 72, y: 270, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700, fill: '#5b6b80', 'font-family': 'Poppins' }, g, 'D' + (i + 1)); return { g, r, tx }; });
  const yan = makePerson(cam, { skin: '#a8714f', skinD: '#8f5d40', hair: '#141010', coat: WAYUU, coatD: '#a50d26', pants: '#3d2c4e', hat: '#ffffff', hatB: '#ffffff', pony: true, seed: 2.6 });
  const lui = makePerson(cam, { skin: '#d4a07a', skinD: '#b8845f', hair: '#2a1d18', coat: '#3d8fd6', coatD: '#2f74b3', pants: '#2b2d42', hat: SOL, hatB: SOL, glasses: true, seed: 5.1 });
  const rep = s('g', {}, yan.held); s('rect', { x: -4, y: -36, width: 44, height: 56, rx: 4, fill: '#fffdf7', stroke: INK, 'stroke-width': 2 }, rep); s('rect', { x: 2, y: -30, width: 32, height: 8, fill: WAYUU }, rep);
  const qm = s('text', { 'font-size': 64, 'font-weight': 700, fill: RED, 'font-family': 'Poppins' }, cam, '?');
  // gráfica de Luis Ángel
  const gph = s('g', { style: 'filter:drop-shadow(6px 9px 5px rgba(30,42,74,.3))' }, cam);
  s('rect', { x: 20, y: 30, width: 520, height: 300, rx: 14, fill: '#fffdf7', stroke: INK, 'stroke-width': 3 }, gph);
  const GX = d => 70 + d * 90, GY = e => 300 - e * 1.25;
  s('line', { x1: 60, y1: 300, x2: 520, y2: 300, stroke: INK, 'stroke-width': 3 }, gph); s('line', { x1: 70, y1: 310, x2: 70, y2: 50, stroke: INK, 'stroke-width': 3 }, gph);
  const lineP = s('path', { d: `M${GX(0)} ${GY(0)} L${GX(5)} ${GY(5 * 38.4)}`, stroke: RED, 'stroke-width': 5, 'stroke-dasharray': '10 8', fill: 'none' }, gph);
  let sd = `M${GX(0)} ${GY(0)}`; const pts = [0, ...EA]; for (let d = 1; d <= 5; d++) sd += ` L${GX(d)} ${GY(pts[d])}`;
  const stepP = s('path', { d: sd, stroke: COB, 'stroke-width': 6, fill: 'none', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': 1 }, gph);
  const jumps = [1, 2, 3, 4].map(k => { const g = s('g', {}, gph); s('line', { x1: GX(k + 1), x2: GX(k + 1), y1: GY(EA[k - 1]), y2: GY(EA[k]), stroke: SOL, 'stroke-width': 9 }, g); s('text', { x: GX(k + 1) + 8, y: (GY(EA[k - 1]) + GY(EA[k])) / 2 + 8, 'font-size': 24, 'font-weight': 700, fill: '#b07d10', 'font-family': 'Poppins' }, g, '+' + ED[k]); return g; });
  const pdots = EA.map((v, i) => s('circle', { cx: GX(i + 1), cy: GY(v), r: 7, fill: COB }, gph));
  return function upd(S, t) {
    T(sun, `translate(${S.sunX ?? 505} ${S.sunY ?? 120})`); T(rays, `rotate(${t * 8})`); sunC.setAttribute('r', 46 + 3 * Math.sin(t * 3));
    T(cloud, `translate(${S.cloudX ?? -300} ${S.cloudY ?? 110})`);
    turb.forEach(([b, x, y], k) => T(b, `translate(${x} ${y}) rotate(${t * (80 + k * 15)})`));
    glints.forEach((g, i) => g.setAttribute('opacity', .25 * Math.max(0, Math.sin(t * 2 + i * .7)) * (S.glint ?? 1)));
    dust.setAttribute('opacity', S.dust || 0); dp.forEach(([c, x, y, k]) => { c.setAttribute('cx', ((x + t * (90 + k * 60)) % 1200) - 100); c.setAttribute('cy', y + Math.sin(t * 2 + k * 6) * 10); });
    sD.textContent = S.day ? `DÍA ${S.day}` : 'PARQUE SOLAR'; sH.textContent = S.hrs != null ? `${S.hrs} h acum.` : '';
    bat.setAttribute('width', 182 * clamp((S.ea || 0) / 192)); sE.textContent = S.ea != null ? `${Math.round(S.ea)} MWh acum.` : '';
    brd.setAttribute('opacity', S.board || 0); bars.forEach((b, i) => { const k = S.bars ? S.bars[i] : 0; const hh = ED[i] * 3.2 * k; b.r.setAttribute('y', 250 - hh); b.r.setAttribute('height', hh); b.tx.setAttribute('y', 244 - hh); b.g.setAttribute('opacity', k > 0 ? 1 : 0); });
    const Y = S.yan || {}, L = S.lui || {};
    yan(Object.assign({ x: 560, y: 640, sc: 1.2 }, Y), t); lui(Object.assign({ x: 1200, y: 650, sc: 1.15 }, L), t); lui.g.setAttribute('opacity', L.hide ? 0 : 1);
    rep.setAttribute('opacity', Y.rep ?? 1);
    qm.setAttribute('opacity', S.qm || 0); if (S.qm) { qm.setAttribute('x', S.qmX || 700); qm.setAttribute('y', (S.qmY || 380) - 10 * Math.abs(Math.sin(t * 6))); }
    gph.setAttribute('opacity', S.graph || 0); if (S.graph) { stepP.setAttribute('stroke-dashoffset', 1 - (S.step ?? 1)); lineP.setAttribute('opacity', S.line || 0); jumps.forEach((j, k) => j.setAttribute('opacity', S.jumps ? S.jumps[k] : 0)); }
    T(cam, `translate(${jit(t, 4, 1.2)} 0)`);
  };
}

/* ======================= ARMADO ======================= */
boot(VIDEO);
const BG = h('div', { id: 'bg', style: 'background:linear-gradient(180deg,#DDF1FA 0%,#FBEBD0 60%,#DDF1FA 100%)' }, ST);
const bgs = s('svg', { width: 1080, height: 1920, style: 'position:absolute;left:0;top:0' }); BG.appendChild(bgs);
const bgR = s('g', { opacity: .18 }, bgs); for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; s('path', { d: `M0 0 L${Math.cos(a - .08) * 1400} ${Math.sin(a - .08) * 1400} L${Math.cos(a + .08) * 1400} ${Math.sin(a + .08) * 1400} Z`, fill: '#F9A620' }, bgR); }
CUSTOM.push(t => T(bgR, `translate(540 900) rotate(${t * 3})`));
h('div', { id: 'lija' }, ST);
const TOP = h('div', { class: 'abs', style: 'left:0;top:0;width:1080px;height:960px;z-index:12' }, ST);
const MW = h('div', { id: 'movieW' }, ST);
const MV = s('svg', { id: 'movie', width: 1010, height: 720, viewBox: '0 0 1010 720' }); MW.appendChild(MV);
const scene = makeScene(MV, { id: 'm' });

const luiW = walker([[SN(9).t0 - 1.2, SN(9).t0 + .6, 1150, 760]], 1150);
CUSTOM.push(t0 => {
  const t = mtime(t0), S = {};
  S.yan = { x: 560, face: 1, mood: 0, handR: [34, 0] };
  if (t < 13.5) { S.yan.mood = -1; S.yan.handR = [40, -30]; S.yan.handL = [-20, -40]; }
  const d = dayAt(t);
  if (t > SN(3).t0 && t < tP1s) { S.day = Math.max(d, 1); S.hrs = d ? H[d - 1] : 0; }
  // barras diarias y acumulado
  if (t > SN(5).t0 - .3 && t < tP1s) { S.board = clamp((t - SN(5).t0 + .3) / .4); S.bars = ED.map((v, i) => clamp((t - tED[i] + .1) / .4)); }
  let ea = 0; tEA.forEach((tt, i) => { if (t >= tt) ea = EA[i]; });
  if (t > SN(7).t0 && t < tP1s) S.ea = ea;
  // sol del día que pasa (ciclo)
  if (t > SN(3).t0 && t < SN(9).t0) { const ph = ((t - SN(3).t0) % 5.2) / 5.2; S.sunX = 120 + ph * 760; S.sunY = 240 - Math.sin(ph * Math.PI) * 170; }
  // nubes / polvo en días 2 y 4
  const cd = (t > tED[1] - .4 && t < tED[1] + 2.4) || (t > tNub - .3 && t < tNub + 3);
  S.cloudX = cd ? lerp(-260, 420, clamp((t - (t > tNub - .3 ? tNub - .3 : tED[1] - .4)) / 1.2)) : -300; S.cloudY = 90;
  S.dust = (t > tED[3] - .4 && t < tED[3] + 2.6) || (t > tNub + .6 && t < tNub + 4) ? .9 : 0;
  // Luis Ángel
  const lw = luiW(t); S.lui = { x: lw.x, d: lw.d, moving: lw.moving, face: -1, hide: t < SN(9).t0 - 1.3, mood: 0 };
  if (t > SN(9).t0 && t < tP0 + 1) { S.qm = 1; S.qmX = 680; S.qmY = 380; S.lui.mood = -1; S.lui.handR = [20, -40]; S.yan.mood = -1; }
  if (t > tP1s && t < tInt) { S.day = 5; S.hrs = 40; S.ea = 192; S.board = 0; S.yan.handR = [60, -30]; S.yan.mood = t > tNo ? -1 : 0; }
  if (t > tP2 && t < tP3) { S.day = 1 + Math.min(4, Math.floor(clamp((t - tDiv[0]) / (tDiv[4] - tDiv[0] + .01)) * 4.99)); S.hrs = 8 * S.day; S.yan.mood = t > t8 ? 1 : 0; }
  if (t > tInt && t < tLA) { S.yan.mood = 0; S.day = null; }
  if (t > tLA && t < tAns) { S.graph = clamp((t - tLA) / .4); S.step = clamp((t - tLA - .4) / 2); S.line = t > tRec ? 1 : 0; S.jumps = tJ.map(tt => clamp((t - tt + .1) / .3)); S.lui.mood = t > tLin ? -1 : 1; S.lui.handR = [40, -50]; S.yan.handR = [60, -40]; S.yan.mood = 0; }
  if (t > tAns && t < tOut) { S.yan.mood = 1; S.lui.mood = t > tA && t < tB ? -1 : 1; S.day = 5; S.hrs = 40; S.ea = 192; }
  if (t > tOut) { S.yan.handR = [30, -90 + 10 * Math.sin(t * 7)]; S.lui.handR = [30, -90 + 10 * Math.sin(t * 7 + 1)]; S.yan.mood = S.lui.mood = 1; S.lui.face = -1; }
  if (t > tP1s) { S.lui.x = 760; S.lui.hide = false; S.lui.d = 0; S.lui.moving = false; }
  scene(S, t);
});

/* ======================= ARRIBA ======================= */
const Z = TOP;
{ const b = SN(3).t0 - .2;
  pc(strip(Z, 'La Guajira · el sol pega a plomo ☀', 540, 170, 50, 'teal'), 5, b);
  pc(strip(Z, 'Yanelis firma HOY el informe', 540, 290, 70, ''), tw('yanelis', 2.6), b);
  pc(strip(Z, 'decide una nueva inversión', 540, 430, 60, 'gold'), tw('inversion', 2.6), b);
  pc(strip(Z, '1 afirmación falsa → el informe se cae', 540, 590, 46, 'red'), SN(2).t0, b); sfx('err', SN(2).t0 + .8, .5);
}
// tabla
const TB = h('div', { class: 'abs', style: 'left:30px;top:150px;width:1020px;height:480px' }, Z);
const COLS = [['Día', null], ['Horas acum.', H], ['Energía del día', ED], ['Energía acum.', EA]];
const CW = [150, 290, 290, 290], CX0 = [0, 150, 440, 730];
const hdrs = COLS.map(([n], j) => h('div', { class: 'abs strip ink frs', style: `left:${CX0[j]}px;top:0;width:${CW[j] - 8}px;height:66px;font-size:32px;display:flex;align-items:center;justify-content:center;padding:0` }, TB, n));
const cellsT = [];
for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) {
  const v = j === 0 ? i + 1 : COLS[j][1][i];
  const c = h('div', { class: 'abs strip frs', style: `left:${CX0[j]}px;top:${78 + i * 76}px;width:${CW[j] - 8}px;height:66px;font-size:42px;display:flex;align-items:center;justify-content:center;padding:0;color:${j === 1 ? COB : j === 2 ? '#b07d10' : j === 3 ? OK : INK}` }, TB, String(v));
  cellsT.push({ c, i, j });
}
const tCol = [SN(3).t0 + 1, ...[tH, tED, tEA]];
const TBwin = [[SN(3).t0 - .1, SN(9).t0 - .2], [tP1s - .1, tInt - .2]];
win(TB, TBwin, .3);
hdrs.forEach((e, j) => pc(e, j === 0 ? SN(3).t0 : [0, SN(4).t0, SN(5).t0, SN(7).t0][j], 1e9));
cellsT.forEach(({ c, i, j }) => { const tt = j === 0 ? SN(3).t0 + .3 + i * .15 : tCol[j][i]; pc(c, tt - .05, 1e9, { sfx: j === 0 ? false : true }); });
// resaltes por paso
CUSTOM.push(t => cellsT.forEach(({ c, i, j }) => {
  let bg = CREAM;
  if (t > tP2 && t < tP3 && j <= 1 && t > tDiv[i] - .1) bg = '#d6e2fb';
  if (t > tP3 && t < tInt && (j === 1 || j === 3) && i <= 1 && t > (i ? tE2 : tE1) - .1) bg = i === 1 && t > t475 ? '#f6c9c2' : '#d8f0df';
  c.style.background = bg;
}));
// opciones
const OPT = [['A', 'Energía acum. crece linealmente con los días'], ['B', 'Energía del día ∝ número del día'], ['C', 'Energía acum. ∝ horas acum.'], ['D', 'Horas acum. ∝ días transcurridos']];
const oH = (L, v) => `<span style="display:inline-block;width:1.2em;height:1.2em;line-height:1.2em;border-radius:50%;background:#1E2A4A;color:#fbf3e3;text-align:center;margin-right:.35em;font-size:.85em">${L}</span>${v}`;
pc(strip(Z, '¿Cuál afirmación es verdadera?', 540, 150, 56, 'teal'), SN(9).t0, tP0 - .1);
const tOI = [SN(10).t0, SN(12).t0, SN(14).t0, SN(16).t0];
OPT.forEach(([L, v], i) => { const w = strip(Z, oH(L, v), 540, 280 + i * 150, 44, ''); fit(w._e, 1000, 44); pc(w, tOI[i], tP0 - .1); });
OPT.forEach(([L, v], i) => {
  const w = strip(Z, oH(L, v), 540, 160 + i * 116, 42, ''); fit(w._e, 1000, 42);
  const tj = { A: tA, B: tB, C: tC, D: tAns }[L];
  pc(w, tAns - .1 + i * .08, tOut - .3, { extra: t => { const k = clamp((t - tj) / .35); if (L === 'D') { w._e.style.background = k > 0 ? GOLD : CREAM; return ` scale(${1 + .05 * k})`; } w._e.style.background = k > .5 ? '#f6c9c2' : CREAM; const f = clamp((t - tj - 2.3) / .5); w._e.style.opacity = 1 - .45 * f; return ` scale(${1 - .06 * f})`; } });
});
{ const b = tOut - .3;
  pc(strip(Z, 'D: 8, 16, 24, 32, 40 → siempre 8 h por día ✔', 540, 660, 42, 'gold'), tAns + .2, tA - .2);
  pc(strip(Z, 'A: crecer ≠ crecer linealmente', 540, 660, 52, 'red'), tA + .2, tB - .2);
  pc(strip(Z, 'B: el día 2 (36) produjo menos que el día 1 (40)', 540, 660, 40, 'red'), tB + .2, tC - .2);
  pc(strip(Z, 'C: 40 ÷ 8 = 5, pero 76 ÷ 16 = 4,75', 540, 660, 50, 'red'), tC + .2, b);
}
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);
// paso 1
{ const a = tP1s, b = tP2 - .2;
  pc(h('div', { class: 'chip frs', style: 'left:60px;top:660px;font-size:40px;background:#2B59C3;color:#fbf3e3' }, Z, 'PASO 1 · LA PRUEBA'), a, b);
  pc(strip(Z, 'proporcional directa ⇔ y ÷ x = constante', 540, 760, 50, 'gold'), tCoc - .3, b);
}
// paso 2
{ const a = tP2, b = tP3 - .2;
  pc(h('div', { class: 'chip frs', style: 'left:60px;top:660px;font-size:40px;background:#1E2A4A;color:#fbf3e3' }, Z, 'PASO 2 · HORAS ÷ DÍAS'), a, b);
  const R = h('div', { class: 'abs', style: 'left:0;top:760px;width:1080px;display:flex;justify-content:center;gap:14px' }, Z);
  const items = H.map((v, i) => h('div', { class: 'strip frs', style: 'position:relative;font-size:44px;padding:.15em .3em' }, R, `${v}÷${i + 1}=<span style="color:${COB}">8</span>`));
  items.forEach((it, i) => pc(it, tDiv[i], b));
  pc(strip(Z, 'siempre 8 ✔', 860, 660, 58, 'gold'), t8, b); sfx('ding', t8, .8);
}
// paso 3
{ const a = tP3, b = tInt - .25;
  pc(h('div', { class: 'chip frs', style: 'left:60px;top:660px;font-size:40px;background:#e8ad2e;color:#1E2A4A' }, Z, 'PASO 3 · ENERGÍA ÷ HORAS'), a, b);
  pc(strip(Z, `40 ÷ 8 = <span style="color:${OK}">5</span>`, 300, 770, 66, ''), tE1, b);
  pc(strip(Z, `76 ÷ 16 = <span style="color:${RED}">4,75</span>`, 780, 770, 66, ''), tE2, b); sfx('err', t475, .7);
  pc(strip(Z, 'el cociente cambia → NO hay proporción', 540, 880 - 20, 44, 'red'), tCam, b);
}
// interpretación
{ const a = tInt, b = tLA - .25;
  pc(strip(Z, 'Los paneles: 8 horas CADA día', 540, 180, 66, 'teal'), tw('ocho', a), b);
  pc(strip(Z, 'horas: siempre +8 → proporcional ✔', 540, 330, 56, ''), tw('ocho', a) + 1, b);
  pc(strip(Z, 'energía: cambia con nubes y polvo', 540, 480, 54, ''), tw('cambia', a), b);
  pc(strip(Z, 'energía: NO proporcional', 540, 630, 64, 'red'), tNub + .6, b);
}
// Luis Ángel
{ const a = tLA, b = tAns - .25;
  pc(strip(Z, 'Luis Ángel: “crece en línea recta”', 540, 170, 54, 'teal'), tw('luis', a), b);
  const R = h('div', { class: 'abs', style: 'left:0;top:330px;width:1080px;height:420px' }, Z);
  ED.slice(1).forEach((v, k) => { const col = h('div', { class: 'abs', style: `left:${150 + k * 210}px;bottom:0;width:150px;display:flex;flex-direction:column;align-items:center` }, R);
    h('div', { style: 'font:700 48px/1 Poppins;color:#b07d10;margin-bottom:10px' }, col, '+' + v);
    h('div', { class: 'frs', style: `width:130px;height:${v * 7}px;background:#F9A620;border-radius:10px 10px 0 0` }, col);
    pc(col, tJ[k], b); });
  const lin = h('div', { class: 'abs', style: `left:120px;top:${420 - 38.4 * 7 + 330 - 330}px;width:840px;height:0;border-top:6px dashed #c94336` }, R); win(lin, [[tLin, b]], .3);
  pc(strip(Z, 'si fuera lineal → saltos IGUALES', 540, 800, 52, 'red'), tLin + .2, b);
}
buildOutro({ t0: tOut, t3: SN(43).t0, t5: tw('sigue', SN(43).t0), tLink });
buildSubs(SENTS.map((x, i) => i === 44 ? Object.assign({}, x, { es: '' }) : x), EN, { from: 5 });
buildHeader('Proporcionalidad y regla de tres');
buildCover({
  bg0: '#DDF1FA', bg1: '#FBEBD0', tema1: 'Proporcionalidad', tema1Size: 88, tema2: 'y regla de tres', historieta: 'el informe de Yanelis',
  gancho1: 'Proporcional no es', gancho2: 'solo crecer', ganchoSize: 100, pregunta: 'RETO 2 · PREGUNTA 5', artY: 690, artH: 560, artView: '0 40 1010 680',
  art: svg => { const sc = makeScene(svg, { id: 'c' }); return t => sc({ yan: { mood: -1, handR: [40, -30], handL: [-20, -40] }, lui: { hide: true }, board: 1, bars: [1, 1, 1, 1, 1], day: 5, hrs: 40, ea: 192, qm: 1, qmX: 650, qmY: 380 }, t); },
});
document.fonts.ready.then(() => { refitAll(); window.READY = true; });
