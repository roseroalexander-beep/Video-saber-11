/* Video 04 · Reto 2 · Pregunta 4 · Aristas del invernadero (Sibaté)
   Paleta «Invernadero de fresas» · Isométrico 2.5D · respuesta A */
const VIDEO = {
  dur: 144.6,
  css: { '--ink': '#243B2F', '--inkrgb': '36,59,47', '--shadow': '36,59,47', '--cream': '#fbf3e3', '--data': '#3A7D44', '--hi': '#F4A261' },
};
SENTS[0].es = '12 tubos, no 6.';
SENTS[5].es = '2 × 3 + 2 × 2 + 2 × 2,5:';
SENTS[6].es = '6 + 4 + 5 = 15 metros de tubo.';
SENTS[9].es = 'no, cada medida se repite en 4 aristas: 4 × (3 + 2 + 2,5):';
SENTS[15].es = '3 × 2 × 2,5 = 15 metros.';
SENTS[17].es = 'no, el prisma tiene 6 caras y cada medida se multiplica por 6:';
SENTS[29].es = '4 × 3 = 12; 4 × 2 = 8; 4 × 2,5 = 10.';
SENTS[30].es = '12 + 8 + 10:';
const EN = ["12 tubes, not 6.", "In Sibaté, don Aurelio must buy the tubing today, before the dawn frost burns his strawberries; if he buys too little, the greenhouse stays half-built.",
  "Don Aurelio will build the frame of a strawberry greenhouse.", "He will put metal tubes on all the edges of a rectangular prism 3 meters long, 2 meters wide and 2.5 meters high.",
  "His helper, Yeferson, did the math like this:", "2 × 3 + 2 × 2 + 2 × 2.5:", "6 + 4 + 5 = 15 meters of tubing.", "Is the helper's calculation correct?", "A:",
  "no, each measure repeats on 4 edges: 4 × (3 + 2 + 2.5):", "30 meters.", "B:", "yes, because he added each of the 3 measures twice.", "C:", "no, because he had to multiply the 3 measures:",
  "3 × 2 × 2.5 = 15 meters.", "And D:", "no, the prism has 6 faces and each measure is multiplied by 6:", "45 meters.", "Pause and try it.", "Step 1:", "we count the edges.",
  "A rectangular prism has 12:", "4 on the bottom, 4 on top and 4 standing up.", "Step 2:", "we group them by measure.",
  "4 edges measure 3 meters, the length; 4 measure 2 meters, the width; and 4 measure 2.5, the height.", "Step 3:", "we add.", "4 × 3 = 12; 4 × 2 = 8; 4 × 2.5 = 10.", "12 + 8 + 10:",
  "30 meters of tubing.", "In the greenhouse:", "Yeferson's 15 meters are barely enough for the floor rectangle and 2 posts.",
  "The roof and the walls would have no frame, and the plastic would have nothing to rest on.", "Yeferson counted 2 edges of each measure, the front ones, and forgot the 2 at the back.",
  "The answer is A:", "30 meters.", "B accepts Yeferson's mistake.", "C multiplies the measures:", "that gives the volume, 15 cubic meters, not meters of tubing.",
  "And D confuses faces with edges:", "the prism has 6 faces, but 12 edges.", "What topic do you want to see solved?", "Write it in the comments.",
  "Save the playlist for your reviews, and follow AlexRMate.", "Follow the link to get Saber 11 math study material."];
const INK = '#243B2F', FRESA = '#D62839', HOJA = '#3A7D44', METAL = '#5C7A99', GOLD = '#e8ad2e', RED = '#c94336', CREAM = '#fbf3e3';
const GC = { L: FRESA, W: METAL, H: HOJA }, GLEN = { L: 3, W: 2, H: 2.5 };
const tw = (p, after = 0) => { const w = WORDS.find(w => w[0].startsWith(p) && w[1] >= after - .05); return w ? w[1] : after; };
const SN = i => SENTS[i];
const tP0 = SN(19).t0, tP1 = SN(19).t1 + .3;
const tP1s = SN(20).t0, t12 = SN(22).t0, tAb = tw('abajo', SN(23).t0), tArr = tw('arriba', SN(23).t0), tPar = tw('paradas', SN(23).t0), tP2 = SN(24).t0,
  tLar = tw('largo', SN(26).t0), tAnc = tw('ancho', SN(26).t0), tAlt = tw('alto', SN(26).t0), tP3 = SN(27).t0, tS1 = SN(29).t0, tS2 = tw('cuatro', tS1 + 1.2), tS3 = tw('cuatro', tS2 + .6), t30 = SN(31).t0,
  tInt = SN(32).t0, tTecho = SN(34).t0, tYef = SN(35).t0, tAtras = tw('atras', tYef), tAns = SN(36).t0, tB = SN(38).t0, tC = SN(39).t0, tD = SN(41).t0, tOut = SN(43).t0, tLink = SN(46).t0;
const mtime = t => (t >= tP0 && t < tP1) ? tP0 : t;

/* prisma isométrico: aristas */
const EDGES = [];
for (const y of [0, 2]) for (const z of [0, 2.5]) EDGES.push({ g: 'L', a: [0, y, z], b: [3, y, z], front: y === 2, pos: z ? 'top' : 'bot' });
for (const x of [0, 3]) for (const z of [0, 2.5]) EDGES.push({ g: 'W', a: [x, 0, z], b: [x, 2, z], front: x === 3, pos: z ? 'top' : 'bot' });
for (const x of [0, 3]) for (const y of [0, 2]) EDGES.push({ g: 'H', a: [x, y, 0], b: [x, y, 2.5], front: x === 3, pos: 'ver' });
EDGES.forEach(e => e.hidden = [e.a, e.b].some(p => p[0] === 0 && p[1] === 0 && p[2] === 0) && !(e.a[2] || e.b[2]) || (e.g === 'H' && e.a[0] === 0 && e.a[1] === 0));
const ORDER = [...EDGES.filter(e => e.pos === 'bot'), ...EDGES.filter(e => e.pos === 'top'), ...EDGES.filter(e => e.pos === 'ver')];
ORDER.forEach((e, i) => e.k = i);
function makePrism(parent, ox, oy, sc, w = 8) {
  const IP = p => [ox + (p[0] - p[1]) * .866 * sc, oy + (p[0] + p[1]) * .5 * sc - p[2] * sc];
  const g = s('g', {}, parent);
  const faces = s('g', {}, g);
  const face = pts => s('path', { d: 'M' + pts.map(p => IP(p).join(' ')).join(' L') + ' Z', fill: 'rgba(220,240,232,.55)', stroke: 'none' }, faces);
  const F = [face([[0, 2, 0], [3, 2, 0], [3, 2, 2.5], [0, 2, 2.5]]), face([[3, 0, 0], [3, 2, 0], [3, 2, 2.5], [3, 0, 2.5]]), face([[0, 0, 2.5], [3, 0, 2.5], [3, 2, 2.5], [0, 2, 2.5]])];
  const ln = EDGES.map(e => { const [x1, y1] = IP(e.a), [x2, y2] = IP(e.b); const l = s('line', { x1, y1, x2, y2, stroke: '#9fb0a8', 'stroke-width': w, 'stroke-linecap': 'round' }, g); return l; });
  const badges = EDGES.map(e => { const [x1, y1] = IP(e.a), [x2, y2] = IP(e.b); const b = s('g', { opacity: 0 }, g); s('circle', { cx: (x1 + x2) / 2, cy: (y1 + y2) / 2, r: w * 2.4, fill: INK }, b); const tx = s('text', { x: (x1 + x2) / 2, y: (y1 + y2) / 2 + w * .9, 'text-anchor': 'middle', 'font-size': w * 2.6, 'font-weight': 700, fill: CREAM, 'font-family': 'Poppins' }, b, ''); b._t = tx; return b; });
  return { g, IP, F, ln, badges,
    set(t, st) {   // st(e) -> {vis, col, dash, badge}
      EDGES.forEach((e, i) => { const r = st(e) || {}; const l = ln[i]; l.setAttribute('opacity', r.vis ?? 1); l.setAttribute('stroke', r.col || '#9fb0a8'); l.setAttribute('stroke-dasharray', r.dash ? `${w * 1.5} ${w * 1.4}` : 'none'); l.setAttribute('stroke-width', r.wid || w);
        badges[i].setAttribute('opacity', r.badge ? 1 : 0); if (r.badge) badges[i]._t.textContent = r.badge; });
    } };
}
/* estado de aristas por tiempo (compartido arriba y abajo) */
function edgeState(t, e, mode) {
  const kin = e.pos === 'bot' ? tAb : e.pos === 'top' ? tArr : tPar;
  const idx = ORDER.indexOf(e) % 4;
  if (mode === 'count') { const ti = kin + idx * .22; const on = t >= ti; return { col: on ? INK : '#c4d2cb', badge: on ? String(ORDER.indexOf(e) + 1) : '', dash: e.hidden && !on, wid: on ? undefined : undefined }; }
  if (mode === 'group') { const tg = { L: tLar, W: tAnc, H: tAlt }[e.g]; const on = t >= tg - .3; return { col: on ? GC[e.g] : INK, badge: on ? String(GLEN[e.g]).replace('.', ',') : '', dash: false }; }
  if (mode === 'sum') return { col: GC[e.g] };
  if (mode === 'yef') { const back = !e.front; return { col: back && t > tAtras - .2 ? RED : GC[e.g], dash: back && t > tAtras - .2, badge: e.front ? '✓' : (t > tAtras - .2 ? '✗' : '') }; }
  if (mode === 'ghost') return { col: '#9fb0a8', dash: true };
  return {};
}

/* ======================= ESCENA ======================= */
function makeScene(svg, opt = {}) {
  const defs = s('defs', {}, svg);
  const gr = s('linearGradient', { id: 'sk' + opt.id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); const s1 = s('stop', { offset: 0 }, gr), s2 = s('stop', { offset: 1 }, gr);
  const cam = s('g', {}, svg);
  s('rect', { x: -400, y: -300, width: 1810, height: 1100, fill: `url(#sk${opt.id})` }, cam);
  const sun = s('circle', { r: 44, fill: '#ffd27a' }, cam);
  const hills = [['#b9d8b5', 300, 60, 3], ['#9cc59a', 340, 40, 8]].map(([c, b, a, sd]) => { const r2 = rng(sd); let d = `M-300 ${b + 200} L-300 ${b}`; for (let x = -300; x <= 1310; x += 80) d += ` Q${x + 40} ${b - a * r2()} ${x + 80} ${b - a * .3 * r2()}`; d += ` L1310 ${b + 200} Z`; return s('path', { d, fill: c }, cam); });
  s('rect', { x: -400, y: 360, width: 1810, height: 600, fill: '#c9e2b8' }, cam);
  // surcos de fresas
  const rows = s('g', {}, cam); for (let r = 0; r < 5; r++) { const y = 420 + r * 62; s('path', { d: `M-50 ${y} Q500 ${y - 14} 1060 ${y}`, stroke: '#5f9a55', 'stroke-width': 26, fill: 'none', 'stroke-linecap': 'round' }, rows); for (let k = 0; k < 16; k++) s('circle', { cx: 20 + k * 66 + (r % 2) * 30, cy: y - 6, r: 6, fill: FRESA }, rows); }
  const frost = s('g', {}, cam); const R = rng(4); for (let i = 0; i < 120; i++) s('circle', { cx: R() * 1010, cy: 380 + R() * 340, r: 1.2 + R() * 2.4, fill: '#ffffff' }, frost);
  const breath = s('g', {}, cam);
  // invernadero (prisma)
  const pr = makePrism(cam, 430, 470, 82, 9);
  // pila de tubos
  const pile = s('g', { style: 'filter:drop-shadow(4px 6px 3px rgba(36,59,47,.3))' }, cam); const tubes = [];
  for (let k = 0; k < 10; k++) tubes.push(s('rect', { x: 690 + (k % 5) * 6, y: 610 - k * 9, width: 250, height: 9, rx: 4, fill: '#9fb0c4', stroke: METAL, 'stroke-width': 2 }, pile));
  const pileT = s('text', { x: 815, y: 680, 'text-anchor': 'middle', 'font-size': 36, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, pile, '');
  // cotas
  const dims = s('g', {}, cam); const dimT = [];
  const IP = pr.IP; const dl = (a, b, txt, dx, dy, col) => { const [x1, y1] = IP(a), [x2, y2] = IP(b); const g = s('g', { opacity: 0 }, dims); s('text', { x: (x1 + x2) / 2 + dx, y: (y1 + y2) / 2 + dy, 'text-anchor': 'middle', 'font-size': 34, 'font-weight': 700, fill: col, 'font-family': 'Poppins', stroke: '#fff', 'stroke-width': 6, 'paint-order': 'stroke' }, g, txt); dimT.push(g); };
  dl([0, 2, 0], [3, 2, 0], '3 m', -20, 44, FRESA); dl([3, 0, 0], [3, 2, 0], '2 m', 46, 34, METAL); dl([3, 2, 0], [3, 2, 2.5], '2,5 m', 70, 0, HOJA);
  // personajes
  const aur = makePerson(cam, { skin: '#c99272', skinD: '#ad7a5c', hair: '#8b8178', coat: '#8a5a3c', coatD: '#6f4630', pants: '#3d405b', hat: '#5b4636', hatB: '#5b4636', scarf: FRESA, beard: false, seed: 1.2 });
  const yef = makePerson(cam, { skin: '#d4a07a', skinD: '#b8845f', hair: '#1c1412', coat: '#e9c46a', coatD: '#c9a64a', pants: '#2b4057', seed: 3.7, hairD: 'M-25 -38 Q-20 -64 6 -62 Q28 -58 25 -40 Q12 -48 -2 -46 Q-16 -44 -25 -32 Z' });
  const paper = s('g', { style: 'filter:drop-shadow(6px 9px 5px rgba(36,59,47,.28))' }, cam);
  s('rect', { x: -160, y: -70, width: 320, height: 140, rx: 10, fill: '#fffdf7', stroke: INK, 'stroke-width': 3 }, paper);
  const pT1 = s('text', { x: 0, y: -20, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, paper, '');
  const pT2 = s('text', { x: 0, y: 30, 'text-anchor': 'middle', 'font-size': 36, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, paper, '');
  const qm = s('text', { 'font-size': 64, 'font-weight': 700, fill: RED, 'font-family': 'Poppins' }, cam, '?');
  const plast = s('g', {}, cam);
  return function upd(S, t) {
    const cold = S.cold ?? 1;
    s1.setAttribute('stop-color', mixc('#d7e6f2', '#cfe8f5', 1 - cold)); s2.setAttribute('stop-color', mixc('#fbe0cf', '#fff3df', 1 - cold));
    sun.setAttribute('cx', 860); sun.setAttribute('cy', 220 - (1 - cold) * 90); sun.setAttribute('r', 44 + 3 * Math.sin(t * 2));
    frost.setAttribute('opacity', cold * (.7 + .3 * Math.sin(t * 3)));
    pr.F.forEach(f => f.setAttribute('opacity', S.plastic || 0));
    pr.set(t, e => S.edge ? S.edge(e) : edgeState(t, e, 'ghost'));
    dimT.forEach((d, i) => d.setAttribute('opacity', S.dims ? S.dims[i] : 0));
    const n = S.tubes ?? 5; tubes.forEach((tb, k) => tb.setAttribute('opacity', k < n ? 1 : 0)); pileT.textContent = S.pileT || ''; pileT.setAttribute('fill', S.pileC || INK); pile.setAttribute('opacity', S.pile ?? 1);
    const A = S.aur || {}, Y = S.yef || {};
    aur(Object.assign({ x: 170, y: 640, sc: 1.2 }, A), t); yef(Object.assign({ x: 1200, y: 650, sc: 1.15 }, Y), t); yef.g.setAttribute('opacity', Y.hide ? 0 : 1);
    paper.setAttribute('opacity', S.paper || 0); if (S.paper) { T(paper, `translate(${S.pX ?? 820} ${S.pY ?? 140}) rotate(-3) scale(${.6 + .4 * S.paper})`); pT1.textContent = S.p1 || ''; pT2.textContent = S.p2 || ''; pT2.setAttribute('fill', S.p2c || INK); }
    qm.setAttribute('opacity', S.qm || 0); if (S.qm) { qm.setAttribute('x', S.qmX || 200); qm.setAttribute('y', (S.qmY || 380) - 10 * Math.abs(Math.sin(t * 6))); }
    const z = S.zoom || 1; T(cam, `translate(505 360) scale(${z}) translate(${-(S.zx ?? 505)} ${-(S.zy ?? 360)}) translate(${jit(t, 4, 1.2)} 0)`);
  };
}
function hex2(c) { return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); }
function mixc(a, b, p) { const A = hex2(a), B = hex2(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], p)).toString(16).padStart(2, '0')).join(''); }

/* ======================= ARMADO ======================= */
boot(VIDEO);
const BG = h('div', { id: 'bg', style: 'background:linear-gradient(180deg,#E2F5E9 0%,#FFF8EE 60%,#E2F5E9 100%)' }, ST);
const bgs = s('svg', { width: 1080, height: 1920, style: 'position:absolute;left:0;top:0' }); BG.appendChild(bgs);
const leaves = []; const RB = rng(21); for (let i = 0; i < 9; i++) { const g = s('g', { opacity: .35 }, bgs); s('path', { d: 'M0 0 Q30 -30 60 0 Q30 30 0 0 Z', fill: HOJA }, g); s('circle', { cx: 70, cy: 10, r: 12, fill: FRESA }, g); leaves.push([g, RB() * 1080, 820 + RB() * 140, RB() * 6]); }
CUSTOM.push(t => leaves.forEach(([g, x, y, p]) => T(g, `translate(${x} ${y + Math.sin(t + p) * 8}) rotate(${Math.sin(t * .8 + p) * 10})`)));
h('div', { id: 'lija' }, ST);
const TOP = h('div', { class: 'abs', style: 'left:0;top:0;width:1080px;height:960px;z-index:12' }, ST);
const MW = h('div', { id: 'movieW' }, ST);
const MV = s('svg', { id: 'movie', width: 1010, height: 720, viewBox: '0 0 1010 720' }); MW.appendChild(MV);
const scene = makeScene(MV, { id: 'm' });

const yefW = walker([[SN(4).t0 - .4, SN(4).t0 + 1.6, 1150, 860]], 1150);
CUSTOM.push(t0 => {
  const t = mtime(t0), S = {};
  S.cold = 1 - clamp((t - tP1s) / 30);
  S.aur = { x: 150, face: 1, mood: -1, handR: [30, 14], handL: [26, 20] };
  if (t < 11) { S.aur.handR = [14 + Math.sin(t * 40) * 2, 30]; S.aur.handL = [28, 26]; }
  S.dims = [0, 0, 0];
  if (t > SN(3).t0) S.dims = [clamp((t - tw('largo', SN(3).t0)) / .3), clamp((t - tw('ancho', SN(3).t0)) / .3), clamp((t - tw('alto', SN(3).t0)) / .3)];
  if (t > tP1s) S.dims = [0, 0, 0];
  if (t > SN(2).t0 && t < tP1s) S.edge = e => ({ col: METAL, dash: true });
  S.tubes = 5; S.pileT = '';
  if (t > SN(4).t0 && t < tP1s) S.pileT = t > SN(6).t0 ? '15 m' : '';
  const yw = yefW(t); S.yef = { x: yw.x, d: yw.d, moving: yw.moving, face: -1, hide: t < SN(4).t0 - .5, mood: 1 };
  if (t > SN(5).t0 && t < SN(7).t0) { S.paper = clamp((t - SN(5).t0) / .4); S.p1 = 'Cuenta de Yeferson'; S.p2 = '2×3 + 2×2 + 2×2,5'; S.yef.handR = [40, -30]; }
  if (t > SN(6).t0 && t < SN(7).t0 + 1) { S.p2 = '= 15 m de tubo'; }
  if (t > SN(7).t0 && t < tP0 + 1) { S.qm = 1; S.qmX = 190; S.qmY = 380; S.aur.mood = -1; S.aur.handR = [20, -40]; S.yef.mood = 0; }
  if (t > tP1s && t < tP2) S.edge = e => edgeState(t, e, 'count');
  if (t > tP2 && t < tP3) S.edge = e => edgeState(t, e, 'group');
  if (t > tP3 && t < tInt) { S.edge = e => edgeState(t, e, 'sum'); const p = clamp((t - tS1) / (t30 - tS1)); S.tubes = Math.round(5 + 5 * p); S.pileT = t > t30 ? '30 m ✔' : Math.round(15 + 15 * p) + ' m'; S.pileC = t > t30 ? '#1f7a4d' : INK; S.aur.mood = 1; S.zoom = 1; }
  // interpretación: con 15 m solo piso + 2 postes
  if (t > tInt && t < tYef) { const built = e => e.pos === 'bot' || (e.g === 'H' && e.front); S.edge = e => built(e) ? { col: METAL } : { col: RED, dash: true, vis: t > tTecho ? .9 : .5 }; S.tubes = 5; S.pileT = '15 m'; S.pileC = RED; S.aur.mood = 2; S.plastic = 0; }
  if (t > tYef && t < tAns) { S.edge = e => edgeState(t, e, 'yef'); S.yef.mood = -1; S.tubes = 5; S.pileT = '15 m'; }
  if (t > tAns) { S.edge = e => ({ col: GC[e.g] }); S.plastic = clamp((t - tAns - 1) / .8); S.tubes = 10; S.pileT = '30 m ✔'; S.pileC = '#1f7a4d'; S.aur.mood = 1; S.yef.mood = t > tB && t < tC ? -1 : 1; S.cold = 0; }
  if (t > tOut) { S.aur.handR = [30, -90 + 10 * Math.sin(t * 7)]; S.yef.handR = [30, -90 + 10 * Math.sin(t * 7 + 1)]; S.yef.face = -1; }
  if (t > tP1s && t < tOut) { S.yef.x = 860; S.yef.hide = false; S.yef.d = 0; S.yef.moving = false; }
  scene(S, t);
});

/* ======================= ARRIBA ======================= */
const Z = TOP;
{ const b = SN(2).t0 - .2;
  pc(strip(Z, 'Sibaté · madrugada con helada ❄', 540, 170, 50, 'teal'), 5, b);
  pc(strip(Z, 'comprar el tubo HOY', 540, 290, 96, '', { style: `color:${FRESA}` }), tw('comprar', 2.4), b);
  pc(strip(Z, 'antes de que la helada queme las fresas', 540, 470, 44, 'ink'), tw('helada', 2.4), b);
  pc(strip(Z, 'si compra de menos → invernadero a medias', 540, 600, 44, 'red'), tw('menos', 2.4), b);
}
{ const b = SN(4).t0 - .25;
  pc(strip(Z, 'Invernadero = prisma rectangular', 540, 170, 58, 'teal'), SN(2).t0 + .4, b);
  pc(strip(Z, 'tubos en TODAS las aristas', 540, 290, 70, 'gold'), tw('aristas', SN(3).t0), b);
  pc(strip(Z, `largo <span style="color:${FRESA}">3 m</span>`, 540, 430, 72, ''), tw('largo', SN(3).t0), b);
  pc(strip(Z, `ancho <span style="color:${METAL}">2 m</span>`, 540, 560, 72, ''), tw('ancho', SN(3).t0), b);
  pc(strip(Z, `alto <span style="color:${HOJA}">2,5 m</span>`, 540, 690, 72, ''), tw('alto', SN(3).t0), b);
}
{ const b = SN(7).t0 - .2;
  pc(strip(Z, 'Cuenta de Yeferson:', 540, 200, 62, 'teal'), SN(4).t0, b);
  pc(strip(Z, '2 × 3 + 2 × 2 + 2 × 2,5', 540, 340, 84, ''), SN(5).t0, b);
  pc(strip(Z, '= 6 + 4 + 5 = 15 m', 540, 500, 96, ''), SN(6).t0, b);
  pc(strip(Z, '¿correcto?', 540, 680, 64, 'red'), SN(7).t0 - .5, b);
}
// opciones
const OPT = [['A', 'No: 4 × (3 + 2 + 2,5) = 30 m'], ['B', 'Sí: sumó 2 veces cada medida'], ['C', 'No: 3 × 2 × 2,5 = 15 m'], ['D', 'No: 6 caras → 45 m']];
const oH = (L, v) => `<span style="display:inline-block;width:1.2em;height:1.2em;line-height:1.2em;border-radius:50%;background:#243B2F;color:#fbf3e3;text-align:center;margin-right:.35em;font-size:.85em">${L}</span>${v}`;
pc(strip(Z, '¿Es correcto el cálculo?', 540, 150, 56, 'teal'), SN(7).t0, tP0 - .1);
const tOptIn = [SN(8).t0, SN(11).t0, SN(13).t0, SN(16).t0];
OPT.forEach(([L, v], i) => pc(strip(Z, oH(L, v), 540, 270 + i * 150, 54, ''), tOptIn[i], tP0 - .1));
OPT.forEach(([L, v], i) => {
  const w = strip(Z, oH(L, v), 540, 170 + i * 118, 48, '');
  const tj = { A: tAns, B: tB, C: tC, D: tD }[L];
  pc(w, tAns - .1 + i * .08, tOut - .3, { extra: t => { const k = clamp((t - tj) / .35); if (L === 'A') { w._e.style.background = k > 0 ? GOLD : CREAM; return ` scale(${1 + .06 * k})`; } w._e.style.background = k > .5 ? '#f6c9c2' : CREAM; const f = clamp((t - tj - 2.3) / .5); w._e.style.opacity = 1 - .45 * f; return ` scale(${1 - .08 * f})`; } });
});
{ const b = tOut - .3;
  pc(strip(Z, 'B: acepta el error de Yeferson', 540, 680, 50, 'red'), tB + .2, tC - .2);
  pc(strip(Z, 'C: 3 × 2 × 2,5 = 15 m³ → es VOLUMEN', 540, 680, 46, 'red'), tw('volumen', tC), tD - .2);
  pc(strip(Z, 'D: 6 caras, pero 12 aristas', 540, 680, 54, 'red'), tw('caras', tD), b);
}
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);
// prisma grande arriba (pasos 1–3 y error)
const PS = s('svg', { width: 1080, height: 800, style: 'position:absolute;left:0;top:120px;overflow:visible' }); Z.appendChild(PS);
const PG = s('g', { style: 'filter:drop-shadow(6px 9px 5px rgba(36,59,47,.25))' }, PS);
const prT = makePrism(PG, 430, 520, 118, 11);
const pWin = [[tP1s, tInt - .2], [tYef - .1, tAns - .2]];
win(PS, pWin, .3);
CUSTOM.push(t0 => { const t = t0; let mode = 'count'; if (t > tP2) mode = 'group'; if (t > tP3) mode = 'sum'; if (t > tYef) mode = 'yef'; prT.set(t, e => edgeState(t, e, mode)); prT.F.forEach(f => f.setAttribute('opacity', .5));
  const sc = t > tP3 && t < tInt ? .78 : 1; T(PG, `translate(${t > tP3 && t < tInt ? -40 : 0} ${t > tP3 && t < tInt ? -60 : 0}) translate(430 400) scale(${sc}) translate(-430 -400)`); });
ORDER.forEach((e, i) => { const tt = (e.pos === 'bot' ? tAb : e.pos === 'top' ? tArr : tPar) + (i % 4) * .22; sfx('tick', tt, .8); });
{ const a = tP1s, b = tP2 - .2;
  pc(h('div', { class: 'chip frs', style: 'left:60px;top:150px;font-size:42px;background:#3A7D44;color:#fbf3e3' }, Z, 'PASO 1 · CONTAR ARISTAS'), a, b);
  const big = strip(Z, '<span id="c12">0</span> aristas', 850, 300, 74, 'gold'); pc(big, t12, b);
  CUSTOM.push(t => { let n = 0; ORDER.forEach((e, i) => { const tt = (e.pos === 'bot' ? tAb : e.pos === 'top' ? tArr : tPar) + (i % 4) * .22; if (t >= tt) n++; }); big.querySelector('#c12').textContent = t < tAb ? '12' : n; });
  pc(strip(Z, '4 abajo', 870, 470, 50, ''), tAb, b); pc(strip(Z, '4 arriba', 870, 570, 50, ''), tArr, b); pc(strip(Z, '4 paradas', 870, 670, 50, ''), tPar, b);
}
{ const a = tP2, b = tP3 - .2;
  pc(h('div', { class: 'chip frs', style: 'left:60px;top:150px;font-size:42px;background:#243B2F;color:#fbf3e3' }, Z, 'PASO 2 · AGRUPAR'), a, b);
  pc(strip(Z, `4 × <span style="color:${FRESA}">3 m</span> largo`, 860, 420, 52, ''), tLar - .2, b);
  pc(strip(Z, `4 × <span style="color:${METAL}">2 m</span> ancho`, 860, 540, 52, ''), tAnc - .2, b);
  pc(strip(Z, `4 × <span style="color:${HOJA}">2,5 m</span> alto`, 860, 660, 52, ''), tAlt - .2, b);
}
{ const a = tP3, b = tInt - .25;
  pc(h('div', { class: 'chip frs', style: 'left:60px;top:150px;font-size:42px;background:#e8ad2e;color:#243B2F' }, Z, 'PASO 3 · SUMAR'), a, b);
  pc(strip(Z, `4 × 3 = <span style="color:${FRESA}">12</span>`, 860, 260, 62, ''), tS1, b);
  pc(strip(Z, `4 × 2 = <span style="color:${METAL}">8</span>`, 860, 380, 62, ''), tS2, b);
  pc(strip(Z, `4 × 2,5 = <span style="color:${HOJA}">10</span>`, 860, 500, 62, ''), tS3, b);
  pc(strip(Z, '12 + 8 + 10 = 30 m', 540, 690, 96, 'gold'), SN(30).t0, b); sfx('ding', t30, 1);
}
{ const a = tInt, b = tYef - .25;
  pc(strip(Z, 'Con los 15 m de Yeferson:', 540, 170, 58, 'teal'), tw('quince', a), b);
  pc(strip(Z, `piso: 2 × 3 + 2 × 2 = <span style="color:${METAL}">10 m</span>`, 540, 300, 58, ''), tw('rectangulo', a), b);
  pc(strip(Z, `2 postes: 2 × 2,5 = <span style="color:${HOJA}">5 m</span>`, 540, 430, 58, ''), tw('postes', a), b);
  pc(strip(Z, 'techo y paredes: SIN estructura', 540, 600, 58, 'red'), tTecho, b); sfx('err', tTecho, .6);
  pc(strip(Z, 'el plástico no tiene dónde apoyarse', 540, 740, 46, 'ink'), tw('plastico', tTecho), b);
}
{ const a = tYef, b = tAns - .25;
  pc(strip(Z, 'Yeferson contó 2 de cada medida', 540, 150, 54, 'teal'), a, b);
  pc(strip(Z, '✓ las del frente', 860, 560, 48, ''), tw('frente', a), b);
  pc(strip(Z, '✗ olvidó las de atrás', 860, 680, 48, 'red'), tAtras, b); sfx('err', tAtras, .6);
}
buildOutro({ t0: tOut, t3: SN(45).t0, t5: tw('sigue', SN(45).t0), tLink });
buildSubs(SENTS.map((x, i) => i === 46 ? Object.assign({}, x, { es: '' }) : x), EN, { from: 5 });
buildHeader('Volumen y capacidad de sólidos');
buildCover({
  bg0: '#E2F5E9', bg1: '#FFF8EE', tema1: 'Volumen y capacidad', tema1Size: 80, tema2: 'de sólidos', historieta: 'el invernadero de don Aurelio',
  gancho1: 'Doce tubos,', gancho2: 'no seis', pregunta: 'RETO 2 · PREGUNTA 4', artY: 690, artH: 560, artView: '0 60 1010 660',
  art: svg => { const sc = makeScene(svg, { id: 'c' }); return t => sc({ cold: 1, edge: e => ({ col: METAL, dash: true }), dims: [1, 1, 1], aur: { x: 150, mood: -1, handR: [14 + Math.sin(t * 40) * 2, 30], handL: [28, 26] }, yef: { hide: true }, tubes: 5, pileT: '¿15 m?', pileC: RED }, t); },
});
document.fonts.ready.then(() => { window.READY = true; });
