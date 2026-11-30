/* Video 01 · Reto 2 · Pregunta 1 · Rango de temperaturas en Atacama
   Paleta «Amanecer de Atacama» · Papel recortado · respuesta D */
const VIDEO = {
  dur: 143.3,
  css: { '--ink': '#2B2D42', '--inkrgb': '43,45,66', '--shadow': '43,45,66', '--cream': '#fbf3e3', '--data': '#4F86C6', '--hi': '#F4A261' },
};
const EN = ["The minus sign that steals points.", "6 a.m. in the Atacama Desert:", "the thermometer reads 4 degrees below zero, and a sign error can ruin the observatory's report.",
  "At an observatory in Atacama, Chile, astronomer Ignacio records the temperature every 4 hours for a whole day.", "At 2 a.m., −2 degrees.", "At 6, −4.", "At 10, 9.", "At 14, 24.", "At 18, 17.", "And at 22, 5 degrees.",
  "To find the range, he wants to mark the day's minimum and maximum temperature on a thermometer.", "On which thermometer are the values needed for the range marked correctly?",
  "A marks 0 and 24.", "B, −2 and 24.", "C, 4 and 24.", "And D, −4 and 24.", "Pause and try it.", "Step 1:", "the maximum.", "The afternoon sun pushes the thermometer up to 24 degrees, at 14:00.",
  "Step 2:", "the minimum, and here's the trap:", "among negative numbers, the smallest is the one farthest from 0.", "−4 is below −2.", "The minimum is −4, at 6 a.m.",
  "Step 3:", "the range is the maximum minus the minimum:", "24 − (−4), that is, 24 + 4:", "28 degrees.", "In the desert:",
  "in just 8 hours, the air goes from freezing water to heating the sand; a 28-degree difference the telescopes must withstand.",
  "But Florencia, the intern, checks the table in a hurry:", "she sees the −2 in the first column and marks it as the minimum.", "Her range comes out as 26 degrees, and the observatory's report is 2 degrees short.",
  "The answer is D:", "−4 and 24.", "A fails because 0 isn't in the table:", "it's only the mark where water freezes.", "B is Florencia's mistake:", "−2 is not the smallest.",
  "And C forgets the sign:", "positive 4 is not −4.", "What topic do you want to see solved?", "Write it in the comments.", "Save the playlist for your reviews, and follow AlexRMate.",
  "Follow the link to get Saber 11 math study material."];
const ICE = '#4F86C6', TERRA = '#C8553D', INK = '#2B2D42', GOLD = '#e8ad2e', RED = '#c94336', CREAM = '#fbf3e3';
const tw = (p, after = 0) => { const w = WORDS.find(w => w[0].startsWith(p) && w[1] >= after - .05); return w ? w[1] : after; };
const SN = i => SENTS[i];
const HRS = [2, 6, 10, 14, 18, 22], TMP = [-2, -4, 9, 24, 17, 5];
function tempAt(hr) { hr = ((hr % 24) + 24) % 24; const H = [...HRS, 26], V = [...TMP, -2]; let h2 = hr < 2 ? hr + 24 : hr; for (let i = 0; i < 6; i++) if (h2 >= H[i] && h2 <= H[i + 1]) return lerp(V[i], V[i + 1], smooth((h2 - H[i]) / (H[i + 1] - H[i]))); return -2; }
const fT = v => (v < 0 ? '−' : '') + Math.abs(v);

/* ======================= ESCENA (mini película) ======================= */
const SKY = { 2: ['#3d4378', '#6d6aa3'], 6: ['#f5bfae', '#fde6d2'], 10: ['#cfe7f6', '#fdf2e1'], 14: ['#bde0f5', '#fff4dd'], 18: ['#f6ae86', '#fcd9bf'], 22: ['#363b70', '#615d97'] };
function hex2(c) { return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); }
function mixc(a, b, p) { const A = hex2(a), B = hex2(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], p)).toString(16).padStart(2, '0')).join(''); }
function skyAt(hr) { hr = ((hr % 24) + 24) % 24; const H = [2, 6, 10, 14, 18, 22, 26]; let h2 = hr < 2 ? hr + 24 : hr; for (let i = 0; i < 6; i++) if (h2 >= H[i] && h2 <= H[i + 1]) { const p = smooth((h2 - H[i]) / 4), a = SKY[H[i] % 24 || 2] || SKY[2], b = SKY[H[i + 1] % 24 === 2 ? 2 : H[i + 1]]; return [mixc(a[0], b[0], p), mixc(a[1], b[1], p)]; } return SKY[2]; }
function nightAt(hr) { hr = ((hr % 24) + 24) % 24; if (hr >= 7.5 && hr <= 17) return 0; if (hr > 17 && hr < 20.5) return (hr - 17) / 3.5; if (hr > 4 && hr < 7.5) return (7.5 - hr) / 3.5; return 1; }

function makeScene(svg, opt = {}) {
  const defs = s('defs', {}, svg);
  const gr = s('linearGradient', { id: 'sky' + opt.id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  const st1 = s('stop', { offset: 0 }, gr), st2 = s('stop', { offset: 1 }, gr);
  const cam = s('g', {}, svg);
  const sky = s('rect', { x: -400, y: -300, width: 1810, height: 1100, fill: `url(#sky${opt.id})` }, cam);
  const stars = s('g', {}, cam); const R = rng(11);
  for (let i = 0; i < 70; i++) s('circle', { cx: R() * 1010, cy: R() * 330, r: .8 + R() * 1.8, fill: '#fffbe8' }, stars);
  const sun = s('circle', { r: 40, fill: '#f7d27a' }, cam), sunH = s('circle', { r: 64, fill: 'rgba(247,210,122,.25)' }, cam);
  const moon = s('g', {}, cam); s('circle', { r: 30, fill: '#f4f0dc' }, moon); s('circle', { cx: 12, cy: -6, r: 26, fill: 'rgba(61,67,120,.95)' }, moon);
  // montañas de papel (3 capas)
  const mts = [];
  [['#d9b8b0', 330, 140, 5], ['#c99f94', 380, 110, 9], ['#b98a7c', 430, 80, 13]].forEach(([col, base, amp, sd], k) => {
    const r2 = rng(sd); let d = `M-200 ${base + 120} L-200 ${base}`; for (let x = -200; x <= 1220; x += 60) d += ` L${x} ${base - r2() * amp}`; d += ` L1220 ${base + 120} Z`;
    mts.push([s('path', { d, fill: col, style: 'filter:drop-shadow(0 -3px 3px rgba(43,45,66,.18))' }, cam), .2 + k * .25]);
  });
  // suelo
  const ground = s('path', { d: 'M-300 470 Q200 440 520 470 T1310 462 L1310 900 L-300 900 Z', fill: '#efcf9f', style: 'filter:drop-shadow(0 -4px 4px rgba(43,45,66,.15))' }, cam);
  const dune = s('path', { d: 'M-300 560 Q260 520 600 560 T1310 552 L1310 900 L-300 900 Z', fill: '#e7c18d' }, cam);
  const rocks = s('g', {}, cam); [[60, 600, 26], [930, 590, 20], [520, 655, 14]].forEach(([x, y, r]) => s('ellipse', { cx: x, cy: y, rx: r * 1.5, ry: r * .7, fill: '#c9a070' }, rocks));
  // cúpulas del observatorio
  const domes = [], slits = [];
  [[150, 470, 78], [300, 470, 56]].forEach(([x, y, r], k) => {
    const g = s('g', { style: 'filter:drop-shadow(6px 8px 5px rgba(43,45,66,.25))' }, cam);
    s('rect', { x: x - r, y: y - 70, width: 2 * r, height: 72, fill: '#f4ede3' }, g);
    s('path', { d: `M${x - r - 6} ${y - 70} A${r + 6} ${r + 6} 0 0 1 ${x + r + 6} ${y - 70} Z`, fill: '#fbfaf6' }, g);
    const sl = s('rect', { x: x - 9, y: y - 70 - r, width: 18, height: r, fill: '#9aa3ad' }, g); slits.push(sl);
    s('rect', { x: x - 14, y: y - 38, width: 28, height: 40, rx: 4, fill: '#c8553d' }, g);
    domes.push(g);
  });
  const frost = s('g', {}, cam); const R3 = rng(5);
  for (let i = 0; i < 90; i++) s('circle', { cx: R3() * 1010, cy: 470 + R3() * 240, r: 1.2 + R3() * 2.2, fill: '#ffffff' }, frost);
  for (let i = 0; i < 30; i++) s('circle', { cx: 80 + R3() * 260, cy: 380 + R3() * 30, r: 1.5 + R3() * 2, fill: '#ffffff' }, frost);
  // charco (hielo / agua)
  const pud = s('g', {}, cam);
  const pudE = s('ellipse', { cx: 860, cy: 640, rx: 110, ry: 26, fill: '#a9cfe9' }, pud);
  const cracks = s('path', { d: 'M790 636 L830 646 L850 632 L880 650 L920 636 M840 628 L846 652', stroke: '#fff', 'stroke-width': 3, fill: 'none' }, pud);
  const shimmer = s('g', { fill: 'none', stroke: 'rgba(255,255,255,.7)', 'stroke-width': 3, 'stroke-linecap': 'round' }, cam);
  const shL = []; for (let i = 0; i < 7; i++) shL.push(s('path', {}, shimmer));
  const nightV = s('rect', { x: -400, y: -300, width: 1810, height: 1100, fill: '#262a58' }, cam);
  const glow = s('g', {}, cam); slits.forEach((sl, k) => { const x = [150, 300][k], r = [78, 56][k]; s('ellipse', { cx: x, cy: 470 - 70 - r / 2, rx: 26, ry: r * .7, fill: 'rgba(255,214,140,.55)' }, glow); });
  // poste del termómetro + farol
  const TX = 640, ty = T0 => 470 - (T0 + 4) * 11.2;
  const lampG = s('ellipse', { cx: TX, cy: 300, rx: 150, ry: 230, fill: 'rgba(255,226,160,.20)' }, cam);
  const th = s('g', { style: 'filter:drop-shadow(6px 9px 5px rgba(43,45,66,.28))' }, cam);
  s('rect', { x: TX - 8, y: 470, width: 16, height: 160, fill: '#8d6b4f' }, th);
  s('rect', { x: TX - 46, y: 110, width: 92, height: 400, rx: 20, fill: '#fbf3e3', stroke: INK, 'stroke-width': 4 }, th);
  s('rect', { x: TX - 11, y: 132, width: 22, height: 350, rx: 11, fill: '#fff', stroke: '#c9c2b6', 'stroke-width': 2 }, th);
  const liq = s('rect', { x: TX - 7, width: 14, rx: 7, fill: RED }, th);
  s('circle', { cx: TX, cy: 498, r: 22, fill: RED, stroke: INK, 'stroke-width': 4 }, th);
  for (let v = -4; v <= 24; v += 4) { const y = ty(v); s('line', { x1: TX + 12, x2: TX + 24, y1: y, y2: y, stroke: INK, 'stroke-width': 3 }, th); s('text', { x: TX + 28, y: y + 8, 'font-size': 26, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, th, fT(v)); }
  const zero = s('line', { x1: TX - 30, x2: TX + 12, y1: ty(0), y2: ty(0), stroke: ICE, 'stroke-width': 4, 'stroke-dasharray': '6 5' }, th);
  const zt = s('g', {}, cam); s('rect', { x: 700, y: 520, width: 300, height: 92, rx: 14, fill: '#fbf3e3', stroke: ICE, 'stroke-width': 4 }, zt); s('text', { x: 850, y: 560, 'text-anchor': 'middle', 'font-size': 32, 'font-weight': 700, fill: ICE, 'font-family': 'Poppins' }, zt, '0 °C: el agua'); s('text', { x: 850, y: 596, 'text-anchor': 'middle', 'font-size': 32, 'font-weight': 700, fill: ICE, 'font-family': 'Poppins' }, zt, 'se congela');
  // lectura
  const rd = s('g', {}, cam); s('rect', { x: TX + 70, y: 150, width: 190, height: 74, rx: 14, fill: INK }, rd);
  const rdT = s('text', { x: TX + 165, y: 202, 'text-anchor': 'middle', 'font-size': 46, 'font-weight': 700, fill: '#fbf3e3', 'font-family': 'Poppins' }, rd, '');
  // reloj
  const clk = s('g', {}, cam); s('circle', { cx: TX + 165, cy: 290, r: 40, fill: '#fbf3e3', stroke: INK, 'stroke-width': 4 }, clk);
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; s('line', { x1: TX + 165 + Math.sin(a) * 31, y1: 290 - Math.cos(a) * 31, x2: TX + 165 + Math.sin(a) * 36, y2: 290 - Math.cos(a) * 36, stroke: INK, 'stroke-width': 3 }, clk); }
  const hh = s('line', { x1: TX + 165, y1: 290, stroke: INK, 'stroke-width': 5, 'stroke-linecap': 'round' }, clk);
  const mm = s('line', { x1: TX + 165, y1: 290, stroke: TERRA, 'stroke-width': 3, 'stroke-linecap': 'round' }, clk);
  const clkT = s('text', { x: TX + 165, y: 362, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, clk, '');
  // marcas (pines) y llave del rango
  const pins = s('g', {}, cam);
  const mkPin = (col) => { const g = s('g', {}, pins); s('path', { d: 'M0 0 L-26 -14 L-26 14 Z', fill: col }, g); const tx = s('text', { x: -34, y: 10, 'text-anchor': 'end', 'font-size': 30, 'font-weight': 700, fill: col, 'font-family': 'Poppins' }, g, ''); g._t = tx; return g; };
  const pinMin = mkPin(ICE), pinMax = mkPin(TERRA), pinBad = mkPin(RED);
  const brace = s('g', {}, cam); const brP = s('path', { fill: 'none', stroke: GOLD, 'stroke-width': 7, 'stroke-linecap': 'round' }, brace);
  const brT = s('text', { 'font-size': 50, 'font-weight': 700, fill: '#b07d10', 'font-family': 'Poppins', 'text-anchor': 'middle' }, brace, '');
  // personajes
  const ign = makePerson(cam, { skin: '#d9a47e', skinD: '#c08a66', hair: '#3b2a22', coat: '#4F86C6', coatD: '#3d6fa8', pants: '#2b2d42', hat: '#c8553d', hatB: '#f4a261', scarf: '#f4a261', beard: true, seed: 1 });
  const flo = makePerson(cam, { skin: '#e8b996', skinD: '#cf9c7a', hair: '#5a3326', coat: '#C8553D', coatD: '#a8442f', pants: '#3d405b', pony: true, glasses: true, seed: 2.3, hairD: 'M-25 -34 Q-24 -62 2 -61 Q26 -60 26 -36 Q12 -52 -6 -48 Q-18 -44 -25 -30 Z' });
  const clip = s('g', {}, ign.held); s('rect', { x: -6, y: -30, width: 40, height: 52, rx: 4, fill: '#dcc092', stroke: INK, 'stroke-width': 2 }, clip); s('rect', { x: 0, y: -22, width: 28, height: 36, fill: '#fff' }, clip);
  const vapor = s('g', {}, cam); const vp = []; for (let i = 0; i < 4; i++) vp.push(s('circle', { r: 9, fill: '#ffffff' }, vapor));
  // hoja del informe
  const rep = s('g', { style: 'filter:drop-shadow(6px 9px 5px rgba(43,45,66,.28))' }, cam);
  s('rect', { x: -150, y: -95, width: 300, height: 190, rx: 10, fill: '#fffdf7', stroke: INK, 'stroke-width': 3 }, rep);
  s('text', { x: 0, y: -50, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, rep, 'INFORME');
  const repT = s('text', { x: 0, y: 10, 'text-anchor': 'middle', 'font-size': 40, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, rep, '');
  const stamp = s('g', {}, rep); s('rect', { x: -110, y: 28, width: 220, height: 54, rx: 8, fill: 'none', stroke: RED, 'stroke-width': 5 }, stamp);
  const stampT = s('text', { x: 0, y: 68, 'text-anchor': 'middle', 'font-size': 34, 'font-weight': 700, fill: RED, 'font-family': 'Poppins' }, stamp, '');
  // signos de reacción
  const qm = s('text', { 'font-size': 64, 'font-weight': 700, fill: RED, 'font-family': 'Poppins' }, cam, '?!');

  return function upd(S, t) {
    const hr = S.hr, T0 = tempAt(hr), nt = nightAt(hr);
    const [c1, c2] = skyAt(hr); st1.setAttribute('stop-color', c1); st2.setAttribute('stop-color', c2);
    stars.setAttribute('opacity', nt * (.75 + .25 * Math.sin(t * 2)));
    const da = (hr - 6) / 12 * Math.PI, sx = 60 + (hr - 6) / 12 * 890, sy = 430 - Math.sin(da) * 360;
    const on = hr > 5.2 && hr < 18.8;
    sun.setAttribute('cx', sx); sun.setAttribute('cy', sy); sunH.setAttribute('cx', sx); sunH.setAttribute('cy', sy); sunH.setAttribute('r', 64 + 6 * Math.sin(t * 3));
    sun.setAttribute('opacity', on ? 1 : 0); sunH.setAttribute('opacity', on ? 1 : 0);
    const hm = hr < 6 ? hr + 24 : hr, ma = (hm - 18) / 12 * Math.PI; T(moon, `translate(${60 + (hm - 18) / 12 * 890} ${430 - Math.sin(ma) * 340})`); moon.setAttribute('opacity', (hr > 18.5 || hr < 5.5) ? 1 : 0);
    const cx = S.camX || 0; mts.forEach(([p, k]) => T(p, `translate(${-cx * k * .15 + Math.sin(t * .2) * 6 * k} 0)`));
    nightV.setAttribute('opacity', nt * .42); glow.setAttribute('opacity', nt); lampG.setAttribute('opacity', nt);
    slits.forEach(sl => sl.setAttribute('fill', nt > .5 ? '#ffd68c' : '#9aa3ad'));
    frost.setAttribute('opacity', clamp(-T0 / 3) * .85);
    // charco
    const ice = clamp(-T0 / 2 + .5);
    pudE.setAttribute('fill', mixc('#8fc3e8', '#e3f1fb', ice)); cracks.setAttribute('opacity', ice);
    pudE.setAttribute('rx', 110 - clamp((T0 - 15) / 9) * 30);
    const hot = clamp((T0 - 16) / 8);
    shL.forEach((p, i) => { const x = 60 + i * 140 + Math.sin(i * 3) * 30, y = 520 + (i % 3) * 40; let d = `M${x} ${y}`; for (let k = 1; k <= 6; k++) d += ` L${x + k * 9 + Math.sin(t * 5 + k + i) * 5} ${y - k * 12}`; p.setAttribute('d', d); }); shimmer.setAttribute('opacity', hot * .9);
    // termómetro
    const tv = S.tv ?? T0; liq.setAttribute('y', ty(tv) - 2); liq.setAttribute('height', 498 - ty(tv) + 2);
    rdT.textContent = fT(Math.round(tv)) + ' °C'; rd.setAttribute('opacity', S.rd ?? 1);
    const ang = (hr % 12) / 12 * 360, am = (hr % 1) * 360;
    hh.setAttribute('x2', TX + 165 + Math.sin(ang * Math.PI / 180) * 20); hh.setAttribute('y2', 290 - Math.cos(ang * Math.PI / 180) * 20);
    mm.setAttribute('x2', TX + 165 + Math.sin(am * Math.PI / 180) * 29); mm.setAttribute('y2', 290 - Math.cos(am * Math.PI / 180) * 29);
    const H = Math.floor(((hr % 24) + 24) % 24), Mi = Math.floor((hr % 1) * 60 / 10) * 10; clkT.textContent = `${H}:${String(Mi).padStart(2, '0')}`;
    // pines
    const pin = (g, v, a, txt) => { g.setAttribute('opacity', a); if (a > 0) { T(g, `translate(${TX - 48 - (1 - a) * 30} ${ty(v)})`); g._t.textContent = txt; } };
    pin(pinMin, S.minV ?? -4, S.pinMin || 0, 'mín ' + fT(S.minV ?? -4)); pin(pinMax, 24, S.pinMax || 0, 'máx 24'); pin(pinBad, -2, S.pinBad || 0, '−2 ✗');
    if (S.br > 0) { const yb = ty(-4), ya = lerp(yb, ty(24), S.br), x = TX + 62; brP.setAttribute('d', `M${x} ${yb} q16 0 16 -12 L${x + 16} ${ya + 12} q0 -12 -16 -12`); brace.setAttribute('opacity', 1); brT.setAttribute('x', x + 95); brT.setAttribute('y', (ya + yb) / 2 + 14); brT.textContent = Math.round(S.br * 28) + ' °C'; } else brace.setAttribute('opacity', 0);
    clk.setAttribute('opacity', S.clk ?? 1);
    zero.setAttribute('opacity', S.zero || 0); zt.setAttribute('opacity', S.zeroT || 0);
    // personajes
    const I = S.ign || {}, F = S.flo || {};
    ign(Object.assign({ x: 470, y: 600, sc: 1.25 }, I), t); ign.g.setAttribute('opacity', I.hide ? 0 : 1);
    clip.setAttribute('opacity', I.clip ?? 1);
    flo(Object.assign({ x: -100, y: 612, sc: 1.18 }, F), t); flo.g.setAttribute('opacity', F.hide ? 0 : 1);
    // vapor del aliento
    const ix = (I.x ?? 470), fc = I.face ?? 1, cold = clamp(-T0 / 3);
    vp.forEach((c, i) => { const ph = ((t * .9 + i * .25) % 1); c.setAttribute('cx', ix + fc * (44 + ph * 50) * 1.25); c.setAttribute('cy', 600 - 1.25 * 190 - ph * 20); c.setAttribute('r', 6 + ph * 14); c.setAttribute('opacity', (1 - ph) * .7 * cold * (I.hide ? 0 : 1)); });
    // informe
    rep.setAttribute('opacity', S.rep || 0); if (S.rep) { T(rep, `translate(${S.repX ?? 820} ${S.repY ?? 300}) rotate(${S.repR ?? -4}) scale(${.6 + .4 * S.rep})`); repT.textContent = S.repTxt || ''; repT.setAttribute('fill', S.repCol || INK); stamp.setAttribute('opacity', S.stamp || 0); stampT.textContent = S.stampT || ''; stampT.setAttribute('fill', S.stampC || RED); stamp.querySelector('rect').setAttribute('stroke', S.stampC || RED); }
    qm.setAttribute('opacity', S.qm || 0); if (S.qm) { qm.setAttribute('x', S.qmX || 500); qm.setAttribute('y', (S.qmY || 300) - 10 * Math.abs(Math.sin(t * 6))); }
    // cámara
    const z = S.zoom || 1, zx = S.zx ?? 505, zy = S.zy ?? 360;
    T(cam, `translate(${505 + jit(t, 3, 1.2)} ${360}) scale(${z}) translate(${-zx} ${-zy})`);
  };
}

/* ======================= ARMADO ======================= */
boot(VIDEO);
document.body.style.background = '#fff';
const BG = h('div', { id: 'bg', style: 'background:linear-gradient(180deg,#FBE3D2 0%,#FFF4E2 55%,#FBE3D2 100%)' }, ST);
// formas suaves de fondo (dunas de papel)
const bgs = s('svg', { width: 1080, height: 1920, style: 'position:absolute;left:0;top:0' }); BG.appendChild(bgs);
const bgD1 = s('path', { d: 'M0 860 Q300 800 620 860 T1080 840 L1080 1920 L0 1920 Z', fill: '#f8d9c2', opacity: .6 }, bgs);
const bgSun = s('circle', { cx: 930, cy: 210, r: 70, fill: '#f7d27a', opacity: .35 }, bgs);
CUSTOM.push(t => { T(bgD1, `translate(${Math.sin(t * .25) * 20} 0)`); bgSun.setAttribute('r', 70 + 4 * Math.sin(t * 2 * Math.PI * 3 / VIDEO.dur)); });
h('div', { id: 'lija' }, ST);
const TOP = h('div', { class: 'abs', style: 'left:0;top:0;width:1080px;height:960px;z-index:12' }, ST);
const MW = h('div', { id: 'movieW' }, ST);
const MV = s('svg', { id: 'movie', width: 1010, height: 720, viewBox: '0 0 1010 720' }); MW.appendChild(MV);
const scene = makeScene(MV, { id: 'm' });

/* ---------- estado de la película ---------- */
const tP0 = SN(16).t0, tP1 = SN(16).t1 + .25;            // pausa
const mtime = t => (t >= tP0 && t < tP1) ? tP0 : t;
const tReads = [4, 5, 6, 7, 8, 9].map(i => SN(i).t0 + .25);
const HK = [[0, 6], [19.6, 6], [tReads[0], 2]]; tReads.slice(1).forEach((tt, i) => HK.push([tt - .2, HRS[i]], [tt + .45, HRS[i + 1]]));
const tP1s = SN(19).t0, tP2s = SN(21).t0, tLow = SN(23).t0, tP3 = SN(25).t0, tEq = SN(27).t0, t28 = SN(28).t0, tInt = SN(29).t0, tFl = SN(31).t0, tFm = tw('marca', SN(32).t0), t26 = tw('veintiseis', SN(33).t0), tAns = SN(34).t0, tA = SN(36).t0, tB = SN(38).t0, tC = SN(40).t0, tOut = SN(42).t0, tLink = SN(45).t0;
HK.push([SN(10).t0, 22], [SN(19).t0 - .3, 22], [SN(19).t0 + .6, 14], [tP2s - .2, 14], [tP2s + .6, 2], [tLow, 2], [tLow + 1.2, 6], [tEq, 6], [t28 - .2, 14], [tInt + .8, 14], [tInt + 1.2, 6], [tInt + 2, 6], [SN(30).t0 + 3.5, 14], [tAns + 4, 14], [tOut, 14], [tOut + 1.5, 22]);
HK.sort((a, b) => a[0] - b[0]);
const ignW = walker([[SN(3).t0 + .6, SN(3).t0 + 4.2, 120, 430], [tP3, tP3 + 1.2, 430, 290], [tFl + 1.0, tFl + 2.0, 290, 260]], 120);
const floW = walker([[tFl + .2, tFl + 3.0, -120, 410]], -120);
CUSTOM.push(t0 => {
  const t = mtime(t0), S = {};
  S.hr = keys(HK, t);
  // ignacio
  const iw = ignW(t), wr = (t > SN(3).t0 + 4.4 && t < SN(10).t1);
  S.ign = { x: iw.x, d: iw.d, moving: iw.moving, face: iw.face, mood: 0 };
  if (t < SN(3).t0) { S.ign.x = 360; S.ign.mood = -1; S.ign.handR = [14 + Math.sin(t * 40) * 2, 30]; S.ign.handL = [30, 26]; S.ign.look = -.2; }  // tiritando
  if (wr) { S.ign.handR = [36 + Math.sin(t * 9) * 4, 18 + Math.cos(t * 7) * 3]; S.ign.handL = [44, 30]; S.ign.look = .25; }
  if (t > SN(11).t0 && t < tP0 + 1) { S.ign.mood = -1; S.ign.handR = [26, -36 - 4 * Math.sin(t * 3)]; S.qm = clamp((t - SN(11).t0 - .5) / .3); S.qmX = iw.x + 40; S.qmY = 270; }
  if (t > tP1s && t < tP2s) { S.ign.mood = 1; S.ign.handR = [40 + 10 * Math.sin(t * 8), -10]; }
  if (t > tP2s && t < tP3) { S.ign.mood = -1; S.ign.handL = [10, 20]; S.ign.handR = [16, 24]; }
  if (t > tP3 && t < tInt) { S.ign.mood = 2; S.ign.hide = false; }
  S.ign.clip = t > SN(3).t0 + 4 && t < tP3 ? 1 : 0;
  // florencia
  const fw = floW(t); S.flo = { x: fw.x, d: fw.d, moving: fw.moving, face: fw.face, hide: t < tFl, mood: 0 };
  if (t > tFm - .3 && t < t26) { S.flo.handR = [60, -40]; S.flo.mood = 1; }
  if (t > t26 + 1.5 && t < tAns + 6) { S.flo.mood = -1; S.flo.handL = [10, -40]; }
  if (t > tFl + 1 && t < tAns) { S.ign.face = -1; S.ign.mood = t > t26 + 1 ? 2 : 0; }
  if (t > tAns && t < tOut) { S.ign.face = 1; S.ign.mood = 1; S.ign.handR = t < tAns + 2.5 ? [70, -60] : undefined; }
  if (t > tOut) { S.ign.mood = 1; S.ign.handR = [30, -90 + 10 * Math.sin(t * 7)]; S.flo.mood = 1; S.flo.handR = [30, -90 + 10 * Math.sin(t * 7 + 1)]; S.ign.face = 1; S.flo.face = -1; S.flo.x = 410; }
  // pines y llave
  S.pinMax = t > tP3 + .5 && t < tOut ? clamp((t - tw('maxima', tP3)) / .4) : 0;
  S.pinMin = t > tP3 + .5 && t < tOut ? clamp((t - tw('minima', tP3 + 1)) / .4) : 0;
  if (t > tFl && t < tAns) { S.pinMin = 0; S.pinBad = clamp((t - tFm) / .4); S.pinMax = 1; }
  if (t > tAns && t < tOut) { S.pinBad = clamp(1 - (t - tAns - .3) / .5); S.pinMin = clamp((t - tAns - .6) / .4); S.pinMax = 1; }
  if (t > tP3 && t < tInt) { S.br = clamp((t - t28) / 1.4); S.clk = 1 - clamp((t - t28 + .5) / .3) * (1 - clamp((t - tInt + .5) / .3)); S.zoom = 1 + .85 * inOut(prog(t, tP3, 1.2)) * (1 - inOut(prog(t, tInt - .4, 1))); S.zx = 640; S.zy = 300; S.tv = t < tEq ? -4 : lerp(-4, 24, inOut(prog(t, tEq + 1, t28 - tEq - 1))); }
  S.zero = t > tA && t < tB ? 1 : 0;
  if (t > tA && t < tB) { S.zoom = 1 + .4 * inOut(prog(t, tA, .8)) * (1 - inOut(prog(t, tB - .6, .6))); S.zx = 730; S.zy = 480; S.hr = lerp(14, 6.9, inOut(prog(t, tA + .5, 2))); }
  // informe
  if (t > t26 - .4 && t < tOut) { S.rep = clamp((t - t26 + .4) / .4); S.repX = 830; S.repY = 520; S.repTxt = t < tAns + .8 ? 'Rango: 26 °C' : 'Rango: 28 °C'; S.repCol = t < tAns + .8 ? RED : '#1f7a4d'; S.stamp = t < tAns + .8 ? clamp((t - tw('menos', t26)) / .2) : clamp((t - tAns - 1) / .2); S.stampT = t < tAns + .8 ? '−2 °C ✗' : 'CORRECTO ✔'; S.stampC = t < tAns + .8 ? RED : '#1f7a4d'; }
  if (S.rep > 0) S.rep = Math.min(S.rep, 1);
  if (t > tA && t < tB) S.rep = 0;
  S.zeroT = t > tA && t < tB ? clamp((t - tw('congela', tA) + .2) / .4) : 0;
  scene(S, t);
});

/* ======================= ZONA DE ARRIBA ======================= */
const Z = TOP;
// --- A: amanecer helado
{ const b = SN(3).t0 - .2;
  pc(strip(Z, '6:00 a. m. · desierto de Atacama', 540, 170, 46, 'teal'), 5.0, b);
  const big = strip(Z, `<span style="color:${ICE}">−4 °C</span>`, 540, 270, 210, '', { style: 'padding:.0em .3em' }); pc(big, tw('cuatro', 5), b); sfx('thud', tw('cuatro', 5), .6);
  pc(strip(Z, 'bajo cero', 540, 560, 64, 'ink'), tw('bajo', 5), b);
  pc(strip(Z, 'Un error de signo = informe dañado', 540, 690, 50, 'red'), tw('error', 5), b); sfx('err', tw('error', 5), .7);
}
// --- B: el observatorio
{ const b = SN(4).t0 - .25;
  pc(strip(Z, 'Observatorio · Atacama, Chile', 540, 170, 56, 'ink'), SN(3).t0, b);
  pc(strip(Z, 'Ignacio, astrónomo', 540, 290, 56, 'teal'), tw('astronomo', SN(3).t0), b);
  pc(strip(Z, 'registra la temperatura', 540, 410, 60, ''), tw('registra', SN(3).t0), b);
  pc(strip(Z, '🕓 cada 4 horas', 540, 540, 92, 'gold'), tw('cada', SN(3).t0), b);
}
// --- C: tabla (persistente con ventanas)
const TAB = h('div', { class: 'abs', style: 'left:30px;top:200px;width:1020px;height:250px' }, Z);
const cellW = 136, x0 = 204;
const lab1 = h('div', { class: 'abs strip ink frs', style: 'left:0;top:6px;width:190px;height:100px;font-size:40px;display:flex;align-items:center;justify-content:center' }, TAB, 'Hora');
const lab2 = h('div', { class: 'abs strip ink frs', style: 'left:0;top:124px;width:190px;height:100px;font-size:40px;display:flex;align-items:center;justify-content:center' }, TAB, '°C');
const cells = HRS.map((hr, i) => {
  const c = h('div', { class: 'abs', style: `left:${x0 + i * cellW}px;top:0;width:${cellW - 10}px;height:240px` }, TAB);
  h('div', { class: 'abs strip frs', style: `left:0;top:6px;width:${cellW - 10}px;height:100px;font-size:38px;display:flex;align-items:center;justify-content:center;padding:0` }, c, `${hr}:00`);
  const v = TMP[i];
  h('div', { class: 'abs strip frs', style: `left:0;top:124px;width:${cellW - 10}px;height:100px;font-size:50px;display:flex;align-items:center;justify-content:center;padding:0;color:${v < 0 ? ICE : TERRA}` }, c, fT(v));
  pc(c, tReads[i] - .1, 1e9, { d: .4 });
  return c;
});
pc(lab1, SN(4).t0 - .2, 1e9); pc(lab2, SN(4).t0 - .1, 1e9);
win(TAB, [[SN(4).t0 - .3, SN(11).t0 - .3], [tP1s - .2, tP3 - .3]], .3);
const cellPos = i => [30 + x0 + i * cellW + (cellW - 10) / 2, 200 + 174];
// marcar mín y máx
{ const a = SN(10).t0, b = SN(11).t0 - .3;
  pc(strip(Z, 'Para el rango, marcar:', 540, 520, 54, ''), a, b);
  pc(strip(Z, `<span style="color:${ICE}">MÍN = ?</span>`, 300, 650, 84, ''), tw('minima', a), b);
  pc(strip(Z, `<span style="color:${TERRA}">MÁX = ?</span>`, 780, 650, 84, ''), tw('maxima', a), b);
}
// --- D: las cuatro opciones (termómetros)
const OPT = s('svg', { width: 1080, height: 820, style: 'position:absolute;left:0;top:96px;overflow:visible' }); Z.appendChild(OPT);
const optMarks = { A: [0, 24], B: [-2, 24], C: [4, 24], D: [-4, 24] };
const oy = v => 630 - (v + 4) * 16.2;
const optG = {};
const qOpt = strip(Z, '¿Cuál está bien marcado?', 540, 128, 48, 'teal'); pc(qOpt, SN(11).t0, SN(16).t0 - .1);
['A', 'B', 'C', 'D'].forEach((L, i) => {
  const cx = 150 + i * 260, g = s('g', { style: 'filter:drop-shadow(6px 9px 5px rgba(43,45,66,.25))' }, OPT); optG[L] = g;
  const card = s('rect', { x: cx - 112, y: 80, width: 224, height: 640, rx: 18, fill: '#fbf3e3', stroke: INK, 'stroke-width': 3 }, g);
  g._card = card;
  s('circle', { cx: cx - 70, cy: 128, r: 30, fill: INK }, g); s('text', { x: cx - 70, y: 141, 'text-anchor': 'middle', 'font-size': 38, 'font-weight': 700, fill: CREAM, 'font-family': 'Poppins' }, g, L);
  s('rect', { x: cx - 12, y: 150, width: 24, height: 520, rx: 12, fill: '#fff', stroke: INK, 'stroke-width': 3 }, g);
  s('rect', { x: cx - 7, y: oy(24) - 6, width: 14, height: 690 - oy(24), rx: 7, fill: '#f2b3a5' }, g);
  s('circle', { cx, cy: 690, r: 26, fill: '#e07a64', stroke: INK, 'stroke-width': 3 }, g);
  for (let v = -4; v <= 24; v += 4) { s('line', { x1: cx + 14, x2: cx + 30, y1: oy(v), y2: oy(v), stroke: INK, 'stroke-width': 3 }, g); s('text', { x: cx + 36, y: oy(v) + 10, 'font-size': 30, 'font-weight': 700, fill: INK, 'font-family': 'Poppins' }, g, fT(v)); }
  const [lo, hi] = optMarks[L];
  s('path', { d: `M${cx - 22} ${oy(hi)} L${cx - 52} ${oy(hi)} L${cx - 52} ${oy(lo)} L${cx - 22} ${oy(lo)}`, fill: 'none', stroke: RED, 'stroke-width': 6 }, g);
  s('circle', { cx, cy: oy(hi), r: 12, fill: RED, stroke: INK, 'stroke-width': 2 }, g); s('circle', { cx, cy: oy(lo), r: 12, fill: RED, stroke: INK, 'stroke-width': 2 }, g);
  const mark = s('g', { opacity: 0 }, g); g._mark = mark;
  const ok = L === 'D';
  s('circle', { cx: cx + 72, cy: 128, r: 34, fill: ok ? GOLD : RED }, mark); s('text', { x: cx + 72, y: 143, 'text-anchor': 'middle', 'font-size': 42, 'font-weight': 700, fill: ok ? INK : CREAM, 'font-family': 'Poppins' }, mark, ok ? '✔' : '✗');
  const ta = [SN(12).t0, SN(13).t0, SN(14).t0, SN(15).t0][i] - .1;
  sfx('paper', ta, .7);
  CUSTOM.push(t => {
    const vis1 = t >= ta && t < SN(16).t0 + .05, vis2 = t >= tAns - .1 && t < tOut - .2;
    let p = vis1 ? clamp((t - ta) / .45) : vis2 ? clamp((t - tAns + .1) / .45) : 0;
    const e = spring(p * 1.2, 14, .5);
    let op = p > 0 ? clamp(p * 4) : 0, sc = .6 + .4 * e, rot = (1 - e) * 10 + jit(t, i * 5, .6), dy = -50 * (1 - e);
    if (vis2) { // estado de respuesta
      const tj = { A: tA, B: tB, C: tC, D: tAns }[L], k = clamp((t - tj) / .4);
      g._mark.setAttribute('opacity', k);
      if (L === 'D') { card.setAttribute('fill', mixc('#fbf3e3', '#f6d27a', k)); sc *= 1 + .05 * k; }
      else { const f = clamp((t - tj - 2.2) / .5); sc *= 1 - .12 * f; op *= 1 - .45 * f; }
    } else g._mark.setAttribute('opacity', 0);
    g.setAttribute('opacity', op);
    T(g, `translate(${cx} ${400 + dy}) rotate(${rot}) scale(${sc}) translate(${-cx} -400)`);
  });
});
// razones de las incorrectas (respuesta)
{ const b = tOut - .3;
  pc(strip(Z, '−4 y 24 ✔', 540, 848, 42, 'gold'), tAns + .4, tA - .2);
  pc(strip(Z, 'A: el 0 no está en la tabla', 540, 848, 42, 'red'), tA + .2, tB - .2);
  pc(strip(Z, 'B: −2 no es el menor', 540, 848, 42, 'red'), tB + .2, tC - .2);
  pc(strip(Z, 'C: 4 positivo ≠ −4', 540, 848, 42, 'red'), tC + .2, b);
}
// --- Pausa
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);
// --- E: paso 1
{ const a = SN(17).t0, b = tP2s - .25;
  pc(h('div', { class: 'chip gold frs', style: 'left:340px;top:500px;font-size:40px;background:#e8ad2e;color:#1f2a44' }, Z, 'PASO 1 · LA MÁXIMA'), a, b);
  const [x, y] = cellPos(3); ring(Z, x, y, 120, 96, tw('veinticuatro', a), b);
  pc(strip(Z, `Máx = <span style="color:${TERRA}">24 °C</span>`, 540, 640, 120, ''), tw('veinticuatro', a) + .3, b); sfx('ding', tw('veinticuatro', a) + .3, .6);
  pc(strip(Z, 'a las 14:00, con el sol de la tarde', 540, 820, 42, 'teal'), tw('catorce', a + 2), b);
}
// --- F: paso 2 (recta numérica)
{ const a = SN(20).t0, b = tP3 - .3;
  pc(h('div', { class: 'chip frs', style: 'left:60px;top:470px;font-size:40px;background:#4F86C6;color:#fbf3e3' }, Z, 'PASO 2 · LA MÍNIMA'), a, b);
  const tr = tw('trampa', a); pc(strip(Z, '¡TRAMPA!', 850, 462, 56, 'red'), tr, b, { rot: .12 }); sfx('err', tr, .8);
  const NL = s('svg', { width: 1080, height: 360, style: 'position:absolute;left:0;top:560px;overflow:visible' }); Z.appendChild(NL);
  const X = v => 540 + (v + 1.6) * 140; const g = s('g', { style: 'filter:drop-shadow(5px 7px 4px rgba(43,45,66,.25))' }, NL);
  s('line', { x1: X(-4.8), x2: X(1.6), y1: 150, y2: 150, stroke: INK, 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  s('path', { d: `M${X(1.6) + 18} 150 l-24 -14 l0 28 Z`, fill: INK }, g);
  for (let v = -4; v <= 1; v++) { s('line', { x1: X(v), x2: X(v), y1: 132, y2: 168, stroke: INK, 'stroke-width': 4 }, g); s('text', { x: X(v), y: 214, 'text-anchor': 'middle', 'font-size': 40, 'font-weight': 700, fill: v === -4 ? ICE : v === -2 ? RED : INK, 'font-family': 'Poppins' }, g, fT(v)); }
  const a2 = s('path', { d: `M${X(0)} 112 Q${X(-1)} 70 ${X(-2)} 112`, fill: 'none', stroke: RED, 'stroke-width': 6, pathLength: 1, 'stroke-dasharray': 1 }, g);
  const a4 = s('path', { d: `M${X(0)} 104 Q${X(-2)} 6 ${X(-4)} 104`, fill: 'none', stroke: ICE, 'stroke-width': 7, pathLength: 1, 'stroke-dasharray': 1 }, g);
  const l2 = s('text', { x: X(-1), y: 64, 'text-anchor': 'middle', 'font-size': 34, 'font-weight': 700, fill: RED, 'font-family': 'Poppins' }, g, 'a 2 del 0');
  const l4 = s('text', { x: X(-2), y: 22, 'text-anchor': 'middle', 'font-size': 36, 'font-weight': 700, fill: ICE, 'font-family': 'Poppins' }, g, 'a 4 del 0: más lejos');
  const dot4 = s('circle', { cx: X(-4), cy: 150, r: 16, fill: ICE, stroke: INK, 'stroke-width': 3 }, g), dot2 = s('circle', { cx: X(-2), cy: 150, r: 14, fill: RED, stroke: INK, 'stroke-width': 3 }, g);
  const tl = tw('lejos', SN(22).t0), tn = SN(22).t0;
  win(NL, [[tn - .2, b]], .3);
  CUSTOM.push(t => { const k2 = outCubic(prog(t, tn + .8, .8)), k4 = outCubic(prog(t, tl - .2, 1)); a2.setAttribute('stroke-dashoffset', 1 - k2); a4.setAttribute('stroke-dashoffset', 1 - k4); l2.setAttribute('opacity', k2); l4.setAttribute('opacity', k4); const pul = 1 + .12 * Math.max(0, Math.sin((t - tl) * 6)) * (t > tl ? 1 : 0); dot4.setAttribute('r', 16 * pul); });
  pc(strip(Z, `<span style="color:${ICE}">−4</span> &lt; <span style="color:${RED}">−2</span>`, 230, 780, 78, ''), SN(23).t0, b);
  pc(strip(Z, `Mín = <span style="color:${ICE}">−4 °C</span>`, 720, 780, 78, 'frs'), SN(24).t0 + .2, b); sfx('ding', SN(24).t0 + .2, .6);
  const [x, y] = cellPos(1); ring(Z, x, y, 120, 96, SN(24).t0 + .3, b, ICE);
  const [x2, y2] = cellPos(0); ring(Z, x2, y2, 120, 96, SN(23).t0 + .2, SN(24).t0 + .2, RED);
}
// --- G: paso 3
{ const a = SN(25).t0, b = tInt - .25;
  pc(h('div', { class: 'chip frs', style: 'left:360px;top:150px;font-size:40px;background:#2B2D42;color:#fbf3e3' }, Z, 'PASO 3 · EL RANGO'), a, b);
  pc(strip(Z, 'Rango = máx − mín', 540, 250, 76, 'teal'), SN(26).t0, b);
  const eq = strip(Z, `24 <span id="neg">− (−4)</span>`, 540, 390, 140, ''); pc(eq, tw('veinticuatro', SN(27).t0), tw('decir', SN(27).t0) + .1);
  const ng = tw('menos', SN(27).t0); ring(Z, 640, 480, 330, 150, ng + .2, tw('decir', SN(27).t0));
  pc(strip(Z, '− (−) = +', 860, 600, 50, 'red'), ng + .5, tw('decir', SN(27).t0)); sfx('pop', ng + .5, .7);
  pc(strip(Z, `24 <span style="color:${TERRA}">+</span> 4`, 540, 390, 140, ''), tw('decir', SN(27).t0) + .2, b, { from: 'flip' }); sfx('whoosh', tw('decir', SN(27).t0), .6);
  const res = strip(Z, '= <span id="c28">28</span> °C', 540, 590, 170, 'gold'); pc(res, t28 - .1, b); sfx('ding', t28, 1);
  counter(res.querySelector('#c28'), t28 - .1, 1.0, 0, 28);
}
// --- H: interpretación
{ const a = tInt, b = tFl - .25, a2 = SN(30).t0;
  pc(strip(Z, 'En solo 8 horas (6:00 → 14:00)', 540, 170, 52, 'teal'), tw('ocho', a2), b);
  pc(strip(Z, `<span style="color:${ICE}">−4 °C</span> · el agua se congela`, 540, 300, 58, ''), tw('congelar', a2), b);
  pc(strip(Z, `<span style="color:${TERRA}">24 °C</span> · la arena se calienta`, 540, 430, 58, ''), tw('calentar', a2), b);
  pc(strip(Z, 'Diferencia: 28 °C', 540, 600, 120, 'gold'), tw('diferencia', a2), b); sfx('ding', tw('diferencia', a2), .5);
  pc(strip(Z, '🔭 los telescopios lo resisten', 540, 800, 46, 'ink'), tw('telescopios', a2), b);
}
// --- I: el error de Florencia
{ const a = tFl, b = tAns - .25;
  pc(strip(Z, 'Florencia, la practicante', 540, 170, 56, 'teal'), tw('florencia', a), b);
  pc(strip(Z, 'revisa la tabla de afán…', 540, 280, 48, ''), tw('revisa', a), b);
  pc(strip(Z, `Mín = <span style="color:${RED}">−2</span> ✗`, 540, 390, 96, ''), tFm, b); sfx('err', tFm + .2, .6);
  pc(strip(Z, `24 − (−2) = <span style="color:${RED}">26 °C</span>`, 540, 540, 92, ''), t26 - .2, b);
  pc(strip(Z, '2 °C de menos en el informe', 540, 700, 56, 'red'), tw('menos', t26), b);
  pc(strip(Z, 'Correcto: 28 °C', 540, 820, 50, 'gold'), tw('menos', t26) + 1.2, b);
}
// tabla durante el error de Florencia
// --- cierre
buildOutro({ t0: tOut, t3: SN(44).t0, t5: tw('sigue', SN(44).t0), tLink });
// subtítulos y encabezado
SENTS[45].es = '';
buildSubs(SENTS.map((x, i) => i === 45 ? Object.assign({}, x, { es: '' }) : x), EN, { from: 5 });
buildHeader('Lectura de tablas y gráficas estadísticas');
// portada
buildCover({
  bg0: '#FBE3D2', bg1: '#FFF4E2', tema1: 'Lectura de tablas', tema2: 'y gráficas estadísticas', historieta: 'el termómetro de Ignacio',
  gancho1: 'El signo menos', gancho2: 'que roba puntos', pregunta: 'RETO 2 · PREGUNTA 1', artY: 690, artH: 560, artView: '0 90 1010 640',
  art: svg => { const sc = makeScene(svg, { id: 'c' }); return t => sc({ hr: 6, ign: { x: 360, mood: -1, handR: [14 + Math.sin(t * 40) * 2, 30], handL: [30, 26], look: -.2 }, flo: { hide: true }, tv: -4, qm: 0 }, t); },
});
// sin palabra suelta en ES vacío
document.fonts.ready.then(() => { window.READY = true; });
