/* =====================================================================
   persona2.js · Personaje AlexRMate 2.0 · «papel recortado con volumen»
   (se carga después de engine.js; no cambia nada de lo anterior)

   Misma interfaz que makePerson:  const upd = makePersona2(parent, aspecto)
     upd(st, t) dibuja el cuadro · upd.g · upd.held (objeto en la mano cercana)
   y además:  upd.paso (largo del paso) · upd.geo (geometría para crearActor)

   Cambios frente a makePerson:
   - Proporción de ~5,2 cabezas, vista de tres cuartos con giro real
     (al voltear pasa por la vista de frente en lugar de aplanarse).
   - Cabeza 2.5D: el rostro se proyecta sobre un volumen elíptico por cortes,
     así ojos, cejas, nariz, boca, orejas, barba y gafas se escorzan solos.
   - Dos ojos con párpados, iris y brillo; cejas en tres puntos; 6 gestos
     que se mezclan en el tiempo; parpadeo con semilla.
   - Cuello, hombros, codos, muñecas, rodillas y tobillos; manos con pulgar;
     zapatos que ruedan de talón a punta; torso que se inclina al agacharse.
   - Luz de un solo lado (base, sombra y brillo por pieza, recortados con
     clipPath), contorno de color y sombra de papel entre capas.
   Unidades: las del personaje; origen en el suelo entre los pies; mira a +x.
   El estado st usa las mismas medidas de manos que makePerson (se escalan).
   ===================================================================== */
let P2_ID = 0;
const P2 = {
  K: 90 / 58,                // escala de las manos de makePerson al brazo nuevo
  PASO: 36,
  HS: 1.0,                  // escala de la cabeza (legibilidad en el teléfono)
  GESTOS: {
    neutro:        { oU: 1.0,  oL: 1.0, bI: 0,    bM: 0,    bO: 0,    cv: .18, op: 0,   mw: 1,    tl: 0 },
    alegria:       { oU: .92,  oL: .7,  bI: .7,   bM: 1.1,  bO: .5,   cv: 1,   op: .45, mw: 1.15, tl: -2 },
    preocupacion:  { oU: 1.05, oL: 1,   bI: 2.6,  bM: .7,   bO: -1.2, cv: -.75, op: .1, mw: .88,  tl: 3 },
    sorpresa:      { oU: 1.32, oL: 1.1, bI: 2.8,  bM: 3.2,  bO: 2.6,  cv: 0,   op: .9,  mw: .74,  tl: -3 },
    concentracion: { oU: .7,   oL: .88, bI: -1.6, bM: -.4,  bO: .4,   cv: -.1, op: 0,   mw: .84,  tl: 2 },
    enojo:         { oU: .88,  oL: .95, bI: -2.8, bM: -1.1, bO: 1.3,  cv: -.65, op: .22, mw: 1,   tl: 2 },
  },
  ANIMO: { 0: 'neutro', 1: 'alegria', '-1': 'preocupacion', 2: 'sorpresa', 3: 'concentracion', '-2': 'enojo' },
  // cortes de la cabeza: [y, medio ancho a, media profundidad b, centro z0]
  CORTES: [[-28, .5, .5, -3], [-26, 8, 8, -3], [-21, 14.5, 16, -3], [-14, 17.5, 19.5, -2.5], [-6, 18.5, 20.5, -2], [0, 18.5, 20, -1.5],
    [6, 17.5, 18.5, -.5], [11, 15.5, 16.5, .5], [15, 12.5, 14, 2], [18.5, 8.5, 10.5, 3.5], [21, 4.5, 6.5, 4.5], [22.5, .5, 1, 4.5]],
  CUERPOS: {
    h: { hom: 28, pecho: 27, cint: 22.5, ruedo: 25.5, cad: 10.5, frente: 11, espalda: 9, pierna: 23, brazo: 17.5 },
    m: { hom: 23.5, pecho: 23.5, cint: 18.5, ruedo: 25, cad: 11, frente: 11, espalda: 8, pierna: 21.5, brazo: 15.5 },
  },
  // v3 (dic-2026, pedido de Alex): todos los personajes llevan pelo negro, castaño o rubio, y el mismo en todos los planos
  PEINADOS: ['corto', 'cola', 'largo', 'rizado'],
  PELO: { negro: '#1c1412', castano: '#4a2c20', castanoClaro: '#7a4a2c', rubio: '#d2a65a' },
  PIEL: { clara: '#f0c9a8', media: '#d9a47e', triguena: '#c48a62', morena: '#a06a48', oscura: '#74472f' },
};
/* reparto(def): el reparto fijo de un video. Cada personaje se define UNA sola vez y todos los planos
   (general, medio, primer plano, portada) lo usan: así el pelo y la piel no cambian de un plano a otro.
   def = { nombre: { skin: 'morena' | '#hex', hair: 'negro' | 'castano' | 'castanoClaro' | 'rubio' | '#hex', peinado, … } } */
function reparto(def) {
  const R = {};
  Object.keys(def).forEach((k, i) => {
    const a = Object.assign({}, def[k]);
    if (!a.hair) throw new Error(`reparto: «${k}» no tiene color de pelo (negro, castano, castanoClaro o rubio)`);
    if (!a.skin) throw new Error(`reparto: «${k}» no tiene tono de piel (clara, media, triguena, morena u oscura)`);
    a.hair = P2.PELO[a.hair] || a.hair; a.skin = P2.PIEL[a.skin] || a.skin;
    a.peinado = a.peinado || 'corto';
    if (!P2.PEINADOS.includes(a.peinado)) throw new Error(`reparto: «${k}» tiene el peinado «${a.peinado}»; usa ${P2.PEINADOS.join(', ')}`);
    if (a.seed == null) a.seed = 1 + i * 1.7;
    a._reparto = k; R[k] = Object.freeze(a);
  });
  return Object.freeze(R);
}
/* actor(parent, R.nombre, opciones de crearActor): siempre con makePersona2 y con sombra proyectada */
function actor(parent, asp, o = {}) {
  if (!asp || !asp._reparto) console.warn('actor: el aspecto no viene de reparto(); pelo y piel pueden cambiar entre planos');
  return crearActor(parent, asp, Object.assign({ sombra: true }, o, { fabrica: makePersona2 }));
}
const p2mix = (a, b, k) => mixc(a, b, k);
const p2sombra = c => p2mix(c, '#3a2446', .26), p2brillo = c => p2mix(c, '#fff4e2', .3), p2borde = c => p2mix(c, '#1d1a2b', .62);
const p2r = v => v.toFixed(1);
function p2path(pts, cerrar = true) {   // Catmull-Rom → curvas de Bézier
  const n = pts.length; if (n < 2) return '';
  const P = i => cerrar ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  let d = `M${p2r(pts[0][0])} ${p2r(pts[0][1])}`;
  const m = cerrar ? n : n - 1;
  for (let i = 0; i < m; i++) { const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    d += ` C${p2r(p1[0] + (p2[0] - p0[0]) / 6)} ${p2r(p1[1] + (p2[1] - p0[1]) / 6)} ${p2r(p2[0] - (p3[0] - p1[0]) / 6)} ${p2r(p2[1] - (p3[1] - p1[1]) / 6)} ${p2r(p2[0])} ${p2r(p2[1])}`; }
  return d + (cerrar ? ' Z' : '');
}
const p2poly = pts => 'M' + pts.map(p => p2r(p[0]) + ' ' + p2r(p[1])).join(' L') + ' Z';
/* tubo suave por puntos (brazo, pierna, cuello): devuelve contorno y bandas de sombra/brillo según la luz */
function p2tubo(pts, ws, L) {
  // densificar y suavizar (Chaikin x2)
  let P = pts.map((p, i) => [p[0], p[1], ws[i]]);
  for (let it = 0; it < 2; it++) { const Q = [P[0]]; for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1]; Q.push([.75 * a[0] + .25 * b[0], .75 * a[1] + .25 * b[1], .75 * a[2] + .25 * b[2]], [.25 * a[0] + .75 * b[0], .25 * a[1] + .75 * b[1], .25 * a[2] + .75 * b[2]]); } Q.push(P[P.length - 1]); P = Q; }
  const N = P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; });
  const off = (i, k) => [P[i][0] + N[i][0] * P[i][2] * k, P[i][1] + N[i][1] * P[i][2] * k];
  const Lf = P.map((_, i) => off(i, .5)), Rt = P.map((_, i) => off(i, -.5));
  const e = P.length - 1, r0 = P[0][2] / 2, r1 = P[e][2] / 2;
  let d = `M${p2r(Lf[0][0])} ${p2r(Lf[0][1])}`; for (let i = 1; i <= e; i++) d += ` L${p2r(Lf[i][0])} ${p2r(Lf[i][1])}`;
  d += ` A${p2r(r1)} ${p2r(r1)} 0 0 0 ${p2r(Rt[e][0])} ${p2r(Rt[e][1])}`; for (let i = e - 1; i >= 0; i--) d += ` L${p2r(Rt[i][0])} ${p2r(Rt[i][1])}`;
  d += ` A${p2r(r0)} ${p2r(r0)} 0 0 0 ${p2r(Lf[0][0])} ${p2r(Lf[0][1])} Z`;
  // lado de sombra: el de la normal que se aleja de la luz
  const sg = i => (N[i][0] * L[0] + N[i][1] * L[1]) > 0 ? -1 : 1;
  const sA = [], sB = [], bA = [], bB = [];
  for (let i = 0; i <= e; i++) { const g = sg(i); sA.push(off(i, g * .1)); sB.push(off(i, g * 1.6)); bA.push(off(i, -g * .2)); bB.push(off(i, -g * .4)); }
  // extender las bandas más allá de las tapas redondas
  const ext = (A, B) => { const t0 = [P[0][0] - P[1][0], P[0][1] - P[1][1]], t1 = [P[e][0] - P[e - 1][0], P[e][1] - P[e - 1][1]], n0 = Math.hypot(...t0) || 1, n1 = Math.hypot(...t1) || 1;
    const k0 = r0 * 1.6 / n0, k1 = r1 * 1.6 / n1; return [[A[0][0] + t0[0] * k0, A[0][1] + t0[1] * k0], ...A, [A[e][0] + t1[0] * k1, A[e][1] + t1[1] * k1], [B[e][0] + t1[0] * k1, B[e][1] + t1[1] * k1], ...B.slice().reverse(), [B[0][0] + t0[0] * k0, B[0][1] + t0[1] * k0]]; };
  return { d, sombra: p2poly(ext(sA, sB)), brillo: p2poly(ext(bA, bB)), P };
}
function p2ik(sx, sy, tx, ty, l1, l2, pref) {   // pref(jx, jy) elige la solución (codo abajo, rodilla adelante)
  let dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy); const mx = (l1 + l2) * .995; if (d > mx) { dx *= mx / d; dy *= mx / d; d = mx; } if (d < 1) d = 1;
  const a = Math.atan2(dy, dx), b = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  const j1 = [sx + Math.cos(a + b) * l1, sy + Math.sin(a + b) * l1], j2 = [sx + Math.cos(a - b) * l1, sy + Math.sin(a - b) * l1];
  return [pref(j1, j2) ? j1 : j2, [sx + dx, sy + dy]];
}

function makePersona2(parent, aspecto = {}) {
  const c = Object.assign({ skin: '#d9a47e', hair: '#3b2a22', coat: '#4F86C6', pants: '#2b2d42', shoe: '#4a3a33', shirt: '#f2ece2', iris: '#5a3a26',
    brow: null, cuerpo: 'h', peinado: 'corto', luz: [.6, -.8], seed: 1, lip: '#a4524a' }, aspecto);
  c.hair = P2.PELO[c.hair] || c.hair; c.skin = P2.PIEL[c.skin] || c.skin;
  if (!P2.PEINADOS.includes(c.peinado)) { console.warn(`persona2: el peinado «${c.peinado}» no existe; se usa «corto»`); c.peinado = 'corto'; }
  c.brow = c.brow || p2mix(c.hair, '#1a1210', .25);
  const B = P2.CUERPOS[c.cuerpo] || P2.CUERPOS.h, K = P2.K, seed = c.seed || 1;
  const rizo = y => c.peinado === 'rizado' ? 1.8 + 1.7 * Math.abs(Math.sin(y * .55 + seed)) : 0;   // v3: volumen ondulado del pelo rizado
  const g = s('g', { class: 'persona2' }, parent);
  const defs = s('defs', {}, g);
  // ---- piezas con sombra recortada ----
  const pieza = (par, col, lw = 2) => {
    const id = 'p2c' + (P2_ID++), cp = s('clipPath', { id }, defs), cpp = s('path', {}, cp);
    const gg = s('g', {}, par), base = s('path', { fill: col }, gg), sh = s('g', { 'clip-path': `url(#${id})` }, gg);
    const so = s('path', { fill: p2sombra(col) }, sh), br = s('path', { fill: p2brillo(col), opacity: .32 }, sh);
    const ln = lw ? s('path', { fill: 'none', stroke: p2borde(col), 'stroke-width': lw, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, gg) : null;
    return { g: gg, sh, set(d, dS = '', dB = '') { cpp.setAttribute('d', d); base.setAttribute('d', d); if (ln) ln.setAttribute('d', d); so.setAttribute('d', dS); br.setAttribute('d', dB); }, show(v) { gg.style.display = v ? '' : 'none'; } };
  };
  const sh0 = s('ellipse', { rx: 42, ry: 8, fill: 'rgba(43,45,66,.22)' }, g);
  const body = s('g', {}, g);
  const capaBrazoLejos = s('g', {}, body), capaPiernas = s('g', {}, body), capaTorso = s('g', {}, body), capaBrazoCerca = s('g', {}, body);
  // brazo lejano
  const mangaL = pieza(capaBrazoLejos, p2mix(c.coat, '#2a2140', .12)), manoL = pieza(capaBrazoLejos, p2mix(c.skin, '#6b3f3a', .12), 1.6);
  // piernas
  const piernaL = pieza(capaPiernas, p2mix(c.pants, '#3a2446', .12)), zapL = pieza(capaPiernas, p2mix(c.shoe, '#3a2446', .12), 1.8), suelaL = s('path', { fill: p2borde(c.shoe) }, capaPiernas);
  const piernaC = pieza(capaPiernas, c.pants), zapC = pieza(capaPiernas, c.shoe, 1.8), suelaC = s('path', { fill: p2borde(c.shoe) }, capaPiernas);
  // torso, cuello, cabeza
  const cuello = pieza(capaTorso, c.skin, 1.6);
  const torso = pieza(capaTorso, c.coat, 2.2);
  const camisa = s('path', { fill: c.shirt, stroke: p2borde(c.shirt), 'stroke-width': 1.2 }, capaTorso);
  const detalles = s('path', { fill: 'none', stroke: p2borde(c.coat), 'stroke-width': 1.6, 'stroke-linecap': 'round' }, capaTorso);
  const bolsillo = s('path', { fill: p2sombra(c.coat), opacity: .55 }, capaTorso);
  const bufanda = c.scarf ? pieza(capaTorso, c.scarf, 1.8) : null;
  const cabezaG = s('g', {}, capaTorso), cab = s('g', {}, cabezaG);
  const orejaLejos = pieza(cab, p2mix(c.skin, '#6b3f3a', .1), 1.4);
  const peloAtras = pieza(cab, p2mix(c.hair, '#000000', .1), 1.8);   // v3: todos los peinados tienen nuca
  const craneo = pieza(cab, c.skin, 2);
  const rubor = s('ellipse', { fill: '#e8796f', opacity: 0 }, cab);
  const oreja = pieza(cab, c.skin, 1.6), orejaIn = s('path', { fill: 'none', stroke: p2borde(c.skin), 'stroke-width': 1.2, 'stroke-linecap': 'round', opacity: .7 }, cab);
  const barba = c.beard ? pieza(cab, c.hair, 1.6) : null;
  const ojos = [0, 1].map(() => {
    const id = 'p2e' + (P2_ID++), cp = s('clipPath', { id }, defs), cpp = s('path', {}, cp), gg = s('g', {}, cab);
    const blanco = s('path', { fill: '#f8f3ec' }, gg), ig = s('g', { 'clip-path': `url(#${id})` }, gg);
    const iris = s('path', { fill: c.iris }, ig), pupila = s('path', { fill: '#1b1418' }, ig), somb = s('path', { fill: 'rgba(60,40,50,.28)' }, ig);
    const brillo = s('circle', { r: 1.25, fill: '#ffffff' }, gg);
    const lidInf = s('path', { fill: 'none', stroke: p2borde(c.skin), 'stroke-width': .9, opacity: .55, 'stroke-linecap': 'round' }, gg);
    const lid = s('path', { fill: 'none', stroke: '#2a1c1c', 'stroke-width': 1.9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, gg);
    const ceja = s('path', { fill: c.brow }, gg);
    return { gg, cpp, blanco, iris, pupila, somb, brillo, lidInf, lid, ceja };
  });
  const nariz = s('path', { fill: p2sombra(c.skin), opacity: .55 }, cab), narizBase = s('path', { fill: c.skin }, cab);
  const narizLn = s('path', { fill: 'none', stroke: p2borde(c.skin), 'stroke-width': 1.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cab);
  const narizBr = s('circle', { r: 1.1, fill: p2brillo(c.skin), opacity: .7 }, cab);
  const boca = s('g', {}, cab);
  const bocaId = 'p2b' + (P2_ID++), bocaCp = s('clipPath', { id: bocaId }, defs), bocaCpp = s('path', {}, bocaCp);
  const bocaF = s('path', { fill: '#4a1a22' }, boca), bocaIn = s('g', { 'clip-path': `url(#${bocaId})` }, boca);
  const dientes = s('path', { fill: '#f6f0e8' }, bocaIn), lengua = s('ellipse', { fill: '#c45a55' }, bocaIn);
  const bocaLn = s('path', { fill: 'none', stroke: p2mix(c.lip, '#2a1010', .35), 'stroke-width': 2.1, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, boca);
  const labio = s('path', { fill: 'none', stroke: p2brillo(c.skin), 'stroke-width': 1.4, 'stroke-linecap': 'round', opacity: .7 }, boca);
  const bigote = c.beard ? pieza(cab, c.hair, 1.4) : null;
  const pelo = pieza(cab, c.hair, 1.8);   // v3: antes solo «cola» tenía pelo arriba y «corto» salía calvo
  const peloBrillo = pelo ? s('path', { fill: 'none', stroke: p2brillo(c.hair), 'stroke-width': 2.2, opacity: .45, 'stroke-linecap': 'round' }, cab) : null;
  const gafas = c.glasses ? s('path', { fill: 'none', stroke: '#2b2d42', 'stroke-width': 1.7, 'stroke-linejoin': 'round' }, cab) : null;
  const gorro = c.hat ? pieza(cab, c.hat, 2) : null, banda = c.hat ? pieza(cab, p2mix(c.hat, '#2a1010', .15), 1.8) : null;
  const pompon = c.hat ? pieza(cab, c.hatB || c.hat, 1.6) : null;
  // brazo cercano y objeto en la mano
  const mangaC = pieza(capaBrazoCerca, c.coat), punoC = s('path', { fill: p2sombra(c.coat) }, capaBrazoCerca);
  const held = s('g', {}, capaBrazoCerca);
  const manoC = pieza(capaBrazoCerca, c.skin, 1.6), pulgarC = pieza(capaBrazoCerca, c.skin, 1.4), dedosC = s('path', { fill: 'none', stroke: p2borde(c.skin), 'stroke-width': .9, opacity: .6 }, capaBrazoCerca);
  const punoL = s('path', { fill: p2sombra(p2mix(c.coat, '#2a2140', .12)) }, capaBrazoLejos);
  const dedosL = pieza(capaBrazoLejos, p2mix(c.skin, '#6b3f3a', .12), 1.3), dedosXC = pieza(capaBrazoCerca, c.skin, 1.3);

  // ---------------- geometría pura (también la usa crearActor) ----------------
  const st0 = { x: 0, y: 0, sc: 1, face: 1, d: 0, mood: 0, look: 0, crouch: 0, lift: 0 };
  function pose(st, t) {
    st = Object.assign({}, st0, st);
    const sg = Math.sign(st.face) || 1, yaw = (st.yaw != null ? st.yaw : 40 * Math.min(1, Math.abs(st.face))) * Math.PI / 180;
    const sn = Math.sin(yaw), cs = Math.cos(yaw);
    // fase de la marcha en pasos (st.d / PASO) y largo real del paso del tramo (st.paso): así el pie apoyado no desliza
    const n = st.d / P2.PASO, S = st.paso || P2.PASO, j = Math.floor(n), u = n - j, mov = st.moving ?? true;
    const pl = k => (k - n) * S, alza = Math.sin(Math.PI * minJerk(u)) * 13;
    const kA = j % 2 === 0 ? j : j - 1, kB = j % 2 === 0 ? j - 1 : j;
    let fA, fB, rA = 0, rB = 0;
    if (mov) {
      if (j % 2 === 0) { fA = [pl(kA), 0]; fB = [lerp(pl(kB), pl(kB + 2), minJerk(u)), -alza]; rB = .32 * Math.sin(2 * Math.PI * u); }
      else { fB = [pl(kB), 0]; fA = [lerp(pl(kA), pl(kA + 2), minJerk(u)), -alza]; rA = .32 * Math.sin(2 * Math.PI * u); }
      fA[0] += S / 2; fB[0] += S / 2;
    } else { fA = [8, 0]; fB = [-6, 0]; }
    const bob = mov ? -Math.abs(Math.sin(Math.PI * u)) * 5 : 0;
    const cr = st.crouch || 0, hipY = -139 + bob * .6 + cr * 36, pitch = cr * .11 + (st.inclinar || 0);
    const swing = mov ? Math.sin(Math.PI * n) * 16 : 0;
    // hombros en el marco del torso (antes de inclinar)
    const shY = hipY - 70 + 3;
    const hC = [-(B.hom - 3) * cs - 5 * sn, shY], hL = [(B.hom - 3) * cs - 5 * sn, shY];   // cercano (lado de atrás en pantalla) y lejano
    const rot = (p) => { const dx = p[0], dy = p[1] - hipY, a = pitch; return [dx * Math.cos(a) - dy * Math.sin(a), hipY + dx * Math.sin(a) + dy * Math.cos(a)]; };
    const unrot = (p) => { const dx = p[0], dy = p[1] - hipY, a = -pitch; return [dx * Math.cos(a) - dy * Math.sin(a), hipY + dx * Math.sin(a) + dy * Math.cos(a)]; };
    // manos: medidas de makePerson × K, relativas al hombro (en el marco del mundo del personaje)
    // las poses de mano vienen en medidas de makePerson (hombro delantero x=10, trasero x=-12, brazo de 58):
    // se recortan a su alcance y se llevan al cuerpo nuevo (abajo ×1,38; arriba ×0,85 porque la cabeza queda más cerca del hombro)
    const recorta = h => { let [ox, oy] = h; const d = Math.hypot(ox, oy); if (d > 57.5) { ox *= 57.5 / d; oy *= 57.5 / d; } return [ox, oy < 0 ? oy * .85 : oy * 1.38]; };
    // mano cercana: relativa a su hombro (×1,08 en x); mano lejana: posición respecto al centro del cuerpo, como en makePerson (hombro trasero en x=-12)
    const hr = st.handR ? (([ox, oy]) => [ox * 1.08, oy])(recorta(st.handR)) : [(1 - swing) * K, 57 * K];
    const hl = st.handL ? (([ox, oy]) => [(-12 + ox) * 1.38 - hL[0], oy])(recorta(st.handL)) : [(1 + swing) * K, 57 * K];
    const HC = rot(hC), HL = rot(hL);
    const tgtC = unrot([HC[0] + hr[0], HC[1] + hr[1]]), tgtL = unrot([HL[0] + hl[0], HL[1] + hl[1]]);
    const codoAbajo = (a, b) => a[1] > b[1] + 1 ? true : b[1] > a[1] + 1 ? false : a[0] < b[0];
    const [cC, mC] = p2ik(hC[0], hC[1], tgtC[0], tgtC[1], 47, 43, codoAbajo);
    const [cL, mL] = p2ik(hL[0], hL[1], tgtL[0], tgtL[1], 47, 43, codoAbajo);
    // piernas: caderas cercana y lejana
    const cadC = [-B.cad * cs, hipY], cadL = [B.cad * cs, hipY];
    const pieC = [fA[0] - 3 * cs, fA[1]], pieL = [fB[0] + 3 * cs, fB[1]];
    const rodAdelante = (a, b) => a[0] > b[0];
    const [rC, tC] = p2ik(cadC[0], cadC[1], pieC[0], pieC[1] - 8, 69, 68, rodAdelante);
    const [rL, tL] = p2ik(cadL[0], cadL[1], pieL[0], pieL[1] - 8, 69, 68, rodAdelante);
    // cabeza
    const look = st.look || 0, ge = gestoDe(st, t);
    const ang = look * 8 + jit(t, seed * 9, 1.2) + ge.tl * .7;
    const cuelloBase = [-2 * sn, shY - 3], cuelloTop = [-2 * sn + look * 1.5, shY - 14];
    return { st, sg, yaw, sn, cs, hipY, pitch, shY, hC, hL, cC, mC, cL, mL, cadC, cadL, rC, tC, rL, tL, rA, rB, cuelloBase, cuelloTop, ang, ge, rot, lift: st.lift || 0 };
  }
  // proyección de un punto de la superficie de la cabeza (bx, by) → [x, y, profundidad]
  const corte = (y) => { const C = P2.CORTES; if (y <= C[0][0]) return C[0]; for (let i = 1; i < C.length; i++) if (y <= C[i][0]) { const a = C[i - 1], b = C[i], k = (y - a[0]) / (b[0] - a[0]); return [y, lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k)]; } return C[C.length - 1]; };
  const proy = (G, bx, by, ext = 0, atras = false) => { const [, a, b, z0] = corte(by), r = clamp(bx / Math.max(a, .5), -1, 1), bz = atras ? z0 - b * Math.sqrt(1 - r * r) - ext : z0 + b * Math.sqrt(1 - r * r) + ext;
    return [bx * G.cs + bz * G.sn, by, -bx * G.sn + bz * G.cs]; };
  const silueta = (G, y, e = 0) => { const [, a, b, z0] = corte(y), xc = z0 * G.sn, ex = Math.sqrt((a * G.cs) ** 2 + (b * G.sn) ** 2) + e; return [xc - ex, xc + ex]; };
  function gestoDe(st, t) {
    const nom = m => typeof m === 'string' ? m : (P2.ANIMO[m] || 'neutro');
    const A = P2.GESTOS[nom(st.animoDe ?? st.mood)] || P2.GESTOS.neutro, Bg = P2.GESTOS[nom(st.mood)] || P2.GESTOS.neutro, k = st.animoK ?? 1;
    const r = {}; for (const key in Bg) r[key] = lerp(A[key], Bg[key], k);
    const per = 3.1 + seed * .37, ph = ((t || 0) + seed) % per, bl = ph < .14 ? Math.sin(Math.PI * ph / .14) : 0;   // parpadeo
    r.oU *= 1 - .95 * bl; r.oL *= 1 - .6 * bl;
    if (st.habla) { r.op = Math.max(r.op, st.habla * .8); r.mw *= 1 - st.habla * .18; }   // boca que habla (0–1)
    return r;
  }
  const geo = {
    mano(st, t, dx = 0, dy = 0) { const G = pose(st, t), p = G.rot([G.mC[0] + dx, G.mC[1] + dy]); return [p[0], p[1] - G.lift]; },
    pie(st) { const G = pose(st, 0); const a = [G.tC[0] + 16, G.tC[1]], b = [G.tL[0] + 16, G.tL[1]]; const p = a[0] > b[0] ? a : b; return [p[0], p[1] - G.lift]; },
    huella: P2.PASO / 2 + 10,
    ancla(nombre, st, t) {
      const G = pose(st, t), cab = (bx, by, atras) => { const [x, y] = proy(G, bx, by, 0, atras), a = G.ang * Math.PI / 180, X = x * P2.HS, Y = (y - 22) * P2.HS;
        const p = [G.cuelloTop[0] + X * Math.cos(a) - Y * Math.sin(a), G.cuelloTop[1] + X * Math.sin(a) + Y * Math.cos(a)], q = G.rot(p); return [q[0], q[1] - G.lift]; };
      if (nombre === 'cola') return cab(0, -15, true);
      if (nombre === 'cabeza') return cab(0, -4);
      if (nombre === 'cuello') { const q = G.rot([11 * G.sn - 5 * G.cs, G.shY + 7]); return [q[0], q[1] - G.lift]; }
      return [0, -150];
    },
  };

  // ---------------- dibujo ----------------
  function upd(st, t) {
    const G = pose(st, t), sn = G.sn, cs = G.cs;
    const L = [c.luz[0] * G.sg, c.luz[1]];               // luz en coordenadas locales (el espejo la invierte)
    const lado = L[0] >= 0 ? 1 : -1;                     // +1: luz desde +x local
    // piernas y zapatos
    const zapato = (Z, suela, tobillo, r, lejos) => {
      const ca = Math.cos(r), sa = Math.sin(r), T = p => [tobillo[0] + p[0] * ca - p[1] * sa, tobillo[1] + 6 + p[0] * sa + p[1] * ca];
      const pts = [[-8, -6], [-9, 2], [-7, 7], [22, 7], [26, 4], [24, -1], [12, -5], [2, -8]].map(T);
      const sh2 = [[-9, 3], [26, 3], [26, 12], [-9, 12]].map(T), br2 = [[0, -9], [24, -9], [24, -5], [0, -5]].map(T);
      Z.set(p2path(pts), p2poly(lado > 0 ? sh2.map(p => p) : sh2), p2poly(br2));
      suela.setAttribute('d', p2poly([[-7.5, 5.5], [23, 5.5], [25, 7.5], [-7, 8.6]].map(T)));
    };
    const pierna = (Pz, cad, rod, tob, w) => { const T = p2tubo([cad, rod, tob], [w, w * .78, w * .62], L); Pz.set(T.d, T.sombra, T.brillo); };
    pierna(piernaL, G.cadL, G.rL, G.tL, B.pierna); zapato(zapL, suelaL, G.tL, G.rB, true);
    pierna(piernaC, G.cadC, G.rC, G.tC, B.pierna); zapato(zapC, suelaC, G.tC, G.rA, false);
    // marco del torso: inclinación al agacharse (alrededor de la cadera)
    const trT = `rotate(${p2r(G.pitch * 180 / Math.PI)} 0 ${p2r(G.hipY)})`;
    T(capaBrazoLejos, trT); T(capaTorso, trT); T(capaBrazoCerca, trT);
    // brazos
    const brazo = (M, pu, Mn, Pg, dl, h, cd, mn, cerca, Dx) => {
      const T2 = p2tubo([h, cd, mn], [B.brazo, B.brazo * .84, B.brazo * .68], L); M.set(T2.d, T2.sombra, T2.brillo);
      const a = Math.atan2(mn[1] - cd[1], mn[0] - cd[0]), ca = Math.cos(a), sa = Math.sin(a), R = p => [mn[0] + p[0] * ca - p[1] * sa, mn[1] + p[0] * sa + p[1] * ca];
      pu.setAttribute('d', p2poly([[-4, -6.2], [1, -6], [1, 6], [-4, 6.2]].map(R)));
      // pose de la mano: 'abierta' | 'puno' | 'senalar' | 'pulgar' | 'contar1' | 'contar2' | 'contar3' (agarra sola si lleva algo)
      const agarra = cerca && held.childNodes.length > 0;
      const pm = agarra ? 'puno' : ((cerca ? G.st.manoR : G.st.manoL) || 'abierta');
      const cerrada = pm !== 'abierta';
      const palma = cerrada ? [[0, -5], [9, -6.5], [14, -4], [15, 2], [11, 6], [1, 5.5]] : [[0, -5], [9, -6], [17, -4.5], [19, 0], [17, 4.5], [9, 6], [0, 5]];
      const extra = []; const dedo = (a, b) => extra.push(p2tubo([R(a), R([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - .4]), R(b)], [3.9, 3.6, 3.2], L));
      if (pm === 'senalar' || pm.startsWith('contar')) dedo([12, -3.2], [25, -3.6]);
      if (pm === 'contar2' || pm === 'contar3') dedo([13, -.4], [25.5, .6]);
      if (pm === 'contar3') dedo([12.5, 2.4], [23.5, 4.6]);
      if (Dx) Dx.set(extra.map(e => e.d).join(' '), extra.map(e => e.sombra).join(' '), '');
      const pp = palma.map(R), sh3 = [[-2, lado * sa >= 0 ? 0 : -9], [22, lado * sa >= 0 ? 0 : -9], [22, lado * sa >= 0 ? 9 : 0], [-2, lado * sa >= 0 ? 9 : 0]].map(R);
      Mn.set(p2path(pp), p2poly(sh3), '');
      if (Pg) { const th = pm === 'pulgar' ? [R([5, -4.5]), R([5.5, -10]), R([5, -15])] : [R([4, -4.5]), R(cerrada ? [10, -8] : [10, -9.5]), R(cerrada ? [13, -6] : [15, -8])]; const T3 = p2tubo(th, [5.4, 4.6, 4], L); Pg.set(T3.d, T3.sombra, '');
        dl.setAttribute('d', cerrada ? '' : `M${p2r(R([12, -1.5])[0])} ${p2r(R([12, -1.5])[1])} L${p2r(R([18, -1])[0])} ${p2r(R([18, -1])[1])} M${p2r(R([12, 2])[0])} ${p2r(R([12, 2])[1])} L${p2r(R([17.5, 2.5])[0])} ${p2r(R([17.5, 2.5])[1])}`); }
      return mn;
    };
    brazo(mangaL, punoL, manoL, null, null, G.hL, G.cL, G.mL, false, dedosL);
    const mn = brazo(mangaC, punoC, manoC, pulgarC, dedosC, G.hC, G.cC, G.mC, true, dedosXC);
    T(held, `translate(${p2r(mn[0])} ${p2r(mn[1])})`);
    // torso (abrigo) con volumen de tres cuartos
    const sY = G.shY, hy = G.hipY;
    const izq = [[-(B.hom * cs + B.espalda * .5 * sn), sY + 2], [-(B.pecho * cs + B.espalda * sn), sY + 18], [-(B.cint * cs + B.espalda * .8 * sn), hy - 14], [-(B.ruedo * cs + B.espalda * sn), hy + 18]];
    const der = [[B.ruedo * cs + B.frente * .8 * sn, hy + 18], [B.cint * cs + B.frente * .9 * sn, hy - 14], [B.pecho * cs + B.frente * sn, sY + 20], [B.hom * cs - 2 * sn, sY + 2]];
    const frenteX = 11 * sn;
    const contorno = [[-8 * cs - 3 * sn, sY - 4], ...izq, [frenteX - 4, hy + 22], ...der, [8 * cs + 3 * sn, sY - 4]];
    const xL = y => { const p = izq; if (y <= p[0][1]) return p[0][0]; for (let i = 1; i < p.length; i++) if (y <= p[i][1]) return lerp(p[i - 1][0], p[i][0], (y - p[i - 1][1]) / (p[i][1] - p[i - 1][1])); return p[p.length - 1][0]; };
    const dr = der.slice().reverse(), xR = y => { const p = dr; if (y <= p[0][1]) return p[0][0]; for (let i = 1; i < p.length; i++) if (y <= p[i][1]) return lerp(p[i - 1][0], p[i][0], (y - p[i - 1][1]) / (p[i][1] - p[i - 1][1])); return p[p.length - 1][0]; };
    const ys = []; for (let y = sY - 8; y <= hy + 26; y += 6) ys.push(y);
    const term = y => lado > 0 ? lerp(xL(y), xR(y), .4) : lerp(xL(y), xR(y), .6);
    const somT = lado > 0 ? [...ys.map(y => [term(y), y]), [-90, hy + 30], [-90, sY - 10]] : [...ys.map(y => [term(y), y]), [90, hy + 30], [90, sY - 10]];
    const briT = lado > 0 ? [...ys.map(y => [xR(y) - 3.5, y]), ...ys.slice().reverse().map(y => [xR(y) - 8.5, y])] : [...ys.map(y => [xL(y) + 3.5, y]), ...ys.slice().reverse().map(y => [xL(y) + 8.5, y])];
    torso.set(p2path(contorno), p2poly(somT), p2poly(briT));
    camisa.setAttribute('d', p2poly([[-7 * cs - 1 * sn, sY - 3], [frenteX + 1, sY + 12], [8 * cs + 4 * sn, sY - 3]]));
    detalles.setAttribute('d', `M${p2r(-7 * cs - 1 * sn)} ${p2r(sY - 3)} L${p2r(frenteX - 2)} ${p2r(sY + 16)} M${p2r(8 * cs + 4 * sn)} ${p2r(sY - 3)} L${p2r(frenteX + 3)} ${p2r(sY + 15)} M${p2r(frenteX)} ${p2r(sY + 14)} Q${p2r(frenteX - 1)} ${p2r((sY + hy) / 2)} ${p2r(frenteX - 3)} ${p2r(hy + 20)}`);
    const bx0 = frenteX - 4 - 14 * cs, bx1 = frenteX - 6 - 3 * cs;
    bolsillo.setAttribute('d', p2poly([[bx0, hy - 6], [bx1, hy - 6], [bx1, hy + 6], [bx0, hy + 6]]));
    // cuello
    const tc = p2tubo([G.cuelloBase, G.cuelloTop], [15, 14], L); cuello.set(tc.d, p2poly([[-30, G.cuelloTop[1] - 6], [30, G.cuelloTop[1] - 6], [30, G.cuelloTop[1] + 9], [-30, G.cuelloTop[1] + 9]]), '');
    if (bufanda) { const cy = sY - 3, bp = [[-15 * cs - 5 * sn, cy - 2], [frenteX - 2, cy + 6], [15 * cs + 2 * sn, cy - 2], [14 * cs + 2 * sn, cy - 10], [frenteX - 2, cy - 3], [-14 * cs - 5 * sn, cy - 9]];
      bufanda.set(p2path(bp), p2poly([[-40, cy + 1], [40, cy + 1], [40, cy + 12], [-40, cy + 12]]), ''); }
    // cabeza
    T(cabezaG, `translate(${p2r(G.cuelloTop[0])} ${p2r(G.cuelloTop[1])}) rotate(${p2r(G.ang)})`); T(cab, `translate(0 ${p2r(-22 * P2.HS)}) scale(${P2.HS})`);
    dibujarCabeza(G, L, lado, t);
    // sombra en el suelo y elevación
    T(body, `translate(0 ${p2r(-G.lift)})`);
    sh0.setAttribute('cx', 4); sh0.setAttribute('cy', 2); sh0.setAttribute('rx', 42 - G.lift * .25);
    // sombra de papel entre capas (desde la luz hacia el lado contrario)
    const fx = (-2.2 * Math.sign(c.luz[0] || 1)) * G.sg;
    if (upd._fx !== fx) { upd._fx = fx; const f = `drop-shadow(${fx}px 3px 2px rgba(40,30,50,.28))`; capaBrazoCerca.style.filter = f; cabezaG.style.filter = f; }
    T(g, `translate(${p2r(G.st.x)} ${p2r(G.st.y)}) scale(${G.st.sc * G.sg} ${G.st.sc})`);
  }
  function dibujarCabeza(G, L, lado, t) {
    const sn = G.sn, cs = G.cs, ge = G.ge;
    // silueta de la cabeza por cortes
    const L1 = [], R1 = []; for (let y = -28; y <= 22.5; y += 2) { const [a, b] = silueta(G, y); L1.push([a, y]); R1.push([b, y]); }
    const cont = [...R1, ...L1.reverse()];
    const somH = []; for (let y = -30; y <= 26; y += 4) { const [a, b] = silueta(G, y), xc = (a + b) / 2, ex = (b - a) / 2; somH.push([xc - lado * .5 * ex, y]); }
    const somPoly = [...somH, [-lado * 60, 30], [-lado * 60, -34]];
    const briPoly = []; for (let y = -24; y <= 10; y += 4) { const [a, b] = silueta(G, y); briPoly.push([lado > 0 ? b - 3.5 : a + 3.5, y]); } for (let y = 10; y >= -24; y -= 4) { const [a, b] = silueta(G, y); briPoly.push([lado > 0 ? b - 7.5 : a + 7.5, y]); }
    craneo.set(p2path(cont), p2poly(somPoly) + ` M-40 ${18} L40 18 L40 30 L-40 30 Z`, p2poly(briPoly));
    // orejas
    const orejaPts = (bx) => { const pts = []; for (let k = 0; k <= 10; k++) { const a = -Math.PI / 2 + k / 10 * Math.PI; const by = -1 + Math.sin(a) * 7, w = 2 + 5 * Math.cos(a); const p = proy(G, bx, by, 0, false); pts.push([p[0] + Math.sign(bx) * w * (sn * .9 + .15) * (bx < 0 ? 1 : -1) * -1, p[1]]); } return pts; };
    const vC = proy(G, -18, -1)[2], vL = proy(G, 18, -1)[2];
    const earC = [], earL = [];
    for (let k = 0; k <= 12; k++) { const a = -Math.PI / 2 + k / 12 * Math.PI, by = -1 + Math.sin(a) * 5.8, w = (1.2 + 3.8 * Math.cos(a)); const pc = proy(G, -18.3, by, 0, false), pl = proy(G, 18.3, by, 0, false);
      earC.push([pc[0] - w * (sn * .85 + .2), by]); earL.push([pl[0] + w * (.2 - sn * .4), by]); }
    const earCin = earC.map(p => p), base = proy(G, -18.3, -1.5);
    oreja.set(p2path([...earC, [base[0] + 1, 5], [base[0] + 1, -8]]), p2poly([[base[0] - 20, -12], [base[0] - .5, -12], [base[0] - .5, 10], [base[0] - 20, 10]]), '');
    oreja.show(vC > -6); orejaLejos.show(G.yaw < .35);
    orejaLejos.set(p2path([...earL, [proy(G, 18.3, -1.5)[0] - 1, 5], [proy(G, 18.3, -1.5)[0] - 1, -8]]), '', '');
    orejaIn.setAttribute('d', vC > -6 ? `M${p2r(base[0] - 1.5 * (sn + .3))} -6 Q${p2r(base[0] - 5 * (sn * .85 + .2))} -1.5 ${p2r(base[0] - 1.8 * (sn + .3))} 3.5` : '');
    // pelo de atrás (nuca)
    if (peloAtras) {
      if (c.peinado === 'corto') { const pts = []; for (let y = -12; y <= 6; y += 3) pts.push([silueta(G, y, 1.2)[0], y]); for (let y = 6; y >= -12; y -= 3) { const p = proy(G, -15, y, 0, true); pts.push([Math.max(silueta(G, y)[0] + 5, p[0]), y]); }
        peloAtras.set(p2path(pts), '', ''); }
      else if (c.peinado === 'largo') {   // melena hasta los hombros: dos mechones a los lados del cuello
        const L0 = silueta(G, 16, 3.4), pts = [];
        for (let y = -29; y <= 16; y += 3) pts.push([silueta(G, y, 3.4)[0], y]);
        pts.push([L0[0] - 2, 30], [L0[0] + 1, 44], [L0[0] + 8, 47], [L0[0] + 12, 40], [L0[0] + 12, 20], [L0[1] - 12, 20], [L0[1] - 12, 40], [L0[1] - 8, 47], [L0[1] - 1, 44], [L0[1] + 2, 30]);
        for (let y = 16; y >= -29; y -= 3) pts.push([silueta(G, y, 3.4)[1], y]);
        peloAtras.set(p2path(pts), '', ''); }
      else { const pts = []; for (let y = -29; y <= 8; y += 3) pts.push([silueta(G, y, 2.6 + rizo(y))[0], y]); for (let y = 8; y >= -29; y -= 3) pts.push([silueta(G, y, 2.6 + rizo(y))[1] - (y > -18 ? 14 : 0), y]); peloAtras.set(p2path(pts), '', ''); }
    }
    // rubor
    const ru = proy(G, -10.5, 7, .5); rubor.setAttribute('cx', p2r(ru[0])); rubor.setAttribute('cy', 7.5); rubor.setAttribute('rx', p2r(4.5 * (cs * .7 + .3))); rubor.setAttribute('ry', 2.6); rubor.setAttribute('opacity', c.rubor ?? .16);
    // barba y bigote
    if (barba) {
      const out = [];
      for (let y = -4; y <= 22.5; y += 2) { const sb = proy(G, -16.4, y, .8)[0]; out.push([y < 8 ? Math.max(sb, silueta(G, y, .8)[0]) : silueta(G, y, .8)[0], y]); }
      for (let y = 22.5; y >= -4; y -= 2) { const sb = proy(G, 16.4, y, .8)[0]; out.push([y < 8 ? Math.min(sb, silueta(G, y, .8)[1]) : silueta(G, y, .8)[1], y]); }
      const inn = [proy(G, 14.4, -4, .6), proy(G, 14.2, 4, .6), proy(G, 11.4, 11.5, .6), proy(G, 6.5, 16.4, .6), proy(G, 0, 17.6, .6), proy(G, -6.5, 16.4, .6), proy(G, -11.4, 11.5, .6), proy(G, -14.2, 4, .6), proy(G, -14.4, -4, .6)].map(p => [p[0], p[1]]);
      const all = [...out, ...inn];
      barba.set(p2path(all), p2poly([[-lado * 60, -6], [silueta(G, 4)[0] * .2 + (lado > 0 ? -4 : 8), -6], [lado > 0 ? -2 : 6, 26], [-lado * 60, 26]]), '');
      const mus = [proy(G, -9, 12.2, .8), proy(G, -4, 9.6, .9), proy(G, 0, 9.9, 1), proy(G, 4, 9.6, .9), proy(G, 9, 12.2, .8), proy(G, 4, 11.6, .9), proy(G, 0, 11.8, 1), proy(G, -4, 11.6, .9)].map(p => [p[0], p[1]]);
      bigote.set(p2path(mus), '', '');
    }
    // ojos y cejas
    const EY = -2;
    [-1, 1].forEach((lad, i) => {
      const O = ojos[i], cx = 7.6 * lad, vis = proy(G, cx, EY)[2];
      if (vis < 3) { O.gg.style.display = 'none'; return; } O.gg.style.display = ''; O.gg.setAttribute('opacity', p2r(clamp((vis - 3) / 5)));
      const xin = 3.0 * lad, xout = 12.4 * lad, top = [], bot = [];
      for (let k = 0; k <= 10; k++) { const u = k / 10, bx = lerp(xout, xin, u), byc = lerp(EY - .9, EY + .2, u), dome = Math.pow(Math.sin(Math.PI * Math.pow(u, .85)), .8);
        top.push(proy(G, bx, byc - 5.9 * ge.oU * dome + (ge.oU < .2 ? .9 * dome : 0), .5)); bot.push(proy(G, bx, byc + 3.9 * ge.oL * Math.sin(Math.PI * u), .5)); }
      const alm = [...top.map(p => [p[0], p[1]]), ...bot.slice(1, -1).reverse().map(p => [p[0], p[1]])];
      const abierto = ge.oU > .12;
      O.cpp.setAttribute('d', p2path(alm)); O.blanco.setAttribute('d', abierto ? p2path(alm) : '');
      const gx = (G.sg > 0 ? 1 : 1) * 1.1 + (st => 0)(), gy = clamp(G.st.look || 0, -1, 1) * 1.4;
      const circ = (r) => { const pts = []; for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; const p = proy(G, cx + gx + Math.cos(a) * r, EY - .4 + gy + Math.sin(a) * r, .9); pts.push([p[0], p[1]]); } return p2path(pts); };
      O.iris.setAttribute('d', abierto ? circ(3.9) : ''); O.pupila.setAttribute('d', abierto ? circ(1.9) : '');
      O.somb.setAttribute('d', abierto ? p2poly([...top.map(p => [p[0], p[1] - 2]), ...top.slice().reverse().map(p => [p[0], p[1] + 1.5])]) : '');
      const ic = proy(G, cx + gx, EY - .4 + gy, .9); O.brillo.setAttribute('cx', p2r(ic[0] + 1.3 * lado)); O.brillo.setAttribute('cy', p2r(ic[1] - 1.5)); O.brillo.setAttribute('opacity', abierto ? 1 : 0);
      const ext = proy(G, xout * 1.1, EY - 1.8, .3);
      O.lid.setAttribute('d', `M${p2r(ext[0])} ${p2r(ext[1])} L` + top.map(p => p2r(p[0]) + ' ' + p2r(p[1])).join(' L'));
      O.lidInf.setAttribute('d', abierto ? 'M' + bot.slice(2, -1).map(p => p2r(p[0]) + ' ' + p2r(p[1])).join(' L') : '');
      // ceja (pieza con grosor)
      const b0 = [2.8 * lad, EY - 8.6 - ge.bI], b1 = [8 * lad, EY - 11 - ge.bM], b2 = [13.4 * lad, EY - 8.8 - ge.bO], up = [], dn = [];
      for (let k = 0; k <= 8; k++) { const u = k / 8, bx = (1 - u) ** 2 * b0[0] + 2 * u * (1 - u) * b1[0] + u * u * b2[0], by = (1 - u) ** 2 * b0[1] + 2 * u * (1 - u) * b1[1] + u * u * b2[1], w = lerp(1.7, .55, u) * (1 - .3 * (u < .12 ? (.12 - u) / .12 : 0));
        const a = proy(G, bx, by - w, .6), b = proy(G, bx, by + w * .9, .6); up.push([a[0], a[1]]); dn.push([b[0], b[1]]); }
      O.ceja.setAttribute('d', p2poly([...up, ...dn.reverse()]));
    });
    // nariz
    const pBr = proy(G, 0, -4.5, 1.2), pTip = proy(G, 0, 6.3, 6.8), pBase = proy(G, 0, 9, 1.8), pNc = proy(G, -3.6, 8, 1.4), pNl = proy(G, 3.6, 8, 1.4);
    const ala = lado > 0 ? pNc : pNl;
    const pLado = proy(G, 1.6, -3, 1.2), pMej = proy(G, -6.5, 4, .4);
    narizBase.setAttribute('d', p2poly([[pBr[0], pBr[1]], [pTip[0], pTip[1]], [pBase[0], pBase[1]]]));
    // de perfil la punta sale de la silueta: se le pone contorno al puente para que la nariz se lea
    const sale = pTip[0] - silueta(G, 6)[1]; narizBase.setAttribute('stroke', sale > 0 ? p2borde(c.skin) : 'none'); narizBase.setAttribute('stroke-width', sale > 0 ? 1.6 : 0); narizBase.setAttribute('stroke-linejoin', 'round');
    nariz.setAttribute('d', lado > 0 ? p2path([[pBr[0] - .6, pBr[1] + 1], [pTip[0] - .8, pTip[1] - 1], [pBase[0], pBase[1]], [pNc[0], pNc[1]], [pMej[0], pMej[1]]]) : p2path([[pBr[0] + .6, pBr[1] + 1], [pTip[0] + .4, pTip[1] - 1], [pBase[0], pBase[1]], [pNl[0], pNl[1]]]));
    narizLn.setAttribute('d', `M${p2r(pLado[0])} ${p2r(pLado[1])} Q${p2r(pTip[0] + .6)} ${p2r(lerp(pLado[1], pTip[1], .6))} ${p2r(pTip[0])} ${p2r(pTip[1])} Q${p2r(pTip[0] - .2)} ${p2r(pTip[1] + 2.4)} ${p2r(pBase[0])} ${p2r(pBase[1])} M${p2r(lerp(pBase[0], pNc[0], .35))} ${p2r(pBase[1] + .2)} Q${p2r(pNc[0] - .6)} ${p2r(pNc[1] + 1.2)} ${p2r(pNc[0] - .8)} ${p2r(pNc[1] - 1.4)}`);
    narizBr.setAttribute('cx', p2r(pTip[0] - .8)); narizBr.setAttribute('cy', p2r(pTip[1] - 2.2));
    // boca
    const mw = ge.mw, cvv = ge.cv, op = ge.op;
    const kC = proy(G, -5.4 * mw, 13 - cvv * 1.7, .8), kL = proy(G, 5.4 * mw, 13 - cvv * 1.7, .8), mT = proy(G, 0, 12.3 + cvv * .5 - op * .7, 1.1), mB = proy(G, 0, 13.1 + cvv * 1.1 + op * 6, 1);
    if (op < .08) {
      bocaF.setAttribute('d', ''); bocaCpp.setAttribute('d', '');
      const mid = proy(G, 0, 13 + cvv * 1.3, 1.1);
      bocaLn.setAttribute('d', `M${p2r(kC[0])} ${p2r(kC[1])} Q${p2r(mid[0])} ${p2r(mid[1] + cvv * 1.2)} ${p2r(kL[0])} ${p2r(kL[1])}`);
      labio.setAttribute('d', `M${p2r(lerp(kC[0], mid[0], .55))} ${p2r(mid[1] + 3 + cvv)} Q${p2r(mid[0])} ${p2r(mid[1] + 3.8 + cvv)} ${p2r(lerp(kL[0], mid[0], .55))} ${p2r(mid[1] + 3 + cvv)}`);
    } else {
      const dB = `M${p2r(kC[0])} ${p2r(kC[1])} Q${p2r(mT[0])} ${p2r(mT[1] - 1.2)} ${p2r(kL[0])} ${p2r(kL[1])} Q${p2r(mB[0])} ${p2r(mB[1] + 2)} ${p2r(kC[0])} ${p2r(kC[1])} Z`;
      bocaF.setAttribute('d', dB); bocaCpp.setAttribute('d', dB); bocaLn.setAttribute('d', dB);
      dientes.setAttribute('d', p2poly([[kC[0] - 2, mT[1] - 4], [kL[0] + 2, mT[1] - 4], [kL[0] + 2, mT[1] + 1.6 + op * .6], [kC[0] - 2, mT[1] + 1.6 + op * .6]]));
      lengua.setAttribute('cx', p2r(mB[0])); lengua.setAttribute('cy', p2r(mB[1] + .5)); lengua.setAttribute('rx', p2r(Math.abs(kL[0] - kC[0]) * .32)); lengua.setAttribute('ry', p2r(1.4 + op * 1.5));
      labio.setAttribute('d', `M${p2r(lerp(kC[0], mB[0], .5))} ${p2r(mB[1] + 3.8)} Q${p2r(mB[0])} ${p2r(mB[1] + 4.6)} ${p2r(lerp(kL[0], mB[0], .5))} ${p2r(mB[1] + 3.8)}`);
    }
    // pelo: masa sobre el cráneo + flequillo (v3: todos los peinados; «corto» con la línea del pelo más alta)
    if (pelo) {
      const corto = c.peinado === 'corto', yB = corto ? 2 : 6, eA = corto ? 1.5 : 2.6, eB = corto ? 1.4 : 2.4, yF = corto ? -18 : -15;
      const pts = []; for (let y = yB; y >= -29; y -= 3) pts.push([silueta(G, y, eA + rizo(y))[0], y]);
      for (let y = -29; y <= yF; y += 3) pts.push([silueta(G, y, eB + rizo(y))[1], y]);
      const fl = corto ? [[14.6, -17.5], [11, -19.2], [7, -18.2], [3, -19.8], [-1.5, -18.6], [-6, -19.9], [-10.5, -17.8], [-14, -13.5], [-16.2, -7.5], [-17.2, -1.5]]
        : c.peinado === 'rizado' ? [[14, -14], [11.5, -10.5], [8.5, -13.8], [5.5, -10], [2, -13.5], [-1.5, -9.8], [-5, -13.4], [-8.5, -10], [-12, -12.6], [-15, -7], [-17.2, -1], [-17.8, 5]]
        : [[13, -15], [10, -11.5], [6.5, -14], [3, -10.8], [-1.5, -13.6], [-5.5, -11], [-10, -13.5], [-14, -9], [-16.5, -3], [-17.4, 4]];
      fl.forEach(([bx, by]) => { const p = proy(G, bx, by, corto ? 1 : 1.4); pts.push([p[0], p[1]]); });
      pelo.set(p2path(pts), p2poly([[-lado * 60, -40], [lado > 0 ? -4 : 4, -40], [lado > 0 ? -10 : 10, 10], [-lado * 60, 10]]), '');
      const b1 = proy(G, -4, -24, 2.4), b2 = proy(G, 6, -22.5, 2.4); peloBrillo.setAttribute('d', `M${p2r(b1[0])} ${p2r(b1[1])} Q${p2r((b1[0] + b2[0]) / 2)} ${p2r(b1[1] - 2.5)} ${p2r(b2[0])} ${p2r(b2[1])}`);
    }
    if (gafas) {
      let d = ''; const ctr = [];
      [-1, 1].forEach(lad => { const cx = 7.6 * lad, v = proy(G, cx, EY)[2]; if (v < 2) return; const pts = []; for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, p = proy(G, cx + Math.cos(a) * 6.3, EY + .5 + Math.sin(a) * 5.2, 2.4); pts.push([p[0], p[1]]); } d += p2path(pts) + ' '; ctr.push(lad); });
      const b0 = proy(G, -1.4, EY - .5, 3.2), b1 = proy(G, 1.4, EY - .5, 3.2); d += `M${p2r(b0[0])} ${p2r(b0[1])} Q${p2r((b0[0] + b1[0]) / 2)} ${p2r(b0[1] - 1.5)} ${p2r(b1[0])} ${p2r(b1[1])}`;
      const t0 = proy(G, -13.6, EY - 1, 1.6), t1 = proy(G, -17.2, -2.5, .2); d += ` M${p2r(t0[0])} ${p2r(t0[1])} L${p2r(t1[0] - 1)} ${p2r(t1[1])}`;
      gafas.setAttribute('d', d);
    }
    if (gorro) {
      // gorro de lana: copa redonda pegada a la cabeza; la banda es la franja baja de la misma copa
      // copa: silueta de la cabeza expandida desde su centro (crece hacia arriba y a los lados por igual)
      const E = y => 3.4 + 2.6 * smooth(clamp((-y - 16) / 12)), cy0 = -6;
      const radial = (x, y) => { const dx = x, dy = y - cy0, l = Math.hypot(dx, dy) || 1, e = E(y); return [x + dx / l * e, y + dy / l * e]; };
      const pts = [];
      for (let y = -14.5; y >= -28; y -= 1.25) pts.push(radial(silueta(G, y)[1], y));
      for (let y = -28; y <= -14.5; y += 1.25) pts.push(radial(silueta(G, y)[0], y));
      gorro.set(p2path(pts), p2poly([[-lado * 60, -40], [lado > 0 ? -2 : 4, -40], [lado > 0 ? -7 : 9, -8], [-lado * 60, -8]]), p2poly([[lado > 0 ? 5 : -9, -30], [lado > 0 ? 11 : -3, -28], [lado > 0 ? 13 : -5, -21], [lado > 0 ? 8 : -9, -22]]));
      const bp = []; for (let y = -21.5; y <= -14.2; y += 1.2) bp.push(radial(silueta(G, y, .6)[1], y)); const fr = proy(G, 0, -14.2, E(-14.2) + .6); bp.push([fr[0], -13.4]);
      for (let y = -14.2; y >= -21.5; y -= 1.2) bp.push(radial(silueta(G, y, .6)[0], y)); const ft = proy(G, 0, -21.5, E(-21.5) + .6); bp.push([ft[0], -21.4]);
      banda.set(p2path(bp), p2poly([[-lado * 60, -26], [lado > 0 ? -6 : 8, -26], [lado > 0 ? -6 : 8, -3], [-lado * 60, -3]]), '');
      const px = silueta(G, -28)[0] * .5 + silueta(G, -28)[1] * .5 - 1.5 * sn, pr = 6.8, pp = []; for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; pp.push([px + Math.cos(a) * pr * (1 + .06 * Math.sin(a * 5)), -38.5 + Math.sin(a) * pr * (1 + .06 * Math.cos(a * 4))]); }
      pompon.set(p2path(pp), p2poly([[px - lado * 30, -50], [px + lado * 1.5, -50], [px + lado * 1.5, -20], [px - lado * 30, -20]]), '');
    }
  }
  upd.g = g; upd.held = held; upd.paso = P2.PASO; upd.geo = geo; upd.pose = pose;
  return upd;
}
