/* Video 10 · Reto 2 · Pregunta 10 · Función estrictamente creciente (globo en Capadocia)
   Paleta «Amanecer de Capadocia» · Papel recortado · respuesta A */
const VIDEO = {
  dur: 140.3,
  css: { '--ink': '#3A2A3F', '--inkrgb': '58,42,63', '--shadow': '58,42,63', '--cream': '#fbf3e3', '--data': '#2A9D8F', '--hi': '#F4A261' },
};
const EN = ["When the graph goes flat.", "Sunrise in Cappadocia:", "Emre's balloon floats over the stone chimneys, and Juliana bets him the balloon never stopped rising between minute 10 and 40.",
  "The graph shows the balloon's height during the 60 minutes of the flight.", "From minute 0 to 10, it rises from 0 to 300 meters.", "From 10 to 25, it stays at 300.", "From 25 to 40, it rises to 500.",
  "And from 40 to 60, it comes down to the ground.", "Juliana states:", "between minute 10 and minute 40, the balloon's height is a strictly increasing function.", "Is her statement true?", "A:",
  "no, because between minute 10 and 25 the height stays constant.", "B:", "yes, because at minute 40 the balloon is higher than at 10.", "C:", "yes, because in that interval the height never decreases.",
  "And D:", "no, because in that interval the graph is not a single straight line.", "Pause and try it.", "Step 1:", "what strictly increasing means.", "If time moves forward, the height goes up:",
  "it neither drops nor stays the same.", "Step 2:", "we check the stretch from minute 10 to 25.", "The graph is flat:", "at minute 15, 300 meters; at 20, 300 meters.", "Time moved forward and the height didn't rise.",
  "Step 3:", "one flat stretch is enough for the function to stop being strictly increasing.", "In the sky:", "for 15 minutes, Emre eases the burner and lets the balloon float at 300 meters, so the passengers can take photos of the valley.",
  "Then he fires it up again and rises to 500.", "Juliana only looks at the endpoints:", "300 at the start, 500 at the end, and she already feels like the winner.", "But Emre shows her the photo stretch:",
  "there the balloon didn't rise a single meter.", "The answer is A.", "B only compares the start and the end.", "C describes an increasing function, but not strictly:", "never going down is not the same as always going up.",
  "And D fails because a function can be strictly increasing even if its graph has several straight pieces.", "What topic do you want to see solved?", "Write it in the comments.",
  "Save the playlist for your reviews, and follow AlexRMate.", "Follow the link to get Saber 11 math study material."];
const INK = '#3A2A3F', GR = '#E63946', TUR = '#2A9D8F', AMA = '#F4A261', ROCA = '#B07D62', GOLD = '#e8ad2e', RED = '#c94336', CREAM = '#fbf3e3', OK = '#1f7a4d', BLUE = '#1D4ED8';
const tw = (p, after = 0) => { const w = WORDS.find(w => w[0].startsWith(p) && w[1] >= after - .05); return w ? w[1] : after; };
const SN = i => SENTS[i];
const Hm = m => m <= 10 ? 30 * m : m <= 25 ? 300 : m <= 40 ? 300 + (m - 25) * 200 / 15 : Math.max(0, 500 - (m - 40) * 25);
const tP0 = SN(19).t0, tP1 = SN(19).t1 + .3;
const tP1s = SN(20).t0, tDef = SN(22).t0, tNi = SN(23).t0, tP2 = SN(24).t0, tPl = SN(26).t0, t15 = tw('quince', SN(27).t0), t20 = tw('veinte', t15), tNo = SN(28).t0, tP3 = SN(29).t0, tBas = SN(30).t0,
  tInt = SN(31).t0, tDos = tw('dosifica', SN(32).t0), tFot = tw('fotos', SN(32).t0), tEnc = SN(33).t0, tJu = SN(34).t0, t300 = SN(35).t0, t500 = tw('quinientos', t300), tGan = tw('ganadora', t300), tEm = SN(36).t0, tNada = SN(37).t0,
  tAns = SN(38).t0, tB = SN(39).t0, tC = SN(40).t0, tD = SN(42).t0, tOut = SN(43).t0, tLink = SN(46).t0;
const mtime = t => (t >= tP0 && t < tP1) ? tP0 : t;
/* minuto de vuelo que se muestra en cada momento */
function flightMin(t) {
  const seg = (a, b, m0, m1) => (t >= a && t < b) ? lerp(m0, m1, inOut((t - a) / (b - a))) : null;
  const K = [[0, SN(4).t0, 4, 0], [SN(4).t0, SN(4).t1, 0, 10], [SN(4).t1, SN(5).t1, 10, 25], [SN(5).t1, SN(6).t1, 25, 40], [SN(6).t1, SN(7).t1, 40, 60],
    [SN(7).t1, SN(9).t0, 60, 10], [SN(9).t0, SN(9).t1, 10, 40], [SN(9).t1, tP1s, 40, 40], [tP1s, tP2, 26, 36], [tP2, tP3, 10, 25], [tP3, tInt, 25, 25], [tInt, tDos, 8, 10], [tDos, tEnc, 10, 25], [tEnc, tEnc + 2.4, 25, 40], [tEnc + 2.4, tJu, 40, 40],
    [tJu, tEm, 10, 40], [tEm, tAns, 10, 25], [tAns, tOut, 25, 25], [tOut, VIDEO.dur, 40, 60]];
  for (const [a, b, m0, m1] of K) { const r = seg(a, b, m0, m1); if (r != null) return r; }
  return 40;
}

/* ======================= ESCENA ======================= */
function makeScene(svg, opt = {}) {
  const defs = s('defs', {}, svg);
  const gr = s('linearGradient', { id: 'sk' + opt.id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); s('stop', { offset: 0, 'stop-color': '#f7c6c0' }, gr); s('stop', { offset: .6, 'stop-color': '#ffe6c9' }, gr); s('stop', { offset: 1, 'stop-color': '#fff3dc' }, gr);
  const cam = s('g', {}, svg);
  s('rect', { x: -400, y: -300, width: 1810, height: 1100, fill: `url(#sk${opt.id})` }, cam);
  const sun = s('circle', { r: 60, fill: '#ffd27a' }, cam), sunH = s('circle', { r: 100, fill: 'rgba(255,210,122,.25)' }, cam);
  // globos lejanos
  const far = []; const R = rng(7); const cols = [GR, TUR, AMA, '#9b5de5', '#f15bb5', '#00bbf9'];
  for (let i = 0; i < 9; i++) { const g = s('g', {}, cam); const sc = .25 + R() * .35; s('path', { d: 'M0 -60 C50 -60 50 0 12 28 L-12 28 C-50 0 -50 -60 0 -60 Z', fill: cols[i % 6] }, g); s('path', { d: 'M0 -60 C18 -60 18 0 5 28 L-5 28 C-18 0 -18 -60 0 -60 Z', fill: 'rgba(255,255,255,.35)' }, g); s('rect', { x: -7, y: 34, width: 14, height: 11, fill: '#8d6e63' }, g); far.push([g, R() * 1100, 60 + R() * 260, sc, R() * 6]); }
  // chimeneas de hadas (3 capas)
  const layers = [['#e2b8a3', 470, .5], ['#cf9c84', 520, .75], ['#b98267', 590, 1]].map(([c, by, k], li) => { const g = s('g', {}, cam); const R2 = rng(20 + li); let x = -60; while (x < 1100) { const w = 40 + R2() * 50, hh = (90 + R2() * 120) * k; s('path', { d: `M${x} ${by} L${x + w * .3} ${by - hh} Q${x + w * .5} ${by - hh - 20} ${x + w * .7} ${by - hh} L${x + w} ${by} Z`, fill: c }, g); s('ellipse', { cx: x + w * .5, cy: by - hh - 6, rx: w * .32, ry: 12, fill: mixc(c, '#5a3d33', .3) }, g); x += w * (.6 + R2() * .5); } s('rect', { x: -100, y: by - 2, width: 1300, height: 400, fill: c }, g); return [g, k]; });
  // globo principal
  const bal = s('g', { style: 'filter:drop-shadow(8px 12px 6px rgba(58,42,63,.28))' }, cam);
  const env = s('g', {}, bal);
  const stripes = [GR, '#fbf3e3', TUR, '#fbf3e3', GR, AMA, GR];
  stripes.forEach((c, k) => { const a = -1 + k * 2 / 7, b = -1 + (k + 1) * 2 / 7; s('path', { d: `M${a * 95} -110 Q${a * 115} -20 ${a * 30} 40 L${b * 30} 40 Q${b * 115} -20 ${b * 95} -110 Q${(a + b) / 2 * 60} -200 ${b * 95} -110 Z`, fill: c }, env); });
  s('path', { d: 'M-28 40 L-40 96 M28 40 L40 96', stroke: INK, 'stroke-width': 3 }, bal);
  const flame = s('path', { fill: '#ffb703' }, bal); const flame2 = s('path', { fill: '#fb5607' }, bal);
  const pasG = s('g', {}, bal);
  const emre = makePerson(pasG, { skin: '#c99272', skinD: '#ad7a5c', hair: '#2a1d18', coat: TUR, coatD: '#22857a', pants: INK, beard: true, seed: 1.3 });
  const juli = makePerson(pasG, { skin: '#e2b08c', skinD: '#c99672', hair: '#4a2c1d', coat: GR, coatD: '#c22f3c', pants: INK, pony: true, seed: 2.8 });
  const camr = s('g', {}, juli.held); s('rect', { x: -2, y: -22, width: 30, height: 22, rx: 4, fill: INK }, camr); s('circle', { cx: 13, cy: -11, r: 6, fill: '#8fd3ff' }, camr);
  const flash = s('circle', { r: 40, fill: 'rgba(255,255,255,.85)' }, bal);
  s('rect', { x: -48, y: 96, width: 96, height: 56, rx: 6, fill: '#a0522d', stroke: INK, 'stroke-width': 3 }, bal);
  for (let k = 0; k < 5; k++) s('line', { x1: -48 + k * 24, x2: -48 + k * 24, y1: 96, y2: 152, stroke: '#7a3d20', 'stroke-width': 2 }, bal);
  // altímetro
  const alt = s('g', { style: 'filter:drop-shadow(5px 7px 4px rgba(58,42,63,.25))' }, cam);
  s('rect', { x: 840, y: 30, width: 150, height: 330, rx: 14, fill: '#fffdf7', stroke: INK, 'stroke-width': 3 }, alt);
  s('rect', { x: 900, y: 70, width: 30, height: 240, rx: 12, fill: '#f0e6da' }, alt);
  const altF = s('rect', { x: 904, width: 22, rx: 10, fill: TUR }, alt);
  for (const v of [0, 200, 400, 600]) { const y = 306 - v * .39; s('text', { x: 892, y: y + 8, 'text-anchor': 'end', 'font-size': 20, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, alt, v); }
  const altT = s('text', { x: 915, y: 346, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, alt, '');
  const altM = s('text', { x: 915, y: 58, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700, fill: '#7b6a7f', 'font-family': 'Poppins' }, alt, '');
  const bub = s('g', {}, cam); s('rect', { x: -130, y: -46, width: 260, height: 64, rx: 16, fill: '#fffdf7', stroke: INK, 'stroke-width': 3 }, bub); const bubT = s('text', { x: 0, y: -2, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, bub, '');
  return function upd(S, t) {
    const sy = 300 - clamp(t / 40) * 140; sun.setAttribute('cx', 160); sun.setAttribute('cy', sy); sunH.setAttribute('cx', 160); sunH.setAttribute('cy', sy); sunH.setAttribute('r', 100 + 6 * Math.sin(t * 2));
    far.forEach(([g, x, y, sc, p]) => T(g, `translate(${((x + t * (6 + p)) % 1200) - 80} ${y + Math.sin(t * .5 + p) * 12}) scale(${sc})`));
    const m = S.m, hgt = Hm(m), by = 560 - hgt * .55;
    layers.forEach(([g, k]) => T(g, `translate(${-((m * 2 * k) % 60)} ${hgt * .08 * k})`));
    T(bal, `translate(${470 + Math.sin(t * .6) * 14} ${by - 152 * .72 + Math.sin(t * 1.3) * 3}) scale(.72)`);
    const burn = S.burn ?? 0, fl = 20 + burn * 34 + Math.sin(t * 30) * 4 * (burn > .1 ? 1 : 0);
    flame.setAttribute('d', `M-12 92 Q0 ${92 - fl} 12 92 Z`); flame2.setAttribute('d', `M-6 92 Q0 ${92 - fl * .6} 6 92 Z`); flame.setAttribute('opacity', .3 + .7 * burn); flame2.setAttribute('opacity', .3 + .7 * burn);
    const E = S.emre || {}, J = S.juli || {};
    emre(Object.assign({ x: -18, y: 150, sc: .58, face: 1 }, E), t); juli(Object.assign({ x: 22, y: 150, sc: .55, face: -1 }, J), t);
    camr.setAttribute('opacity', S.cam ? 1 : 0);
    flash.setAttribute('cx', 40); flash.setAttribute('cy', 70); flash.setAttribute('opacity', S.cam && (t % 1.6) < .1 ? 1 : 0);
    altF.setAttribute('y', 306 - hgt * .39); altF.setAttribute('height', hgt * .39 + 4); altF.setAttribute('fill', S.flat ? RED : TUR);
    altT.textContent = Math.round(hgt) + ' m'; altM.textContent = 'min ' + Math.round(m);
    bub.setAttribute('opacity', S.bub || 0); if (S.bub) { T(bub, `translate(${S.bubX ?? 250} ${Math.max(60, by - 230)}) scale(${.6 + .4 * Math.min(1, S.bub)})`); bubT.textContent = S.bubT || ''; }
    T(cam, `translate(${jit(t, 4, 1.2)} 0)`);
  };
}
function hex2(c) { return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); }
function mixc(a, b, p) { const A = hex2(a), B = hex2(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], p)).toString(16).padStart(2, '0')).join(''); }

/* ======================= ARMADO ======================= */
boot(VIDEO);
const BG = h('div', { id: 'bg', style: 'background:linear-gradient(180deg,#FCDCD3 0%,#FFF0D6 60%,#FCDCD3 100%)' }, ST);
const bgs = s('svg', { width: 1080, height: 1920, style: 'position:absolute;left:0;top:0' }); BG.appendChild(bgs);
const bb = []; const RB = rng(31); for (let i = 0; i < 6; i++) { const g = s('g', { opacity: .22 }, bgs); s('path', { d: 'M0 -60 C50 -60 50 0 12 28 L-12 28 C-50 0 -50 -60 0 -60 Z', fill: [GR, TUR, AMA][i % 3] }, g); bb.push([g, RB() * 1080, 860 + RB() * 100, .5 + RB() * .4, RB() * 6]); }
CUSTOM.push(t => bb.forEach(([g, x, y, sc, p]) => T(g, `translate(${x + Math.sin(t * .3 + p) * 30} ${y + Math.sin(t * .7 + p) * 14}) scale(${sc})`)));
h('div', { id: 'lija' }, ST);
const TOP = h('div', { class: 'abs', style: 'left:0;top:0;width:1080px;height:960px;z-index:12' }, ST);
const MW = h('div', { id: 'movieW' }, ST);
const MV = s('svg', { id: 'movie', width: 1010, height: 720, viewBox: '0 0 1010 720' }); MW.appendChild(MV);
const scene = makeScene(MV, { id: 'm' });

CUSTOM.push(t0 => {
  const t = mtime(t0), S = {};
  S.m = flightMin(t);
  const dm = flightMin(t + .05) - S.m, dh = Hm(flightMin(t + .05)) - Hm(S.m);
  S.burn = dh > 0.5 ? 1 : (S.m > 10 && S.m < 25 ? .15 : 0);
  S.flat = S.m > 10 && S.m < 25 && ((t > tP2 && t < tP3 + 3) || (t > tEm && t < tAns));
  S.emre = { mood: 1, handR: [30, -10] }; S.juli = { mood: 1, handR: [30, -20] };
  if (t > SN(2).t0 && t < SN(3).t0) { S.juli.handR = [50, -60]; S.bub = clamp((t - tw('apuesta', SN(2).t0)) / .3); S.bubT = '¡Nunca dejó de subir!'; }
  if (t > SN(8).t0 && t < SN(10).t0) { S.bub = 1; S.bubT = 'estrictamente creciente'; S.juli.handR = [50, -60]; }
  if (t > SN(10).t0 && t < tP0 + 1) { S.emre.mood = -1; S.juli.mood = 0; }
  if (t > tDos && t < tEnc) { S.cam = 1; S.juli.handR = [40, -40]; S.emre.handR = [20, -60]; }
  if (t > tJu && t < tEm) { S.juli.mood = 1; S.juli.handR = [40, -70 + 8 * Math.sin(t * 7)]; if (t > tGan) { S.bub = 1; S.bubT = '¡Gané!'; } }
  if (t > tEm && t < tAns) { S.emre.handR = [60, -40]; S.juli.mood = 2; S.bub = clamp((t - tNada) / .3); S.bubT = 'no subió ni un metro'; S.bubX = 640; }
  if (t > tAns && t < tOut) { S.juli.mood = t > tB && t < tD ? -1 : 1; }
  if (t > tOut) { S.emre.handR = [30, -70 + 10 * Math.sin(t * 7)]; S.juli.handR = [30, -70 + 10 * Math.sin(t * 7 + 1)]; }
  scene(S, t);
});

/* ======================= ARRIBA: gráfica ======================= */
const Z = TOP;
const GS = s('svg', { width: 1080, height: 820, style: 'position:absolute;left:0;top:120px;overflow:visible' }); Z.appendChild(GS);
const X = m => 150 + m * 14.2, Y = hh => 600 - hh * .8;
const gg = s('g', {}, GS);
s('rect', { x: 70, y: 62, width: 990, height: 640, rx: 18, fill: 'rgba(255,253,247,.9)', stroke: INK, 'stroke-width': 3, style: 'filter:drop-shadow(6px 9px 6px rgba(58,42,63,.2))' }, gg);
for (const v of [100, 200, 300, 400, 500, 600]) s('line', { x1: X(0), x2: X(60), y1: Y(v), y2: Y(v), stroke: '#eadfd3', 'stroke-width': 2 }, gg);
for (const m of [10, 20, 30, 40, 50, 60]) s('line', { x1: X(m), x2: X(m), y1: Y(0), y2: Y(600), stroke: '#eadfd3', 'stroke-width': 2 }, gg);
s('line', { x1: X(0), x2: X(60) + 20, y1: Y(0), y2: Y(0), stroke: INK, 'stroke-width': 4 }, gg); s('line', { x1: X(0), x2: X(0), y1: Y(0), y2: Y(600) - 20, stroke: INK, 'stroke-width': 4 }, gg);
for (const m of [0, 10, 20, 30, 40, 50, 60]) s('text', { x: X(m), y: Y(0) + 38, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, gg, m);
for (const v of [0, 100, 200, 300, 400, 500, 600]) s('text', { x: X(0) - 14, y: Y(v) + 10, 'text-anchor': 'end', 'font-size': 26, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, gg, v);
s('text', { x: X(30), y: Y(0) + 76, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, gg, 'Tiempo (min)');
s('text', { x: 100, y: Y(600) - 8, 'font-size': 28, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, gg, 'Altura (m)');
const band = s('rect', { x: X(10), width: X(40) - X(10), y: Y(600), height: Y(0) - Y(600), fill: 'rgba(42,157,143,.12)' }, gg);
const bandL = s('text', { x: X(25), y: Y(600) + 32, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 700, fill: TUR, 'font-family': 'Poppins' }, gg, 'del min 10 al 40');
const PTS = [[0, 0], [10, 300], [25, 300], [40, 500], [60, 0]];
const segs = [0, 1, 2, 3].map(k => s('line', { x1: X(PTS[k][0]), y1: Y(PTS[k][1]), x2: X(PTS[k][0]), y2: Y(PTS[k][1]), stroke: BLUE, 'stroke-width': 9, 'stroke-linecap': 'round' }, gg));
const dots = PTS.map(([m, v]) => s('circle', { cx: X(m), cy: Y(v), r: 11, fill: BLUE, stroke: '#fff', 'stroke-width': 3 }, gg));
const flatHi = s('line', { x1: X(10), y1: Y(300), x2: X(25), y2: Y(300), stroke: RED, 'stroke-width': 16, 'stroke-linecap': 'round', opacity: 0 }, gg);
const pA = s('g', {}, gg), pB = s('g', {}, gg);
[[pA, 15], [pB, 20]].forEach(([g, m]) => { s('line', { x1: X(m), x2: X(m), y1: Y(0), y2: Y(300), stroke: RED, 'stroke-width': 3, 'stroke-dasharray': '8 6' }, g); s('circle', { cx: X(m), cy: Y(300), r: 14, fill: RED, stroke: '#fff', 'stroke-width': 3 }, g); s('text', { x: X(m) + (m === 15 ? -14 : 14), y: Y(300) - 26, 'text-anchor': m === 15 ? 'end' : 'start', 'font-size': 28, 'font-weight': 700, fill: RED, 'font-family': 'Poppins', stroke: '#fff', 'stroke-width': 6, 'paint-order': 'stroke' }, g, `(${m}, 300)`); });
const ends = s('g', {}, gg); [[10, 300], [40, 500]].forEach(([m, v]) => { s('circle', { cx: X(m), cy: Y(v), r: 18, fill: 'none', stroke: GOLD, 'stroke-width': 6 }, ends); s('text', { x: X(m) + (m === 10 ? -10 : 10), y: Y(v) - 30, 'text-anchor': m === 10 ? 'end' : 'start', 'font-size': 30, 'font-weight': 700, fill: '#b07d10', 'font-family': 'Poppins', stroke: '#fff', 'stroke-width': 6, 'paint-order': 'stroke' }, ends, `${v} m`); });
const balIc = s('g', {}, gg); s('path', { d: 'M0 -34 C28 -34 30 -4 7 14 L-7 14 C-30 -4 -28 -34 0 -34 Z', fill: GR, stroke: INK, 'stroke-width': 2 }, balIc); s('rect', { x: -6, y: 18, width: 12, height: 9, fill: '#a0522d' }, balIc);
const stamp = s('g', {}, gg); s('rect', { x: X(10) - 10, y: Y(300) + 30, width: X(25) - X(10) + 140, height: 60, rx: 10, fill: '#fffdf7', stroke: RED, 'stroke-width': 5 }, stamp); s('text', { x: X(17.5) + 60, y: Y(300) + 72, 'text-anchor': 'middle', 'font-size': 32, 'font-weight': 700, fill: RED, 'font-family': 'Poppins' }, stamp, 'TRAMO PLANO ✗');
const GW = [[SN(3).t0 - .1, SN(10).t0 - .3], [tP1s - .1, tAns - .3]];
win(GS, GW, .3);
const segT = [[SN(4).t0, SN(4).t1], [SN(5).t0, SN(5).t1], [SN(6).t0, SN(6).t1], [SN(7).t0, SN(7).t1]];
CUSTOM.push(t => {
  segs.forEach((l, k) => { const p = t > tP1s ? 1 : clamp((t - segT[k][0]) / (segT[k][1] - segT[k][0])); const [m0, v0] = PTS[k], [m1, v1] = PTS[k + 1]; l.setAttribute('x2', X(lerp(m0, m1, p))); l.setAttribute('y2', Y(lerp(v0, v1, p))); l.setAttribute('opacity', p > 0 ? 1 : 0); });
  dots.forEach((d, k) => d.setAttribute('opacity', t > tP1s || k === 0 || t > segT[k - 1][1] ? 1 : 0));
  const showBand = (t > SN(9).t0 && t < SN(10).t0) || (t > tP1s && t < tAns); band.setAttribute('opacity', showBand ? 1 : 0); bandL.setAttribute('opacity', showBand ? 1 : 0);
  flatHi.setAttribute('opacity', (t > tPl - .2 && t < tInt) || (t > tEm && t < tAns) ? .85 : 0);
  pA.setAttribute('opacity', t > t15 && t < tInt ? 1 : 0); pB.setAttribute('opacity', t > t20 && t < tInt ? 1 : 0);
  ends.setAttribute('opacity', t > t300 && t < tEm ? 1 : 0);
  stamp.setAttribute('opacity', t > tBas && t < tInt ? clamp((t - tBas) / .25) : 0);
  const m = flightMin(mtime(t)); T(balIc, `translate(${X(m)} ${Y(Hm(m)) - 30})`); balIc.setAttribute('opacity', t > SN(3).t0 ? 1 : 0);
});
{ const b = SN(3).t0 - .2;
  pc(strip(Z, 'Capadocia, Turquía · amanecer', 540, 170, 54, 'teal'), 2.2, b);
  pc(strip(Z, 'Juliana apuesta:', 540, 300, 66, ''), tw('juliana', 3.8), b);
  pc(strip(Z, '«el globo no dejó de subir', 540, 420, 64, 'gold'), tw('apuesta', 3.8), b);
  pc(strip(Z, 'entre el minuto 10 y el 40»', 540, 530, 64, 'gold'), tw('minuto', 3.8), b);
}
pc(strip(Z, 'Juliana: «estrictamente creciente»', 540, 838, 42, 'red'), SN(8).t0, SN(10).t0 - .3);
// opciones
const OPT = [['A', 'No: de 10 a 25 min la altura es constante'], ['B', 'Sí: en el min 40 está más alto que en el 10'], ['C', 'Sí: en ese intervalo nunca disminuye'], ['D', 'No: la gráfica no es una sola recta']];
const oH = (L, v) => `<span style="display:inline-block;width:1.2em;height:1.2em;line-height:1.2em;border-radius:50%;background:#3A2A3F;color:#fbf3e3;text-align:center;margin-right:.35em;font-size:.85em">${L}</span>${v}`;
pc(strip(Z, '¿Es verdadera la afirmación?', 540, 150, 58, 'teal'), SN(10).t0, tP0 - .1);
const tOI = [SN(11).t0, SN(13).t0, SN(15).t0, SN(17).t0];
OPT.forEach(([L, v], i) => { const w = strip(Z, oH(L, v), 540, 280 + i * 150, 44, ''); fit(w._e, 1010, 44); pc(w, tOI[i], tP0 - .1); });
OPT.forEach(([L, v], i) => {
  const w = strip(Z, oH(L, v), 540, 170 + i * 120, 42, ''); fit(w._e, 1010, 42);
  const tj = { A: tAns, B: tB, C: tC, D: tD }[L];
  pc(w, tAns - .1 + i * .08, tOut - .3, { extra: t => { const k = clamp((t - tj) / .35); if (L === 'A') { w._e.style.background = k > 0 ? GOLD : CREAM; return ` scale(${1 + .05 * k})`; } w._e.style.background = k > .5 ? '#f6c9c2' : CREAM; const f = clamp((t - tj - 2.3) / .5); w._e.style.opacity = 1 - .45 * f; return ` scale(${1 - .07 * f})`; } });
});
{ const b = tOut - .3;
  pc(strip(Z, 'B: solo compara el inicio y el final', 540, 690, 48, 'red'), tB + .2, tC - .2);
  pc(strip(Z, 'C: nunca bajar ≠ subir siempre', 540, 690, 54, 'red'), tw('nunca', tC), tD - .2);
  pc(strip(Z, 'D: puede tener varios tramos rectos', 540, 690, 48, 'red'), tD + .2, b);
}
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);
pc(h('div', { class: 'chip frs', style: 'left:60px;top:126px;font-size:36px;background:#2A9D8F;color:#fbf3e3' }, Z, 'PASO 1 · LA DEFINICIÓN'), tP1s, tP2 - .2);
pc(strip(Z, 'el tiempo avanza → la altura SUBE', 540, 838, 44, 'gold'), tDef, tNi - .1);
pc(strip(Z, 'ni baja, ni se queda igual', 540, 838, 46, 'ink'), tNi, tP2 - .2);
pc(h('div', { class: 'chip frs', style: 'left:60px;top:126px;font-size:36px;background:#3A2A3F;color:#fbf3e3' }, Z, 'PASO 2 · EL TRAMO 10–25'), tP2, tP3 - .2);
pc(strip(Z, '¡la gráfica es plana!', 540, 838, 50, 'red'), tPl, tNo - .1); sfx('err', tPl, .6);
pc(strip(Z, 'el tiempo avanza y la altura no sube', 540, 838, 42, 'ink'), tNo, tP3 - .2);
pc(h('div', { class: 'chip frs', style: 'left:60px;top:126px;font-size:36px;background:#e8ad2e;color:#3A2A3F' }, Z, 'PASO 3 · CONCLUSIÓN'), tP3, tInt - .2);
pc(strip(Z, 'basta UN tramo plano → NO es estrictamente creciente', 540, 838, 34, 'red'), tBas, tInt - .2); sfx('thud', tBas + .5, .7);
{ const a = tInt, b = tJu - .25;
  pc(h('div', { class: 'chip frs', style: 'left:60px;top:126px;font-size:36px;background:#2A9D8F;color:#fbf3e3' }, Z, 'EN EL CIELO'), a, b);
  pc(strip(Z, '15 min flotando a 300 m · fotos 📷', 540, 838, 42, 'teal'), tDos, b);
}
pc(h('div', { class: 'chip frs', style: 'left:60px;top:126px;font-size:36px;background:#C8102E;color:#fbf3e3' }, Z, 'JULIANA SOLO MIRA LOS EXTREMOS'), tJu, tAns - .3);
pc(strip(Z, '300 → 500: «¡subió!»', 540, 838, 48, 'gold'), t300, tEm - .2);
pc(strip(Z, 'pero en el tramo de las fotos no subió ni un metro', 540, 838, 34, 'red'), tEm + .3, tAns - .3);
buildOutro({ t0: tOut, t3: SN(45).t0, t5: tw('sigue', SN(45).t0), tLink });
buildSubs(SENTS.map((x, i) => i === 46 ? Object.assign({}, x, { es: '' }) : x), EN, { from: 5 });
buildHeader('Funciones lineales: tablas y gráficas');
buildCover({
  bg0: '#FCDCD3', bg1: '#FFF0D6', tema1: 'Funciones lineales:', tema1Size: 88, tema2: 'tablas y gráficas', historieta: 'el globo de Emre',
  gancho1: 'Cuando la gráfica', gancho2: 'se queda plana', ganchoSize: 104, pregunta: 'RETO 2 · PREGUNTA 10', artY: 690, artH: 560, artView: '0 60 1010 660',
  art: svg => { const sc = makeScene(svg, { id: 'c' }); return t => sc({ m: 17 + Math.sin(t) * 2, burn: .15, emre: { mood: 1, handR: [30, -10] }, juli: { mood: 1, handR: [50, -60] }, bub: 1, bubT: '¡Nunca dejó de subir!', bubX: 300 }, t); },
});
document.fonts.ready.then(() => { refitAll(); window.READY = true; });
