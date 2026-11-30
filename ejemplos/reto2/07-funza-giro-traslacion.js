/* Video 07 · Reto 2 · Pregunta 7 · Rotación y traslación de una estantería (Funza)
   Paleta «Bodega con luz cenital» · Isométrico 2.5D · respuesta B */
const VIDEO = {
  dur: 130.0,
  css: { '--ink': '#1B2B44', '--inkrgb': '27,43,68', '--shadow': '27,43,68', '--cream': '#fbf3e3', '--data': '#1F5F99', '--hi': '#F07F2D' },
};
SENTS[5].es = 'una parte parada de 2 casillas y un brazo acostado de 3, con la esquina en el punto P (1, 4).';
SENTS[22].es = '3 casillas, de y = 4 a y = 1.';
SENTS[27].es = 'P pasa de (1, 4) a (6, 7).';
SENTS[29].es = 'la ele queda parada entre x = 6 y x = 7, de y = 4 a y = 7, con el brazo corto arriba, a la derecha, hasta x = 8.';
const EN = ["Rotate first, translate after.", "Funza warehouse, 7 in the morning:", "the dispatch truck arrives in 10 minutes, and if the robot leaves the shelf on the wrong square, the loading aisle gets blocked.",
  "In this distribution center, a robot moves shelves over a floor marked with a grid.", "Shelf E is shaped like an L:", "an upright part of 2 squares and a lying arm of 3, with the corner at point P (1, 4).",
  "Tatiana, the operator, programs 2 moves, one after the other.", "First:", "rotate it 90 degrees clockwise around P.", "Second:", "translate it 5 units right and 3 up.",
  "Where does the shelf end up?", "A, at the top, with the foot to the left.", "B, upright between 6 and 7, with the short arm to the right.", "C, lying down, as if it never rotated.",
  "And D, upright, but further left.", "Pause and try it.", "Step 1:", "the rotation.", "P doesn't move:", "it's the pivot.", "The long arm, which pointed right, turns like a clock hand and ends up pointing down:",
  "3 squares, from y = 4 to y = 1.", "The part that went up now points right.", "Step 2:", "the translation.", "Every corner moves 5 right and 3 up:", "P goes from (1, 4) to (6, 7).", "Step 3:",
  "the L stands between x = 6 and x = 7, from y = 4 to y = 7, with the short arm on top, to the right, up to x = 8.", "In the warehouse:", "the shelf sits next to the aisle, facing the dock, where the truck needs it.",
  "But Edwin, the technician, copies the program backwards:", "3 to the right and 5 up.", "The shelf rotates fine, but ends up 2 squares further left and blocks the loading aisle.",
  "The answer is B.", "A rotates counterclockwise.", "C translates without rotating.", "And D is Edwin's mistake:", "it swaps the 5 and the 3.", "What topic do you want to see solved?", "Write it in the comments.",
  "Save the playlist for your reviews, and follow AlexRMate.", "Follow the link to get Saber 11 math study material."];
const INK = '#1B2B44', AMA = '#F4C430', AZ = '#1F5F99', NAR = '#F07F2D', GOLD = '#e8ad2e', RED = '#c94336', CREAM = '#fbf3e3', OK = '#1f7a4d';
const tw = (p, after = 0) => { const w = WORDS.find(w => w[0].startsWith(p) && w[1] >= after - .05); return w ? w[1] : after; };
const SN = i => SENTS[i];
const E0 = [[1, 4], [4, 4], [4, 5], [2, 5], [2, 6], [1, 6]], PP = [1, 4];
const rot = (p, th) => { const dx = p[0] - PP[0], dy = p[1] - PP[1], c = Math.cos(-th), s_ = Math.sin(-th); return [PP[0] + dx * c - dy * s_, PP[1] + dx * s_ + dy * c]; };
const place = (th, tx, ty) => E0.map(p => { const r = rot(p, th); return [r[0] + tx, r[1] + ty]; });
const OPTP = { A: E0.map(p => { const dx = p[0] - 1, dy = p[1] - 4; return [1 - dy + 5, 4 + dx + 3]; }), B: place(Math.PI / 2, 5, 3), C: place(0, 5, 3), D: place(Math.PI / 2, 3, 5) };
const tP0 = SN(16).t0, tP1 = SN(16).t1 + .3;
const tPrim = SN(7).t0, tSeg = SN(9).t0, tP1s = SN(17).t0, tEje = SN(19).t0, tGir = tw('gira', SN(21).t0), tAbajo = tw('abajo', SN(21).t0), t3c = SN(22).t0, tSub = SN(23).t0,
  tP2 = SN(24).t0, tAv = SN(26).t0, tPP = SN(27).t0, tP3 = SN(28).t0, tFin = SN(29).t0, tInt = SN(30).t0, tEd = SN(32).t0, t35 = SN(33).t0, tTapa = SN(34).t0,
  tAns = SN(35).t0, tA = SN(36).t0, tC = SN(37).t0, tD = SN(38).t0, tOut = SN(40).t0, tLink = SN(43).t0;
const mtime = t => (t >= tP0 && t < tP1) ? tP0 : t;
/* estado de la estantería en el tiempo: ángulo y traslación */
function shelfState(t) {
  let th = 0, tx = 0, ty = 0, bad = false;
  if (t > tP1s && t < tEd) { th = Math.PI / 2 * minJerk(prog(t, tGir - .3, tAbajo - tGir + .6)); }
  if (t > tP2 && t < tEd) { const k = minJerk(prog(t, tAv + .2, 2.6)); tx = 5 * k; ty = 3 * k; }
  if (t > tP2 && t < tEd) th = Math.PI / 2;
  if (t >= tEd && t < tAns) { bad = true; th = Math.PI / 2; const k = minJerk(prog(t, t35, 1.6)); tx = 3 * k; ty = 5 * k; if (t < t35) { tx = 0; ty = 0; th = Math.PI / 2 * minJerk(prog(t, tEd + .5, 1.5)); } }
  if (t >= tAns) { th = Math.PI / 2; tx = 5; ty = 3; }
  return { th, tx, ty, bad };
}

/* ======================= ESCENA isométrica ======================= */
function makeScene(svg, opt = {}) {
  const cam = s('g', {}, svg);
  s('rect', { x: -400, y: -300, width: 1810, height: 1100, fill: '#e6edf5' }, cam);
  // tragaluces y haces de luz
  const beams = s('g', {}, cam); const bm = [0, 1, 2].map(k => s('path', { d: `M${180 + k * 300} -10 L${240 + k * 300} -10 L${330 + k * 300} 720 L${160 + k * 300} 720 Z`, fill: 'rgba(255,246,214,.35)' }, beams));
  const S0 = 34, ox = 505, oy = 700;
  const IP = (x, y, z = 0) => [ox + (x - y) * .866 * S0, oy - (x + y) * .5 * S0 - z];
  // estanterías de fondo
  const racks = s('g', { style: 'filter:drop-shadow(5px 7px 4px rgba(27,43,68,.25))' }, cam); const R = rng(6);
  for (let k = 0; k < 2; k++) { const x0 = 40 + k * 610, y0 = 60; s('rect', { x: x0, y: y0, width: 320, height: 250, fill: '#d6e0ea' }, racks); for (let r = 0; r < 3; r++) { s('rect', { x: x0, y: y0 + 80 + r * 80, width: 320, height: 10, fill: AZ }, racks); let x = x0 + 10; while (x < x0 + 300) { const w = 30 + R() * 30, hh = 30 + R() * 34; s('rect', { x, y: y0 + 80 + r * 80 - hh, width: w, height: hh, fill: ['#d9a066', '#c98b4f', '#e7b77f'][Math.floor(R() * 3)], stroke: '#9c6b43', 'stroke-width': 2 }, racks); x += w + 6; } } s('rect', { x: x0, y: y0, width: 10, height: 250, fill: AZ }, racks); s('rect', { x: x0 + 310, y: y0, width: 10, height: 250, fill: AZ }, racks); }
  // piso con cuadrícula
  const fl = s('path', { d: 'M' + [IP(0, 0), IP(10, 0), IP(10, 10), IP(0, 10)].map(p => p.join(' ')).join(' L') + ' Z', fill: '#f7f2e6', stroke: INK, 'stroke-width': 3 }, cam);
  // pasillo de carga x 4–6
  const ais = s('path', { d: 'M' + [IP(4, 0), IP(6, 0), IP(6, 10), IP(4, 10)].map(p => p.join(' ')).join(' L') + ' Z', fill: 'rgba(244,196,48,.35)' }, cam);
  for (let i = 0; i <= 10; i++) { s('line', { x1: IP(i, 0)[0], y1: IP(i, 0)[1], x2: IP(i, 10)[0], y2: IP(i, 10)[1], stroke: '#c8c2b2', 'stroke-width': i % 5 ? 1.5 : 3 }, cam); s('line', { x1: IP(0, i)[0], y1: IP(0, i)[1], x2: IP(10, i)[0], y2: IP(10, i)[1], stroke: '#c8c2b2', 'stroke-width': i % 5 ? 1.5 : 3 }, cam); }
  for (let i = 0; i <= 10; i += 2) { const [a, b] = IP(i, 0); s('text', { x: a + 14, y: b + 30, 'font-size': 24, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, cam, i); const [c, d] = IP(0, i); s('text', { x: c - 34, y: d + 26, 'font-size': 24, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, cam, i); }
  const [ax, ay] = IP(5, 10.6); s('text', { x: ax, y: ay, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 700, fill: '#9a7a10', 'font-family': 'Poppins' }, cam, 'PASILLO DE CARGA');
  // muelle y camión (lado derecho)
  const truck = s('g', { style: 'filter:drop-shadow(6px 9px 5px rgba(27,43,68,.3))' }, cam);
  s('rect', { x: 0, y: -90, width: 160, height: 90, rx: 6, fill: '#ffffff', stroke: INK, 'stroke-width': 3 }, truck); s('rect', { x: 160, y: -66, width: 60, height: 66, rx: 8, fill: NAR, stroke: INK, 'stroke-width': 3 }, truck);
  s('rect', { x: 176, y: -56, width: 30, height: 22, fill: '#bfe0f5' }, truck); s('circle', { cx: 40, cy: 4, r: 14, fill: INK }, truck); s('circle', { cx: 190, cy: 4, r: 14, fill: INK }, truck);
  s('text', { x: 80, y: -40, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 700, fill: AZ, 'font-family': 'Poppins' }, truck, 'DESPACHO');
  const clock = s('g', {}, cam); s('rect', { x: 820, y: 20, width: 170, height: 64, rx: 12, fill: INK }, clock); const clT = s('text', { x: 905, y: 64, 'text-anchor': 'middle', 'font-size': 34, 'font-weight': 700, fill: AMA, 'font-family': 'Poppins' }, clock, '');
  // estantería L extruida + robot
  const shG = s('g', { style: 'filter:drop-shadow(6px 10px 5px rgba(27,43,68,.32))' }, cam);
  const shSide = s('path', { fill: '#c99a12' }, shG), shTop = s('path', { fill: AMA, stroke: INK, 'stroke-width': 3 }, shG), shBox = s('g', {}, shG);
  const ghost = s('path', { fill: 'none', stroke: AZ, 'stroke-width': 3, 'stroke-dasharray': '8 6' }, cam);
  const pDot = s('circle', { r: 9, fill: RED, stroke: '#fff', 'stroke-width': 3 }, cam), pLab = s('text', { 'font-size': 28, 'font-weight': 700, fill: RED, 'font-family': 'Poppins', stroke: '#fff', 'stroke-width': 5, 'paint-order': 'stroke' }, cam, 'P');
  const robot = s('g', {}, cam); s('ellipse', { cx: 0, cy: 6, rx: 34, ry: 14, fill: NAR, stroke: INK, 'stroke-width': 3 }, robot); const rl = s('circle', { cx: 0, cy: 0, r: 5, fill: '#4cd964' }, robot);
  const xMark = s('g', {}, cam); s('path', { d: 'M-40 -40 L40 40 M40 -40 L-40 40', stroke: RED, 'stroke-width': 14, 'stroke-linecap': 'round' }, xMark);
  const tat = makePerson(cam, { skin: '#d6a27c', skinD: '#bd8963', hair: '#3b2219', coat: AZ, coatD: '#174a78', pants: INK, pony: true, seed: 2.4 });
  const edw = makePerson(cam, { skin: '#a8714f', skinD: '#8f5d40', hair: '#141010', coat: NAR, coatD: '#c9631f', pants: INK, hat: AMA, hatB: AMA, seed: 4.2 });
  const tab = s('g', {}, tat.held); s('rect', { x: -4, y: -30, width: 46, height: 34, rx: 5, fill: INK }, tab); s('rect', { x: 0, y: -26, width: 38, height: 26, rx: 3, fill: '#8fd3ff' }, tab);
  const qm = s('text', { 'font-size': 60, 'font-weight': 700, fill: RED, 'font-family': 'Poppins' }, cam, '?');
  return function upd(S, t) {
    bm.forEach((b, k) => b.setAttribute('opacity', .7 + .3 * Math.sin(t * 1.3 + k)));
    T(truck, `translate(${S.truckX ?? 1100} ${S.truckY ?? 420})`);
    clT.textContent = S.clock || ''; clock.setAttribute('opacity', S.clock ? 1 : 0);
    // estantería
    const pts = S.poly; const top = pts.map(p => IP(p[0], p[1], 26)), base = pts.map(p => IP(p[0], p[1], 0));
    let side = ''; for (let i = 0; i < pts.length; i++) { const j = (i + 1) % pts.length; side += `M${base[i]} L${base[j]} L${top[j]} L${top[i]} Z `; }
    shSide.setAttribute('d', side); shTop.setAttribute('d', 'M' + top.map(p => p.join(' ')).join(' L') + ' Z'); shTop.setAttribute('fill', S.bad ? '#f6c9c2' : AMA);
    ghost.setAttribute('d', 'M' + E0.map(p => IP(p[0], p[1]).join(' ')).join(' L') + ' Z'); ghost.setAttribute('opacity', S.ghost || 0);
    const pc_ = [S.P[0], S.P[1]], [px, py] = IP(pc_[0], pc_[1], 26); pDot.setAttribute('cx', px); pDot.setAttribute('cy', py); pLab.setAttribute('x', px - 34); pLab.setAttribute('y', py - 8);
    const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length; const [rx, ry] = IP(cx, cy, 0); T(robot, `translate(${rx} ${ry + 10})`); rl.setAttribute('fill', S.moving ? '#ff9500' : '#4cd964');
    xMark.setAttribute('opacity', S.xm || 0); if (S.xm) { const [qx, qy] = IP(5, 7.5, 30); T(xMark, `translate(${qx} ${qy}) scale(${.6 + .4 * Math.min(1, S.xm)})`); }
    const Ta = S.tat || {}, Ed = S.edw || {};
    tat(Object.assign({ x: 120, y: 690, sc: 1.05 }, Ta), t); edw(Object.assign({ x: 1200, y: 690, sc: 1.05 }, Ed), t); edw.g.setAttribute('opacity', Ed.hide ? 0 : 1);
    qm.setAttribute('opacity', S.qm || 0); if (S.qm) { qm.setAttribute('x', S.qmX || 150); qm.setAttribute('y', (S.qmY || 450) - 10 * Math.abs(Math.sin(t * 6))); }
    T(cam, `translate(${jit(t, 4, 1.2)} 0)`);
  };
}

/* ======================= ARMADO ======================= */
boot(VIDEO);
const BG = h('div', { id: 'bg', style: 'background:linear-gradient(180deg,#FFF6E4 0%,#E3ECF6 60%,#FFF6E4 100%)' }, ST);
const bgs = s('svg', { width: 1080, height: 1920, style: 'position:absolute;left:0;top:0' }); BG.appendChild(bgs);
const stripes = s('g', { opacity: .25 }, bgs); for (let k = 0; k < 30; k++) s('rect', { x: k * 60, y: 0, width: 30, height: 40, fill: k % 2 ? AMA : INK, transform: 'skewX(-30)' }, stripes);
CUSTOM.push(t => T(stripes, `translate(${-(t * 20 % 120)} 905)`));
h('div', { id: 'lija' }, ST);
const TOP = h('div', { class: 'abs', style: 'left:0;top:0;width:1080px;height:960px;z-index:12' }, ST);
const MW = h('div', { id: 'movieW' }, ST);
const MV = s('svg', { id: 'movie', width: 1010, height: 720, viewBox: '0 0 1010 720' }); MW.appendChild(MV);
const scene = makeScene(MV, { id: 'm' });

const edW = walker([[tEd - .2, tEd + 2, 1150, 860]], 1150);
CUSTOM.push(t0 => {
  const t = mtime(t0), S = {};
  const st = shelfState(t); S.poly = place(st.th, st.tx, st.ty); S.P = [1 + st.tx, 4 + st.ty]; S.bad = st.bad && t > tTapa - .5; S.moving = (t > tGir - .3 && t < tAbajo + .5) || (t > tAv && t < tAv + 3) || (t > tEd && t < tTapa);
  S.ghost = t > tP1s && t < tInt ? .8 : 0;
  // camión: llega al muelle; con D queda bloqueado
  const mins = Math.max(0, Math.ceil(10 - (t - 5) / 9)); S.clock = t < tP1s ? `⏱ ${mins} min` : t < tInt ? '⏱ …' : '';
  S.truckX = 1100; S.truckY = 420;
  if (t > 5) S.truckX = lerp(1100, 790, inOut(prog(t, 5, 4)));
  if (t > tInt) S.truckX = lerp(790, 730, inOut(prog(t, tInt + .5, 2)));
  S.xm = t > tTapa && t < tAns ? clamp((t - tTapa) / .3) : 0;
  S.tat = { x: 120, face: 1, mood: 0, handR: [36, -6] };
  if (t < 12) { S.tat.mood = -1; S.tat.look = .2; }
  if (t > tPrim && t < SN(11).t0) { S.tat.handR = [40 + Math.sin(t * 9) * 4, -16]; S.tat.mood = 0; }
  if (t > SN(11).t0 && t < tP0 + 1) { S.qm = 1; S.qmX = 140; S.qmY = 440; S.tat.mood = -1; }
  if (t > tP1s && t < tEd) S.tat.mood = 1;
  const ew = edW(t); S.edw = { x: ew.x, d: ew.d, moving: ew.moving, face: -1, hide: t < tEd - .3, mood: 1, handR: [40, -10] };
  if (t > tTapa) { S.edw.mood = 2; S.tat.mood = 2; }
  if (t > tAns) { S.edw = { x: 860, face: -1, mood: t > tD && t < tOut ? -1 : 1 }; S.tat.mood = 1; }
  if (t > tOut) { S.tat.handR = [30, -90 + 10 * Math.sin(t * 7)]; S.edw.handR = [30, -90 + 10 * Math.sin(t * 7 + 1)]; S.edw.mood = 1; }
  scene(S, t);
});

/* ======================= ARRIBA ======================= */
const Z = TOP;
{ const b = SN(3).t0 - .2;
  pc(strip(Z, 'Bodega de Funza · 7:00 a. m.', 540, 170, 52, 'teal'), 2.8, b);
  pc(strip(Z, '🚚 el camión llega en 10 min', 540, 290, 66, ''), tw('camion', 5), b);
  pc(strip(Z, 'casilla equivocada → pasillo bloqueado', 540, 440, 50, 'red'), tw('casilla', 5), b); sfx('err', tw('bloqueado', 5), .6);
}
// plano cartesiano grande
const GS = s('svg', { width: 1080, height: 820, style: 'position:absolute;left:0;top:120px;overflow:visible' }); Z.appendChild(GS);
const GX = x => 70 + x * 57, GY = y => 690 - y * 57;
const gg = s('g', {}, GS); s('rect', { x: GX(0) - 10, y: GY(10) - 10, width: 590, height: 590, rx: 16, fill: '#fffdf7', stroke: INK, 'stroke-width': 3, style: 'filter:drop-shadow(6px 9px 6px rgba(27,43,68,.22))' }, gg);
s('path', { d: `M${GX(4)} ${GY(0)} L${GX(6)} ${GY(0)} L${GX(6)} ${GY(10)} L${GX(4)} ${GY(10)} Z`, fill: 'rgba(244,196,48,.25)' }, gg);
for (let i = 0; i <= 10; i++) { s('line', { x1: GX(i), x2: GX(i), y1: GY(0), y2: GY(10), stroke: '#d9d2c2', 'stroke-width': 2 }, gg); s('line', { x1: GX(0), x2: GX(10), y1: GY(i), y2: GY(i), stroke: '#d9d2c2', 'stroke-width': 2 }, gg); }
s('line', { x1: GX(0), x2: GX(10), y1: GY(0), y2: GY(0), stroke: INK, 'stroke-width': 4 }, gg); s('line', { x1: GX(0), x2: GX(0), y1: GY(0), y2: GY(10), stroke: INK, 'stroke-width': 4 }, gg);
for (let i = 0; i <= 10; i += 2) { s('text', { x: GX(i), y: GY(0) + 34, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, gg, i); s('text', { x: GX(0) - 18, y: GY(i) + 10, 'text-anchor': 'end', 'font-size': 28, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, gg, i); }
const gGhost = s('path', { fill: 'rgba(31,95,153,.08)', stroke: AZ, 'stroke-width': 3, 'stroke-dasharray': '9 7' }, gg);
const gShape = s('path', { fill: AMA, stroke: INK, 'stroke-width': 4, style: 'filter:drop-shadow(4px 6px 4px rgba(27,43,68,.3))' }, gg);
const gE = s('text', { 'font-size': 34, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, gg, 'E');
const gP = s('circle', { r: 11, fill: RED, stroke: '#fff', 'stroke-width': 3 }, gg), gPl = s('text', { 'font-size': 32, 'font-weight': 700, fill: RED, 'font-family': 'Poppins', stroke: '#fff', 'stroke-width': 6, 'paint-order': 'stroke' }, gg, '');
const gArc = s('path', { fill: 'none', stroke: RED, 'stroke-width': 6, 'stroke-linecap': 'round' }, gg), gArcH = s('path', { fill: RED }, gg);
const gVec = s('g', {}, gg); const gV1 = s('line', { stroke: NAR, 'stroke-width': 7, 'stroke-linecap': 'round' }, gVec), gV2 = s('line', { stroke: NAR, 'stroke-width': 7, 'stroke-linecap': 'round' }, gVec);
const gVt = s('text', { 'font-size': 30, 'font-weight': 700, fill: NAR, 'font-family': 'Poppins', stroke: '#fff', 'stroke-width': 6, 'paint-order': 'stroke' }, gg, '');
const gHi = s('g', {}, gg);
const marks = [['x = 6', GX(6), GY(0) + 70], ['x = 7', GX(7), GY(0) + 70], ['x = 8', GX(8), GY(0) + 70]];
const gMarks = s('g', {}, gg); const mk = []; [6, 7, 8].forEach(x => mk.push(s('line', { x1: GX(x), x2: GX(x), y1: GY(0), y2: GY(10), stroke: RED, 'stroke-width': 3, 'stroke-dasharray': '6 6' }, gMarks))); [4, 7].forEach(y => mk.push(s('line', { x1: GX(0), x2: GX(10), y1: GY(y), y2: GY(y), stroke: AZ, 'stroke-width': 3, 'stroke-dasharray': '6 6' }, gMarks)));
const GW = [[SN(3).t0 - .1, SN(11).t0 - .3], [tP1s - .1, tInt - .3], [tEd - .1, tAns - .3]];
win(GS, GW, .3);
CUSTOM.push(t0 => {
  const t = t0, st = shelfState(t), pts = place(st.th, st.tx, st.ty);
  gShape.setAttribute('d', 'M' + pts.map(p => `${GX(p[0])} ${GY(p[1])}`).join(' L') + ' Z'); gShape.setAttribute('fill', st.bad && t > tTapa - .5 ? '#f6b3a9' : AMA);
  gGhost.setAttribute('d', 'M' + E0.map(p => `${GX(p[0])} ${GY(p[1])}`).join(' L') + ' Z'); gGhost.setAttribute('opacity', t > tP1s ? 1 : 0);
  const c = pts.reduce((a, p) => [a[0] + p[0] / 6, a[1] + p[1] / 6], [0, 0]); gE.setAttribute('x', GX(c[0]) - 10); gE.setAttribute('y', GY(c[1]) + 12);
  const P = [1 + st.tx, 4 + st.ty]; gP.setAttribute('cx', GX(P[0])); gP.setAttribute('cy', GY(P[1])); gPl.setAttribute('x', GX(P[0]) - 40); gPl.setAttribute('y', GY(P[1]) + 40);
  gPl.textContent = t > tPP + .8 && t < tEd ? 'P(6, 7)' : (t > SN(5).t0 ? (t < tP2 + 2 || t > tAns ? 'P(1, 4)' : 'P') : 'P');
  if (t > tAns) gPl.textContent = 'P(6, 7)';
  // flecha de giro (primero) y vector (segundo)
  const showArc = (t > tPrim && t < SN(11).t0) || (t > tP1s && t < tP2);
  gArc.setAttribute('opacity', showArc ? 1 : 0); gArcH.setAttribute('opacity', showArc ? 1 : 0);
  if (showArc) { const r = 110, a0 = -Math.PI / 6, a1 = a0 - Math.PI / 2 * clamp((t - (t < tP1s ? tPrim : tGir)) / 1); const cx = GX(1), cy = GY(4); const pa = (a) => `${cx + Math.cos(a) * r} ${cy + Math.sin(-a) * r}`; gArc.setAttribute('d', `M${pa(Math.PI / 3)} A${r} ${r} 0 0 1 ${pa(-Math.PI / 6)}`); const hx = cx + Math.cos(-Math.PI / 6) * r, hy = cy + Math.sin(Math.PI / 6) * r; gArcH.setAttribute('d', `M${hx - 14} ${hy - 10} L${hx + 16} ${hy - 4} L${hx} ${hy + 22} Z`); }
  const showVec = (t > tSeg && t < SN(11).t0) || (t > tP2 && t < tP3) || (t > t35 - .2 && t < tAns);
  gVec.setAttribute('opacity', showVec ? 1 : 0); gVt.setAttribute('opacity', showVec ? 1 : 0);
  if (showVec) { const bad = t > tEd; const x0 = GX(1), y0 = GY(4), dx = bad ? 3 : 5, dy = bad ? 5 : 3; gV1.setAttribute('x1', x0); gV1.setAttribute('y1', y0); gV1.setAttribute('x2', GX(1 + dx)); gV1.setAttribute('y2', y0); gV2.setAttribute('x1', GX(1 + dx)); gV2.setAttribute('y1', y0); gV2.setAttribute('x2', GX(1 + dx)); gV2.setAttribute('y2', GY(4 + dy)); gVt.setAttribute('x', GX(1 + dx) + 14); gVt.setAttribute('y', GY(4 + dy / 2)); gVt.textContent = bad ? '→3 ↑5 ✗' : '→5 ↑3'; gVt.setAttribute('fill', bad ? RED : NAR); }
  gMarks.setAttribute('opacity', t > tFin && t < tInt - .3 ? 1 : 0);
  if (t > tFin) { const w = [tw('seis', tFin), tw('siete', tFin), tw('ocho', tFin + 3)]; mk.slice(0, 3).forEach((m, i) => m.setAttribute('opacity', t > w[i] ? 1 : 0)); const w2 = [tw('cuatro', tFin), tw('siete', tw('cuatro', tFin))]; mk.slice(3).forEach((m, i) => m.setAttribute('opacity', t > w2[i] ? 1 : 0)); }
});
// opciones (mini cuadrículas)
function miniGrid(L, poly, x, y, sz) {
  const w = h('div', { class: 'abs strip frs', style: `left:${x}px;top:${y}px;width:${sz + 40}px;height:${sz + 70}px;padding:0` }, Z);
  const sv = s('svg', { width: sz + 40, height: sz + 70, style: 'position:absolute;left:0;top:0' }); w.appendChild(sv);
  const u = sz / 10, gx = v => 30 + v * u, gy = v => 54 + sz - v * u;
  for (let i = 0; i <= 10; i++) { s('line', { x1: gx(i), x2: gx(i), y1: gy(0), y2: gy(10), stroke: '#ddd6c6', 'stroke-width': 1.5 }, sv); s('line', { x1: gx(0), x2: gx(10), y1: gy(i), y2: gy(i), stroke: '#ddd6c6', 'stroke-width': 1.5 }, sv); }
  s('line', { x1: gx(0), x2: gx(10), y1: gy(0), y2: gy(0), stroke: INK, 'stroke-width': 3 }, sv); s('line', { x1: gx(0), x2: gx(0), y1: gy(0), y2: gy(10), stroke: INK, 'stroke-width': 3 }, sv);
  s('path', { d: 'M' + poly.map(p => `${gx(p[0])} ${gy(p[1])}`).join(' L') + ' Z', fill: '#8fcbe8', stroke: INK, 'stroke-width': 3 }, sv);
  s('circle', { cx: 30, cy: 28, r: 22, fill: INK }, sv); s('text', { x: 30, y: 38, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 700, fill: CREAM, 'font-family': 'Poppins' }, sv, L);
  [0, 5, 10].forEach(v => { s('text', { x: gx(v), y: gy(0) + 20, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, sv, v); s('text', { x: gx(0) - 8, y: gy(v) + 6, 'text-anchor': 'end', 'font-size': 16, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, sv, v); });
  return w;
}
const tOI = [SN(12).t0, SN(13).t0, SN(14).t0, SN(15).t0];
pc(strip(Z, '¿Dónde queda la estantería?', 540, 136, 50, 'teal'), SN(11).t0, tP0 - .1);
['A', 'B', 'C', 'D'].forEach((L, i) => pc(miniGrid(L, OPTP[L], i % 2 ? 580 : 180, 200 + Math.floor(i / 2) * 345, 260), tOI[i], tP0 - .1));
['A', 'B', 'C', 'D'].forEach((L, i) => {
  const w = miniGrid(L, OPTP[L], i % 2 ? 580 : 180, 140 + Math.floor(i / 2) * 345, 260);
  const tj = { A: tA, B: tAns, C: tC, D: tD }[L];
  pc(w, tAns - .1 + i * .08, tOut - .3, { extra: t => { const k = clamp((t - tj) / .35); if (L === 'B') { w.style.background = k > 0 ? GOLD : CREAM; return ` scale(${1 + .05 * k})`; } w.style.background = k > .5 ? '#f6c9c2' : CREAM; const f = clamp((t - tj - 2) / .5); w.style.opacity = 1 - .45 * f; return ` scale(${1 - .08 * f})`; } });
});
{ const b = tOut - .3;
  pc(strip(Z, 'A: gira al revés (antihorario)', 540, 850, 44, 'red'), tA + .2, tC - .2);
  pc(strip(Z, 'C: traslada sin girar', 540, 850, 48, 'red'), tC + .2, tD - .2);
  pc(strip(Z, 'D: cambia el 5 y el 3', 540, 850, 48, 'red'), tD + .2, b);
}
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);
// textos laterales
const side = (html, y, size, cls, a, b) => { const w = strip(Z, html, 865, y, Math.max(size, 38), cls); fit(w._e, 400, Math.max(size, 38)); return pc(w, a, b); };
side('1.º ↻ 90° horario', 230, 44, 'red', tPrim, SN(11).t0 - .3); side('alrededor de P', 330, 40, '', tw('alrededor', tPrim), SN(11).t0 - .3);
side('2.º →5  ↑3', 450, 52, 'teal', tSeg, SN(11).t0 - .3);
pc(h('div', { class: 'chip frs', style: 'left:40px;top:130px;font-size:36px;background:#C8102E;color:#fbf3e3' }, Z, 'PASO 1 · EL GIRO'), tP1s, tP2 - .2);
side('P no se mueve', 220, 40, 'ink', tEje, tP2 - .2); side('P = eje del giro', 310, 38, '', tw('eje', tEje), tP2 - .2);
side('brazo largo ↓', 420, 40, 'red', tAbajo, tP2 - .2); side('y de 4 a 1', 510, 40, '', t3c, tP2 - .2); side('lo que subía →', 600, 38, '', tSub, tP2 - .2);
pc(h('div', { class: 'chip frs', style: 'left:40px;top:130px;font-size:36px;background:#1F5F99;color:#fbf3e3' }, Z, 'PASO 2 · LA TRASLACIÓN'), tP2, tP3 - .2);
side('→5  ↑3', 220, 56, 'teal', tAv, tP3 - .2); side('cada esquina', 320, 38, '', tAv + .3, tP3 - .2);
side('P(1, 4) → P(6, 7)', 440, 40, 'gold', tPP, tP3 - .2); sfx('ding', tPP + .5, .6);
pc(h('div', { class: 'chip frs', style: 'left:40px;top:130px;font-size:36px;background:#e8ad2e;color:#1B2B44' }, Z, 'PASO 3 · DÓNDE QUEDA'), tP3, tInt - .3);
side('x: de 6 a 7', 230, 46, '', tw('seis', tFin), tInt - .3); side('y: de 4 a 7', 340, 46, '', tw('cuatro', tFin), tInt - .3); side('brazo hasta x = 8', 450, 40, 'gold', tw('ocho', tFin + 3), tInt - .3);
{ const a = tInt, b = tEd - .25;
  pc(strip(Z, 'Queda junto al pasillo de carga ✔', 540, 200, 54, 'teal'), tw('pasillo', a), b);
  pc(strip(Z, 'frente al muelle', 540, 330, 66, ''), tw('muelle', a), b);
  pc(strip(Z, '🚚 el camión carga a tiempo', 540, 470, 58, 'gold'), tw('camion', a), b); sfx('ding', tw('camion', a), .6);
}
pc(h('div', { class: 'chip frs', style: 'left:40px;top:130px;font-size:36px;background:#C8102E;color:#fbf3e3' }, Z, 'EL ERROR DE EDWIN'), tEd, tAns - .3);
side('→3 ↑5 al revés', 230, 44, 'red', t35, tAns - .3);
side('2 casillas más', 340, 40, '', tw('casillas', tTapa), tAns - .3); side('a la izquierda', 420, 40, '', tw('casillas', tTapa) + .2, tAns - .3);
side('¡tapa el pasillo!', 520, 44, 'red', tw('tapa', tTapa), tAns - .3); sfx('err', tw('tapa', tTapa), .8);
buildOutro({ t0: tOut, t3: SN(42).t0, t5: tw('sigue', SN(42).t0), tLink });
buildSubs(SENTS.map((x, i) => i === 43 ? Object.assign({}, x, { es: '' }) : x), EN, { from: 5 });
buildHeader('Plano cartesiano: desplazamientos y puntos cardinales');
buildCover({
  bg0: '#FFF6E4', bg1: '#E3ECF6', tema1: 'Plano cartesiano:', tema1Size: 88, tema2: 'desplazamientos y puntos cardinales', tema2Size: 52, historieta: 'la estantería de Tatiana',
  gancho1: 'Girar primero,', gancho2: 'trasladar después', ganchoSize: 104, pregunta: 'RETO 2 · PREGUNTA 7', artY: 690, artH: 560, artView: '0 60 1010 660',
  art: svg => { const sc = makeScene(svg, { id: 'c' }); return t => sc({ poly: E0, P: [1, 4], truckX: lerp(1100, 790, clamp(t / 4)), clock: '⏱ 10 min', tat: { mood: -1, look: .2, handR: [36, -6] }, edw: { hide: true }, qm: 1, qmX: 150, qmY: 440 }, t); },
});
document.fonts.ready.then(() => { refitAll(); window.READY = true; });
