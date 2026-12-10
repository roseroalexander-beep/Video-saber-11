/* Video 09 · Reto 2 · Pregunta 9 · Retraso promedio de aerolíneas (El Dorado)
   Paleta «Salidas en El Dorado» · Papel recortado · respuesta B */
const VIDEO = {
  dur: 143.0,
  css: { '--ink': '#14213D', '--inkrgb': '20,33,61', '--shadow': '20,33,61', '--cream': '#fbf3e3', '--data': '#3D5A80', '--hi': '#FCA311' },
};
const SO = { 20: 'Sol tiene 55 ÷ 2 = 27,5 minutos, el mayor de las 4.', 22: 'no, porque la de menor promedio es Pacífico, ya que tuvo un vuelo sin retraso.',
  31: 'Andina, 60 ÷ 3:', 33: 'Pacífico, 60 ÷ 4:', 35: 'Cóndor, 60 ÷ 5:', 37: 'Sol, 55 ÷ 2:' };
for (const k in SO) SENTS[k].es = SO[k];
const EN = ["Smallest total is not smallest average.", "El Dorado Airport, in Bogotá:", "journalist Fabián has 5 minutes to publish which airline is most punctual to Lima, and his headline already has a mistake.",
  "The table shows the minutes of delay of each flight of 4 airlines on the Bogotá–Lima route during one week.", "Andina:", "10, 30 and 20.", "Pacífico:", "0, 45, 5 and 10.", "Cóndor:", "12, 12, 12, 12 and 12.",
  "And Sol:", "5 and 50.", "Not all of them flew the same number of flights.", "Fabián stated:", "Sol had the smallest average delay, because its total delay, 55 minutes, was the smallest of the 4.",
  "Is his statement correct?", "A:", "yes, because the airline with the smallest total also has the smallest average.", "B:", "no, because the average is found by dividing by the number of flights:",
  "Sol has 55 ÷ 2 = 27.5 minutes, the largest of the 4.", "C:", "no, because the one with the smallest average is Pacífico, since it had a flight with no delay.", "And D:", "yes, because Sol made the fewest flights.",
  "Pause and try it.", "Step 1:", "the totals.", "Andina, 60 minutes; Pacífico, 60; Cóndor, 60; Sol, 55.", "Step 2:", "each total divided by its number of flights.", "Andina, 60 ÷ 3:", "20.",
  "Pacífico, 60 ÷ 4:", "15.", "Cóndor, 60 ÷ 5:", "12.", "Sol, 55 ÷ 2:", "27.5.", "Step 3:", "we compare.", "The smallest average is Cóndor's, with 12 minutes; the largest, Sol's.", "In the waiting room:",
  "with Sol, each passenger waits on average more than 27 minutes; with Cóndor, 12.", "Lina, the editor, stops the publication:", "Sol has the smallest total only because it flew twice.",
  "With fewer flights, fewer delays add up, even if each one is long.", "The answer is B.", "A is Fabián's headline:", "it confuses the total with the average.",
  "C is swayed by the zero-minute flight, but Pacífico averages 15, more than Cóndor.", "And D treats flying less as a virtue, exactly what's misleading.", "What topic do you want to see solved?",
  "Write it in the comments.", "Save the playlist for your reviews, and follow AlexRMate.", "Follow the link to get Saber 11 math study material."];
const INK = '#14213D', AMB = '#FCA311', VER = '#52B788', GOLD = '#e8ad2e', RED = '#c94336', CREAM = '#fbf3e3', OK = '#1f7a4d';
const tw = (p, after = 0) => { const w = WORDS.find(w => w[0].startsWith(p) && w[1] >= after - .05); return w ? w[1] : after; };
const SN = i => SENTS[i];
const AL = [{ n: 'Andina', c: '#2A9D8F', v: [10, 30, 20] }, { n: 'Pacífico', c: '#3D5A80', v: [0, 45, 5, 10] }, { n: 'Cóndor', c: '#52B788', v: [12, 12, 12, 12, 12] }, { n: 'Sol', c: '#F4A261', v: [5, 50] }];
AL.forEach(a => { a.tot = a.v.reduce((x, y) => x + y, 0); a.avg = a.tot / a.v.length; });
const fmt = v => String(v).replace('.', ',');
// tiempos de cada vuelo dicho
const seq = (ws, a) => { const r = []; for (const w of ws) { const tt = tw(w, a); r.push(tt); a = tt + .08; } return r; };
const tV = [seq(['diez', 'treinta', 'veinte'], SN(5).t0), (() => { const c = tw('cero', SN(7).t0), q = tw('cuarenta', c), f = tw('cinco', q + .5), d = tw('diez', f); return [c, q, f, d]; })(), seq(['doce', 'doce', 'doce', 'doce', 'doce'], SN(9).t0), seq(['cinco', 'cincuenta'], SN(11).t0)];
const tAL = [SN(4).t0, SN(6).t0, SN(8).t0, SN(10).t0];
const tP0 = SN(25).t0, tP1 = SN(25).t1 + .3;
const tFab = SN(13).t0, t55 = tw('cincuenta', SN(14).t0), tP1s = SN(26).t0, tTot = seq(['sesenta', 'sesenta', 'sesenta', 'cincuenta'], SN(28).t0), tP2 = SN(29).t0, tAvg = [SN(32).t0, SN(34).t0, SN(36).t0, SN(38).t0], tDivs = [SN(31).t0, SN(33).t0, SN(35).t0, SN(37).t0],
  tP3 = SN(39).t0, tMin = tw('condor', SN(41).t0), tMax = tw('sol', SN(41).t0 + 2), tInt = SN(42).t0, tLina = SN(44).t0, tDos = SN(45).t0, tCon = SN(46).t0, tAns = SN(47).t0, tA = SN(48).t0, tC = SN(50).t0, tD = SN(51).t0, tOut = SN(52).t0, tLink = SN(55).t0;
const mtime = t => (t >= tP0 && t < tP1) ? tP0 : t;

/* ======================= ESCENA ======================= */
function makeScene(svg, opt = {}) {
  const cam = s('g', {}, svg);
  s('rect', { x: -400, y: -300, width: 1810, height: 1100, fill: '#e9eef4' }, cam);
  // ventanal con pista y llovizna
  const win = s('g', {}, cam); const cp = s('clipPath', { id: 'wc' + opt.id }, svg); s('rect', { x: 20, y: 40, width: 560, height: 300 }, cp);
  const wv = s('g', { 'clip-path': `url(#wc${opt.id})` }, win);
  s('rect', { x: 20, y: 40, width: 560, height: 300, fill: '#cfdbe6' }, wv); s('path', { d: 'M20 230 L580 210 L580 340 L20 340 Z', fill: '#9aa8b4' }, wv);
  s('path', { d: 'M20 200 Q160 170 300 196 T580 186 L580 214 L20 230 Z', fill: '#8fae8a' }, wv);
  for (let k = 0; k < 6; k++) s('rect', { x: 40 + k * 100, y: 276 - k * 4, width: 50, height: 6, fill: '#ffffff' }, wv);
  const planes = AL.map((a, k) => { const g = s('g', {}, wv); s('path', { d: 'M-50 0 L50 -4 Q66 0 50 4 Z', fill: '#ffffff', stroke: '#9aa8b4', 'stroke-width': 1.5 }, g); s('path', { d: 'M-4 -2 L-22 -26 L-10 -26 L12 -2 Z M-4 2 L-22 26 L-10 26 L12 2 Z', fill: '#ffffff', stroke: '#9aa8b4', 'stroke-width': 1.5 }, g); s('path', { d: 'M-50 0 L-58 -16 L-46 -16 L-40 -2 Z', fill: a.c }, g); return g; });
  const rain = s('g', { stroke: '#ffffff', 'stroke-width': 2, opacity: .6 }, wv); const rl = []; for (let k = 0; k < 40; k++) rl.push(s('line', {}, rain));
  s('rect', { x: 20, y: 40, width: 560, height: 300, fill: 'none', stroke: '#5c6b7a', 'stroke-width': 10 }, win); [160, 300, 440].forEach(x => s('line', { x1: x, x2: x, y1: 40, y2: 340, stroke: '#5c6b7a', 'stroke-width': 6 }, win));
  // tablero de salidas
  const brd = s('g', { style: 'filter:drop-shadow(6px 9px 6px rgba(20,33,61,.3))' }, cam);
  s('rect', { x: 600, y: 30, width: 390, height: 330, rx: 12, fill: INK }, brd);
  s('text', { x: 795, y: 72, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 700, fill: AMB, 'font-family': 'Poppins' }, brd, 'SALIDAS · LIMA');
  const bTit = s('text', { x: 965, y: 110, 'text-anchor': 'end', 'font-size': 20, 'font-weight': 700, fill: '#9fb3c8', 'font-family': 'Poppins' }, brd, '');
  const rows = AL.map((a, k) => { const y = 150 + k * 52; s('rect', { x: 616, y: y - 30, width: 12, height: 36, fill: a.c }, brd); s('text', { x: 640, y, 'font-size': 28, 'font-weight': 700, fill: '#fbf3e3', 'font-family': 'Poppins' }, brd, a.n); const v = s('text', { x: 970, y, 'text-anchor': 'end', 'font-size': 28, 'font-weight': 700, fill: AMB, 'font-family': 'Poppins' }, brd, ''); return v; });
  const brdNote = s('text', { x: 795, y: 350, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700, fill: '#9fb3c8', 'font-family': 'Poppins' }, brd, '');
  // piso y sillas
  s('rect', { x: -400, y: 380, width: 1810, height: 600, fill: '#d3dbe4' }, cam);
  for (let k = 0; k < 12; k++) s('line', { x1: -50 + k * 100, x2: -120 + k * 100, y1: 380, y2: 720, stroke: '#c5ced8', 'stroke-width': 3 }, cam);
  const chairs = s('g', {}, cam); for (let k = 0; k < 6; k++) { s('rect', { x: 560 + k * 74, y: 560, width: 64, height: 18, rx: 6, fill: '#3D5A80' }, chairs); s('rect', { x: 566 + k * 74, y: 520, width: 52, height: 42, rx: 6, fill: '#3D5A80' }, chairs); s('rect', { x: 588 + k * 74, y: 578, width: 6, height: 40, fill: '#7b8794' }, chairs); }
  // pasajeros esperando (relojes)
  const pass = []; for (let k = 0; k < 4; k++) { const g = s('g', {}, cam); s('circle', { cx: 0, cy: -60, r: 16, fill: ['#e8b996', '#c98d64', '#8d5a3b', '#d6a27c'][k] }, g); s('rect', { x: -18, y: -44, width: 36, height: 48, rx: 10, fill: ['#e07a5f', '#81b29a', '#f2cc8f', '#3d5a80'][k] }, g); const ck = s('g', {}, g); s('circle', { cx: 0, cy: -104, r: 18, fill: '#fffdf7', stroke: INK, 'stroke-width': 2 }, ck); const hd = s('line', { x1: 0, y1: -104, x2: 0, y2: -116, stroke: RED, 'stroke-width': 3, 'stroke-linecap': 'round' }, ck); g._hd = hd; g._ck = ck; pass.push(g); }
  const fab = makePerson(cam, { skin: '#d4a07a', skinD: '#b8845f', hair: '#2a1d18', coat: '#3D5A80', coatD: '#2f4864', pants: INK, glasses: true, seed: 1.4 });
  const lin = makePerson(cam, { skin: '#c98d64', skinD: '#ad7552', hair: '#141010', coat: RED, coatD: '#a8442f', pants: INK, pony: true, seed: 3.8 });
  const phone = s('g', {}, fab.held); s('rect', { x: -2, y: -34, width: 28, height: 46, rx: 5, fill: INK }, phone); s('rect', { x: 2, y: -30, width: 20, height: 34, rx: 3, fill: '#8fd3ff' }, phone);
  const head = s('g', { style: 'filter:drop-shadow(6px 9px 5px rgba(20,33,61,.3))' }, cam); s('rect', { x: -170, y: -50, width: 340, height: 100, rx: 10, fill: '#fffdf7', stroke: INK, 'stroke-width': 3 }, head);
  s('text', { x: 0, y: -16, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 700, fill: '#5b6b80', 'font-family': 'Poppins' }, head, 'ÚLTIMA HORA');
  const hT = s('text', { x: 0, y: 24, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, head, '');
  const stop = s('g', { transform: 'translate(40 58) rotate(-6)' }, head); s('rect', { x: -110, y: -30, width: 220, height: 60, rx: 8, fill: 'none', stroke: RED, 'stroke-width': 6 }, stop); const stT = s('text', { x: 0, y: 12, 'text-anchor': 'middle', 'font-size': 32, 'font-weight': 700, fill: RED, 'font-family': 'Poppins' }, stop, 'DETENIDO');
  const qm = s('text', { 'font-size': 60, 'font-weight': 700, fill: RED, 'font-family': 'Poppins' }, cam, '?');
  return function upd(S, t) {
    rl.forEach((l, k) => { const x = 30 + (k * 53) % 550, y = 40 + ((t * 300 + k * 47) % 300); l.setAttribute('x1', x); l.setAttribute('y1', y); l.setAttribute('x2', x - 5); l.setAttribute('y2', y + 16); });
    planes.forEach((p, k) => { const x = ((t * (30 + k * 9) + k * 180) % 900) - 120; T(p, `translate(${x} ${252 - k * 5 + (k % 2) * 30}) scale(${.6 + k * .05})`); });
    bTit.textContent = S.bTit || 'RETRASOS (min)';
    rows.forEach((r, k) => { r.textContent = (S.rows || [])[k] ?? ''; r.setAttribute('fill', (S.rowC || [])[k] || AMB); });
    brdNote.textContent = S.note || '';
    pass.forEach((g, k) => { const x = 590 + k * 110; T(g, `translate(${x} ${560 + Math.sin(t * 1.5 + k) * 2})`); g.setAttribute('opacity', S.pass ? 1 : 0); const sp = S.pass ? S.pass[k] : 0; g._hd.setAttribute('transform', `rotate(${t * sp * 40} 0 -104)`); });
    const F = S.fab || {}, L = S.lin || {};
    fab(Object.assign({ x: 200, y: 660, sc: 1.2 }, F), t); lin(Object.assign({ x: 1200, y: 660, sc: 1.2 }, L), t); lin.g.setAttribute('opacity', L.hide ? 0 : 1);
    head.setAttribute('opacity', S.head || 0); if (S.head) { T(head, `translate(${S.hX ?? 300} ${S.hY ?? 440}) rotate(-2) scale(${.6 + .4 * Math.min(1, S.head)})`); hT.textContent = S.hT || ''; stop.setAttribute('opacity', S.stop || 0); stT.textContent = S.stT || 'DETENIDO'; stT.setAttribute('fill', S.stC || RED); stop.firstChild.setAttribute('stroke', S.stC || RED); }
    qm.setAttribute('opacity', S.qm || 0); if (S.qm) { qm.setAttribute('x', S.qmX || 230); qm.setAttribute('y', (S.qmY || 420) - 10 * Math.abs(Math.sin(t * 6))); }
    T(cam, `translate(${jit(t, 4, 1.2)} 0)`);
  };
}

/* ======================= ARMADO ======================= */
boot(VIDEO);
const BG = h('div', { id: 'bg', style: 'background:linear-gradient(180deg,#E6EEF5 0%,#FFF9EF 60%,#E6EEF5 100%)' }, ST);
const bgs = s('svg', { width: 1080, height: 1920, style: 'position:absolute;left:0;top:0' }); BG.appendChild(bgs);
const bp = s('g', { opacity: .12 }, bgs); s('path', { d: 'M-80 0 L80 -8 Q110 0 80 8 Z M-10 -4 L-40 -60 L-20 -60 L30 -4 Z M-10 4 L-40 60 L-20 60 L30 4 Z M-80 0 L-96 -30 L-74 -30 L-64 -4 Z', fill: INK }, bp);
CUSTOM.push(t => T(bp, `translate(${((t * 50) % 1400) - 150} ${880 - ((t * 50) % 1400) * .05}) rotate(-3) scale(1.4)`));
h('div', { id: 'lija' }, ST);
const TOP = h('div', { class: 'abs', style: 'left:0;top:0;width:1080px;height:960px;z-index:12' }, ST);
const MW = h('div', { id: 'movieW' }, ST);
const MV = s('svg', { id: 'movie', width: 1010, height: 720, viewBox: '0 0 1010 720' }); MW.appendChild(MV);
const scene = makeScene(MV, { id: 'm' });

const linW = walker([[tLina - .2, tLina + 1.8, 1150, 470]], 1150);
CUSTOM.push(t0 => {
  const t = mtime(t0), S = {};
  S.fab = { x: 200, face: 1, mood: 0, handR: [40, -30], look: .1 };
  if (t < 12) { S.fab.mood = -1; S.fab.handR = [40 + Math.sin(t * 9) * 3, -34]; }
  S.rows = AL.map((a, k) => { const n = tV[k].filter(tt => t >= tt - .05).length; return n ? a.v.slice(0, n).join(' · ') : ''; });
  if (t > tFab && t < tAns) { S.head = clamp((t - tFab) / .4); S.hT = 'Sol: la más puntual'; S.hX = 300; S.hY = 450; S.fab.mood = 1; S.fab.handR = [56, -40]; }
  if (t > SN(15).t0 && t < tP0 + 1) { S.qm = 1; S.fab.mood = -1; }
  if (t > tP1s && t < tP2) { S.bTit = 'TOTAL (min)'; S.rows = AL.map((a, k) => t > tTot[k] - .1 ? String(a.tot) : ''); S.rowC = AL.map((a, k) => k === 3 ? VER : AMB); S.head = 0; }
  if (t > tP2 && t < tInt) { S.bTit = 'PROMEDIO (min)'; S.rows = AL.map((a, k) => t > tAvg[k] - .2 ? fmt(a.avg) : `${a.tot} ÷ ${a.v.length}`); S.head = 0; S.note = t > tP3 ? 'menor: Cóndor · mayor: Sol' : ''; if (t > tMin) S.rowC = AL.map((a, k) => k === 2 ? VER : (k === 3 && t > tMax ? RED : AMB)); }
  if (t > tInt && t < tLina) { S.bTit = 'ESPERA PROMEDIO'; S.rows = AL.map(a => fmt(a.avg) + ' min'); S.rowC = AL.map((a, k) => k === 2 ? VER : k === 3 ? RED : AMB); S.pass = [1, .8, .3, 2.2]; S.head = 0; }
  const lw = linW(t); S.lin = { x: lw.x, d: lw.d, moving: lw.moving, face: -1, hide: t < tLina - .3, mood: 0 };
  if (t > tLina && t < tAns) { S.head = 1; S.hT = 'Sol: la más puntual'; S.stop = clamp((t - tLina - 1) / .25); S.lin.handR = [60, -50]; S.lin.mood = -1; S.fab.mood = 2; S.rows = AL.map(a => fmt(a.avg)); S.bTit = 'PROMEDIO (min)'; S.note = t > tDos ? 'Sol: solo 2 vuelos' : ''; }
  if (t > tAns && t < tOut) { S.head = 1; S.hT = 'Cóndor: la más puntual'; S.stop = clamp((t - tAns - .5) / .25); S.stT = 'CORREGIDO ✔'; S.stC = OK; S.lin.x = 470; S.lin.hide = false; S.lin.mood = 1; S.fab.mood = t > tA && t < tC ? -1 : 1; S.rows = AL.map(a => fmt(a.avg)); S.rowC = AL.map((a, k) => k === 2 ? VER : AMB); S.bTit = 'PROMEDIO (min)'; }
  if (t > tOut) { S.lin.x = 470; S.lin.hide = false; S.fab.handR = [30, -90 + 10 * Math.sin(t * 7)]; S.lin.handR = [30, -90 + 10 * Math.sin(t * 7 + 1)]; S.fab.mood = S.lin.mood = 1; S.rows = AL.map(a => fmt(a.avg)); S.bTit = 'PROMEDIO (min)'; }
  scene(S, t);
});

/* ======================= ARRIBA ======================= */
const Z = TOP;
{ const b = SN(3).t0 - .2;
  pc(strip(Z, 'Aeropuerto El Dorado · Bogotá', 540, 170, 54, 'teal'), 2.7, b);
  pc(strip(Z, '⏱ 5 minutos para publicar', 540, 290, 70, ''), tw('minutos', 4.7), b);
  pc(strip(Z, '¿la aerolínea más puntual a Lima?', 540, 430, 54, 'gold'), tw('puntual', 4.7), b);
  pc(strip(Z, 'su titular ya trae un error', 540, 560, 56, 'red'), tw('titular', 4.7), b); sfx('err', tw('error', 4.7), .6);
}
// filas de barras por aerolínea
const RW = h('div', { class: 'abs', style: 'left:0;top:0;width:1080px;height:960px' }, Z);
const RY = k => 190 + k * 165;
const rowEls = AL.map((a, k) => {
  const lab = h('div', { class: 'abs strip frs', style: `left:30px;top:${RY(k) + 40}px;width:210px;height:76px;padding:0;display:flex;align-items:center;justify-content:center;font-size:38px;background:${a.c};color:#fff` }, RW, a.n);
  const bars = a.v.map((v, i) => { const b = h('div', { class: 'abs frs', style: `left:${270 + i * 92}px;top:0;width:76px;height:10px;background:${a.c};border-radius:8px 8px 0 0` }, RW); const tx = h('div', { class: 'abs', style: `left:${270 + i * 92}px;width:76px;text-align:center;font:700 30px/1 Poppins;color:${INK}` }, RW, String(v)); return { b, tx, v }; });
  const lvl = h('div', { class: 'abs', style: `left:262px;width:${a.v.length * 92 - 0}px;height:0;border-top:5px dashed ${RED}` }, RW);
  const res = h('div', { class: 'abs strip frs', style: `left:790px;top:${RY(k) + 34}px;width:260px;height:88px;padding:0;display:flex;align-items:center;justify-content:center;font-size:42px` }, RW, '');
  return { lab, bars, lvl, res };
});
const SC = 2.3, base = k => RY(k) + 130;
const RWwin = [[SN(4).t0 - .1, SN(15).t0 - .2], [tP1s - .1, tInt - .2], [tDos - .3, tAns - .2]];
win(RW, RWwin, .3);
CUSTOM.push(t => AL.forEach((a, k) => {
  const R = rowEls[k]; const lvlK = clamp((t - (tAvg[k] - .6)) / .9) * (t > tP2 && t < tInt ? 1 : 0) + (t > tDos - .3 ? 1 : 0);
  R.lab.style.opacity = t >= tAL[k] - .1 ? 1 : 0;
  R.bars.forEach((B, i) => {
    const tin = tV[k][i], p = clamp((t - tin + .05) / .35);
    const hv = lerp(B.v, a.avg, smooth(clamp(lvlK))) * SC * spring(p * 1.2, 12, .5);
    const hh = Math.max(4, hv); B.b.style.height = hh + 'px'; B.b.style.top = (base(k) - hh) + 'px'; B.b.style.opacity = p > 0 ? 1 : 0;
    B.tx.style.top = (base(k) - hh - 34) + 'px'; B.tx.style.opacity = p > 0 ? 1 : 0; B.tx.textContent = lvlK > .5 ? fmt(a.avg) : String(B.v);
    B.tx.style.fontSize = lvlK > .5 ? '24px' : '30px';
  });
  R.lvl.style.top = (base(k) - a.avg * SC) + 'px'; R.lvl.style.opacity = lvlK > .9 ? 1 : 0;
  // resultado a la derecha
  let txt = '', bg = CREAM, col = INK;
  if (t > t55 - .2 && t < SN(15).t0 && k === 3) { txt = 'total 55'; bg = '#f6dc86'; }
  if (t > tP1s && t < tP2 && t > tTot[k] - .1) { txt = `total ${a.tot}`; if (k === 3) bg = '#f6dc86'; }
  if (t > tP2 && t < tInt) { txt = t > tAvg[k] - .2 ? `prom. ${fmt(a.avg)}` : t > tDivs[k] ? `${a.tot} ÷ ${a.v.length}` : ''; if (t > tMin && k === 2) bg = '#bfe8cf'; if (t > tMax && k === 3) { bg = '#f6c9c2'; col = RED; } }
  if (t > tDos - .3 && t < tAns) { txt = `${a.v.length} vuelos`; if (k === 3) { bg = '#f6c9c2'; col = RED; } }
  R.res.textContent = txt; R.res.style.opacity = txt ? 1 : 0; R.res.style.background = bg; R.res.style.color = col;
}));
// afirmación de Fabián
{ const a = tFab, b = SN(15).t0 - .2;
  pc(strip(Z, '«Sol: el menor promedio, porque su total es el menor»', 540, 860, 36, 'red'), a + .3, b);
}
// opciones
const OPT = [['A', 'Sí: menor total = menor promedio'], ['B', 'No: Sol 55 ÷ 2 = 27,5, el mayor'], ['C', 'No: el menor es Pacífico (vuelo sin retraso)'], ['D', 'Sí: Sol hizo menos vuelos']];
const oH = (L, v) => `<span style="display:inline-block;width:1.2em;height:1.2em;line-height:1.2em;border-radius:50%;background:#14213D;color:#fbf3e3;text-align:center;margin-right:.35em;font-size:.85em">${L}</span>${v}`;
pc(strip(Z, '¿Es correcta la afirmación?', 540, 150, 58, 'teal'), SN(15).t0, tP0 - .1);
const tOI = [SN(16).t0, SN(18).t0, SN(21).t0, SN(23).t0];
OPT.forEach(([L, v], i) => { const w = strip(Z, oH(L, v), 540, 280 + i * 150, 48, ''); fit(w._e, 1010, 48); pc(w, tOI[i], tP0 - .1); });
OPT.forEach(([L, v], i) => {
  const w = strip(Z, oH(L, v), 540, 170 + i * 120, 44, ''); fit(w._e, 1010, 44);
  const tj = { A: tA, B: tAns, C: tC, D: tD }[L];
  pc(w, tAns - .1 + i * .08, tOut - .3, { extra: t => { const k = clamp((t - tj) / .35); if (L === 'B') { w._e.style.background = k > 0 ? GOLD : CREAM; return ` scale(${1 + .05 * k})`; } w._e.style.background = k > .5 ? '#f6c9c2' : CREAM; const f = clamp((t - tj - 2.3) / .5); w._e.style.opacity = 1 - .45 * f; return ` scale(${1 - .07 * f})`; } });
});
{ const b = tOut - .3;
  pc(strip(Z, 'A: confunde total con promedio', 540, 690, 52, 'red'), tA + .2, tC - .2);
  pc(strip(Z, 'C: Pacífico promedia 15 > 12 de Cóndor', 540, 690, 46, 'red'), tw('quince', tC) - .3, tD - .2);
  pc(strip(Z, 'D: volar menos no es ser puntual', 540, 690, 50, 'red'), tD + .2, b);
}
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);
pc(h('div', { class: 'chip frs', style: 'left:60px;top:126px;font-size:38px;background:#3D5A80;color:#fbf3e3' }, Z, 'PASO 1 · LOS TOTALES'), tP1s, tP2 - .2);
pc(h('div', { class: 'chip frs', style: 'left:60px;top:126px;font-size:38px;background:#14213D;color:#fbf3e3' }, Z, 'PASO 2 · ÷ VUELOS'), tP2, tP3 - .2);
pc(h('div', { class: 'chip frs', style: 'left:60px;top:126px;font-size:38px;background:#e8ad2e;color:#14213D' }, Z, 'PASO 3 · COMPARAR'), tP3, tInt - .2);
pc(h('div', { class: 'chip frs', style: 'left:60px;top:126px;font-size:38px;background:#C8102E;color:#fbf3e3' }, Z, 'LINA DETIENE EL TITULAR'), tLina, tAns - .2);
pc(strip(Z, 'promedio = barras niveladas', 790, 128, 34, 'ink'), tAvg[0] - .6, tP3 - .2);
{ const a = tInt, b = tLina - .25;
  pc(strip(Z, 'En la sala de espera', 540, 190, 62, 'teal'), a, b);
  pc(strip(Z, `con Sol: <span style="color:${RED}">más de 27 min</span> en promedio`, 540, 330, 56, ''), tw('sol', SN(43).t0), b);
  pc(strip(Z, `con Cóndor: <span style="color:${OK}">12 min</span>, siempre igual`, 540, 470, 56, ''), tw('condor', SN(43).t0), b);
}
pc(strip(Z, 'menos vuelos → menos retrasos sumados', 540, 860, 40, 'red'), tCon, tAns - .25);
buildOutro({ t0: tOut, t3: SN(54).t0, t5: tw('sigue', SN(54).t0), tLink });
buildSubs(SENTS.map((x, i) => i === 55 ? Object.assign({}, x, { es: '' }) : x), EN, { from: 5 });
buildHeader('Promedio, mediana y moda');
buildCover({
  bg0: '#E6EEF5', bg1: '#FFF9EF', tema1: 'Promedio, mediana', tema2: 'y moda', historieta: 'el titular de Fabián',
  gancho1: 'Menor total no es', gancho2: 'menor promedio', ganchoSize: 104, pregunta: 'RETO 2 · PREGUNTA 9', artY: 690, artH: 560, artView: '0 60 1010 660',
  art: svg => { const sc = makeScene(svg, { id: 'c' }); return t => sc({ rows: AL.map(a => a.v.join(' · ')), head: 1, hT: 'Sol: la más puntual', hX: 300, hY: 450, fab: { mood: 1, handR: [56, -40] }, lin: { hide: true }, qm: 1, qmX: 470, qmY: 400 }, t); },
});
document.fonts.ready.then(() => { refitAll(); window.READY = true; });
