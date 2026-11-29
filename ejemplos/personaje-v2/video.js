/* =====================================================================
   Piloto · Personaje AlexRMate 2.0 (motor/persona2.js)
   La misma escena del banco de causalidad (Atacama, 14 s), dos veces:
   ARRIBA  Ignacio y Florencia con makePerson (el personaje actual).
   ABAJO   Ignacio y Florencia con makePersona2 (el personaje nuevo).
   Las CAUSAS son idénticas (mismas llamadas, mismos tiempos, misma ruta en x):
   solo cambia la fábrica del personaje que recibe crearActor.
   ===================================================================== */
const VIDEO = { dur: 14, css: { '--ink': '#2B2D42', '--inkrgb': '43,45,66', '--shadow': '43,45,66', '--cream': '#fbf3e3', '--data': '#4F86C6', '--hi': '#F4A261' } };
const INK = '#2B2D42', RED = '#c94336', SAND = '#efcf9f';
// recetas (aspecto): las de makePerson sirven también para persona2; persona2 ignora lo que no usa
const ASP_IGN = { skin: '#d9a47e', skinD: '#c08a66', hair: '#3b2a22', coat: '#4F86C6', coatD: '#3d6fa8', pants: '#2b2d42', hat: '#c8553d', hatB: '#f4a261', scarf: '#f4a261', beard: true, seed: 1, shoe: '#5a4636' };
const ASP_FLO = { skin: '#e8b996', skinD: '#cf9c7a', hair: '#5a3326', coat: '#C8553D', coatD: '#a8442f', pants: '#3d405b', pony: true, glasses: true, seed: 2.3,
  hairD: 'M-25 -34 Q-24 -62 2 -61 Q26 -60 26 -36 Q12 -52 -6 -48 Q-18 -44 -25 -30 Z', peinado: 'cola', cuerpo: 'm', rubor: .22, shoe: '#3a3330' };
const XPOSTE = 770, XROCA = 430, RROCA = 17;
const suelo = x => 600 + 26 * (x < 380 ? 0 : x > 760 ? 1 : (1 - Math.cos(Math.PI * (x - 380) / 380)) / 2);
const rafaga = t => rampaSuave(t, 6.6, 7.0, 8.1, 8.9);
const viento = (t, x, y) => { const g = rafaga(t), turb = Math.sin(t * 7.3 + x * .013) * 22 + Math.sin(t * 3.1 - x * .007) * 14;
  return [-18 - 235 * g + turb * (.3 + g), -190 * g * clamp((y - 300) / 300) + Math.cos(t * 5.2 + x * .01) * 12 * g]; };

function escenario(svg, id) {
  const defs = s('defs', {}, svg), gr = s('linearGradient', { id: 'sky' + id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  s('stop', { offset: 0, 'stop-color': '#bde0f5' }, gr); s('stop', { offset: 1, 'stop-color': '#fff1dc' }, gr);
  const cam = s('g', {}, svg);
  s('rect', { x: -300, y: -300, width: 1610, height: 1300, fill: `url(#sky${id})` }, cam);
  s('circle', { cx: 860, cy: 110, r: 46, fill: '#f7d27a' }, cam); s('circle', { cx: 860, cy: 110, r: 70, fill: 'rgba(247,210,122,.25)' }, cam);
  const mts = [];
  [['#d9b8b0', 380, 150, 5], ['#c99f94', 430, 110, 9], ['#b98a7c', 480, 80, 13]].forEach(([col, base, amp, sd], k) => {
    const r2 = rng(sd); let d = `M-200 ${base + 160} L-200 ${base}`; for (let x = -200; x <= 1220; x += 60) d += ` L${x} ${base - r2() * amp}`; d += ` L1220 ${base + 160} Z`;
    mts.push([s('path', { d, fill: col, style: 'filter:drop-shadow(0 -3px 3px rgba(43,45,66,.18))' }, cam), .3 + k * .3]);
  });
  [[150, 520, 70], [290, 522, 50]].forEach(([x, y, r]) => { const g = s('g', { style: 'filter:drop-shadow(5px 7px 4px rgba(43,45,66,.22))' }, cam);
    s('rect', { x: x - r, y: y - 60, width: 2 * r, height: 62, fill: '#f4ede3' }, g); s('path', { d: `M${x - r - 6} ${y - 60} A${r + 6} ${r + 6} 0 0 1 ${x + r + 6} ${y - 60} Z`, fill: '#fbfaf6' }, g);
    s('rect', { x: x - 8, y: y - 60 - r, width: 16, height: r, fill: '#9aa3ad' }, g); });
  let d = 'M-120 900 L-120 ' + suelo(-120); for (let x = -120; x <= 1130; x += 10) d += ` L${x} ${suelo(x).toFixed(1)}`; d += ' L1130 900 Z';
  s('path', { d, fill: SAND, style: 'filter:drop-shadow(0 -4px 4px rgba(43,45,66,.15))' }, cam);
  let d2 = 'M-120 900 L-120 ' + (suelo(-120) + 60); for (let x = -120; x <= 1130; x += 10) d2 += ` L${x} ${(suelo(x) + 60 + 8 * Math.sin(x / 90)).toFixed(1)}`; d2 += ' L1130 900 Z';
  s('path', { d: d2, fill: '#e7c18d' }, cam);
  const R = rng(4); for (let i = 0; i < 40; i++) { const x = R() * 1010; s('ellipse', { cx: x, cy: suelo(x) + 14 + R() * 90, rx: 3 + R() * 6, ry: 1.5 + R() * 2, fill: '#d4ad78', opacity: .7 }, cam); }
  const suelos = s('g', {}, cam);
  const poste = s('g', { style: 'filter:drop-shadow(6px 9px 5px rgba(43,45,66,.28))' }, cam), yb = suelo(XPOSTE);
  s('rect', { x: XPOSTE - 9, y: yb - 300, width: 18, height: 302, fill: '#8d6b4f' }, poste);
  s('rect', { x: XPOSTE - 40, y: yb - 380, width: 80, height: 230, rx: 18, fill: '#fbf3e3', stroke: INK, 'stroke-width': 4 }, poste);
  s('rect', { x: XPOSTE - 9, y: yb - 362, width: 18, height: 180, rx: 9, fill: '#fff', stroke: '#c9c2b6', 'stroke-width': 2 }, poste);
  const liq = s('rect', { x: XPOSTE - 6, width: 12, rx: 6, fill: RED }, poste);
  s('circle', { cx: XPOSTE, cy: yb - 176, r: 16, fill: RED, stroke: INK, 'stroke-width': 4 }, poste);
  for (let k = 0; k < 6; k++) s('line', { x1: XPOSTE + 10, x2: XPOSTE + 20, y1: yb - 350 + k * 30, y2: yb - 350 + k * 30, stroke: INK, 'stroke-width': 3 }, poste);
  const actores = s('g', {}, cam);
  const rocaSh = s('ellipse', { rx: 20, ry: 5, fill: 'rgba(43,45,66,.25)' }, cam);
  const roca = s('g', {}, cam); s('circle', { r: RROCA, fill: '#a88763', stroke: '#6f5a43', 'stroke-width': 3 }, roca);
  s('path', { d: 'M-8 -6 L2 -10 L9 -2', fill: 'none', stroke: '#6f5a43', 'stroke-width': 2.5 }, roca); s('circle', { cx: 5, cy: 7, r: 3, fill: '#8c7051' }, roca);
  const hojaSh = s('ellipse', { rx: 18, ry: 4, fill: 'rgba(43,45,66,.2)' }, cam);
  const hoja = s('g', {}, cam); s('rect', { x: -17, y: -22, width: 34, height: 44, rx: 2, fill: '#ffffff', stroke: '#b9b2a6', 'stroke-width': 1.5 }, hoja);
  for (let k = 0; k < 4; k++) s('line', { x1: -11, x2: 11 - (k === 3 ? 8 : 0), y1: -12 + k * 9, y2: -12 + k * 9, stroke: '#9aa3ad', 'stroke-width': 2 }, hoja);
  const frente = s('g', {}, cam);
  return { cam, mts, poste, liq, yb, actores, roca, rocaSh, hoja, hojaSh, suelos, frente };
}
function tablaClip(held) { const g = s('g', {}, held); s('rect', { x: -6, y: -30, width: 40, height: 52, rx: 4, fill: '#dcc092', stroke: INK, 'stroke-width': 2 }, g); s('rect', { x: 8, y: -34, width: 12, height: 7, rx: 2, fill: '#9aa3ad' }, g); return g; }
const dibujarHoja = (E, x, y, ang, alto) => {
  T(E.hoja, `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(ang * 57.3).toFixed(1)}) scale(1 ${(.45 + .55 * Math.abs(Math.cos(ang))).toFixed(3)})`);
  const yg = suelo(x), hgt = Math.max(0, yg - y); E.hojaSh.setAttribute('cx', x); E.hojaSh.setAttribute('cy', yg + 2); E.hojaSh.setAttribute('opacity', clamp(1 - hgt / 160) * (alto ?? 1)); E.hojaSh.setAttribute('rx', 18 * (1 - clamp(hgt / 300) * .5));
};
const dibujarRoca = (E, x, y, ang) => { T(E.roca, `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(ang * 57.3).toFixed(1)})`); const yg = suelo(x), hgt = Math.max(0, yg - y - RROCA);
  E.rocaSh.setAttribute('cx', x); E.rocaSh.setAttribute('cy', yg + 2); E.rocaSh.setAttribute('rx', 20 * (1 - clamp(hgt / 120) * .5)); E.rocaSh.setAttribute('opacity', 1 - clamp(hgt / 120) * .6); };

/* ======================= UN PANEL COMPLETO (escena + causas + física) =======================
   fabrica: makePerson o makePersona2 · sc: escala de Ignacio · ritmo: factor de pasos por segundo
   para que la ruta en x sea idéntica entre personajes de distinto largo de paso. */
function panel(svg, id, fabrica, op) {
  const E = escenario(svg, id), SC = op.sc, SCF = op.scF;
  const M = crearMundo({ dur: VIDEO.dur, suelo, viento });
  const rocaB = M.cuerpo({ forma: 'circulo', x: XROCA, y: suelo(XROCA) - RROCA, r: RROCA, masa: 3, rebote: .35, rodar: .5, nombre: 'piedra' });
  const posteB = M.cuerpo({ forma: 'caja', fijo: true, x: XPOSTE, y: suelo(XPOSTE), w: 18, h: 300, nombre: 'poste' });
  const hojaB = M.cuerpo({ forma: 'hoja', x: 0, y: 0, w: 34, h: 44, masa: .05, agarre: 255, nombre: 'hoja' });
  const flo = crearActor(E.actores, ASP_FLO, { x: 905, sc: SCF, cara: -1, suelo, fabrica });
  const ign = crearActor(E.actores, ASP_IGN, { x: 150, sc: SC, cara: 1, suelo, fabrica });
  tablaClip(ign.held);
  const HOJA_EN_MANO = t => { const [x, y] = ign.mano(t, 14, -4); return [x, y, ign.estado(t).lean * Math.PI / 180]; };
  const paso = (base) => base * op.ritmo;
  // ---- CAUSAS (idénticas en los dos paneles) ----
  ign.pose(-1, { handR: [34, 10] }, .01);
  const tLlega = ign.caminar(1.0, 505, { pasos: paso(2.2) });
  M.patada(ign, rocaB, { desde: .5 });
  M.sujetar(hojaB, 0, 1e9, HOJA_EN_MANO);
  flo.pose(-1, { handL: [30, 30] }, .01);
  ign.hornear(); flo.hornear(); M.hornear();
  const kick = M.choque('patada', rocaB), hit = M.choque('obstaculo', rocaB, posteB), arr = M.suceso('arranque', hojaB);
  const rest = M.reposo(hojaB, arr.t + .3);
  // ---- REACCIONES ----
  ign.tropezar(kick.t, .8); ign.animo(kick.t + .6, 0);
  ign.mirar(kick.t + .15, t => { const p = rocaB.en(t); return [p.x, p.y]; });
  ign.reaccionar(hit.t, { mirar: { x: XPOSTE, y: suelo(XPOSTE) - 300 }, animo: -1, respingo: .7 });
  flo.reaccionar(hit.t, { retardo: .16, respingo: 1.3, mirar: { x: XPOSTE, y: suelo(XPOSTE) - 60 }, animo: -1, pose: { handL: [20, -40] } });
  flo.empujon(hit.t + .2, 38);
  flo.pose(hit.t + 1.4, { handL: [30, 30] }, .5);
  flo.reaccionar(arr.t - .3, { retardo: .1, respingo: 0, animo: -1, pose: { handL: [22, -64] }, mirar: -.3 });
  flo.pose(9.4, { handL: [30, 30] }, .6); flo.animo(9.4, 0); flo.mirar(9.2, t => ign.ancla('cabeza', t));
  const tReac = ign.reaccionar(arr.t, { mirar: t => { const p = hojaB.en(t); return [p.x, p.y]; }, animo: -1, respingo: 1, pose: { handR: [46, -24] } });
  // alcance de la mano agachada: lo dice la geometría de cada personaje
  const ALCANCE = ign.persona.geo ? Math.abs(ign.persona.geo.mano({ crouch: 2.7, handR: [40, 64], face: 1, sc: 1, d: 0 }, 0)[0]) * SC + 6 : 34;
  const tLlega2 = ign.caminar(tReac + .35, rest.x + ALCANCE, { correr: true, pasos: paso(3.4) });
  ign.pose(tReac + .3, { handR: [30, 14] }, .4);
  const tAg = Math.max(tLlega2 - .15, rest.t + .1);
  ign.pose(tAg, { crouch: 2.7, handR: [40, 64] }, .45);
  ign.empujon(tAg, -30);
  const tToma = tAg + .5;
  ign.pose(tToma + .25, { crouch: 0, handR: [38, -6] }, .55); ign.animo(tToma + .4, 1); ign.mirar(tToma + .3, .35);
  ign.voltear(tToma + 1.6, 1);
  ign.hornear(); flo.hornear();
  M.sujetar(hojaB, tToma, 1e9, t => { const k = smooth(clamp((t - tToma) / .15)), [hx, hy, ha] = HOJA_EN_MANO(t); return [lerp(rest.x, hx, k), lerp(rest.y, hy, k), lerp(0, ha, k)]; });
  M.hornear();
  // ---- CONSECUENCIAS ----
  const bufanda = crearCadena(ign.delante, { ancla: t => ign.cuello(t), n: 6, largo: 8, color: ASP_IGN.scarf, grosor: [13, 9], viento, rigidez: 60,
    forma: t => { const f = Math.sign(ign.cara(t)) || 1; return [-.35 * f, .94]; } });
  const cola = crearCadena(flo.atras, { ancla: t => flo.ancla('cola', t), n: 6, largo: 9, color: ASP_FLO.hair, grosor: [17, 4], viento, rigidez: 55, aire: 3,
    forma: t => { const f = Math.sign(flo.cara(t)) || 1; return [-.7 * f, .72]; } });
  const expo = exposicionViento(VIDEO.dur, viento);
  const huellas = crearHuellas(E.suelos, { col: '#c9a070', borrado: expo, k: .0019 });
  const polvo = crearPolvo(E.frente, { suelo, col: '#e6c99b' });
  for (const p of ign.pisadas) { huellas.marcar(p.t, p.x, p.y, 12); if (Math.abs(ign.vel(p.t)) > 40) polvo.emitir(p.t, p.x, p.y - 2, 3, { vx: -ign.vel(p.t) * .2, vy: -35, dx: 25, dy: 12, vida: .55, r: 4, g: 70, w: viento(p.t, p.x, p.y)[0] * .5 }); }
  for (const c of M.choques) {
    if (c.tipo === 'patada') polvo.emitir(c.t, c.x, c.y + 10, 8, { vx: 40, vy: -70, dx: 40, dy: 25, vida: .7, r: 5 });
    if (c.tipo === 'suelo' && c.a === rocaB) polvo.emitir(c.t, c.x, c.y - 2, Math.round(clamp(c.v / 25, 3, 8)), { vy: -50, dx: 50, vida: .6, r: 5 });
    if (c.tipo === 'obstaculo' && c.v > 60) { polvo.emitir(c.t, c.x - 6, c.y + 6, 16, { vx: -60, vy: -90, dx: 70, dy: 45, vida: 1.0, r: 7, crece: 2.2 }); polvo.emitir(c.t, c.x - 4, c.y, 6, { vx: -90, vy: -160, dx: 60, dy: 50, vida: .7, r: 3.5, g: 900, k: 1, col: '#b08c62', forma: 'r', crece: 1 }); }
    if (c.a === hojaB && c.tipo === 'suelo') polvo.emitir(c.t, c.x, c.y - 2, 5, { vx: -40, vy: -30, dx: 30, dy: 10, vida: .5, r: 4 });
  }
  { const R = rng(31); for (let t = 6.5; t < 9.0; t += .035) { const g = rafaga(t); if (R() > g) continue; const x = 1030 + R() * 60, y = suelo(x) - 6 - R() * 50;
    polvo.emitir(t, x, y, 1, { vx: viento(t, x, y)[0], vy: -10, dx: 30, dy: 10, vida: 4, r: 2 + R() * 2.5, k: 2.2, g: 25, w: viento(t, x, y)[0] * 1.1, op: .55, crece: 1.3, col: R() > .5 ? '#e6c99b' : '#d8b682' });
    if (R() < .35) polvo.emitir(t, x, 220 + R() * 260, 1, { vx: -420, vy: 0, dx: 40, dy: 5, vida: 2.6, r: 1.6, k: 1, g: 0, w: -330, op: .7, crece: 1, col: '#ffffff', forma: 'r' }); } }
  huellas.montar(); polvo.montar();
  if (op.sonido) { sonarChoques(M); sfx('wind', 6.5, .9); sfx('wind', 7.3, .7); }
  CUSTOM.push(t => {
    ign.upd(t); flo.upd(t); bufanda(t); cola(t); huellas.upd(t); polvo.upd(t);
    const r = rocaB.en(t); dibujarRoca(E, r.x, r.y, r.ang);
    const hj = hojaB.en(t); dibujarHoja(E, hj.x, hj.y, hj.ang, t < arr.t || t > tToma + .15 ? 0 : 1);
    const vib = posteB.vibra(t); T(E.poste, `rotate(${vib.toFixed(2)} ${XPOSTE} ${E.yb})`);
    const lv = 0.55 + .015 * vib + .03 * Math.sin(t * .6); E.liq.setAttribute('y', E.yb - 182 - 150 * lv); E.liq.setAttribute('height', 150 * lv + 8);
    const [sx, sy] = M.sacudida(t); T(E.cam, `translate(${(sx + jit(t, 4, 1.2)).toFixed(2)} ${sy.toFixed(2)})`);
    E.mts.forEach(([p, k]) => T(p, `translate(${(Math.sin(t * .2) * 6 * k).toFixed(1)} 0)`));
  });
  return { ign, flo, M, info: { kick: kick.t, hit: hit.t, arr: arr.t, rest, tLlega, tReac, tLlega2, tAg, tToma, ALCANCE } };
}

/* ======================= ARMADO DE LA PÁGINA ======================= */
boot(VIDEO);
h('div', { id: 'bg', style: 'background:linear-gradient(180deg,#FBE3D2 0%,#FFF4E2 55%,#FBE3D2 100%)' }, ST);
h('div', { id: 'lija' }, ST);
const caja = (top) => { const w = h('div', { class: 'abs', style: `left:30px;top:${top}px;width:1020px;height:730px;border-radius:26px;overflow:hidden;border:5px solid ${INK};box-shadow:8px 12px 16px rgba(43,45,66,.28);z-index:10` }, ST);
  const sv = s('svg', { width: 1010, height: 720, viewBox: '0 0 1010 720', style: 'position:absolute;left:0;top:0' }); w.appendChild(sv); return sv; };
strip(ST, 'Piloto · personaje AlexRMate 2.0', 540, 22, 50, 'ink');
strip(ST, 'ANTES · makePerson', 540, 112, 40, 'red');
const SVA = caja(170);
strip(ST, 'DESPUÉS · persona2 (mismas causas y tiempos)', 540, 922, 40, 'teal');
const SVB = caja(982);
strip(ST, 'Mira: rostro, gestos, manos, giro, luz y volumen', 540, 1742, 38, '');
strip(ST, 'Mismo motor, misma física: solo cambia el personaje', 540, 1818, 32, 'gold');
const A = panel(SVA, 'a', makePerson, { sc: 1.25, scF: 1.18, ritmo: 1, sonido: false });
const B = panel(SVB, 'b', makePersona2, { sc: 1.05, scF: 1.0, ritmo: (26 * 1.25) / (P2.PASO * 1.05), sonido: true });
document.fonts.ready.then(() => { window.READY = true; });
window.INFO = { antes: A.info, despues: B.info };
