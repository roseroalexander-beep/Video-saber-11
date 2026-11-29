/* Video 08 · Reto 2 · Pregunta 8 · Altura del faro con tangente (Portugal)
   Paleta «Costa atlántica al mediodía» · Papel recortado · respuesta C */
const VIDEO = {
  dur: 134.2,
  css: { '--ink': '#1D2F4E', '--inkrgb': '29,47,78', '--shadow': '29,47,78', '--cream': '#fbf3e3', '--data': '#1D4E89', '--hi': '#F4A261' },
};
const SO = {
  3: 'La topógrafa está en el suelo, al mismo nivel de la base del faro, a una distancia d hasta la base.', 4: 'Mide el ángulo de elevación θ hacia la punta del faro.',
  6: '¿Qué plan le permite calcular la altura h?', 8: 'medir d y θ, y calcular h = d · sen θ.', 10: 'medir los 2 ángulos agudos del triángulo y calcular h con ellos.',
  12: 'medir d y θ, y calcular h = d · tan θ.', 14: 'medir d y θ, y calcular h = d ÷ cos θ.', 17: 'ubicamos los lados desde θ.', 18: 'La altura h está enfrente del ángulo:',
  20: 'La distancia d está pegada al ángulo:', 25: 'tan θ = h / d.', 28: 'h = d · tan θ.', 30: 'por ejemplo, si Leonor está a 40 m y mide 45°, tan 45° = 1, y el faro mide 40 m, sin subir un solo escalón.',
  36: 'd · sen θ solo serviría si d fuera la hipotenusa.', 39: 'Y la D, d ÷ cos θ, da la hipotenusa, no la altura.' };
for (const k in SO) SENTS[k].es = SO[k];
const EN = ["Sine or tangent for the lighthouse?", "On the coast of Portugal, Leonor can't climb the lighthouse:", "the stairs are closed because of the storm, and the harbor office needs its height before sunset.",
  "The surveyor is on the ground, level with the base of the lighthouse, at a distance d from the base.", "She measures the angle of elevation θ to the top of the lighthouse.",
  "The lighthouse, the ground and her line of sight form a right triangle.", "Which plan lets her find the height h?", "A:", "measure d and θ, and compute h = d · sin θ.", "B:",
  "measure the 2 acute angles of the triangle and compute h with them.", "C:", "measure d and θ, and compute h = d · tan θ.", "And D:", "measure d and θ, and compute h = d ÷ cos θ.",
  "Pause and try it.", "Step 1:", "we locate the sides from θ.", "The height h is across from the angle:", "it's the opposite leg.", "The distance d is next to the angle:", "it's the adjacent leg.",
  "The line of sight is the hypotenuse.", "Step 2:", "the ratio linking opposite and adjacent is the tangent:", "tan θ = h / d.", "Step 3:", "we solve:", "h = d · tan θ.", "On the coast:",
  "for example, if Leonor is 40 m away and measures 45°, tan 45° = 1, and the lighthouse is 40 m tall, without climbing a single step.",
  "But Duarte, the apprentice, only remembers sine and uses it with the distance.", "Sine needs the hypotenuse, not the distance:", "with the same data he gets about 28 meters, almost 12 less than the real height.",
  "The answer is C.", "A is Duarte's mistake:", "d · sin θ would only work if d were the hypotenuse.", "B fails because with angles alone there's no scale:", "a small lighthouse and a giant one can have the same angles.",
  "And D, d ÷ cos θ, gives the hypotenuse, not the height.", "What topic do you want to see solved?", "Write it in the comments.", "Save the playlist for your reviews, and follow AlexRMate.",
  "Follow the link to get Saber 11 math study material."];
const INK = '#1D2F4E', FARO = '#C8102E', ACAN = '#588157', OCE = '#1D4E89', GOLD = '#e8ad2e', RED = '#c94336', CREAM = '#fbf3e3', OK = '#1f7a4d', HCOL = '#C8102E', DCOL = '#1D4E89', HYP = '#b07d10';
const tw = (p, after = 0) => { const w = WORDS.find(w => w[0].startsWith(p) && w[1] >= after - .05); return w ? w[1] : after; };
const SN = i => SENTS[i];
const tP0 = SN(15).t0, tP1 = SN(15).t1 + .3;
const tD = tw('distancia', SN(3).t0), tTh = SN(4).t0, tTri = SN(5).t0, tP1s = SN(16).t0, tOp = SN(18).t0, tAd = SN(20).t0, tHy = SN(22).t0, tP2 = SN(23).t0, tTan = SN(24).t0, tTf = SN(25).t0,
  tP3 = SN(26).t0, tSol = SN(28).t0, tInt = SN(29).t0, t40 = tw('cuarenta', SN(30).t0), t45 = tw('cuarenta', t40 + .5), tUno = tw('uno', t45), t40b = tw('cuarenta', tUno), tDu = SN(31).t0, tSen = SN(32).t0, t28 = SN(33).t0,
  tAns = SN(34).t0, tA = SN(35).t0, tB = SN(37).t0, tDD = SN(39).t0, tOut = SN(40).t0, tLink = SN(43).t0;
const mtime = t => (t >= tP0 && t < tP1) ? tP0 : t;

/* ======================= ESCENA ======================= */
function makeScene(svg, opt = {}) {
  const defs = s('defs', {}, svg);
  const gr = s('linearGradient', { id: 'sk' + opt.id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); const s1 = s('stop', { offset: 0 }, gr), s2 = s('stop', { offset: 1 }, gr);
  const cam = s('g', {}, svg);
  s('rect', { x: -400, y: -300, width: 1810, height: 1100, fill: `url(#sk${opt.id})` }, cam);
  const storm = s('g', {}, cam); const sc = []; for (let k = 0; k < 4; k++) { const g = s('g', {}, storm); [[0, 0, 50], [50, -18, 60], [110, 0, 46]].forEach(([dx, dy, r]) => s('circle', { cx: dx, cy: dy, r, fill: '#9aa8b8' }, g)); sc.push(g); }
  const clouds = []; [[120, 80], [560, 50], [880, 110]].forEach(([x, y]) => { const g = s('g', {}, cam); [[0, 0, 26], [28, -10, 32], [58, 0, 24]].forEach(([dx, dy, r]) => s('circle', { cx: x + dx, cy: y + dy, r, fill: '#ffffff' }, g)); clouds.push(g); });
  const gulls = []; for (let k = 0; k < 4; k++) gulls.push(s('path', { fill: 'none', stroke: INK, 'stroke-width': 3, 'stroke-linecap': 'round' }, cam));
  const sea = []; ['#7fb9e0', '#4f94c9', OCE].forEach((c, k) => sea.push([s('path', { fill: c }, cam), 300 + k * 26, k]));
  // acantilado / meseta
  s('path', { d: 'M-300 470 Q200 450 600 468 T1310 460 L1310 900 L-300 900 Z', fill: '#8fb07c', style: 'filter:drop-shadow(0 -5px 4px rgba(29,47,78,.2))' }, cam);
  s('path', { d: 'M-300 520 L1310 520 L1310 900 L-300 900 Z', fill: ACAN }, cam);
  const grass = s('g', {}, cam); const R = rng(5); const gb = []; for (let i = 0; i < 40; i++) { const x = R() * 1010, y = 530 + R() * 170; gb.push([s('path', { stroke: '#3f6b3a', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }, grass), x, y, R() * 6]); }
  // faro
  const FX = 820, BASE = 520, DPX = 380;
  const faro = s('g', { style: 'filter:drop-shadow(7px 10px 6px rgba(29,47,78,.3))' }, cam);
  const faroBody = s('g', {}, faro);
  const beam = s('path', { fill: 'rgba(255,230,150,.35)' }, cam);
  const lamp = s('circle', { r: 16, fill: '#ffe08a' }, cam);
  const chain = s('g', {}, cam); s('rect', { x: FX - 70, y: BASE - 64, width: 110, height: 34, rx: 6, fill: '#fffdf7', stroke: RED, 'stroke-width': 3 }, chain); s('text', { x: FX - 15, y: BASE - 40, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 700, fill: RED, 'font-family': 'Poppins' }, chain, 'CERRADO');
  // geometría: línea de visión, cotas
  const geo = s('g', {}, cam);
  const gD = s('line', { stroke: DCOL, 'stroke-width': 6, 'stroke-linecap': 'round' }, geo), gH = s('line', { stroke: HCOL, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-dasharray': '1 0' }, geo), gS = s('line', { stroke: HYP, 'stroke-width': 5, 'stroke-dasharray': '14 10' }, geo);
  const gArc = s('path', { fill: 'none', stroke: INK, 'stroke-width': 4 }, geo), gRA = s('path', { fill: 'none', stroke: INK, 'stroke-width': 3 }, geo);
  const tDl = s('text', { 'text-anchor': 'middle', 'font-size': 34, 'font-weight': 700, fill: DCOL, 'font-family': 'Poppins', stroke: '#fff', 'stroke-width': 6, 'paint-order': 'stroke' }, geo, '');
  const tHl = s('text', { 'font-size': 30, 'font-weight': 700, fill: HCOL, 'font-family': 'Poppins', stroke: '#fff', 'stroke-width': 6, 'paint-order': 'stroke' }, geo, '');
  const tTl = s('text', { 'font-size': 32, 'font-weight': 700, fill: INK, 'font-family': 'Poppins', stroke: '#fff', 'stroke-width': 6, 'paint-order': 'stroke' }, geo, 'θ');
  const ghost = s('g', {}, cam); const ghL = s('rect', { width: 34, fill: 'none', stroke: RED, 'stroke-width': 4, 'stroke-dasharray': '10 8' }, ghost); const ghT = s('text', { 'font-size': 32, 'font-weight': 700, fill: RED, 'font-family': 'Poppins', stroke: '#fff', 'stroke-width': 6, 'paint-order': 'stroke' }, ghost, '');
  // teodolito
  const theo = s('g', {}, cam); s('path', { d: 'M-22 0 L0 -64 L22 0 M0 -64 L0 0', stroke: '#6b5a48', 'stroke-width': 5, fill: 'none' }, theo); s('rect', { x: -16, y: -84, width: 32, height: 22, rx: 4, fill: '#f4c430', stroke: INK, 'stroke-width': 2 }, theo); const scope = s('rect', { x: -6, y: -92, width: 34, height: 10, rx: 3, fill: INK }, theo);
  const leo = makePerson(cam, { skin: '#e2b08c', skinD: '#c99672', hair: '#4a2c1d', coat: '#f4a261', coatD: '#d98a47', pants: INK, hat: '#ffffff', hatB: '#ffffff', pony: true, seed: 1.9 });
  const dua = makePerson(cam, { skin: '#e8c19c', skinD: '#cfa47e', hair: '#2a1d18', coat: OCE, coatD: '#163d6c', pants: '#3d405b', glasses: true, seed: 3.6 });
  const note = s('g', {}, dua.held); s('rect', { x: -4, y: -34, width: 44, height: 54, rx: 4, fill: '#fffdf7', stroke: INK, 'stroke-width': 2 }, note); const noteT = s('text', { x: 18, y: -6, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: RED, 'font-family': 'Poppins' }, note, 'sen');
  const qm = s('text', { 'font-size': 60, 'font-weight': 700, fill: RED, 'font-family': 'Poppins' }, cam, '?');
  const smallFaro = s('g', {}, cam);
  return function upd(S, t) {
    const st = S.storm ?? 0;
    s1.setAttribute('stop-color', mixc('#cde9fa', '#9fb0c2', st)); s2.setAttribute('stop-color', mixc('#f5fbf8', '#d6dde5', st));
    storm.setAttribute('opacity', st); sc.forEach((g, k) => T(g, `translate(${((t * (12 + k * 5) + k * 300) % 1400) - 250} ${50 + k * 30})`));
    clouds.forEach((c, k) => T(c, `translate(${Math.sin(t * .2 + k) * 30} 0)`));
    gulls.forEach((g, k) => { const x = ((t * (40 + k * 12) + k * 260) % 1300) - 150, y = 150 + k * 40 + Math.sin(t + k) * 10, f = Math.sin(t * 6 + k) * 8; g.setAttribute('d', `M${x - 16} ${y + f} Q${x - 8} ${y - 6} ${x} ${y} Q${x + 8} ${y - 6} ${x + 16} ${y + f}`); });
    sea.forEach(([p, y, k]) => { let d = `M-300 ${y}`; for (let x = -300; x <= 1310; x += 40) d += ` L${x} ${y + Math.sin(x * .02 + t * (1 + k * .4) + k) * (3 + k * 2)}`; p.setAttribute('d', d + ' L1310 900 L-300 900 Z'); });
    gb.forEach(([p, x, y, k]) => p.setAttribute('d', `M${x} ${y} q${4 + Math.sin(t * 2 + k) * 4} -10 ${8 + Math.sin(t * 2 + k) * 6} -18`));
    // faro con altura en px
    const hp = S.faroH ?? DPX; while (faroBody.firstChild) faroBody.removeChild(faroBody.firstChild);
    const top = BASE - hp, w0 = 70, w1 = 44; s('path', { d: `M${FX - w0 / 2} ${BASE} L${FX - w1 / 2} ${top + 30} L${FX + w1 / 2} ${top + 30} L${FX + w0 / 2} ${BASE} Z`, fill: '#ffffff' }, faroBody);
    const n = 5; for (let k = 0; k < n; k += 2) { const ya = BASE - (k + 1) * (hp - 30) / n, yb = BASE - k * (hp - 30) / n, wa = lerp(w0, w1, (k + 1) / n), wb = lerp(w0, w1, k / n); s('path', { d: `M${FX - wb / 2} ${yb} L${FX - wa / 2} ${ya} L${FX + wa / 2} ${ya} L${FX + wb / 2} ${yb} Z`, fill: FARO }, faroBody); }
    s('rect', { x: FX - 30, y: top + 4, width: 60, height: 28, rx: 4, fill: '#fff6d6', stroke: INK, 'stroke-width': 2 }, faroBody); s('path', { d: `M${FX - 34} ${top + 4} L${FX} ${top - 20} L${FX + 34} ${top + 4} Z`, fill: FARO }, faroBody);
    lamp.setAttribute('cx', FX); lamp.setAttribute('cy', top + 18); lamp.setAttribute('opacity', .6 + .4 * Math.sin(t * 3));
    const ba = Math.sin(t * .8) * .5; beam.setAttribute('d', `M${FX} ${top + 18} L${FX - 520} ${top + 18 - 120 + ba * 140} L${FX - 520} ${top + 18 + 30 + ba * 140} Z`); beam.setAttribute('opacity', S.beam ?? .6);
    chain.setAttribute('opacity', S.chain ?? 1);
    // geometría
    const LX = FX - DPX, LY = BASE - 6, tx = FX, ty = top + 18;
    geo.setAttribute('opacity', S.geo ?? 0);
    const kD = S.kD ?? 1, kS = S.kS ?? 1, kH = S.kH ?? 1;
    gD.setAttribute('x1', LX); gD.setAttribute('y1', BASE); gD.setAttribute('x2', lerp(LX, FX, kD)); gD.setAttribute('y2', BASE); gD.setAttribute('stroke-width', S.hlD ? 10 : 6);
    gH.setAttribute('x1', FX); gH.setAttribute('y1', BASE); gH.setAttribute('x2', FX); gH.setAttribute('y2', lerp(BASE, ty, kH)); gH.setAttribute('stroke-width', S.hlH ? 10 : 6); gH.setAttribute('opacity', kH > 0 ? 1 : 0);
    gS.setAttribute('x1', LX); gS.setAttribute('y1', LY - 82); gS.setAttribute('x2', lerp(LX, tx, kS)); gS.setAttribute('y2', lerp(LY - 82, ty, kS)); gS.setAttribute('stroke-width', S.hlS ? 8 : 5); gS.setAttribute('opacity', kS > 0 ? 1 : 0);
    const ang = Math.atan2(BASE - ty, FX - LX); gArc.setAttribute('d', `M${LX + 70} ${BASE} A70 70 0 0 0 ${LX + Math.cos(ang) * 70} ${BASE - Math.sin(ang) * 70}`); gArc.setAttribute('opacity', S.th ?? 0);
    gRA.setAttribute('d', `M${FX - 26} ${BASE} L${FX - 26} ${BASE - 26} L${FX} ${BASE - 26}`); gRA.setAttribute('opacity', S.ra ?? 0);
    tTl.setAttribute('x', LX + 84); tTl.setAttribute('y', BASE - 16); tTl.setAttribute('opacity', S.th ?? 0); tTl.textContent = S.thT || 'θ';
    tDl.setAttribute('x', (LX + FX) / 2); tDl.setAttribute('y', BASE + 46); tDl.textContent = S.dT || 'd'; tDl.setAttribute('opacity', kD);
    tHl.setAttribute('x', FX + 46); tHl.setAttribute('y', (BASE + ty) / 2); tHl.textContent = S.hT || 'h'; tHl.setAttribute('opacity', kH > .5 ? 1 : 0);
    ghost.setAttribute('opacity', S.ghost || 0); if (S.ghost) { const gh = DPX * .7071; ghL.setAttribute('x', FX - 17); ghL.setAttribute('y', BASE - gh); ghL.setAttribute('height', gh); ghT.setAttribute('x', FX - 190); ghT.setAttribute('y', BASE - gh + 10); ghT.textContent = '≈ 28 m ✗'; }
    T(theo, `translate(${LX} ${BASE})`);
    const L = S.leo || {}, D = S.dua || {};
    leo(Object.assign({ x: LX - 70, y: BASE + 120, sc: 1.1 }, L), t); dua(Object.assign({ x: 1200, y: 650, sc: 1.1 }, D), t); dua.g.setAttribute('opacity', D.hide ? 0 : 1);
    note.setAttribute('opacity', D.note ? 1 : 0);
    qm.setAttribute('opacity', S.qm || 0); if (S.qm) { qm.setAttribute('x', S.qmX || 300); qm.setAttribute('y', (S.qmY || 360) - 10 * Math.abs(Math.sin(t * 6))); }
    T(cam, `translate(505 360) scale(${S.zoom || 1}) translate(-505 -360) translate(${jit(t, 4, 1.2)} 0)`);
  };
}
function hex2(c) { return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); }
function mixc(a, b, p) { const A = hex2(a), B = hex2(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], p)).toString(16).padStart(2, '0')).join(''); }

/* ======================= ARMADO ======================= */
boot(VIDEO);
const BG = h('div', { id: 'bg', style: 'background:linear-gradient(180deg,#DCEFFB 0%,#F5FBF8 60%,#DCEFFB 100%)' }, ST);
const bgs = s('svg', { width: 1080, height: 1920, style: 'position:absolute;left:0;top:0' }); BG.appendChild(bgs);
const bw = []; for (let k = 0; k < 3; k++) bw.push(s('path', { fill: ['#c7e4f5', '#b5daf0', '#a3cfea'][k], opacity: .6 }, bgs));
CUSTOM.push(t => bw.forEach((p, k) => { const y = 830 + k * 40; let d = `M0 ${y}`; for (let x = 0; x <= 1080; x += 40) d += ` L${x} ${y + Math.sin(x * .014 + t * (.7 + k * .2) + k) * 12}`; p.setAttribute('d', d + ' L1080 1920 L0 1920 Z'); }));
h('div', { id: 'lija' }, ST);
const TOP = h('div', { class: 'abs', style: 'left:0;top:0;width:1080px;height:960px;z-index:12' }, ST);
const MW = h('div', { id: 'movieW' }, ST);
const MV = s('svg', { id: 'movie', width: 1010, height: 720, viewBox: '0 0 1010 720' }); MW.appendChild(MV);
const scene = makeScene(MV, { id: 'm' });

const duW = walker([[tDu - .2, tDu + 1.8, 1150, 560]], 1150);
CUSTOM.push(t0 => {
  const t = mtime(t0), S = {};
  S.storm = 1 - clamp((t - 6) / 6); S.chain = t < tInt ? 1 : 0; S.beam = .5;
  S.leo = { face: 1, mood: 0, handR: [40, -40], handL: [44, -36], look: -.3 };
  if (t < 11) { S.leo.mood = -1; S.leo.look = -.6; }
  S.geo = t > SN(3).t0 ? 1 : 0;
  S.kD = clamp((t - tD) / .8); S.th = clamp((t - tTh - .5) / .4); S.kS = clamp((t - tTh) / 1); S.kH = clamp((t - tTri) / .8); S.ra = clamp((t - tTri - .8) / .3);
  if (t > SN(6).t0 && t < tP0 + 1) { S.qm = 1; S.qmX = 330; S.qmY = 300; S.leo.mood = -1; S.leo.handR = [20, -60]; }
  if (t > tP1s && t < tInt) { S.hlH = t > tOp && t < tAd; S.hlD = t > tAd && t < tHy; S.hlS = t > tHy && t < tP2; S.leo.mood = 1; }
  if (t > tInt && t < tDu) { S.dT = t > t40 ? 'd = 40 m' : 'd'; S.thT = t > t45 ? '45°' : 'θ'; S.hT = t > t40b ? 'h = 40 m ✔' : 'h'; S.leo.mood = t > t40b ? 1 : 0; }
  const dw = duW(t); S.dua = { x: dw.x, d: dw.d, moving: dw.moving, face: -1, hide: t < tDu - .3, mood: 1, note: t > tDu + 1.8 && t < tAns, handR: [40, -30] };
  if (t > tDu && t < tAns) { S.dT = 'd = 40 m'; S.thT = '45°'; S.hT = 'h = 40 m'; if (t > t28) { S.ghost = clamp((t - t28) / .4); S.dua.mood = 2; } }
  if (t > tAns) { S.dT = 'd = 40 m'; S.thT = '45°'; S.hT = 'h ✔'; S.dua = { x: 560, face: -1, mood: t > tA && t < tB ? -1 : 1 }; S.leo.mood = 1; }
  if (t > tB && t < tDD) S.faroH = 380 * (1 + .5 * Math.sin(Math.PI * clamp((t - tw('pequeno', tB)) / 2.5)) * (t > tw('pequeno', tB) ? 1 : 0) * 0) ;
  if (t > tOut) { S.leo.handR = [30, -90 + 10 * Math.sin(t * 7)]; S.dua.handR = [30, -90 + 10 * Math.sin(t * 7 + 1)]; }
  scene(S, t);
});

/* ======================= ARRIBA ======================= */
const Z = TOP;
{ const b = SN(3).t0 - .2;
  pc(strip(Z, 'Costa de Portugal · tormenta ⛈', 540, 170, 50, 'teal'), 2.4, b);
  pc(strip(Z, 'Leonor NO puede subir al faro', 540, 290, 70, ''), tw('leonor', 2.4), b);
  pc(strip(Z, 'escalera cerrada', 540, 430, 60, 'red'), tw('escalera', 2.4), b);
  pc(strip(Z, 'necesitan la altura antes del atardecer', 540, 560, 46, 'gold'), tw('altura', 2.4), b);
}
// triángulo grande arriba
const TS = s('svg', { width: 1080, height: 820, style: 'position:absolute;left:0;top:120px;overflow:visible' }); Z.appendChild(TS);
const AX = 150, AY = 700, BX = 760, CY = 250;
const tg = s('g', { style: 'filter:drop-shadow(5px 8px 5px rgba(29,47,78,.22))' }, TS);
const fill = s('path', { d: `M${AX} ${AY} L${BX} ${AY} L${BX} ${CY} Z`, fill: 'rgba(255,253,247,.85)' }, tg);
const lD = s('line', { x1: AX, y1: AY, x2: BX, y2: AY, stroke: DCOL, 'stroke-width': 9, 'stroke-linecap': 'round' }, tg);
const lH = s('line', { x1: BX, y1: AY, x2: BX, y2: CY, stroke: HCOL, 'stroke-width': 9, 'stroke-linecap': 'round' }, tg);
const lS = s('line', { x1: AX, y1: AY, x2: BX, y2: CY, stroke: HYP, 'stroke-width': 7, 'stroke-dasharray': '18 12' }, tg);
const ang = Math.atan2(AY - CY, BX - AX); s('path', { d: `M${AX + 110} ${AY} A110 110 0 0 0 ${AX + Math.cos(ang) * 110} ${AY - Math.sin(ang) * 110}`, fill: 'none', stroke: INK, 'stroke-width': 5 }, tg);
s('path', { d: `M${BX - 40} ${AY} L${BX - 40} ${AY - 40} L${BX} ${AY - 40}`, fill: 'none', stroke: INK, 'stroke-width': 4 }, tg);
const lab = (txt, x, y, col, sz = 52, anchor = 'middle') => s('text', { x, y, 'text-anchor': anchor, 'font-size': sz, 'font-weight': 700, fill: col, 'font-family': 'Poppins', stroke: '#fff', 'stroke-width': 8, 'paint-order': 'stroke' }, tg, txt);
const Lth = lab('θ', AX + 140, AY - 24, INK, 56), Ld = lab('d', (AX + BX) / 2, AY + 66, DCOL, 60), Lh = lab('h', BX + 26, (AY + CY) / 2 + 20, HCOL, 60, 'start');
const Lop = lab('cateto opuesto', BX + 26, (AY + CY) / 2 + 76, HCOL, 34, 'start'), Lad = lab('cateto adyacente', (AX + BX) / 2, AY + 112, DCOL, 34), Lhy = lab('hipotenusa (línea de visión)', (AX + BX) / 2 - 90, (AY + CY) / 2 - 30, HYP, 34);
Lhy.setAttribute('transform', `rotate(${-ang * 180 / Math.PI} ${(AX + BX) / 2 - 90} ${(AY + CY) / 2 - 30})`);
// mini faro sobre el cateto
const mf = s('g', {}, tg); s('path', { d: `M${BX - 22} ${AY} L${BX - 14} ${CY + 24} L${BX + 14} ${CY + 24} L${BX + 22} ${AY} Z`, fill: 'rgba(200,16,46,.15)' }, mf);
const TW = [[SN(3).t0 - .1, SN(6).t0 - .3], [tP1s - .1, tAns - .3]];
win(TS, TW, .3);
CUSTOM.push(t => {
  const kD = clamp((t - tD) / .6), kS = clamp((t - tTh) / .8), kH = clamp((t - tTri) / .6);
  const inP = t > tP1s;
  lD.setAttribute('opacity', inP ? 1 : kD); Ld.setAttribute('opacity', inP ? 1 : kD); lS.setAttribute('opacity', inP ? 1 : kS); Lth.setAttribute('opacity', inP ? 1 : kS); lH.setAttribute('opacity', inP ? 1 : kH); Lh.setAttribute('opacity', inP ? 1 : kH); fill.setAttribute('opacity', inP ? 1 : kH);
  Lop.setAttribute('opacity', t > tOp + .3 && t < tInt ? 1 : 0); Lad.setAttribute('opacity', t > tAd + .3 && t < tInt ? 1 : 0); Lhy.setAttribute('opacity', (t > tHy && t < tDu) || (t > tSen && t < tAns) ? 1 : 0);
  lH.setAttribute('stroke-width', t > tOp && t < tAd ? 14 : 9); lD.setAttribute('stroke-width', t > tAd && t < tHy ? 14 : 9); lS.setAttribute('stroke-width', (t > tHy && t < tP2) || (t > tSen && t < tAns) ? 11 : 7);
  const ex = t > tInt && t < tAns; Ld.textContent = ex && t > t40 ? 'd = 40 m' : 'd'; Lth.textContent = 'θ'; Lh.textContent = 'h';
  T(tg, t > tP2 && t < tAns ? 'translate(-90 70) scale(.88)' : '');
});
// opciones
const OPT = [['A', 'h = d · sen θ'], ['B', 'solo los 2 ángulos agudos'], ['C', 'h = d · tan θ'], ['D', 'h = d ÷ cos θ']];
const oH = (L, v) => `<span style="display:inline-block;width:1.2em;height:1.2em;line-height:1.2em;border-radius:50%;background:#1D2F4E;color:#fbf3e3;text-align:center;margin-right:.35em;font-size:.85em">${L}</span>${v}`;
pc(strip(Z, '¿Qué plan da la altura h?', 540, 150, 58, 'teal'), SN(6).t0, tP0 - .1);
const tOI = [SN(7).t0, SN(9).t0, SN(11).t0, SN(13).t0];
OPT.forEach(([L, v], i) => pc(strip(Z, oH(L, v), 540, 280 + i * 150, 70, ''), tOI[i], tP0 - .1));
OPT.forEach(([L, v], i) => {
  const w = strip(Z, oH(L, v), 540, 170 + i * 120, 62, '');
  const tj = { A: tA, B: tB, C: tAns, D: tDD }[L];
  pc(w, tAns - .1 + i * .08, tOut - .3, { extra: t => { const k = clamp((t - tj) / .35); if (L === 'C') { w._e.style.background = k > 0 ? GOLD : CREAM; return ` scale(${1 + .06 * k})`; } w._e.style.background = k > .5 ? '#f6c9c2' : CREAM; const f = clamp((t - tj - 2.3) / .5); w._e.style.opacity = 1 - .45 * f; return ` scale(${1 - .08 * f})`; } });
});
{ const b = tOut - .3;
  pc(strip(Z, 'C: tan θ une opuesto (h) y adyacente (d) ✔', 540, 690, 42, 'gold'), tAns + .3, tA - .2);
  pc(strip(Z, 'A: sen θ = h ÷ hipotenusa, no h ÷ d', 540, 690, 46, 'red'), tA + .2, tB - .2);
  pc(strip(Z, 'B: con solo ángulos no hay escala', 540, 690, 48, 'red'), tB + .2, tDD - .2);
  pc(strip(Z, 'faro pequeño y faro gigante: mismos ángulos', 540, 800, 38, 'ink'), tw('pequeno', tB), tDD - .2);
  pc(strip(Z, 'D: d ÷ cos θ = hipotenusa, no la altura', 540, 690, 44, 'red'), tDD + .2, b);
}
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);
// pasos
pc(h('div', { class: 'chip frs', style: 'left:60px;top:150px;font-size:40px;background:#1D4E89;color:#fbf3e3' }, Z, 'PASO 1 · LOS LADOS DESDE θ'), tP1s, tP2 - .2);
pc(h('div', { class: 'chip frs', style: 'left:60px;top:150px;font-size:40px;background:#1D2F4E;color:#fbf3e3' }, Z, 'PASO 2 · LA RAZÓN'), tP2, tP3 - .2);
{ const b = tInt - .25;
  pc(strip(Z, 'opuesto y adyacente → TANGENTE', 590, 250, 42, 'teal'), tTan, tP3 - .2);
  pc(strip(Z, `tan θ = <span style="color:${HCOL}">h</span> / <span style="color:${DCOL}">d</span>`, 830, 370, 72, ''), tTf, b);
}
pc(h('div', { class: 'chip frs', style: 'left:60px;top:150px;font-size:40px;background:#e8ad2e;color:#1D2F4E' }, Z, 'PASO 3 · DESPEJAR'), tP3, tInt - .2);
pc(strip(Z, `<span style="color:${HCOL}">h</span> = <span style="color:${DCOL}">d</span> · tan θ`, 820, 520, 76, 'gold'), tSol, tInt - .2); sfx('ding', tSol, .9);
{ const a = tInt, b = tDu - .25;
  pc(strip(Z, 'Ejemplo: d = 40 m, θ = 45°', 690, 220, 48, 'teal'), t40, b);
  pc(strip(Z, 'tan 45° = 1', 830, 360, 64, ''), tUno - .3, b);
  pc(strip(Z, 'h = 40 · 1 = 40 m', 790, 490, 60, 'gold'), t40b, b); sfx('ding', t40b, .8);
  pc(strip(Z, 'sin subir un solo escalón', 820, 620, 40, 'ink'), tw('escalon', a), b);
}
{ const a = tDu, b = tAns - .25;
  pc(h('div', { class: 'chip frs', style: 'left:60px;top:150px;font-size:40px;background:#C8102E;color:#fbf3e3' }, Z, 'EL ERROR DE DUARTE'), a, b);
  pc(strip(Z, 'sen θ = h ÷ hipotenusa', 790, 260, 50, ''), tSen, b);
  pc(strip(Z, `40 · sen 45° ≈ <span style="color:${RED}">28 m</span> ✗`, 790, 390, 56, ''), t28, b); sfx('err', t28 + .4, .7);
  pc(strip(Z, '¡casi 12 m menos!', 790, 520, 56, 'red'), tw('menos', t28), b);
}
buildOutro({ t0: tOut, t3: SN(42).t0, t5: tw('sigue', SN(42).t0), tLink });
buildSubs(SENTS.map((x, i) => i === 43 ? Object.assign({}, x, { es: '' }) : x), EN, { from: 5 });
buildHeader('Razones trigonométricas');
buildCover({
  bg0: '#DCEFFB', bg1: '#F5FBF8', tema1: 'Razones', tema2: 'trigonométricas', tema1Size: 100, tema2Size: 80, historieta: 'el faro de Leonor',
  gancho1: '¿Seno o tangente', gancho2: 'para el faro?', ganchoSize: 106, pregunta: 'RETO 2 · PREGUNTA 8', artY: 690, artH: 560, artView: '0 60 1010 660',
  art: svg => { const sc = makeScene(svg, { id: 'c' }); return t => sc({ storm: .5, geo: 1, kD: 1, kS: 1, kH: 1, th: 1, ra: 1, hT: 'h = ?', leo: { face: 1, mood: -1, handR: [40, -40], handL: [44, -36], look: -.3 }, dua: { hide: true }, qm: 1, qmX: 870, qmY: 120 }, t); },
});
document.fonts.ready.then(() => { refitAll(); window.READY = true; });
