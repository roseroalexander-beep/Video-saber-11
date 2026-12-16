// Modo «Maqueta viva» (de Memphis Diorama, Lemo-Opuscar) para la película de abajo de AlexRMate · cuadro de estilo
// La cancha del colegio al mediodía vista como maqueta: color plano vivo, contorno índigo, sombras moradas con trama de puntos,
// patrones en techos, toldos y muros, y todo lo pequeño en movimiento. Todo depende solo de t.
import * as THREE from './node_modules/three/build/three.module.js';
import { Diorama, flat, mesh, box, rng, setHalftone, setSeason, W, H, INK } from './memphis_v.js';
function signTex(text, bg, fg, w = 1024, h = 200, peso = 700) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = INK; g.lineWidth = h * .08; g.strokeRect(h * .04, h * .04, w - h * .08, h - h * .08);
  let fs = h * .6; g.font = `${peso} ${fs}px Fredoka, sans-serif`; while (g.measureText(text).width > w * .86) { fs -= 2; g.font = `${peso} ${fs}px Fredoka, sans-serif`; }
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + h * .03);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
import { person, walk } from './people_v.js';

await document.fonts.load('700 40px Fredoka');
const C = {
  amarillo: '#FFD234', rosa: '#FF7EB3', cielo: '#5CC8FF', menta: '#5EDFB0', lila: '#B9A0FF', durazno: '#FF9C6B',
  cobalto: '#2F5BFF', coral: '#FF5A5F', verde: '#2FCB7A', crema: '#FFF1D2', blanco: '#FFFFFF', teja: '#E8553F',
  cancha: '#2E86C1', mostaza: '#F2B33D', pasto: '#BFEFB0', calle: '#CFC8EC',
};
const M = new Map(); const F = (hex, o = {}) => { const k = hex + JSON.stringify(o); if (!M.has(k)) M.set(k, flat(hex, o)); return M.get(k); };

const glc = document.getElementById('gl'), out = document.getElementById('out');
const dio = new Diorama(glc, out.getContext('2d'));
const S = dio.scene; S.background = new THREE.Color('#CFEAF6');
setHalftone(1);
const R = rng(77);

/* ---------- suelo, calle y andenes ---------- */
mesh(box(400, .2, 400), F(C.pasto, { pat: 1, patCol: '#D3F6C8', patScale: 1.6, col2: '#FFE7A6', patCol2: '#FFFFFF' }), 0, -.2, 0, S);
mesh(box(400, .22, 9), F(C.calle), 0, -.2, 19, S);                                   // calle
for (let x = -60; x < 60; x += 6) mesh(box(3, .24, .35), F(C.amarillo, { shadow: false }), x, -.2, 19, S).userData.noOutline = true;
mesh(box(400, .3, 2.4), F(C.crema), 0, -.2, 13.6, S); mesh(box(400, .3, 2.4), F(C.crema), 0, -.2, 24.4, S);

/* ---------- la cancha ---------- */
mesh(box(33, .3, 20), F(C.crema, { pat: 1, patCol: '#F7E2B8', patScale: .9 }), 0, -.2, -1, S);   // plataforma de cemento
mesh(box(28, .36, 15), F(C.cancha, { col2: '#3D63F5' }), 0, -.2, -1, S);
for (const s of [-1, 1]) mesh(box(5.8, .38, 4.9), F(C.mostaza, { col2: '#FFD234', pat: 0 }), s * 11.1, -.2, -1, S);            // zonas pintadas
const lineas = new THREE.Group(); S.add(lineas);
const L = (w, d, x, z) => { const m = mesh(box(w, .4, d), F(C.blanco, { shadow: false, lit: true }), x, -.2, z, lineas); m.userData.noOutline = true; m.castShadow = false; };
L(28, .14, 0, -8.5); L(28, .14, 0, 6.5); L(.14, 15, -14, -1); L(.14, 15, 14, -1); L(.14, 15, 0, -1);
for (const [r0, r1, x, th0, th] of [[1.7, 1.86, 0, 0, Math.PI * 2], [6.6, 6.76, -14, -Math.PI / 2, Math.PI], [6.6, 6.76, 14, Math.PI / 2, Math.PI]]) {
  const g = new THREE.RingGeometry(r0, r1, 64, 1, th0, th); g.rotateX(-Math.PI / 2); const m = mesh(g, F(C.blanco, { shadow: false, lit: true }), x, .21, -1, lineas); m.userData.noOutline = true; m.castShadow = false;
}
/* aros */
const AROS = [];
for (const s of [-1, 1]) {
  const g = new THREE.Group(); g.position.set(s * 15.2, 0, -1); S.add(g); AROS.push(g);
  mesh(new THREE.CylinderGeometry(.16, .2, 3.6, 12).translate(0, 1.8, 0), F(C.coral), 0, 0, 0, g);
  mesh(box(.5, .14, .14).translate(0, 0, 0), F(C.coral), -s * .3, 3.45, 0, g);
  mesh(box(.12, 1.1, 1.8), F(C.blanco), -s * .55, 2.9, 0, g);
  mesh(box(.14, .5, .6), F(C.coral), -s * .6, 3.05, 0, g);
  const rim = mesh(new THREE.TorusGeometry(.32, .05, 8, 24).rotateX(Math.PI / 2), F('#FF8A1F'), -s * .95, 3.05, 0, g);
  const red = mesh(new THREE.CylinderGeometry(.3, .2, .42, 14, 1, true), F(C.blanco, { pat: 4, patCol: '#D9E8F2', patScale: .12 }), -s * .95, 2.82, 0, g); red.userData.noOutline = true;
}
/* muro bajo de zigzag y tribuna */
for (const [x, z, w, d] of [[0, -11.4, 33, .5], [-16.6, -1, .5, 20], [16.6, -1, .5, 20]]) mesh(box(w, 1.1, d), F(C.lila, { pat: 3, patCol: '#E3D8FF', patScale: .7 }), x, 0, z, S);
const tribuna = new THREE.Group(); tribuna.position.set(0, 0, -14.2); S.add(tribuna);
[C.amarillo, C.rosa, C.cielo, C.menta].forEach((c, i) => mesh(box(22, .6 * (i + 1), 1.2), F(c), 0, 0, -i * 1.2 + 1.8, tribuna));
const publico = [];
for (let i = 0; i < 26; i++) {
  const fila = i % 4, x = -10 + (i * 7.3) % 20 + R() * .6, y = .6 * (fila + 1), z = -fila * 1.2 + 1.8 - .1;
  const p = new THREE.Group(); p.position.set(x, y, z); tribuna.add(p);
  mesh(new THREE.CapsuleGeometry(.24, .35, 4, 10).translate(0, .45, 0), F([C.coral, C.cobalto, C.verde, C.durazno, C.lila, C.amarillo][i % 6]), 0, 0, 0, p);
  mesh(new THREE.SphereGeometry(.2, 12, 10), F('#E9B48A'), 0, 1.02, 0, p);
  mesh(new THREE.SphereGeometry(.22, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), F(['#2B1D14', '#5A3A22', '#C99A4B'][i % 3]), 0, 1.06, 0, p);
  publico.push(p);
}
/* marcador: antes y después del tiro */
const MARC = new THREE.Group(); MARC.position.set(-12, 0, -16.5); S.add(MARC); let marcA, marcB;
{ const g = MARC; for (const s of [-1, 1]) mesh(box(.3, 5.2, .3), F(C.cobalto), s * 2.2, 0, 0, g);
  mesh(box(5.4, 2.2, .5), F(INK), 0, 4.6, 0, g);
  const mk = txt => { const pl = new THREE.Mesh(new THREE.PlaneGeometry(4.9, 1.75), new THREE.MeshBasicMaterial({ map: signTex(txt, '#1E1A3C', '#FFD36E', 1024, 360), toneMapped: false })); pl.position.set(0, 5.7, .27); pl.userData.noOutline = true; g.add(pl); return pl; };
  marcA = mk('58 – 59   0:03'); marcB = mk('61 – 59   0:00'); }
/* ---------- el colegio ---------- */
function techo(parent, w, d, h, x, y, z, col, pat = 6) {
  const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
  for (const s of [-1, 1]) { const m = mesh(box(w + .6, .35, d / 2 / Math.cos(.5) + .5), F(col, { pat, patCol: '#C8432F', patScale: .55 }), 0, 0, s * d / 4, g); m.rotation.x = s * .5; m.position.y = h * .5 - .1; }
  mesh(box(w + .8, .3, .4), F('#B23A28'), 0, h + .02, 0, g);
  return g;
}
{ const g = new THREE.Group(); g.position.set(2, 0, -27); S.add(g);
  mesh(box(44, 1, 9.4), F('#F7E7C7'), 0, 0, 0, g);
  mesh(box(42, 8, 8), F(C.durazno, { win: true, y0: 0, y1: 8, seed: 3 }), 0, .4, 0, g);
  mesh(box(42.4, .5, 8.4), F(C.blanco), 0, 4.3, 0, g);
  techo(g, 42, 8, 2.6, 0, 8.3, 0, C.teja);
  mesh(box(8, 4.5, 1.2), F(C.blanco), 0, 1, 4.4, g);
  const tx = signTex('I. E. LA ESPERANZA', '#FFFCF6', '#25214A', 640, 120);
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 1.8), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); pl.position.set(0, 6.4, 4.02); pl.userData.noOutline = true; g.add(pl);
  mesh(box(3.2, 3.2, .3), F(C.cobalto), 0, 1, 5.05, g);
  /* banderines entre el colegio y la tribuna */
  for (let i = 0; i < 18; i++) { const f = mesh(new THREE.ConeGeometry(.35, .8, 3).rotateX(Math.PI), F([C.rosa, C.amarillo, C.cielo, C.menta, C.coral][i % 5], { shadow: false }), -18 + i * 2.2, 10.5 - Math.sin(i / 17 * Math.PI) * 1.4, 6, g); f.userData.noOutline = true; }
}

/* ---------- casas alrededor ---------- */
function casa(x, z, rot, w, d, h, col, patCol, techoCol, seed) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; S.add(g);
  mesh(box(w + .4, .5, d + .4), F('#F3E2C0'), 0, 0, 0, g);                                          // zócalo
  mesh(box(w, h, d), F(col, { pat: 2, patCol, patScale: 1.1 }), 0, .4, 0, g);
  for (const s of [-1, 1]) mesh(box(.35, h, .35), F(C.blanco), s * w / 2, .4, d / 2, g);           // esquineros
  techo(g, w, d, 2.2, 0, h + .4, 0, techoCol);
  mesh(box(1.6, 2.6, .25), F(INK), -w * .22, .4, d / 2 + .05, g);                                   // puerta
  mesh(box(2, .25, .8), F(C.blanco), -w * .22, 3.05, d / 2 + .4, g);                                 // alero de la puerta
  /* balcón con baranda y matera */
  mesh(box(w * .55, .3, 1.3), F(C.blanco), w * .12, h * .55, d / 2 + .65, g);
  mesh(box(w * .55, .9, .12), F(C.cobalto, { pat: 4, patCol: '#FFFFFF', patScale: .35 }), w * .12, h * .55 + .3, d / 2 + 1.25, g);
  mesh(box(w * .5, .4, .4), F(C.verde, { pat: 1, patCol: C.rosa, patScale: .3 }), w * .12, h * .55 + 1.2, d / 2 + 1.1, g);
  for (const s of [-1, 1]) { mesh(box(1.4, 1.6, .2), F('#BFE4FF'), w * .12 + s * 1.2, h * .55 + 1, d / 2 + .02, g); mesh(box(.3, 1.8, .25), F(techoCol), w * .12 + s * 2.1, h * .55 + .9, d / 2 + .05, g); }
  return g;
}
const casasDef = [
  [28, -18, -Math.PI / 2, 7, 7, 6.5, C.amarillo, '#FFE57A', C.teja], [28, -9, -Math.PI / 2, 7, 7, 7.2, C.rosa, '#FFB0D0', C.teja],
  [28, 0, -Math.PI / 2, 7, 7, 6.2, C.menta, '#A8F1D6', C.teja], [28, 9, -Math.PI / 2, 7.5, 7, 6.8, C.lila, '#DACDFF', C.teja],
  [-29, -18, Math.PI / 2, 7, 7, 6.8, C.cielo, '#A9E3FF', C.teja], [-29, -9, Math.PI / 2, 7, 7, 6.2, C.coral, '#FF9EA1', C.teja],
  [-29, 0, Math.PI / 2, 7.5, 7, 7, C.amarillo, '#FFE57A', C.teja], [-29, 9, Math.PI / 2, 7, 7, 6.4, C.verde, '#8FE6B8', C.teja],
  [-30, -44, 0, 7, 7, 6.6, C.durazno, '#FFC4A3', C.teja], [-21, -44, 0, 7.5, 7, 7.2, C.cielo, '#A9E3FF', C.teja], [-12, -46, 0, 7, 7, 6.2, C.rosa, '#FFB0D0', C.teja],
  [16, -46, 0, 7, 7, 6.8, C.menta, '#A8F1D6', C.teja], [25, -44, 0, 7.5, 7, 7, C.amarillo, '#FFE57A', C.teja], [34, -44, 0, 7, 7, 6.4, C.coral, '#FF9EA1', C.teja],
];
casasDef.forEach((c, i) => casa(...c, i));
/* tienda de la esquina con toldo de rayas */
{ const g = new THREE.Group(); g.position.set(28, 0, 19.5); g.rotation.y = -Math.PI / 2; S.add(g);
  mesh(box(7.4, .5, 7.4), F('#F3E2C0'), 0, 0, 0, g); mesh(box(7, 5.6, 7), F(C.coral), 0, .4, 0, g);
  techo(g, 7, 7, 2.2, 0, 6, 0, C.teja);
  const toldo = mesh(box(6.8, .25, 2.4), F(C.amarillo, { pat: 4, patCol: C.blanco, patScale: .9 }), 0, 3.6, 4.3, g); toldo.rotation.x = .32;
  const tx = signTex('TIENDA DOÑA ROSA', '#FFFCF6', '#25214A', 640, 140);
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.3), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); pl.position.set(0, 5.1, 3.56); pl.userData.noOutline = true; g.add(pl);
  for (let i = 0; i < 5; i++) mesh(new THREE.SphereGeometry(.32, 12, 10), F([C.amarillo, '#FF8A1F', C.verde, C.coral, C.amarillo][i]), -2 + i, 1.1, 4.2, g); }

/* ---------- árboles: cinco copas distintas, lóbulos claros del lado del sol ---------- */
const arboles = [];
function arbol(x, z, tipo, col, h = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(h); S.add(g);
  mesh(new THREE.CylinderGeometry(.28, .38, 3, 8).translate(0, 1.5, 0), F('#9A5B34'), 0, 0, 0, g);
  const copa = new THREE.Group(); copa.position.y = 3; g.add(copa);
  const cl = new THREE.Color(col).offsetHSL(0, 0, .12).getStyle();
  if (tipo === 0) { mesh(new THREE.SphereGeometry(2.2, 18, 14), F(col), 0, 1.6, 0, copa); mesh(new THREE.SphereGeometry(1.1, 14, 10), F(cl), -1, 2.6, 1, copa); }
  if (tipo === 1) { mesh(new THREE.ConeGeometry(2, 5.4, 14).translate(0, 2.7, 0), F(col, { pat: 1, patCol: cl, patScale: .5 }), 0, 0, 0, copa); }
  if (tipo === 2) { mesh(new THREE.SphereGeometry(1.9, 16, 12).scale(1, 1.5, 1), F(col), 0, 2.2, 0, copa); mesh(new THREE.SphereGeometry(.9, 12, 10), F(cl), -.9, 3.2, .9, copa); }
  if (tipo === 3) { [[0, 1.6, 0, 1.6], [1.3, 1.2, .3, 1.2], [-1.3, 1.3, -.2, 1.25], [0, 2.6, .5, 1.1]].forEach(([a, b, c, r]) => mesh(new THREE.SphereGeometry(r, 14, 10), F(col), a, b, c, copa)); mesh(new THREE.SphereGeometry(.7, 12, 8), F(cl), -1.4, 2.2, .9, copa); }
  if (tipo === 4) { mesh(new THREE.CylinderGeometry(1.3, 1.5, 5, 14).translate(0, 2.5, 0), F(col, { pat: 6, patCol: cl, patScale: .8 }), 0, 0, 0, copa); }
  arboles.push({ copa, f: R() * 6 }); return g;
}
[[-20, -6, 0, '#3FCB6E'], [-20, 6, 3, '#2FB26A', 1.05], [20, -6, 2, '#47D18A'], [20, 6, 1, '#2C9E5E'], [-36, 22, 4, '#5BD67D'], [-22, 27, 0, '#3FCB6E', .8], [30, 27, 3, '#2FB26A', .8],
 [-38, -30, 3, '#2FB26A', 1.2], [40, -30, 1, '#2C9E5E', 1.2], [-16, -38, 2, '#47D18A', 1.1], [22, -40, 0, '#3FCB6E', 1.1]].forEach(a => arbol(...a));

for (let x = -40; x <= 40; x += 12) { mesh(new THREE.CylinderGeometry(.12, .16, 4.2, 8).translate(0, 2.1, 0), F(C.cobalto), x, 0, 13, S); mesh(new THREE.SphereGeometry(.42, 12, 10), F(C.amarillo), x, 4.4, 13, S); }
for (let x = -44; x <= 44; x += 5.5) mesh(box(3.6, .8, 1.2), F(C.verde, { pat: 1, patCol: [C.rosa, C.amarillo, C.blanco][Math.abs(x) % 3 | 0], patScale: .35 }), x, 0, 26.2, S);
/* ---------- la chiva que pasa por la calle ---------- */
const chiva = new THREE.Group(); S.add(chiva);
{ mesh(box(8.4, 3, 3), F(C.amarillo, { pat: 6, patCol: C.coral, patScale: .5 }), 0, .9, 0, chiva);
  mesh(box(2.2, 2, 3.02), F(C.cobalto, { pat: 3, patCol: C.amarillo, patScale: .5 }), 4.4, .9, 0, chiva);
  for (let i = 0; i < 4; i++) mesh(box(1.3, 1.2, 3.06), F('#BFE4FF'), -3 + i * 1.75, 2.3, 0, chiva);
  mesh(box(8.8, .25, 3.3), F(C.rosa), 0, 3.9, 0, chiva);                                            // parrilla del techo
  [[-2.8, C.amarillo], [-1.2, '#FF8A1F'], [.6, C.verde], [2.2, C.durazno]].forEach(([x, c]) => mesh(box(1.4, .9, 2.2), F(c, { pat: 2, patCol: '#FFFFFF', patScale: .4 }), x, 4.15, 0, chiva));
  for (const x of [-2.6, 2.8]) for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(.62, .62, .4, 16).rotateX(Math.PI / 2), F(INK), x, .62, s * 1.45, chiva); }

/* ---------- jugadores (decoración pequeña, como manda la maqueta) ---------- */
const jug = [];
const eq = [[C.coral, '#2B1D14'], [C.mostaza, '#1A1410']];
[[-9.2, 2.8, 0], [-6, -3, 0], [-3, 3, 0], [-11, -4.6, 0], [-1.5, -1, 0], [-7.5, 0, 1], [-4.5, -4.5, 1], [-12, 1.8, 1], [-2.5, 4.6, 1], [-9.8, -2, 1]].forEach(([x, z, e], i) => {
  const p = person(S, { col: eq[e][0], hat: eq[e][1] }); p.g.scale.setScalar(1.25); jug.push({ p, x, z, i }); });
const balon = mesh(new THREE.SphereGeometry(.32, 14, 10), F('#FF8A1F', { pat: 6, patCol: '#C2561A', patScale: .22 }), 0, 0, 0, S);

/* ---------- palomas que cruzan el cielo ---------- */
const palomas = [];
for (let i = 0; i < 1; i++) { const g = new THREE.Group(); g.scale.setScalar(2.5); S.add(g);
  mesh(new THREE.SphereGeometry(.42, 10, 8).scale(1.6, .8, .9), F(i % 3 ? '#E9E6F2' : '#B9B4CE'), 0, 0, 0, g);
  const cabeza = mesh(new THREE.SphereGeometry(.24, 10, 8), F('#B9B4CE'), .55, .28, 0, g); mesh(new THREE.ConeGeometry(.07, .2, 6).rotateZ(-Math.PI / 2), F('#FFB347'), .8, .26, 0, cabeza.parent);
  const al = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(0, .1, s * .25); g.add(a); mesh(new THREE.BoxGeometry(.7, .06, 1.1).translate(0, 0, s * .55), F('#FFFFFF'), 0, 0, 0, a); return a; });
  palomas.push({ g, al, cabeza, f: i * .37 }); }

/* ---------- confeti ---------- */
const CONF = []; { const cols = [C.rosa, C.amarillo, C.cielo, C.menta, C.coral, C.lila, C.blanco];
  for (let i = 0; i < 220; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.55, .32), F(cols[i % 7], { shadow: false, lit: true })); m.material.side = THREE.DoubleSide; m.userData.noOutline = true; m.castShadow = false; S.add(m);
    CONF.push({ m, x: -8 + R() * 22 - 6, z: -8 + R() * 14, y0: 13 + R() * 7, f: R() * 6, sp: .6 + R() * 1.6, s0: i < 120 ? 13.0 + R() * .6 : 19.35 + R() * .4 }); } }
/* ---------- cordillera y nubes al fondo (debajo de la franja del español) ---------- */
[[-70, -230, 95, 26, '#C9B8F5'], [30, -250, 120, 34, '#B9A7F0'], [120, -230, 90, 24, '#C9B8F5'], [-40, -175, 80, 14, '#9ED9C8'], [55, -170, 85, 12, '#A9E4CF']].forEach(([x, z, r, h, c], i) =>
  mesh(new THREE.SphereGeometry(1, 36, 14, 0, Math.PI * 2, 0, Math.PI / 2).scale(r, h, r * .3), F(c, { pat: i < 3 ? 6 : 1, patCol: new THREE.Color(c).offsetHSL(0, 0, .06).getStyle(), patScale: 2.2 }), x, 0, z, S));
const nubes = [[-60, 40, -160, 1.6], [10, 48, -190, 1.3], [70, 38, -150, 1.2]].map(([x, y, z, s]) => { const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); S.add(g);
  [[0, 0, 0, 5], [5, -1, 0, 3.8], [-5, -1.2, 0, 3.6], [2, 2.5, 0, 3.4]].forEach(([a, b, c, r]) => mesh(new THREE.SphereGeometry(r, 16, 10), F('#FFFFFF', { shadow: false }), a, b, c, g)); return { g, x }; });

/* ---------- cámara y cuadro ---------- */
dio.cam.fov = 33; dio.cam.aspect = W / H; dio.cam.updateProjectionMatrix();
const BEAT = .5;                                   // un solo pulso para todo el video: 120 por minuto
const salto = (t, fase = 0, alto = .3) => { const f = ((t / BEAT + fase) % 1 + 1) % 1; return 4 * alto * f * (1 - f); };
const sm3 = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function ruta(t, keys) { let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++; const [t0, p0, l0] = keys[i], [t1, p1, l1] = keys[i + 1], u = sm3((t - t0) / (t1 - t0)); return [p0.clone().lerp(p1, u), l0.clone().lerp(l1, u)]; }
const CAM_G = [[0, V(-30, 33, 72), V(1, 1, -12)], [2.25, V(-21, 22, 50), V(-5, 1.2, -1)]];                                     // gancho: se acerca a la tiradora
const CAM_C = [[13, V(-12, 13, 28), V(-5, 1.5, -1)], [17.5, V(-28, 26, 60), V(0, 1, -8)], [22.8, V(-40, 60, 88), V(2, 0, -12)]];   // cierre: se abre y sube
window.renderAt = (t) => {
  const cierre = t >= 12.9;
  // vida pequeña: árboles que se mecen, chiva que pasa, palomas, público que salta en el pulso, jugadores
  arboles.forEach(a => { a.copa.rotation.z = Math.sin(t * 1.3 + a.f) * .03; a.copa.rotation.x = Math.cos(t * 1.1 + a.f) * .02; });
  const xc = cierre ? -46 + (t - 13) * 9 : -16 + t * 5.5; chiva.position.set(xc, Math.abs(Math.sin(t * 9)) * .05, 17.4);
  palomas.forEach(p => { const vis = cierre && t > 15.0; p.g.visible = vis; if (!vis) return; const posa = 16.3, u = t * 6;
    const A = V(-30, 14, 6), B = V(-16, 10, -8), D = V(-12, 7.4, -16.5), k = sm3((t - 15.0) / (posa - 15.0)), q = t < posa ? A.clone().lerp(B, k).lerp(B.clone().lerp(D, k), k) : D;
    p.g.position.copy(q); p.g.rotation.y = t < posa ? -.6 : -1.2 + Math.sin(t * 1.3) * .25;
    const vuela = t < posa + .2 ? 1 : 0; p.al.forEach((a, j) => a.rotation.x = (j ? -1 : 1) * (vuela ? Math.sin(u * 3.2) * .7 : .05));
    p.cabeza.position.set(.55 + (t > posa ? Math.max(0, Math.sin(t * 9)) * .08 : 0), .28 - (t > posa ? Math.max(0, Math.sin(t * 9)) * .05 : 0), 0); });
  publico.forEach((p, i) => { p.position.y = .6 * ((i % 4) + 1) + salto(t, i % 2 ? .5 : 0, cierre ? .42 : .16); });
  // marcador: aplasta y rebota justo antes del corte (anticipación), y cambia en el cierre
  { const k = t > 1.55 && t < 2.15 ? Math.exp(-(t - 1.75) * 7) * Math.sin((t - 1.55) * 26) * .18 : 0; MARC.scale.set(1 + k * .6, 1 - k, 1); marcA.visible = !cierre; marcB.visible = cierre; }
  // jugadores: en el gancho se mueven; en el cierre se juntan alrededor de la tiradora y saltan en el pulso
  jug.forEach(({ p, x, z, i }) => {
    if (!cierre) { const ph = t * 6 + i; walk(p, x + Math.sin(t * .8 + i) * .9, z + Math.cos(t * .7 + i) * .5, (i % 2 ? .4 : -.3) + Math.sin(t + i) * .5, ph); return; }
    const ang = i / 10 * Math.PI * 2, r = i === 0 ? 0 : 2.4 + (i % 3) * .5, cx = -6 + Math.cos(ang) * r, cz = 1 + Math.sin(ang) * r;
    walk(p, cx, cz, Math.atan2(1 - cz, -6 - cx), 0); p.g.position.y += salto(t, i % 2 ? .5 : 0, i === 0 ? .7 : .45); p.arms.forEach(a => a.rotation.z = Math.PI * (.75 + .1 * Math.sin(t * 8 + i))); });
  const tirador = jug[0].p;
  if (!cierre) { walk(tirador, -9.2, 2.8, 0, 0); tirador.arms.forEach(a => a.rotation.z = Math.PI * .15);
    const f = ((t / BEAT) % 1 + 1) % 1; balon.position.set(-9.2 + .55, .36 + 1.3 * (1 - Math.pow(2 * f - 1, 2)), 2.8 + .45); }      // bota en el pulso
  else balon.position.set(-6 + .1, 2.6 + salto(t, 0, .7) + .25, 1);
  // aplastar y rebotar del aro, y la ola de color que sale de él con la respuesta correcta
  { const k = t > 18.95 && t < 19.6 ? (t < 19.3 ? -.22 * sm3((t - 18.95) / .35) : Math.exp(-(t - 19.3) * 8) * Math.sin((t - 19.3) * 30) * .22) : 0; AROS[0].scale.set(1 - k * .5, 1 + k, 1 - k * .5); }
  setSeason(-15.2, -1, t > 19.3 ? Math.min(34, (t - 19.3) * 48) : -1);
  // confeti en dos tandas: el triunfo del tiro y la respuesta correcta
  CONF.forEach(c => { const d = t - c.s0, on = cierre && d > 0; c.m.visible = on; if (!on) return; const y = c.y0 - d * 2.3 * c.sp;
    if (y < .15) { c.m.position.set(c.x + Math.sin(c.f) * 1.4, .12, c.z); c.m.rotation.set(-Math.PI / 2, 0, c.f); return; }
    c.m.position.set(c.x + Math.sin(d * 2.2 + c.f) * 1.4, y, c.z + Math.cos(d * 1.7 + c.f) * .9); c.m.rotation.set(d * 5 + c.f, d * 3.3, d * 4.1 + c.f); });
  nubes.forEach(n => n.g.position.x = n.x + t * .6);
  const [cp, cl] = ruta(t, cierre ? CAM_C : CAM_G); dio.cam.position.copy(cp); dio.cam.lookAt(cl);
  dio.fitShadow(new THREE.Vector3(0, 0, -4), 70);
  dio.render(t, Math.round(t * 30));
  /* globos explicativos de la maqueta (pastilla con línea y punto): salen con rebote */
  if (t < 2.25) globo(t, 'Antonella · #7', new THREE.Vector3(-9.2, 2.6, 2.8), .4, -150, -150);
  if (t >= 13) globo(t, '¡Ganó La Esperanza!', new THREE.Vector3(-10.2, 6.9, -16.5), 13.35, 230, -120);
};
function globo(t, txt, pt, t0, dx, dy) {
  const q = pt.clone().project(dio.cam), px = (q.x + 1) / 2 * W, py = (1 - q.y) / 2 * H;
  const g2 = out.getContext('2d'), k = Math.min(1, Math.max(0, (t - t0) / .35)), e = 1 + 2.4 * Math.pow(k - 1, 3) + 1.4 * Math.pow(k - 1, 2);
  if (k > 0) { const bx = Math.min(W - 190, Math.max(190, px + dx)), by = Math.max(170, py + dy);
    g2.save(); g2.lineWidth = 4; g2.strokeStyle = INK; g2.beginPath(); g2.moveTo(px, py); g2.lineTo(bx + 40, by + 26); g2.stroke();
    g2.fillStyle = INK; g2.beginPath(); g2.arc(px, py, 7, 0, 7); g2.fill();
    g2.translate(bx, by); g2.scale(e, e); g2.font = '700 34px Fredoka'; const w = g2.measureText(txt).width + 76;
    g2.fillStyle = INK; g2.beginPath(); g2.roundRect(-w / 2 + 7, -27, w, 58, 29); g2.fill();
    g2.fillStyle = '#FFFCF6'; g2.strokeStyle = INK; g2.lineWidth = 4; g2.beginPath(); g2.roundRect(-w / 2, -33, w, 58, 29); g2.fill(); g2.stroke();
    g2.fillStyle = '#FF5A5F'; g2.beginPath(); g2.arc(-w / 2 + 24, -4, 8, 0, 7); g2.fill();
    g2.fillStyle = INK; g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.fillText(txt, 16, -2); g2.restore(); }
}
window.READY = true;
