/* Video 02 · Reto 2 · Pregunta 2 · Mediana de los tiempos de una nadadora (Santa Marta)
   Paleta «Caribe de mañana» · Papel recortado · respuesta C */
const VIDEO = {
  dur: 131.4,
  css: { '--ink': '#1D3557', '--inkrgb': '29,53,87', '--shadow': '29,53,87', '--cream': '#fbf3e3', '--data': '#2A9D8F', '--hi': '#F4A261' },
};
const EN = ["The median with no middle value.", "Santa Marta Bay, 5:30 in the morning:", "Yuliana has only one chance to get into the open-water championship, and her coach will decide with a single number.",
  "Yuliana swims one kilometer in the open sea and writes down her time, in minutes, in her last 6 training sessions:", "24, 20, 18, 19, 22 and 21.",
  "Wilson, her coach, wants the typical time, the one a bad day can't drag along:", "the median.", "What is the median of the swimmer's times?",
  "A says 18.5 minutes.", "B, 20 minutes.", "C, 20.5 minutes.", "And D, 20.7 minutes.", "Pause and try it.", "Step 1:", "we order the times from least to greatest:",
  "18, 19, 20, 21, 22 and 24.", "Step 2:", "there are 6 values, an even number, so there is no value right in the middle:", "there are 2, the third and the fourth, 20 and 21.",
  "Step 3:", "the median is the midpoint between them:", "20 + 21, 41, divided by 2:", "20.5 minutes.", "In the water:",
  "she swam half of her sessions in less than 20 and a half minutes, and the other half in more.", "That's the real pace at which Yuliana reaches the buoy.",
  "But Wilson takes the notebook just as it's written, without ordering it, and looks for the middle values:", "18 and 19.",
  "He gets 18.5, and for a moment he thinks Yuliana is 2 minutes faster than she is:", "with that number, he'd sign her up for a race she can't win yet.",
  "The answer is C:", "20.5 minutes.", "A is Wilson's mistake:", "he looked for the middle without ordering.", "B keeps only one of the 2 middle values.",
  "And D is the mean:", "124 divided by 6, about 20.7; it's another measure, not the median.", "What topic do you want to see solved?", "Write it in the comments.",
  "Save the playlist for your reviews, and follow AlexRMate.", "Follow the link to get Saber 11 math study material."];
const TUR = '#2A9D8F', COR = '#F07167', INK = '#1D3557', GOLD = '#e8ad2e', RED = '#c94336', CREAM = '#fbf3e3', SAND = '#f6e3c4';
const tw = (p, after = 0) => { const w = WORDS.find(w => w[0].startsWith(p) && w[1] >= after - .05); return w ? w[1] : after; };
const SN = i => SENTS[i];
const RAW = [24, 20, 18, 19, 22, 21], SORT = [18, 19, 20, 21, 22, 24];
const fmtMin = v => { const m = Math.floor(v), s = Math.round((v - m) * 60); return `${m}:${String(s).padStart(2, '0')}`; };

/* tiempos clave */
const NUMW = ['veinticuatro', 'veinte', 'dieciocho', 'diecinueve', 'veintidos', 'veintiuno'];
const tRaw = []; { let a = SN(4).t0; for (const w of NUMW) { const tt = tw(w, a); tRaw.push(tt); a = tt + .05; } }
const tSorted = []; { let a = SN(15).t0; for (const w of ['dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidos', 'veinticuatro']) { const tt = tw(w, a); tSorted.push(tt); a = tt + .05; } }
const tP0 = SN(12).t0, tP1 = SN(12).t1 + .3;
const tP1s = SN(13).t0, tOrd = SN(14).t0, tP2 = SN(16).t0, tPar = tw('par', SN(17).t0), tMid = tw('medio', SN(17).t0), t34 = tw('tercero', SN(18).t0), tP3 = SN(19).t0, tSum = SN(21).t0, tRes = SN(22).t0,
  tInt = SN(23).t0, tHalf = SN(24).t0, tBoya = SN(25).t0, tW = SN(26).t0, tSin = tw('sin', tW), tCen = tw('centro', tW), t185 = SN(28).t0, tIns = SN(29).t0,
  tAns = SN(30).t0, tA = SN(32).t0, tB = SN(34).t0, tD = SN(35).t0, tOut = SN(37).t0, tLink = SN(40).t0;
const mtime = t => (t >= tP0 && t < tP1) ? tP0 : t;

/* ======================= ESCENA (mini película) ======================= */
function makeScene(svg, opt = {}) {
  const defs = s('defs', {}, svg);
  const gr = s('linearGradient', { id: 'sky' + opt.id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  s('stop', { offset: 0, 'stop-color': '#bfe9e2' }, gr); s('stop', { offset: .75, 'stop-color': '#ffe7d3' }, gr);
  const cam = s('g', {}, svg);
  s('rect', { x: -400, y: -300, width: 1810, height: 1100, fill: `url(#sky${opt.id})` }, cam);
  const sun = s('g', {}, cam); s('circle', { cx: 820, cy: 150, r: 46, fill: '#ffd27a' }, sun);
  const rays = s('g', { stroke: '#ffd98f', 'stroke-width': 6, 'stroke-linecap': 'round' }, sun);
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; s('line', { x1: 820 + Math.cos(a) * 60, y1: 150 + Math.sin(a) * 60, x2: 820 + Math.cos(a) * 82, y2: 150 + Math.sin(a) * 82 }, rays); }
  const clouds = []; [[160, 90, 1], [520, 60, .8], [960, 110, .9]].forEach(([x, y, k]) => { const g = s('g', {}, cam); [[0, 0, 30], [30, -12, 36], [64, 0, 28]].forEach(([dx, dy, r]) => s('circle', { cx: x + dx * k, cy: y + dy * k, r: r * k, fill: '#ffffff', opacity: .9 }, g)); clouds.push(g); });
  // Sierra y el Morro
  s('path', { d: 'M-300 330 L-80 190 L80 260 L230 170 L380 300 L460 330 Z', fill: '#8fbf9f', style: 'filter:drop-shadow(0 -3px 3px rgba(29,53,87,.15))' }, cam);
  s('path', { d: 'M-300 340 L0 250 L160 300 L320 240 L470 340 Z', fill: '#6fa585' }, cam);
  const morro = s('g', {}, cam); s('path', { d: 'M700 335 Q720 250 760 240 Q800 250 812 335 Z', fill: '#b98a7c' }, morro); s('rect', { x: 752, y: 210, width: 10, height: 34, fill: '#fbf3e3' }, morro); s('rect', { x: 749, y: 204, width: 16, height: 8, fill: COR }, morro);
  const lighthouse = s('circle', { cx: 757, cy: 208, r: 14, fill: 'rgba(255,214,140,.6)' }, morro);
  // mar en franjas
  const sea = []; const SC = ['#7fd1c3', '#5cc0b1', '#48b5a6', '#2A9D8F', '#238b7e'];
  SC.forEach((c, k) => { const p = s('path', { fill: c }, cam); sea.push([p, 335 + k * 44, k]); });
  // boyas
  const buoy = (x, lab) => { const g = s('g', {}, cam); s('path', { d: `M${x - 18} 0 Q${x} -40 ${x + 18} 0 Z`, fill: COR }, g); s('rect', { x: x - 20, y: -4, width: 40, height: 10, rx: 5, fill: '#fbf3e3' }, g); s('text', { x, y: -50, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, g, lab); return g; };
  const b0 = buoy(150, '0 km'), b1 = buoy(880, '1 km'); b0.setAttribute('transform','translate(0 440)'); b1.setAttribute('transform','translate(0 440)');
  const lane = s('path', { d: 'M150 420 L880 420', stroke: '#fbf3e3', 'stroke-width': 3, 'stroke-dasharray': '10 12', fill: 'none' }, cam);
  // nadadores fantasma (carrera de ordenamiento)
  const ghostsG = s('g', {}, cam), ghosts = RAW.map((v, i) => { const g = s('g', {}, ghostsG); s('ellipse', { cx: 0, cy: 6, rx: 30, ry: 7, fill: 'rgba(255,255,255,.5)' }, g); s('circle', { cx: 0, cy: 0, r: 14, fill: '#e8b996' }, g); s('path', { d: 'M-14 -2 Q0 -22 14 -2 Z', fill: i === 2 ? GOLD : '#fbf3e3' }, g); const arm = s('path', { fill: 'none', stroke: '#e8b996', 'stroke-width': 7, 'stroke-linecap': 'round' }, g); const lb = s('text', { x: -26, y: 8, 'text-anchor': 'end', 'font-size': 28, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, g, v); const rk = s('g', { opacity: 0 }, g); s('circle', { cx: 46, cy: -2, r: 18, fill: INK }, rk); const rt = s('text', { x: 46, y: 6, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 700, fill: CREAM, 'font-family': 'Poppins' }, rk, ''); return { g, arm, lb, rk, rt }; });
  // nadadora protagonista en el agua
  const sw = s('g', {}, cam); s('ellipse', { cx: 0, cy: 8, rx: 46, ry: 10, fill: 'rgba(255,255,255,.65)' }, sw); s('circle', { cx: 0, cy: 0, r: 19, fill: '#c98d64' }, sw); s('path', { d: 'M-19 -2 Q0 -28 19 -2 Z', fill: COR }, sw); s('rect', { x: 4, y: -6, width: 15, height: 7, rx: 3, fill: INK }, sw);
  const swArm = s('path', { fill: 'none', stroke: '#c98d64', 'stroke-width': 10, 'stroke-linecap': 'round' }, sw);
  const splash = s('g', {}, cam); const spl = []; for (let i = 0; i < 9; i++) spl.push(s('circle', { r: 6, fill: '#ffffff' }, splash));
  // arena
  s('path', { d: 'M-300 560 Q200 530 520 556 T1310 548 L1310 900 L-300 900 Z', fill: SAND, style: 'filter:drop-shadow(0 -4px 4px rgba(29,53,87,.15))' }, cam);
  const foam = s('path', { fill: 'none', stroke: '#ffffff', 'stroke-width': 6, 'stroke-linecap': 'round' }, cam);
  [[80, 660], [940, 640], [600, 690]].forEach(([x, y]) => s('ellipse', { cx: x, cy: y, rx: 12, ry: 5, fill: '#e9cfa6' }, cam));
  // palmera
  const palm = s('g', {}, cam); s('path', { d: 'M960 700 Q950 560 990 470', stroke: '#9c6b43', 'stroke-width': 18, fill: 'none', 'stroke-linecap': 'round' }, palm);
  const leaves = s('g', {}, palm); for (let k = 0; k < 6; k++) s('path', { d: 'M0 0 Q60 -30 120 10 Q60 -8 0 0 Z', fill: k % 2 ? '#3f8f6b' : '#5aa77f', transform: `rotate(${-150 + k * 50})` }, leaves);
  // personajes
  const yul = makePerson(cam, { skin: '#c98d64', skinD: '#ad7552', hair: '#2b1d1a', coat: TUR, coatD: '#22857a', pants: '#c98d64', shoe: '#c98d64', hat: COR, hatB: COR, seed: 1.7, hairD: 'M-25 -34 Q-24 -62 2 -61 Q26 -60 26 -36 Q12 -52 -6 -48 Q-18 -44 -25 -30 Z' });
  const wil = makePerson(cam, { skin: '#8d5a3b', skinD: '#74482e', hair: '#1c1412', coat: COR, coatD: '#d65d55', pants: '#264653', hat: INK, hatB: INK, beard: true, seed: 3.1 });
  const note = s('g', {}, wil.held); s('rect', { x: -4, y: -34, width: 42, height: 54, rx: 4, fill: '#fffdf7', stroke: INK, 'stroke-width': 2 }, note); for (let k = 0; k < 4; k++) s('line', { x1: 2, x2: 32, y1: -24 + k * 10, y2: -24 + k * 10, stroke: '#9fb3c8', 'stroke-width': 2 }, note);
  const towel = s('path', { fill: '#fbf3e3', opacity: 0 }, cam);
  // cronómetro
  const cr = s('g', { style: 'filter:drop-shadow(5px 7px 4px rgba(29,53,87,.25))' }, cam);
  s('rect', { x: 24, y: 24, width: 260, height: 96, rx: 18, fill: INK }, cr); s('circle', { cx: 74, cy: 72, r: 28, fill: '#fbf3e3' }, cr); s('rect', { x: 68, y: 34, width: 12, height: 10, fill: '#fbf3e3' }, cr);
  const crH = s('line', { x1: 74, y1: 72, stroke: COR, 'stroke-width': 4, 'stroke-linecap': 'round' }, cr);
  const crT = s('text', { x: 190, y: 88, 'text-anchor': 'middle', 'font-size': 50, 'font-weight': 700, fill: '#fbf3e3', 'font-family': 'Poppins' }, cr, '');
  // formulario de inscripción
  const form = s('g', { style: 'filter:drop-shadow(6px 9px 5px rgba(29,53,87,.28))' }, cam);
  s('rect', { x: -170, y: -110, width: 340, height: 220, rx: 12, fill: '#fffdf7', stroke: INK, 'stroke-width': 3 }, form);
  s('text', { x: 0, y: -64, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, form, 'INSCRIPCIÓN');
  const fT1 = s('text', { x: 0, y: -16, 'text-anchor': 'middle', 'font-size': 32, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, form, '');
  const fT2 = s('text', { x: 0, y: 28, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, form, '');
  const fSt = s('g', {}, form); const fSr = s('rect', { x: -120, y: 46, width: 240, height: 52, rx: 8, fill: 'none', 'stroke-width': 5 }, fSt); const fSt2 = s('text', { x: 0, y: 84, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, 'font-family': 'Poppins' }, fSt, '');
  const qm = s('text', { 'font-size': 64, 'font-weight': 700, fill: RED, 'font-family': 'Poppins' }, cam, '?');
  // regla 20–21
  const ruler = s('g', {}, cam);
  s('rect', { x: 300, y: 210, width: 560, height: 70, rx: 8, fill: '#fbe7a6', stroke: INK, 'stroke-width': 3 }, ruler);
  for (let k = 0; k <= 12; k++) { const x = 340 + k * 40; s('line', { x1: x, x2: x, y1: 210, y2: k % 6 === 0 ? 250 : 232, stroke: INK, 'stroke-width': 3 }, ruler); }
  s('text', { x: 340, y: 316, 'text-anchor': 'middle', 'font-size': 32, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, ruler, '20 min'); s('text', { x: 820, y: 316, 'text-anchor': 'middle', 'font-size': 32, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, ruler, '21 min');
  const flag = s('g', {}, ruler); s('line', { x1: 0, y1: 0, x2: 0, y2: -80, stroke: INK, 'stroke-width': 4 }, flag); s('path', { d: 'M0 -80 L54 -66 L0 -52 Z', fill: GOLD }, flag);
  const flT = s('text', { x: 0, y: 120, 'text-anchor': 'middle', 'font-size': 36, 'font-weight': 700, fill: '#b07d10', 'font-family': 'Poppins' }, flag, '20,5');

  return function upd(S, t) {
    T(rays, `rotate(${t * 7} 820 150)`); clouds.forEach((c, k) => T(c, `translate(${((t * (6 + k * 3)) % 1300) - 200} 0)`));
    lighthouse.setAttribute('opacity', .4 + .4 * Math.max(0, Math.sin(t * 3)));
    sea.forEach(([p, y, k]) => { let d = `M-300 ${y}`; for (let x = -300; x <= 1310; x += 40) d += ` L${x} ${y + Math.sin(x * .018 + t * (1.2 + k * .3) + k) * (3 + k * 1.5)}`; d += ' L1310 900 L-300 900 Z'; p.setAttribute('d', d); });
    let fd = 'M-300 560'; for (let x = -300; x <= 1310; x += 30) fd += ` L${x} ${552 + Math.sin(x * .03 + t * 2) * 4 + Math.sin(t * 1.3) * 6}`; foam.setAttribute('d', fd);
    T(leaves, `translate(990 470) rotate(${Math.sin(t * 1.5) * 4})`);
    // nadadora
    const so = S.swim; sw.setAttribute('opacity', so ? 1 : 0);
    if (so) { const x = so.x, y = so.y ?? 430 + Math.sin(t * 3) * 3; T(sw, `translate(${x} ${y})`); const a = t * 7; swArm.setAttribute('d', `M0 0 Q${Math.cos(a) * 30} ${-Math.abs(Math.sin(a)) * 36} ${Math.cos(a) * 40} ${Math.sin(a) * 10}`); }
    const sp = S.splash || 0; splash.setAttribute('opacity', sp > 0 && sp < 1 ? 1 : 0); spl.forEach((c, i) => { const a = -Math.PI / 2 + (i - 4) * .3; c.setAttribute('cx', (S.splashX || 640) + Math.cos(a) * sp * 90); c.setAttribute('cy', 470 + Math.sin(a) * sp * 90 + sp * sp * 120); c.setAttribute('r', 7 * (1 - sp) + 2); });
    // carrera de fantasmas
    const gr2 = S.ghosts || 0; ghostsG.setAttribute('opacity', gr2);
    if (gr2) ghosts.forEach((g, i) => { const v = RAW[i], fin = S.gFin[i], st = S.gStart, p = clamp((t - st) / (fin - st)), x = 150 + 610 * minJerk(p), y = 348 + i * 38; T(g.g, `translate(${x} ${y})`); const a = t * 8 + i; g.arm.setAttribute('d', p < 1 ? `M0 0 Q${Math.cos(a) * 20} ${-Math.abs(Math.sin(a)) * 22} ${Math.cos(a) * 26} ${Math.sin(a) * 6}` : 'M0 0'); const rk = SORT.indexOf(v) + 1; g.rk.setAttribute('opacity', p >= 1 && S.ranks ? 1 : 0); g.rt.textContent = rk + '.º'; g.rk.querySelector('circle').setAttribute('fill', S.hl && S.hl.includes(rk) ? GOLD : INK); g.lb.setAttribute('fill', S.hl && S.hl.includes(rk) ? '#b07d10' : INK); });
    // personajes
    const Y = S.yul || {}, W = S.wil || {};
    yul(Object.assign({ x: 560, y: 640, sc: 1.15 }, Y), t); yul.g.setAttribute('opacity', Y.hide ? 0 : 1);
    wil(Object.assign({ x: 240, y: 655, sc: 1.2 }, W), t); wil.g.setAttribute('opacity', W.hide ? 0 : 1);
    note.setAttribute('opacity', W.note ?? 1);
    // cronómetro
    cr.setAttribute('opacity', S.crono ?? 1); crT.textContent = S.cronoT || '0:00'; const ca = (S.cronoA || 0) * Math.PI * 2; crH.setAttribute('x2', 74 + Math.sin(ca) * 22); crH.setAttribute('y2', 72 - Math.cos(ca) * 22);
    // formulario
    form.setAttribute('opacity', S.form || 0); if (S.form) { T(form, `translate(${S.formX ?? 760} ${S.formY ?? 260}) rotate(-3) scale(${.6 + .4 * S.form})`); fT1.textContent = S.f1 || ''; fT2.textContent = S.f2 || ''; fT2.setAttribute('fill', S.f2c || INK); fSt.setAttribute('opacity', S.fst || 0); fSr.setAttribute('stroke', S.fstc || RED); fSt2.setAttribute('fill', S.fstc || RED); fSt2.textContent = S.fstT || ''; }
    qm.setAttribute('opacity', S.qm || 0); if (S.qm) { qm.setAttribute('x', S.qmX || 300); qm.setAttribute('y', (S.qmY || 380) - 10 * Math.abs(Math.sin(t * 6))); }
    ruler.setAttribute('opacity', S.ruler || 0); if (S.ruler) { const v = S.flagV ?? 20.5; T(flag, `translate(${340 + (v - 20) * 480} 210)`); flT.textContent = String(v.toFixed(1)).replace('.', ','); }
    const z = S.zoom || 1; T(cam, `translate(505 360) scale(${z}) translate(${-(S.zx ?? 505)} ${-(S.zy ?? 360)}) translate(${jit(t, 4, 1.2)} 0)`);
  };
}

/* ======================= ARMADO ======================= */
boot(VIDEO);
const BG = h('div', { id: 'bg', style: 'background:linear-gradient(180deg,#D8F3EE 0%,#FFF1DC 60%,#D8F3EE 100%)' }, ST);
const bgs = s('svg', { width: 1080, height: 1920, style: 'position:absolute;left:0;top:0' }); BG.appendChild(bgs);
const bgW = []; for (let k = 0; k < 3; k++) bgW.push(s('path', { fill: ['#c6ece5', '#b8e6dd', '#a9dfd4'][k], opacity: .55 }, bgs));
CUSTOM.push(t => bgW.forEach((p, k) => { const y = 820 + k * 40; let d = `M0 ${y}`; for (let x = 0; x <= 1080; x += 40) d += ` L${x} ${y + Math.sin(x * .012 + t * (.6 + k * .2) + k) * 10}`; p.setAttribute('d', d + ' L1080 1920 L0 1920 Z'); }));
h('div', { id: 'lija' }, ST);
const TOP = h('div', { class: 'abs', style: 'left:0;top:0;width:1080px;height:960px;z-index:12' }, ST);
const MW = h('div', { id: 'movieW' }, ST);
const MV = s('svg', { id: 'movie', width: 1010, height: 720, viewBox: '0 0 1010 720' }); MW.appendChild(MV);
const scene = makeScene(MV, { id: 'm' });

/* ---------- estado de la película ---------- */
const gStart1 = tOrd + .2, gFin1 = RAW.map(v => tSorted[SORT.indexOf(v)]);
const gStart2 = tHalf - 1.2, yFin2 = tw('veinte', tHalf) + .3;   // Yuliana llega a 20,5
const gFin2 = RAW.map(v => gStart2 + (v - 15) / (20.5 - 15) * (yFin2 - gStart2));
const yulW = walker([[5.4, 7.0, 520, 700], [SN(7).t0 - 1.0, SN(7).t0 + .6, 760, 380], [tAns + 2.2, tAns + 3.6, 380, 470]], 520);
CUSTOM.push(t0 => {
  const t = mtime(t0), S = {};
  const yw = yulW(t);
  S.yul = { x: yw.x, d: yw.d, moving: yw.moving, face: yw.face };
  S.wil = { x: 240, face: 1, mood: 0, handR: [30, 0], note: 1 };
  // nadando: del agua hasta salir
  const inWater = t >= 7.0 && t < SN(7).t0 - 1.0;
  if (t < 5) { S.yul.x = 520; S.yul.mood = 0; S.yul.handR = [26, -30]; S.yul.handL = [-26, -28]; S.wil.mood = -1; S.wil.handR = [36, -20]; }
  if (inWater) { S.yul.hide = true; const lap = 9.5; const p = ((t - 7.0) % lap) / lap; S.swim = { x: 150 + 730 * p }; }
  S.splash = t > 6.8 && t < 7.8 ? (t - 6.8) : 0; S.splashX = 700;
  if (t > SN(7).t0 - 1.0 && t < SN(7).t0 + .6) { S.splash = 0; }
  // cronómetro
  S.cronoT = '0:00';
  if (t < 16.4) { const v = clamp((t - 7) / 9) * 21.5; S.cronoT = fmtMin(v); S.cronoA = v; }
  else if (t < SN(7).t0) { let k = -1; tRaw.forEach((tt, i) => { if (t >= tt) k = i; }); const v = k < 0 ? 0 : RAW[k]; S.cronoT = k < 0 ? '0:00' : `${v}:00`; S.cronoA = v; S.wil.handR = [36 + Math.sin(t * 9) * 4, 14]; S.wil.handL = [44, 26]; S.wil.look = .2; }
  else if (t < tP1s) { S.cronoT = '¿?'; }
  else if (t < tP3) { S.cronoT = '—'; S.crono = .0; }
  if (t > SN(5).t0 && t < SN(7).t0) { S.qm = clamp((t - SN(5).t0) / .3) * (t < SN(6).t0 ? 1 : 0); S.qmX = 270; S.qmY = 380; S.wil.mood = -1; }
  if (t > SN(7).t0 && t < tP0 + 1) { S.yul.mood = -1; S.yul.handR = [20, -20]; S.qm = 1; S.qmX = 430; S.qmY = 360; S.wil.handR = [56, -14]; }
  // carrera ordenada (paso 1–2)
  if (t > tP1s && t < tP3) { S.ghosts = clamp((t - tP1s) / .4) * (1 - clamp((t - tP3 + .4) / .4)); S.gStart = gStart1; S.gFin = gFin1; S.ranks = true; S.crono = 0; S.yul.mood = 0; S.yul.handR = undefined;
    if (t > t34) S.hl = [3, 4]; S.wil.mood = t > t34 ? 1 : 0; }
  // paso 3: regla y cronómetro 20:30
  if (t > tP3 && t < tInt) { S.ruler = clamp((t - tP3 - .2) / .4); S.flagV = lerp(20, 20.5, minJerk(prog(t, tSum, tRes - tSum + .3))); S.crono = 1; S.cronoT = t > tRes ? '20:30' : fmtMin(S.flagV); S.cronoA = S.flagV; S.yul.mood = t > tRes ? 1 : 0; }
  // interpretación: Yuliana nada a ritmo 20,5
  if (t > tInt && t < tW) {
    S.yul.hide = true; S.crono = 1;
    const p = clamp((t - gStart2) / (yFin2 - gStart2)); S.swim = { x: 150 + 730 * minJerk(p) * .98 + 4, y: 560 - 46 };
    S.ghosts = clamp((t - tInt) / .4) * (1 - clamp((t - tW + .3) / .3)); S.gStart = gStart2; S.gFin = gFin2; S.ranks = false;
    const el = clamp((t - gStart2) / (yFin2 - gStart2)) * 20.5; S.cronoT = t >= yFin2 ? '20:30' : fmtMin(el); S.cronoA = el;
    if (t < gStart2) S.swim = { x: 154, y: 514 };
  }
  if (t > tInt && t < tBoya + 3 && t > yFin2) S.yul.hide = true;
  // error de Wilson
  if (t > tW && t < tAns) { S.yul.x = 470; S.yul.hide = false; S.yul.d = 0; S.yul.moving = false; S.wil.look = .25; S.wil.handR = [40, -10]; S.crono = 0;
    if (t > t185) { S.form = clamp((t - t185) / .4); S.f1 = 'Prueba élite'; S.f2 = 'Ritmo: 18,5 min'; S.f2c = RED; S.fst = clamp((t - tIns) / .25); S.fstT = '¿INSCRITA?'; S.fstc = RED; S.wil.mood = 1; S.yul.mood = 2; } }
  if (t > tAns && t < tOut) { S.form = 1; S.f1 = 'Prueba élite'; S.f2 = t < tAns + .8 ? 'Ritmo: 18,5 min' : 'Ritmo real: 20,5 min'; S.f2c = t < tAns + .8 ? RED : '#1f7a4d'; S.fst = clamp((t - tAns - 1) / .25); S.fstT = 'A ENTRENAR ✔'; S.fstc = '#1f7a4d'; S.yul.mood = 1; S.wil.mood = t > tA && t < tB ? -1 : 1; S.crono = 0; S.wil.handR = t > tA && t < tB ? [20, -60] : [40, -10]; }
  if (t > tOut) { S.yul.mood = 1; S.wil.mood = 1; S.yul.handR = [30, -90 + 10 * Math.sin(t * 7)]; S.wil.handR = [30, -90 + 10 * Math.sin(t * 7 + 1)]; S.crono = 0; S.yul.x = 470; S.yul.d = 0; S.yul.moving = false; S.yul.face = -1; }
  if (t > SN(7).t0 + .6 && t < tInt) { S.yul.x = 380; }
  scene(S, t);
});

/* ======================= ZONA DE ARRIBA ======================= */
const Z = TOP;
{ const b = SN(3).t0 - .2;
  pc(strip(Z, '5:30 a. m. · Bahía de Santa Marta', 540, 170, 46, 'teal'), 5.0, b);
  pc(strip(Z, '1 solo cupo', 540, 280, 150, '', { style: `color:${COR}` }), tw('opcion', 5), b); sfx('thud', tw('opcion', 5), .6);
  pc(strip(Z, 'campeonato de aguas abiertas', 540, 500, 54, 'ink'), tw('campeonato', 5), b);
  pc(strip(Z, 'se decide con UN número', 540, 640, 66, 'gold'), tw('numero', 5), b);
}
{ const b = SN(4).t0 - .25;
  pc(strip(Z, 'Yuliana nada 1 km en mar abierto', 540, 170, 54, 'teal'), SN(3).t0, b);
  pc(strip(Z, '⏱ tiempo en minutos', 540, 300, 64, ''), tw('minutos', SN(3).t0), b);
  pc(strip(Z, 'últimos 6 entrenamientos', 540, 440, 72, 'gold'), tw('ultimos', SN(3).t0), b);
}
// tarjetas de los 6 tiempos
const CX = i => 105 + i * 174, CY = 230;
const cards = RAW.map((v, i) => {
  const c = h('div', { class: 'abs strip frs', style: `left:0;top:0;width:150px;height:150px;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:66px;line-height:1` }, Z, `<div>${v}</div><div style="font-size:22px;color:#5b6b80;margin-top:6px">min</div>`);
  const tag = h('div', { class: 'abs', style: 'left:0;top:-30px;width:150px;text-align:center;font:700 22px/1 Poppins;color:#1D3557' }, c, `Entreno ${i + 1}`);
  c._tag = tag; return c;
});
const rawPos = RAW.map((v, i) => i), sortPos = RAW.map(v => SORT.indexOf(v));
const ordWin = [[SN(4).t0 - .1, SN(7).t0 - .2], [tP1s - .1, tW + 3.5 + 99]];
CUSTOM.push(t => {
  const vis = (t >= SN(4).t0 - .1 && t < SN(7).t0) || (t >= tP1s && t < tAns - .2);
  cards.forEach((c, i) => {
    let a = vis ? 1 : 0; if (t < tRaw[i] - .05) a = 0;
    const pIn = clamp((t - (t < tP1s ? tRaw[i] - .05 : tP1s)) / .45), e = spring(pIn * 1.2, 14, .5);
    // orden: sin ordenar → ordenado (tOrd) → sin ordenar (tSin)
    const k1 = inOut(prog(t, tOrd + .2 + i * .08, .9)), k2 = inOut(prog(t, tSin + i * .06, .9));
    const pos = lerp(lerp(rawPos[i], sortPos[i], k1), rawPos[i], k2);
    const lift = Math.sin(Math.PI * k1) * -70 * (i % 2 ? 1 : -1) + Math.sin(Math.PI * k2) * -60;
    const x = CX(pos) - 75, y = CY + lift;
    const out = clamp((t - (tAns - .6)) / .4);
    c.style.visibility = a ? 'visible' : 'hidden';
    c.style.opacity = a * clamp(pIn * 4) * (1 - out);
    const sc = (.55 + .45 * e) * (1 + .1 * Math.max(0, 1 - Math.abs(t - (tSorted[sortPos[i]] + .2)) / .3) * (t > SN(15).t0 && t < tP2 ? 1 : 0));
    c.style.transform = `translate(${x}px,${y - 60 * (1 - e) + out * 200}px) rotate(${(1 - e) * .2 + jit(t, i, .01)}rad) scale(${sc})`;
    // colores por escena
    const sp = sortPos[i];
    let bg = CREAM, col = INK;
    if (t > t34 && t < tInt && (sp === 2 || sp === 3)) { bg = GOLD; }
    if (t > tHalf && t < tW) { bg = sp < 3 ? '#bfe6df' : '#f9c9c0'; }
    if (t > tCen && t < tAns) { if (i === 2 || i === 3) { bg = '#f6b3a9'; col = RED; } }
    if (t > SN(5).t0 && t < SN(7).t0 && v24(i)) { bg = '#dfe3ea'; }
    c.style.background = bg; c.style.color = col;
  });
});
function v24(i) { return RAW[i] === 24; }
{ const a = SN(5).t0, b = SN(7).t0 - .2;
  pc(strip(Z, '☁ un mal día', CX(0), 400, 34, 'ink'), tw('mal', a), b);
  pc(strip(Z, 'Tiempo típico =', 540, 520, 64, ''), tw('tipico', a), b);
  pc(strip(Z, 'LA MEDIANA', 540, 640, 120, 'gold'), SN(6).t0, b); sfx('ding', SN(6).t0, .5);
}
// opciones
const OPTS = [['A', '18,5 minutos'], ['B', '20 minutos'], ['C', '20,5 minutos'], ['D', '20,7 minutos']];
const optEls = OPTS.map(([L, txt], i) => {
  const x = i % 2 ? 790 : 290, y = 300 + Math.floor(i / 2) * 230;
  const w = strip(Z, `<span style="display:inline-block;width:1.2em;height:1.2em;border-radius:50%;background:#1D3557;color:#fbf3e3;text-align:center;margin-right:.3em">${L}</span>${txt}`, x, y, 56, '');
  return w;
});
const qO = strip(Z, '¿Cuál es la mediana?', 540, 160, 64, 'teal'); pc(qO, SN(7).t0, SN(12).t0 - .1);
const tOptIn = [SN(8).t0, SN(9).t0, SN(10).t0, SN(11).t0];
optEls.forEach((w, i) => { pc(w, tOptIn[i], SN(12).t0 - .1); });
// opciones en la respuesta
const optEls2 = OPTS.map(([L, txt], i) => {
  const x = i % 2 ? 790 : 290, y = 200 + Math.floor(i / 2) * 200;
  const w = strip(Z, `<span style="display:inline-block;width:1.2em;height:1.2em;border-radius:50%;background:#1D3557;color:#fbf3e3;text-align:center;margin-right:.3em">${L}</span>${txt}`, x, y, 52, '');
  return w;
});
optEls2.forEach((w, i) => {
  const L = OPTS[i][0], tj = { A: tA, B: tB, C: tAns, D: tD }[L];
  pc(w, tAns - .1 + i * .08, tOut - .3, { extra: t => { const k = clamp((t - tj) / .35); if (L === 'C') { w._e.style.background = k > 0 ? GOLD : CREAM; return ` scale(${1 + .08 * k})`; } w._e.style.background = k > .5 ? '#f6c9c2' : CREAM; const f = clamp((t - tj - 2.5) / .5); w._e.style.opacity = 1 - .45 * f; return ` scale(${1 - .1 * f})`; } });
});
{ const b = tOut - .3;
  pc(strip(Z, '✔ 20,5 min', 540, 620, 100, 'gold'), tRes > 0 ? SN(31).t0 : 0, tA - .2); sfx('ding', SN(31).t0, .8);
  pc(strip(Z, 'A: el centro sin ordenar (18 y 19)', 540, 640, 46, 'red'), tA + .3, tB - .2);
  pc(strip(Z, 'B: solo uno de los dos centrales', 540, 640, 46, 'red'), tB + .3, tD - .2);
  pc(strip(Z, 'D: promedio = 124 ÷ 6 ≈ 20,7', 540, 640, 50, 'red'), tw('veinticuatro', tD) - .2, b);
  pc(strip(Z, 'otra medida, no la mediana', 540, 760, 46, 'ink'), tw('otra', tD), b);
}
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);
// paso 1
{ const a = tP1s, b = tP2 - .2;
  pc(h('div', { class: 'chip frs', style: 'left:330px;top:440px;font-size:42px;background:#2A9D8F;color:#fbf3e3' }, Z, 'PASO 1 · ORDENAR'), a, b);
  pc(strip(Z, 'de menor a mayor →', 540, 560, 60, ''), tw('menor', a), b); sfx('whoosh', tOrd + .3, .8);
}
// paso 2
{ const a = tP2, b = tP3 - .25;
  pc(h('div', { class: 'chip frs', style: 'left:330px;top:440px;font-size:42px;background:#1D3557;color:#fbf3e3' }, Z, 'PASO 2 · EL CENTRO'), a, b);
  pc(strip(Z, '6 datos → número PAR', 540, 560, 64, ''), tw('datos', a), b);
  pc(strip(Z, 'no hay un dato justo en el medio', 540, 680, 50, 'red'), tMid - .3, b);
  const line = h('div', { class: 'abs', style: `left:${(CX(2) + CX(3)) / 2 - 4}px;top:190px;width:8px;height:230px;background:#c94336;border-radius:4px` }, Z);
  win(line, [[tMid - .2, b]], .25);
  pc(strip(Z, '3.º', CX(2), 136, 34, 'gold'), t34, b); pc(strip(Z, '4.º', CX(3), 136, 34, 'gold'), tw('cuarto', t34), b);
  pc(strip(Z, 'los centrales: 20 y 21', 540, 800, 56, 'gold'), tw('veinte', t34), b);
}
// paso 3
{ const a = tP3, b = tInt - .2;
  pc(h('div', { class: 'chip frs', style: 'left:280px;top:440px;font-size:42px;background:#e8ad2e;color:#1D3557' }, Z, 'PASO 3 · PUNTO MEDIO'), a, b);
  const fr = h('div', { class: 'abs', style: 'left:0;top:520px;width:1080px;display:flex;justify-content:center;align-items:center;gap:26px' }, Z);
  const fwrap = h('div', { class: 'strip fr', style: 'position:relative;font-size:84px;display:flex;align-items:center;gap:22px;padding:.15em .5em' }, fr);
  const fx = h('div', { style: 'display:flex;flex-direction:column;align-items:center;line-height:1' }, fwrap, `<div><span style="color:${TUR}">20</span> + <span style="color:${TUR}">21</span></div><div style="width:100%;height:6px;background:#1D3557;margin:10px 0;border-radius:3px"></div><div>2</div>`);
  pc(fr, tSum - .1, b);
  const eqs = h('div', { style: 'font-size:84px' }, fwrap, '= <span>41</span>/2');
  const res = strip(Z, '= 20,5 min', 540, 770, 104, 'gold'); pc(res, tRes, b); sfx('ding', tRes, 1);
}
// interpretación
{ const a = tInt, b = tW - .25;
  pc(strip(Z, `<span style="color:${TUR}">3 entrenos</span> en menos de 20,5`, 540, 450, 54, ''), tw('menos', tHalf), b);
  pc(strip(Z, `<span style="color:${COR}">3 entrenos</span> en más de 20,5`, 540, 560, 54, ''), tw('mas', tHalf + 2), b);
  pc(strip(Z, 'su ritmo real hasta la boya', 540, 700, 58, 'gold'), tBoya, b);
  const mk = h('div', { class: 'abs', style: `left:${(CX(2) + CX(3)) / 2 - 5}px;top:180px;width:10px;height:250px;background:#e8ad2e;border-radius:5px` }, Z); win(mk, [[tHalf - .2, b]], .25);
}
// error de Wilson
{ const a = tW, b = tAns - .25;
  pc(strip(Z, 'Wilson NO ordena…', 540, 450, 60, 'red'), tSin, b); sfx('whoosh', tSin, .6);
  pc(strip(Z, `centro sin ordenar: <span style="color:${RED}">18 y 19</span>`, 540, 570, 52, ''), tCen, b);
  pc(strip(Z, `(18 + 19) ÷ 2 = <span style="color:${RED}">18,5</span> ✗`, 540, 690, 70, ''), t185, b); sfx('err', t185 + .3, .7);
  pc(strip(Z, '¡2 minutos “más rápida” de mentira!', 540, 830, 46, 'ink'), tw('minutos', t185), b);
}
buildOutro({ t0: tOut, t3: SN(39).t0, t5: tw('sigue', SN(39).t0), tLink });
buildSubs(SENTS.map((x, i) => i === 40 ? Object.assign({}, x, { es: '' }) : x), EN, { from: 5 });
buildHeader('Promedio, mediana y moda');
buildCover({
  bg0: '#D8F3EE', bg1: '#FFF1DC', tema1: 'Promedio, mediana', tema2: 'y moda', historieta: 'el cupo de Yuliana',
  gancho1: 'La mediana sin', gancho2: 'dato en medio', pregunta: 'RETO 2 · PREGUNTA 2', artY: 690, artH: 560, artView: '0 90 1010 640',
  art: svg => { const sc = makeScene(svg, { id: 'c' }); return t => { const p = (t % 4) / 4; sc({ swim: { x: 150 + 730 * p }, yul: { hide: true }, wil: { x: 240, mood: -1, handR: [36, -20] }, cronoT: fmtMin(18 + p * 3), cronoA: p * 3, crono: 1 }, t); }; },
});
document.fonts.ready.then(() => { window.READY = true; });
