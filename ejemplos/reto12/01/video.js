/* =====================================================================
   Reto 12 · Video 01 · «El pueblo de la lluvia» (Lloró, Chocó)
   Abajo: formato Acuarela (motor/formatos/watercolor/acuarela.js)
   Arriba: formato Datos en movimiento (motor/formatos/dataviz/datos.js)
   Guion de rodaje: rodaje.md
   ===================================================================== */
const VIDEO = { dur: 155.4, css: { '--ink': '#2B2723', '--inkrgb': '43,39,35', '--shadow': '60,50,40', '--cream': '#fbf5e8', '--data': '#2F7F86', '--hi': '#F2C230' } };
const EN = ['Flat line means steady rain?', 'The typical mistake is thinking that, on a cumulative graph, the high flat part is where it rained the most.',
  'Lloró, Chocó, 6 p.m.', 'Dayana, an observer at the weather station, must report before 7 what time it rained hardest:', 'that data decides whether they inspect the creek.',
  "Her rain gauge wasn't emptied all day; each reading is the rain accumulated since 6 a.m.", 'At 6, 0 millimeters.', 'At 8, 10.', 'At 11, 40.', 'At 12, 60.', 'At 3, 60.', 'And at 6 p.m., 96.',
  'What conclusion comes from the graph?', 'A:', 'from 12 to 3 it rained nonstop and evenly.', 'B:', 'the stretch with the most rain per hour was 11 to 12.', 'C:', 'a total of 266 millimeters fell.', 'D:', 'from 3 to 6, 96 fell.',
  'Pause and try it.', 'Step 1:', 'the height of the graph is all the rain since 6.', 'For one stretch, we subtract:', 'final reading minus initial.', 'Step 2:', 'what fell in each stretch.', '10, 30, 20, 0 and 36 millimeters.',
  'Step 3:', 'we divide by the hours of each stretch.', '5, 10, 20, 0 and 12 millimeters per hour.', 'At the station:', 'from 11 to 12 a downpour of 20 millimeters fell in a single hour.', "It's the steepest stretch, even though it's the shortest.",
  'But Yeiner, her 11-year-old nephew, already wrote on his poster:', '"From 12 to 3 it rained evenly."', 'He sees the flat line up high.', '60 − 60 is 0:', 'not a single drop fell.', "Grandma's laundry dried right in those 3 hours.",
  'The answer is B:', '20 millimeters per hour.', 'A fails:', "the flat line means it didn't rain.", 'C fails:', 'adding the readings counts the same water several times; the total is the last one, 96.', 'And D fails:', '96 is the whole day; from 3 to 6, 36 fell.',
  'What topic do you want solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
const F = i => SENTS[i];
const tP0 = F(21).t0, tP1 = F(21).t1 + .3;
const mtime = congelar(tP0, tP1);
// lecturas (verificadas: tramos 10, 30, 20, 0, 36 mm; ritmos 5, 10, 20, 0, 12 mm/h)
const HORAS = [6, 8, 11, 12, 15, 18], MM = [0, 10, 40, 60, 60, 96];
const tLect = [palabra('cero', 29.9), palabra('diez', 32), palabra('cuarenta', 33.8), palabra('sesenta', 35.6), palabra('sesenta', 37.6), palabra('noventa', 39.5)];
const tSub = secuencia(['diez', 'treinta', 'veinte', 'cero', 'treinta'], F(28).t0), tRit = secuencia(['cinco', 'diez', 'veinte', 'cero', 'doce'], F(31).t0);

/* =================== PALETA «Selva bajo la lluvia» =================== */
const C = { cielo: '#b7c3c6', cieloN: '#8e98a8', tarde: '#c9b9b4', sol: '#f3d58a', monte: '#7e978e', selvaO: '#2f5b3e', selva: '#4f7f4f', hoja: '#7fa36a', hojaC: '#a9c47c',
  amar: '#f2c230', rojo: '#c8342e', madera: '#8a5a3b', maderaC: '#b98a5e', zinc: '#9aa3a6', agua: '#6f8798', aguaC: '#a3b5bd', barro: '#8b6a4a', pasto: '#7fa36a', blanco: '#f7f2e6', teja: '#d9553a', teal: '#2f7f86' };

/* =================== utilidades de los sets =================== */
const R = AQ.rnd;
function SP(w, h, ox, oy, seed, fn) { const cv = AQ.hacer(w, h, seed, c => { c.translate(ox, oy); fn(c); }); return { cv, ox, oy }; }
function put(c, s, x, y, k = 1, a = 1) { if (a <= 0) return; c.save(); c.globalAlpha = a; c.drawImage(s.cv, x - s.ox * k, y - s.oy * k, s.cv.width * k, s.cv.height * k); c.restore(); }
function dens(pts, n = 8) { const o = []; for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < n; k++) o.push([lerp(pts[i][0], pts[i + 1][0], k / n), lerp(pts[i][1], pts[i + 1][1], k / n)]); o.push(pts[pts.length - 1]); return o; }
function tinta(c, poly, w = 2.3, cerrado = true, col = AQ.TINTA) { AQ.trazo(c, AQ.mk(dens(cerrado ? [...poly, poly[0]] : poly), w, col, { prof: 'even', nb: 0, a: .88, rough: .14 })); }
function rect(x, y, w, h) { return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
function agu(c, poly, col, a = .85) { AQ.aguada(c, poly, col, a, 3, 2.5); }
/* árbol de hojas anchas */
function arbol(seed, alto = 300, ancho = 190, cols = [C.selva, C.hoja, C.selvaO, C.hojaC]) {
  return SP(ancho * 2 + 120, alto + 60, ancho + 60, alto + 20, seed, c => {
    const S = [], tr = AQ.mk(AQ.qcurve(0, 0, R(-18, 18), -alto * .6, R(-20, 20), 14), alto * .085, '#6b5038', { prof: 'trunk' });
    S.push(tr, AQ.edgeOf(tr, -1, 3, '#3a2a1e', .55));
    for (let i = 0; i < 4; i++) { const p = tr.pts[8 + (i % 4)], a = -Math.PI / 2 + (i % 2 ? 1 : -1) * R(.5, 1.1); S.push(AQ.mk(AQ.polar(p[0], p[1], a, alto * R(.18, .3), R(-10, 10)), alto * .035, '#5e4632', { prof: 'tip' })); }
    for (let k = 0; k < 8; k++) { const cx = R(-ancho * .75, ancho * .75), cy = -alto * .64 + R(-alto * .3, alto * .08); c.fillStyle = AQ.rgba(C.selvaO, .22); c.beginPath(); c.ellipse(cx, cy, ancho * .36, ancho * .26, 0, 0, 6.3); c.fill(); AQ.clump(S, cx, cy, ancho * .3, 46, cols, { w0: 9, w1: 17, l0: 12, l1: 24 }); }
    AQ.lista(c, S, 1);
  });
}
/* palma de chontaduro/milpesos */
function palma(seed, alto = 360) {
  return SP(460, alto + 140, 230, alto + 40, seed, c => {
    const S = [], tr = AQ.mk(AQ.qcurve(0, 0, R(-30, 30), -alto, R(-40, 40), 18), 15, '#7d6450', { prof: 'even', nb: 3 });
    S.push(tr, AQ.edgeOf(tr, -1, 2.4, '#3a2a1e', .6));
    for (let i = 2; i < 18; i += 2) { const p = tr.pts[i]; S.push(AQ.mk([[p[0] - 8, p[1]], [p[0] + 8, p[1] + 2]], 2, '#4a3828', { prof: 'even', nb: 0, a: .6 })); }
    const top = tr.pts[tr.pts.length - 1];
    for (let k = 0; k < 11; k++) { const a = -Math.PI + k / 10 * Math.PI + R(-.12, .12), L = R(120, 170), fr = AQ.mk(AQ.polar(top[0], top[1], a, L, (a < -Math.PI / 2 ? -1 : 1) * R(25, 45), 12), 16, k % 2 ? C.selva : C.hoja, { prof: 'leaf', nb: 3 });
      S.push(fr); for (let j = 2; j < 12; j++) { const q = fr.pts[j]; S.push(AQ.mk(AQ.polar(q[0], q[1], a + (j % 2 ? .9 : -.9) + .5, R(18, 30), 3, 4), 5, C.selvaO, { prof: 'leaf', nb: 0, a: .7 })); } }
    AQ.lista(c, S, 1);
  });
}
/* matas de primer plano (heliconias y pasto) */
function matas(seed, ancho = 1400, alto = 120) {
  return SP(ancho + 100, alto + 80, 50, alto + 40, seed, c => {
    const S = [];
    for (let i = 0; i < ancho / 9; i++) { const x = R(0, ancho); S.push(AQ.mk(AQ.polar(x, 0, -Math.PI / 2 + R(-.5, .5), R(alto * .4, alto), R(-14, 14), 6), R(4, 8), AQ.pick([C.pasto, C.hoja, C.selva]), { prof: 'tip', nb: 0, a: .85 })); }
    for (let i = 0; i < ancho / 160; i++) { const x = R(40, ancho - 40), y = -R(30, 70); for (let k = 0; k < 4; k++) S.push(AQ.mk(AQ.polar(x, y, -Math.PI / 2 + (k - 1.5) * .35, R(50, 80), 8, 8), 18, C.selva, { prof: 'leaf', nb: 3 }));
      for (let k = 0; k < 5; k++) S.push(AQ.mk(AQ.polar(x + R(-12, 12), y - R(10, 60), R(-.4, .4), 16, 3, 4), 10, k % 2 ? '#e4573a' : '#f0b53a', { prof: 'leaf', nb: 0 })); }
    AQ.lista(c, S, 1);
  });
}
/* casa de palafito: pared, techo (zinc o lámina roja), ventanas, puerta, baranda y pilotes; ventanas guardadas para la luz */
function palafito(seed, o) {
  const w = o.w, hh = o.h, pil = o.pil, techo = o.techo, pared = o.pared, win = [];
  const s = SP(w + 180, hh + pil + 200, 90, hh + pil + 150, seed, c => {
    for (let i = 0; i <= 5; i++) { const x = 14 + i * (w - 28) / 5; agu(c, rect(x - 6, -pil, 12, pil), '#6e5238'); tinta(c, rect(x - 6, -pil, 12, pil), 1.8); }
    agu(c, rect(-12, -pil - 14, w + 24, 16), C.madera); tinta(c, rect(-12, -pil - 14, w + 24, 16), 2);
    const y0 = -pil - 14 - hh; agu(c, rect(0, y0, w, hh), pared, .9);
    c.save(); c.strokeStyle = AQ.rgba(AQ.osc(pared, .4), .45); c.lineWidth = 1.6; for (let y = y0 + 16; y < -pil - 14; y += 16) { c.beginPath(); c.moveTo(2, y + R(-1, 1)); c.lineTo(w - 2, y + R(-1, 1)); c.stroke(); } c.restore();
    c.fillStyle = AQ.rgba(AQ.osc(pared, .5), .28); c.fillRect(0, y0, w, 26);   // sombra del alero
    tinta(c, rect(0, y0, w, hh));
    (o.ventanas || []).forEach(([vx, vy, vw, vh]) => { agu(c, rect(vx, y0 + vy, vw, vh), '#3c4c58'); agu(c, rect(vx - 5, y0 + vy - 5, vw + 10, 7), o.marco || C.teal); agu(c, rect(vx - 5, y0 + vy + vh, vw + 10, 7), o.marco || C.teal);
      tinta(c, rect(vx, y0 + vy, vw, vh), 2); c.strokeStyle = AQ.TINTA; c.lineWidth = 1.6; c.beginPath(); c.moveTo(vx + vw / 2, y0 + vy); c.lineTo(vx + vw / 2, y0 + vy + vh); c.stroke(); win.push([vx, y0 + vy, vw, vh]); });
    if (o.puerta) { const [px, pw] = o.puerta; agu(c, rect(px, y0 + hh - 120, pw, 120), o.colPuerta || C.teal); tinta(c, rect(px, y0 + hh - 120, pw, 120), 2); c.fillStyle = '#e8d6a0'; c.beginPath(); c.arc(px + pw - 12, y0 + hh - 60, 3.5, 0, 6.3); c.fill(); }
    const roof = [[-36, y0 + 6], [w / 2, y0 - (o.alto || 70)], [w + 36, y0 + 6]];
    agu(c, roof, techo, .92); c.save(); c.beginPath(); c.moveTo(...roof[0]); c.lineTo(...roof[1]); c.lineTo(...roof[2]); c.closePath(); c.clip(); c.strokeStyle = AQ.rgba(AQ.osc(techo, .35), .55); c.lineWidth = 2; for (let x = -40; x < w + 40; x += 15) { c.beginPath(); c.moveTo(x, y0 + 8); c.lineTo(w / 2 + (x - w / 2) * .1, y0 - (o.alto || 70)); c.stroke(); } c.restore();
    tinta(c, roof, 2.6);
    if (o.baranda) { const by = -pil - 14; c.strokeStyle = AQ.TINTA; c.lineWidth = 2.2; agu(c, rect(-12, by - 52, w + 24, 8), C.blanco); tinta(c, rect(-12, by - 52, w + 24, 8), 1.8); for (let x = -6; x <= w + 8; x += 22) { agu(c, rect(x, by - 46, 6, 46), C.blanco, .9); tinta(c, rect(x, by - 46, 6, 46), 1.4); } }
  });
  s.win = win; return s;
}
/* garita meteorológica blanca con persianas */
const garita = () => SP(200, 260, 100, 240, 31, c => {
  for (const x of [-46, -20, 20, 46]) { agu(c, rect(x - 4, -110, 8, 110), '#e6e0d2'); tinta(c, rect(x - 4, -110, 8, 110), 1.6); }
  agu(c, rect(-62, -210, 124, 104), C.blanco, .95); c.strokeStyle = AQ.rgba('#7c7468', .6); c.lineWidth = 2; for (let y = -200; y < -110; y += 10) { c.beginPath(); c.moveTo(-58, y); c.lineTo(58, y + 4); c.stroke(); }
  tinta(c, rect(-62, -210, 124, 104), 2.4); agu(c, [[-72, -210], [0, -232], [72, -210]], '#e9e3d6'); tinta(c, [[-72, -210], [0, -232], [72, -210]], 2.2);
});
/* pluviómetro: poste, cilindro transparente y embudo; el agua se dibuja aparte */
const pluvio = () => SP(120, 260, 60, 240, 32, c => {
  agu(c, rect(-6, -120, 12, 120), '#8d9396'); tinta(c, rect(-6, -120, 12, 120), 1.6);
  agu(c, rect(-18, -210, 36, 92), '#cfdde2', .55); tinta(c, rect(-18, -210, 36, 92), 2.2);
  agu(c, [[-30, -226], [30, -226], [16, -210], [-16, -210]], '#5d6a72'); tinta(c, [[-30, -226], [30, -226], [16, -210], [-16, -210]], 2.2);
  c.strokeStyle = AQ.rgba('#3c4c58', .6); c.lineWidth = 1.4; for (let y = -200; y < -122; y += 12) { c.beginPath(); c.moveTo(-18, y); c.lineTo(-8, y); c.stroke(); }
});
/* tendedero: dos postes y la cuerda */
const tendedero = () => SP(560, 260, 40, 240, 33, c => {
  for (const x of [0, 480]) { agu(c, rect(x - 5, -200, 10, 200), C.maderaC); tinta(c, rect(x - 5, -200, 10, 200), 1.6); }
  c.strokeStyle = AQ.TINTA; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -186); c.quadraticCurveTo(240, -164, 480, -186); c.stroke();
});
const cuerdaY = x => -186 + 4 * 22 * (x / 480) * (1 - x / 480);   // altura de la cuerda (parábola)
function prenda(c, tipo, col, x, y, k = 1, sw = 0) {
  c.save(); c.translate(x, y); c.rotate(sw); c.scale(k, k);
  const poly = tipo === 'camisa' ? [[-30, 0], [30, 0], [44, 16], [34, 26], [26, 18], [26, 70], [-26, 70], [-26, 18], [-34, 26], [-44, 16]] : tipo === 'toalla' ? [[-28, 0], [28, 0], [30, 80], [-30, 80]] : [[-20, 0], [20, 0], [36, 88], [-36, 88]];
  AQ.aguada(c, poly, col, .9, 3, 2); tinta(c, poly, 2);
  c.strokeStyle = AQ.TINTA; c.lineWidth = 2; c.beginPath(); c.moveTo(-14, -4); c.lineTo(-14, 6); c.moveTo(14, -4); c.lineTo(14, 6); c.stroke();
  c.restore();
}
/* =================== objetos que sostienen las manos =================== */
const tabla = (c, a) => { c.rotate(a - Math.PI / 2 + .9); AQ.pieza(c, () => { c.beginPath(); c.rect(-30, -6, 60, 78); }, '#9a6b43', { caja: [-30, -6, 60, 78], lw: 2 }); AQ.pieza(c, () => { c.beginPath(); c.rect(-24, 6, 48, 60); }, '#fbf6ea', { caja: [-24, 6, 48, 60], lw: 1.4 }); c.fillStyle = '#7d8a90'; c.fillRect(-10, -10, 20, 10); c.strokeStyle = AQ.rgba('#4a5560', .6); c.lineWidth = 1.4; for (let y = 16; y < 60; y += 9) { c.beginPath(); c.moveTo(-18, y); c.lineTo(16, y); c.stroke(); } };
const radio = (c, a) => { c.rotate(-.15); AQ.pieza(c, () => { c.beginPath(); c.roundRect(-16, -40, 32, 70, 6); }, '#2f3438', { caja: [-16, -40, 32, 70], lw: 2 }); c.strokeStyle = '#2f3438'; c.lineWidth = 4; c.beginPath(); c.moveTo(8, -40); c.lineTo(10, -80); c.stroke(); c.fillStyle = '#c8342e'; c.beginPath(); c.arc(-6, -30, 3, 0, 6.3); c.fill(); c.strokeStyle = '#6b7378'; c.lineWidth = 1.5; for (let y = -16; y < 20; y += 6) { c.beginPath(); c.moveTo(-10, y); c.lineTo(10, y); c.stroke(); } };
const rollo = (c, a) => { c.rotate(a + .2); AQ.pieza(c, () => { c.beginPath(); c.roundRect(-60, -9, 120, 18, 8); }, '#f6efe0', { caja: [-60, -9, 120, 18], lw: 2 }); c.strokeStyle = AQ.rgba('#3a6fb0', .6); c.lineWidth = 2; c.beginPath(); c.moveTo(-40, -4); c.lineTo(30, -4); c.stroke(); };
const canasta = (llena) => (c, a) => { c.rotate(0); c.translate(10, 14); if (llena) for (let i = 0; i < 4; i++) AQ.pieza(c, () => { c.beginPath(); c.ellipse(-30 + i * 20, -10 - (i % 2) * 6, 22, 12, 0, 0, 6.3); }, ['#e07a5f', '#f2f0e6', '#7ab0c8', '#f2c230'][i], { caja: [-55, -25, 110, 30], lw: 1.6 });
  AQ.pieza(c, () => { c.beginPath(); c.moveTo(-60, -10); c.lineTo(60, -10); c.lineTo(48, 34); c.lineTo(-48, 34); c.closePath(); }, '#b98a4e', { caja: [-60, -10, 120, 44] }); c.strokeStyle = AQ.rgba('#6b4a26', .7); c.lineWidth = 1.6; for (let x = -50; x < 56; x += 12) { c.beginPath(); c.moveTo(x, -8); c.lineTo(x * .85, 32); c.stroke(); } };
const taza = (c, a, t) => { c.rotate(0); AQ.pieza(c, () => { c.beginPath(); c.moveTo(-14, -18); c.lineTo(14, -18); c.lineTo(11, 6); c.lineTo(-11, 6); c.closePath(); }, '#f4efe4', { caja: [-14, -18, 28, 24], lw: 1.8 }); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2.5; for (let k = 0; k < 2; k++) { c.beginPath(); for (let i = 0; i < 12; i++) { const yy = -22 - i * 4, xx = -4 + k * 8 + Math.sin(t * 3 + i * .6 + k) * 3; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.globalAlpha = .5; c.stroke(); } };

/* =================== REPARTO (un solo aspecto por persona en todo el video) =================== */
const DAYANA = AQ.persona({ piel: '#6b4430', pelo: '#1d1614', peinado: 'trenzas', camisa: C.amar, mangas: '#e8b72a', pantalon: '#3f5f8c', zapato: C.rojo, botas: true, cierre: true, capucha: '#e8b72a', carnet: '#2f7f86', iris: '#3a2214', labios: '#7c4136', seed: 3 });
const YEINER = AQ.persona({ piel: '#7a4b34', pelo: '#1a1411', peinado: 'corto', camisa: '#3f9a5a', pantalon: '#b99b6b', zapato: '#2f6f8a', mangaCorta: true, franja: '#f2efe4', alto: .74, cabeza: 1.1, iris: '#2e1a10', labios: '#8a4a3c', seed: 7 });
const ABUELA = AQ.persona({ piel: '#5a3a2a', pelo: '#cfcac4', peinado: 'mono', canas: true, camisa: '#8a4f8f', falda: '#8a4f8f', faldaLarga: true, puntos: '#f1e6f0', delantal: '#f4efe4', pantalon: '#5a3a2a', zapato: '#4a3a30', alto: .9, encorvado: .5, arrugas: true, gafas: true, iris: '#2a1a12', labios: '#7a4136', seed: 11 });
const HOMBRE1 = AQ.persona({ piel: '#8a5a40', pelo: '#201814', peinado: 'corto', camisa: '#e8742a', mangas: '#d9661f', pantalon: '#3a3f48', zapato: '#2a2a2a', botas: true, capucha: '#d9661f', seed: 13 });
const HOMBRE2 = AQ.persona({ piel: '#5e3b2a', pelo: '#2a1e18', peinado: 'corto', camisa: '#e8742a', mangas: '#d9661f', pantalon: '#2f3a48', zapato: '#2a2a2a', botas: true, seed: 17, barba: true });
const linterna = (c, a, t) => { c.rotate(0); c.fillStyle = 'rgba(255,214,120,.25)'; c.beginPath(); c.arc(0, 8, 46, 0, 6.3); c.fill(); AQ.pieza(c, () => { c.beginPath(); c.roundRect(-10, -6, 20, 28, 4); }, '#3a3f48', { caja: [-10, -6, 20, 28], lw: 1.6 }); c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(0, 8, 7, 0, 6.3); c.fill(); };

/* =================== SPRITES (se pintan una vez al cargar) =================== */
const PAPEL = AQ.papel(1080, 770, '#f3e9d6');
const SPR = {};
function construir() {
  SPR.arboles = [0, 1, 2, 3, 4, 5].map(i => arbol(100 + i, R(260, 340), R(160, 210)));
  SPR.lejos = [0, 1, 2].map(i => arbol(140 + i, 200, 150, ['#6f8c78', '#87a08a', '#5d7a68']));
  SPR.palmas = [0, 1, 2].map(i => palma(200 + i, R(300, 380)));
  SPR.matas = matas(300, 1500, 110);
  SPR.matasC = matas(301, 1500, 150);
  SPR.casaEst = palafito(400, { w: 330, h: 200, pil: 92, pared: '#f0c445', techo: C.teja, ventanas: [[40, 50, 70, 80], [220, 50, 70, 80]], puerta: [135, 60], baranda: true, alto: 74 });
  SPR.casas = [palafito(410, { w: 260, h: 160, pil: 80, pared: '#d6dde0', techo: C.zinc, ventanas: [[30, 40, 60, 60], [170, 40, 60, 60]], puerta: [105, 50], colPuerta: '#c8342e', alto: 60 }),
    palafito(411, { w: 300, h: 170, pil: 70, pared: '#9cc7b8', techo: C.zinc, ventanas: [[40, 46, 66, 64], [200, 46, 66, 64]], puerta: [125, 54], colPuerta: '#f2c230', marco: '#f4efe4', alto: 66, baranda: true }),
    palafito(412, { w: 240, h: 150, pil: 86, pared: '#e7b9a4', techo: '#7d8a8e', ventanas: [[34, 40, 56, 56], [150, 40, 56, 56]], alto: 56 })];
  SPR.garita = garita(); SPR.pluvio = pluvio(); SPR.tend = tendedero();
  // fondo del set interior: tablas de madera, ventana, repisa, mapa del municipio (sin cifras)
  SPR.interior = SP(1300, 800, 110, 0, 500, c => {
    agu(c, rect(-110, 0, 1300, 800), '#c99a6a', .95); c.strokeStyle = AQ.rgba('#7a5434', .5); c.lineWidth = 2; for (let x = -100; x < 1190; x += 64) { c.beginPath(); c.moveTo(x + R(-2, 2), 0); c.lineTo(x + R(-2, 2), 800); c.stroke(); }
    agu(c, rect(70, 150, 290, 270), '#5f7180', .95); tinta(c, rect(70, 150, 290, 270), 3); agu(c, rect(56, 410, 318, 22), C.maderaC); tinta(c, rect(56, 410, 318, 22), 2.2);
    c.strokeStyle = AQ.TINTA; c.lineWidth = 6; c.beginPath(); c.moveTo(215, 150); c.lineTo(215, 420); c.moveTo(70, 285); c.lineTo(360, 285); c.stroke();
    agu(c, rect(820, 120, 230, 170), '#efe4c8'); tinta(c, rect(820, 120, 230, 170), 2.4); AQ.aguada(c, [[850, 250], [900, 170], [960, 200], [1010, 150], [1030, 260]], '#8fb36e', .7); c.strokeStyle = AQ.rgba(C.agua, .9); c.lineWidth = 5; c.beginPath(); c.moveTo(840, 160); c.bezierCurveTo(900, 220, 950, 180, 1040, 270); c.stroke();
    AQ.nota(c, 'Lloró', 900, 145, 1, { tam: 34 });
    agu(c, rect(560, 330, 200, 12), C.madera); tinta(c, rect(560, 330, 200, 12), 2); for (let i = 0; i < 5; i++) { agu(c, rect(575 + i * 34, 270, 24, 60), ['#c8342e', '#2f7f86', '#f2c230', '#6f8798', '#8a4f8f'][i]); tinta(c, rect(575 + i * 34, 270, 24, 60), 1.6); }
  });
  SPR.escritorio = SP(800, 260, 0, 0, 501, c => {
    c.fillStyle = '#86593a'; c.fillRect(10, 2, 740, 258); c.fillStyle = '#a77650'; c.fillRect(0, 0, 760, 30);
    agu(c, rect(0, 0, 760, 30), '#9a6b43'); tinta(c, rect(0, 0, 760, 30), 2.6); agu(c, rect(10, 30, 740, 230), '#7a5232'); tinta(c, rect(10, 30, 740, 230), 2.6);
    c.strokeStyle = AQ.rgba('#3a2414', .5); c.lineWidth = 2; for (const x of [250, 500]) { c.beginPath(); c.moveTo(x, 30); c.lineTo(x, 260); c.stroke(); } for (const x of [125, 375, 625]) { c.fillStyle = '#d9c08a'; c.beginPath(); c.arc(x, 90, 6, 0, 6.3); c.fill(); }
  });
  SPR.lampara = SP(200, 260, 40, 240, 502, c => { agu(c, [[-30, 0], [30, 0], [24, -14], [-24, -14]], '#2f7f86'); tinta(c, [[-30, 0], [30, 0], [24, -14], [-24, -14]], 2); c.strokeStyle = AQ.TINTA; c.lineWidth = 6; c.beginPath(); c.moveTo(0, -14); c.quadraticCurveTo(10, -150, 90, -170); c.stroke(); agu(c, [[70, -190], [130, -150], [110, -130], [60, -168]], '#2f7f86'); tinta(c, [[70, -190], [130, -150], [110, -130], [60, -168]], 2); });
  SPR.radioG = SP(260, 220, 130, 200, 503, c => { agu(c, rect(-110, -150, 220, 150), '#2f3438', .95); tinta(c, rect(-110, -150, 220, 150), 3); agu(c, rect(-90, -130, 110, 110), '#4a5258'); c.strokeStyle = '#7a848a'; c.lineWidth = 3; for (let y = -120; y < -26; y += 12) { c.beginPath(); c.moveTo(-86, y); c.lineTo(16, y); c.stroke(); }
    agu(c, rect(36, -126, 56, 30), '#9fd3b6'); tinta(c, rect(36, -126, 56, 30), 2); c.fillStyle = '#d9d2c4'; c.beginPath(); c.arc(64, -60, 18, 0, 6.3); c.fill(); tinta(c, Array.from({ length: 14 }, (_, i) => [64 + Math.cos(i / 13 * 6.28) * 18, -60 + Math.sin(i / 13 * 6.28) * 18]), 2); c.strokeStyle = '#2f3438'; c.lineWidth = 7; c.beginPath(); c.moveTo(80, -150); c.lineTo(110, -196); c.stroke(); });
}
(window.ESPERAR = window.ESPERAR || []).push(Promise.all([document.fonts.load('700 40px Caveat'), document.fonts.load("500 26px 'IBM Plex Mono'"), document.fonts.load('600 40px Poppins')]).then(construir));

/* =================== cielo según la hora (día en una toma) =================== */
const tHora = keysT => t => keys(keysT, t, x => x);
const HORA = tHora([[29.9, 6], [tLect[0], 6], [tLect[1], 8], [tLect[2], 11], [tLect[3], 12], [tLect[4], 15], [tLect[5], 18], [42.5, 18.2]]);
function lluviaHora(hh) { return hh < 8 ? .45 : hh < 11 ? .7 : hh < 12 ? 1 : hh < 12.15 ? (12.15 - hh) / .15 : hh < 15 ? 0 : hh < 15.6 ? (hh - 15) / .6 * .4 : .75; }
function cieloHora(hh) { const K = [[6, '#c9b9b4'], [7, '#b9c0c4'], [9, '#aab4b9'], [11.5, '#8e9aa2'], [12.3, '#c8d6dc'], [13, '#bfdaea'], [14.6, '#c6dbe6'], [15.4, '#aeb8bd'], [17, '#9ea6b0'], [18, '#8f8fa6']];
  for (let i = 1; i < K.length; i++) if (hh <= K[i][0]) return mixc(K[i - 1][1], K[i][1], (hh - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
function cielo(c, col, col2 = '#efe6d6', sol = 0) {
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = .8; const g = c.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, col); g.addColorStop(1, col2); c.fillStyle = g; c.fillRect(0, 0, 1080, 560);
  if (sol > 0) { c.globalAlpha = sol; const s = c.createRadialGradient(840, 150, 10, 840, 150, 220); s.addColorStop(0, 'rgba(255,236,170,.95)'); s.addColorStop(.25, 'rgba(255,226,150,.5)'); s.addColorStop(1, 'rgba(255,226,150,0)'); c.fillStyle = s; c.fillRect(600, 0, 480, 420); c.fillStyle = 'rgba(255,240,190,.9)'; c.beginPath(); c.arc(840, 150, 38, 0, 6.3); c.fill(); }
  c.restore();
}
function nubes(c, t, col, a, y = 90, seed = 1) { if (a <= 0) return; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 7; i++) { const x = ((hash(i * 3.3 + seed) * 1400 + t * (8 + 6 * hash(i))) % 1500) - 200, yy = y + hash(i * 7.1 + seed) * 120, r = 90 + 60 * hash(i * 1.3);
  c.fillStyle = AQ.rgba(col, a * .55); for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(x + (k - 1.5) * r * .5, yy + Math.sin(k * 2.1) * 12, r * .55, r * .32, 0, 0, 6.3); c.fill(); } } c.restore(); }
/* banda de agua de río con corriente */
function rio(c, t, y0, y1, col = C.agua, v = 40, x0 = -400, x1 = 1600, oscuro = 0) {
  c.save(); const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, AQ.rgba(AQ.clr(col, .25), .9)); g.addColorStop(1, AQ.rgba(AQ.osc(col, .15 + oscuro), .95)); c.fillStyle = g; c.fillRect(x0, y0, x1 - x0, y1 - y0);
  c.lineCap = 'round'; for (let i = 0; i < 60; i++) { const yy = y0 + 8 + hash(i * 2.7) * (y1 - y0 - 16), L = 30 + 50 * hash(i * 5.1), xx = x0 + ((hash(i * 9.3) * (x1 - x0) + t * v * (.6 + .8 * hash(i))) % (x1 - x0));
    c.strokeStyle = AQ.rgba(i % 3 ? '#e8eef0' : AQ.osc(col, .3), .35); c.lineWidth = 1.5 + 2 * hash(i); c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + L, yy + 1); c.stroke(); }
  c.restore();
}
/* ventanas encendidas de una casa (de tarde y de noche) */
function luces(c, s, x, y, k, a) { if (!s.win || a <= 0) return; c.save(); for (const [vx, vy, vw, vh] of s.win) { const X = x + vx * k, Y = y + vy * k; c.fillStyle = `rgba(255,205,110,${.75 * a})`; c.fillRect(X + 3, Y + 3, vw * k - 6, vh * k - 6); const g = c.createRadialGradient(X + vw * k / 2, Y + vh * k / 2, 4, X + vw * k / 2, Y + vh * k / 2, vw * k * 1.4); g.addColorStop(0, `rgba(255,210,120,${.35 * a})`); g.addColorStop(1, 'rgba(255,210,120,0)'); c.fillStyle = g; c.fillRect(X - vw * k, Y - vh * k, vw * k * 3, vh * k * 3); } c.restore(); }
/* nivel de agua dentro del pluviómetro (0..1 del cilindro) */
function aguaPluvio(c, x, y, k, nivel) { const h = 92 * k * nivel; c.save(); c.fillStyle = 'rgba(90,130,160,.55)'; c.fillRect(x - 16 * k, y - 120 * k - h, 32 * k, h); c.fillStyle = 'rgba(220,235,245,.6)'; c.fillRect(x - 16 * k, y - 120 * k - h, 32 * k, 3 * k); c.restore(); }
/* tinte de toda la película (tarde, noche, recuerdo) */
function tinte(c, col, a) { if (a <= 0) return; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'multiply'; c.fillStyle = AQ.rgba(col, a); c.fillRect(0, 0, 1080, 770); c.restore(); }
function vineta(c, col = '#2a2030', a = .35) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const g = c.createRadialGradient(540, 400, 260, 540, 400, 720); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, AQ.rgba(col, a)); c.fillStyle = g; c.fillRect(0, 0, 1080, 770); c.restore(); }

/* =================== SETS =================== */
// estación: casa amarilla, garita, pluviómetro, árboles, pasto; gx = posición del pluviómetro
function setEstacion(c, t, cam, o = {}) {
  const hh = o.hora ?? 18, ll = o.lluvia ?? .7;
  cielo(c, o.cielo || cieloHora(hh), '#ece3d3', o.sol || 0); nubes(c, t, '#7c8790', o.nubes ?? .8, 70, 3);
  AQ.capa(c, cam, .35, c => { AQ.banda(c, -800, 2400, 330, 520, C.monte, .7, 26, .004, 4); SPR.lejos.forEach((s, i) => put(c, s, -300 + i * 520, 470, .9)); });
  AQ.capa(c, cam, .7, c => { AQ.banda(c, -800, 2400, 430, 640, '#6f8f62', .85, 18, .006, 7); SPR.arboles.forEach((s, i) => put(c, s, -420 + i * 330, 560, .9)); put(c, SPR.palmas[0], 980, 560, .8); });
  AQ.capa(c, cam, 1, c => {
    AQ.aguada(c, [[-900, 600], [2400, 600], [2400, 900], [-900, 900]], C.pasto, .9, 3, 3);
    c.fillStyle = 'rgba(90,110,120,.25)'; for (const [x, w] of [[150, 160], [700, 220], [1050, 140]]) { c.beginPath(); c.ellipse(x, 690, w, 16, 0, 0, 6.3); c.fill(); }
    if (ll > 0) AQ.salpicas(c, t, [120, 200, 260, 690, 740, 800, 1040, 1100], 690, { a: .5 * ll });
    put(c, SPR.casaEst, 700, 640, 1); luces(c, SPR.casaEst, 700, 640, 1, o.luces ?? .8);
    put(c, SPR.garita, 250, 650, 1); put(c, SPR.pluvio, 420, 650, 1); aguaPluvio(c, 420, 650, 1, o.nivel ?? .7);
    if (o.tend) { put(c, SPR.tend, o.tend[0], 650, 1); }
    if (o.extra) o.extra(c);
  });
  AQ.capa(c, cam, 1.25, c => put(c, SPR.matas, -400, 790, 1));
  AQ.lluvia(c, t, { a: .5 * ll, n: Math.round(70 + 140 * ll) });
}
// interior de la estación: fondo, ventana con lluvia, escritorio y lámpara; dibujarGente(c) va entre el fondo y el escritorio
function setInterior(c, t, cam, gente, o = {}) {
  AQ.capa(c, cam, 1, c => {
    put(c, SPR.interior, 0, 0, 1);
    c.save(); c.beginPath(); c.rect(74, 154, 282, 262); c.clip(); c.fillStyle = o.noche ? '#3c4658' : '#6f7d8c'; c.fillRect(70, 150, 290, 270); AQ.lluvia(c, t, { a: .7, n: 60, x0: 70, x1: 360, y0: 150, y1: 420, col: '#c9d6de', len: 24 });
    for (let i = 0; i < 6; i++) { const x = 90 + hash(i * 4.4) * 250, y = 160 + ((t * 30 * (.5 + hash(i)) + hash(i * 2) * 260) % 260); c.fillStyle = 'rgba(220,232,240,.7)'; c.beginPath(); c.ellipse(x, y, 4, 6, 0, 0, 6.3); c.fill(); } c.restore();
    if (o.cartelPared) o.cartelPared(c);
    gente(c);
    put(c, SPR.escritorio, 560, 600, 1); put(c, SPR.lampara, 980, 600, 1);
    const g = c.createRadialGradient(1080, 450, 20, 1080, 450, 420); g.addColorStop(0, 'rgba(255,214,140,.35)'); g.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = g; c.fillRect(600, 100, 700, 700);
    if (o.radio !== false) put(c, SPR.radioG, 860, 600, .55);
    if (o.cuaderno) { c.save(); c.translate(700, 588); c.rotate(-.05); AQ.pieza(c, () => { c.beginPath(); c.rect(-70, -22, 140, 36); }, '#fbf6ea', { caja: [-70, -22, 140, 36], lw: 2 }); c.strokeStyle = AQ.rgba('#4a5560', .5); c.lineWidth = 1.4; for (let x = -60; x < 60 * o.cuaderno; x += 10) { c.beginPath(); c.moveTo(x, -10 + (x % 20 ? 0 : 10)); c.lineTo(x + 6, -10 + (x % 20 ? 0 : 10)); c.stroke(); } c.restore(); }
    if (o.extra) o.extra(c);
  });
}
// quebrada: orillas, piedras, puente de tablas, agua café que crece
function setQuebrada(c, t, cam, o = {}) {
  const lv = o.nivel ?? .5, noche = o.noche ?? 0;
  cielo(c, mixc('#a7b0b8', '#5d6478', noche), mixc('#e6dccb', '#9c98a6', noche)); nubes(c, t, '#6c7680', .8, 60, 8);
  AQ.capa(c, cam, .5, c => { AQ.banda(c, -800, 2400, 300, 520, '#5f7f64', .85, 30, .005, 12); SPR.arboles.forEach((s, i) => put(c, s, -500 + i * 380, 470, .75)); put(c, SPR.palmas[1], 700, 470, .7); });
  AQ.capa(c, cam, 1, c => {
    AQ.aguada(c, [[-900, 470], [300, 470], [420, 900], [-900, 900]], '#6d8a55', .9); AQ.aguada(c, [[700, 470], [2400, 470], [2400, 900], [620, 900]], '#6d8a55', .9);
    const top = 560 - lv * 70; rio(c, t, top, 840, '#8a6e50', 90, -900, 2400, noche * .3);
    const orillaI = [[-900, top - 30], [180, top - 30], [240, top + 60], [150, top + 170], [60, 860], [-900, 860]], orillaD = [[860, top - 30], [2400, top - 30], [2400, 860], [1000, 860], [930, top + 120], [890, top + 40]];
    for (const o of [orillaI, orillaD]) { AQ.aguada(c, o, mixc('#6d8a55', '#3c4a40', noche), .95, 3, 3); tinta(c, o.slice(0, 5), 2, false, '#3d3328'); }
    AQ.salpicas(c, t, [300, 420, 560, 700, 820], top + 90, { col: '#e8eef0', a: .6, r: 22, dy: 120 });
    for (const [x, y, r] of [[330, 640, 40], [760, 700, 55], [150, 760, 60], [900, 600, 34]]) { if (y - r * .4 < top) continue; AQ.aguada(c, Array.from({ length: 12 }, (_, i) => [x + Math.cos(i / 12 * 6.28) * r, y + Math.sin(i / 12 * 6.28) * r * .55]), '#7d7f78', .9); }
    // puente de tablas
    for (const x of [300, 520, 740]) { agu(c, rect(x - 8, 470, 16, top + 120 - 470), '#5e4632'); tinta(c, rect(x - 8, 470, 16, top + 120 - 470), 1.8); }
    agu(c, rect(150, 462, 780, 22), C.madera); tinta(c, rect(150, 462, 780, 22), 2.4); c.strokeStyle = AQ.TINTA; c.lineWidth = 2; for (let x = 176; x < 930; x += 30) { c.beginPath(); c.moveTo(x, 462); c.lineTo(x, 484); c.stroke(); }
    for (const x of [170, 360, 550, 740, 910]) { agu(c, rect(x - 5, 400, 10, 62), C.maderaC); tinta(c, rect(x - 5, 400, 10, 62), 1.6); }
    agu(c, rect(160, 396, 760, 9), C.maderaC); tinta(c, rect(160, 396, 760, 9), 1.8);
    if (o.ramas) o.ramas.forEach(([x0, v, ph], i) => { const x = ((x0 + t * v) % 1700) - 300, y = top + 40 + i * 50 + Math.sin(t * 2 + ph) * 4; c.save(); c.translate(x, y); c.rotate(Math.sin(t + ph) * .2); AQ.pieza(c, () => { c.beginPath(); c.roundRect(-60, -7, 120, 14, 6); }, '#5e4632', { caja: [-60, -7, 120, 14], lw: 1.8 }); c.strokeStyle = C.selva; c.lineWidth = 6; c.beginPath(); c.moveTo(30, -4); c.lineTo(56, -24); c.moveTo(-20, -4); c.lineTo(-38, -26); c.stroke(); c.restore(); });
    if (o.extra) o.extra(c, top);
  });
  AQ.lluvia(c, t, { a: (o.lluvia ?? .6) * .55, n: 150 });
}
// pueblo: palafitos a la orilla del río (de tarde o de noche)
function setPueblo(c, t, cam, o = {}) {
  const noche = o.noche ?? 0;
  cielo(c, mixc('#a9a6b4', '#4e5670', noche), mixc('#e8d9c8', '#8e8aa0', noche)); nubes(c, t, '#6e7284', .85, 60, 21);
  AQ.capa(c, cam, .4, c => { AQ.banda(c, -800, 2400, 300, 500, mixc(C.monte, '#3c4a52', noche), .8, 24, .004, 22); SPR.lejos.forEach((s, i) => put(c, s, -200 + i * 460, 440, .8, 1 - noche * .4)); });
  AQ.capa(c, cam, .8, c => {
    SPR.palmas.forEach((s, i) => put(c, s, 60 + i * 470, 520, .75));
    const pos = [[-120, 1], [250, 0], [600, 2], [930, 1], [1270, 0]];
    pos.forEach(([x, k]) => { put(c, SPR.casas[k], x, 540, .85); luces(c, SPR.casas[k], x, 540, .85, o.luces ?? 1); });
    rio(c, t, 540, 900, mixc(C.agua, '#38465a', noche), 30, -800, 2400, noche * .2);
    // reflejos de las ventanas
    if ((o.luces ?? 1) > 0) pos.forEach(([x]) => { c.fillStyle = `rgba(255,205,110,${.22 * (o.luces ?? 1)})`; for (let k = 0; k < 4; k++) c.fillRect(x + 40 + Math.sin(t * 3 + k) * 6, 570 + k * 22, 40 - k * 6, 5); });
    // canoa
    const cx = 200 + ((t * 22) % 900); c.save(); c.translate(cx, 640 + Math.sin(t * 1.7) * 3); AQ.pieza(c, () => { c.beginPath(); c.moveTo(-110, 0); c.quadraticCurveTo(0, 30, 110, 0); c.lineTo(96, -10); c.lineTo(-96, -10); c.closePath(); }, '#6b4a2e', { caja: [-110, -10, 220, 30] }); c.restore();
  });
  AQ.lluvia(c, t, { a: (o.lluvia ?? .7) * .55, n: 160 });
}
// primer plano del pluviómetro: embudo, cilindro y gotas que entran
function setPluvio(c, t, cam, nivel, o = {}) {
  cielo(c, o.cielo || '#9aa6ae', '#dcd5c6');
  AQ.capa(c, cam, .5, c => { c.save(); c.filter = 'blur(6px)'; SPR.arboles.forEach((s, i) => put(c, s, -300 + i * 300, 620, 1.3)); c.restore(); AQ.aguada(c, [[-900, 600], [2400, 600], [2400, 900], [-900, 900]], '#86a46e', .7); });
  AQ.capa(c, cam, 1, c => {
    const X = 540, Y = 1120, k = 3.6; put(c, SPR.pluvio, X, Y, k); aguaPluvio(c, X, Y, k, nivel);
    for (let i = 0; i < (o.gotas || 14); i++) { const per = .5 + .5 * hash(i * 2.2), ph = ((t + hash(i) * per) % per) / per, x = X - 80 + hash(i * 3.9) * 160, y = -60 + ph * (Y - 226 * k + 70); c.fillStyle = 'rgba(120,150,175,.75)'; c.beginPath(); c.ellipse(x, y, 3, 8, 0, 0, 6.3); c.fill(); }
    if (o.extra) o.extra(c, X, Y, k);
  });
  AQ.lluvia(c, t, { a: (o.lluvia ?? .5) * .5, n: 120, len: 44 });
}

/* =================== cartelera de Yeiner =================== */
function cartelera(c, x, y, k, o = {}) {
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(k, k);
  AQ.pieza(c, () => { c.beginPath(); c.rect(-150, -100, 300, 200); }, '#fbf7ee', { caja: [-150, -100, 300, 200], lw: 2.6 });
  c.font = '700 40px Caveat'; c.textAlign = 'center'; c.fillStyle = '#2f5fa8'; c.fillText('DE 12 A 3', 0, -36); c.fillText('LLOVIÓ PAREJO', 0, 6);
  c.fillStyle = 'rgba(80,140,200,.8)'; for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(-120 + i * 30, 50 + (i % 2) * 14, 5, 9, 0, 0, 6.3); c.fill(); }
  if (o.tacha) { c.strokeStyle = '#c8342e'; c.lineWidth = 6; c.lineCap = 'round'; const p = clamp(o.tacha); c.beginPath(); c.moveTo(-130, -8); c.lineTo(-130 + 260 * p, 0); c.stroke(); if (o.tacha > 1) { c.font = '700 38px Caveat'; c.fillStyle = '#c8342e'; c.save(); c.beginPath(); c.rect(-150, 14, 300 * clamp(o.tacha - 1), 60); c.clip(); c.fillText('NO LLOVIÓ', 0, 50); c.restore(); } }
  if (o.dibujo) { const p = clamp(o.dibujo); c.save(); c.translate(105, 30); c.strokeStyle = '#2f5fa8'; c.lineWidth = 3; const L = [[[-14, -50], [14, -50]], [[-14, -50], [-14, 20]], [[14, -50], [14, 20]], [[-14, 20], [14, 20]], [[-24, -62], [24, -62]], [[-24, -62], [-14, -50]], [[24, -62], [14, -50]]];
    L.forEach(([a, b], i) => { const q = clamp(p * L.length - i); if (q <= 0) return; c.beginPath(); c.moveTo(...a); c.lineTo(lerp(a[0], b[0], q), lerp(a[1], b[1], q)); c.stroke(); }); if (p > .8) { c.fillStyle = 'rgba(80,140,200,.6)'; c.fillRect(-13, 20 - 50 * (p - .8) / .2, 26, 50 * (p - .8) / .2); } c.restore(); }
  c.restore();
}

/* =================== PLANOS (guion de rodaje) =================== */
const camK = (K, t) => ({ x: keys(K.map(k => [k[0], k[1]]), t), y: keys(K.map(k => [k[0], k[2]]), t), z: keys(K.map(k => [k[0], k[3]]), t) });
const PL = [];
const plano = (a, fn) => PL.push({ a, fn });
const andar = (segs, x0) => walker(segs, x0);
// 1 · selva que se pinta sola
plano(5.0, (c, t) => {
  const cam = camK([[5, 620, 385, 1.02], [10, 980, 380, 1.08]], t), rev = k => clamp((t - 5 - k) / 1.6);
  cielo(c, '#aeb6bc', '#e9e1d0'); nubes(c, t, '#7c8790', .8, 60, 2);
  const capa = (f, k, fn) => { const p = rev(k); if (p <= 0) return; if (p < 1) AQ.barrido(c, p, () => AQ.capa(c, cam, f, fn)); else AQ.capa(c, cam, f, fn); };
  capa(.35, 0, c => { AQ.banda(c, -800, 3000, 320, 560, C.monte, .75, 30, .004, 2); SPR.lejos.forEach((s, i) => put(c, s, -200 + i * 420, 480, 1)); SPR.lejos.forEach((s, i) => put(c, s, 1100 + i * 380, 470, .8)); });
  capa(.7, .5, c => { SPR.arboles.forEach((s, i) => put(c, s, 200 + i * 300, 560, 1.05)); SPR.palmas.forEach((s, i) => put(c, s, 420 + i * 520, 570, .95)); rio(c, t, 560, 760, C.agua, 50, -400, 3000); });
  capa(1.2, 1.0, c => { put(c, SPR.matasC, 0, 800, 1.2); });
  AQ.lluvia(c, t, { a: .5 * rev(.4), n: 170 });
});
// 2 · el pueblo a las 6 p. m.
plano(9.87, (c, t) => setPueblo(c, t, camK([[9.87, 560, 400, 1.0], [13.2, 600, 420, 1.12]], t), { luces: 1 }));
// 3 · Dayana llega a la estación
const W3 = andar([[13.3, 16.2, -170, 330]], -170);
plano(13.14, (c, t) => {
  const cam = camK([[13.1, 380, 400, 1.05], [16, 430, 420, 1.12], [20.3, 460, 430, 1.18]], t), w = W3(t);
  setEstacion(c, t, cam, { hora: 18, lluvia: .7, nivel: .8, luces: .8, extra: c => DAYANA(c, { x: w.x, y: 668, sc: 1.08, face: w.face, d: w.d, moving: w.moving, mood: t > 16.4 && t < 19 ? -1 : 0, mira: t > 18 ? -.6 : 0, manoR: w.moving ? null : [34, 52], sostiene: tabla }, t) });
});
// 4 · la quebrada que crece
plano(20.27, (c, t) => setQuebrada(c, t, camK([[20.27, 560, 470, 1.0], [23.2, 520, 500, 1.1]], t), { nivel: .55 + (t - 20.3) * .04, ramas: [[0, 120, 1], [700, 150, 2]] }));
// 5 · primer plano del pluviómetro
plano(23.19, (c, t) => setPluvio(c, t, camK([[23.2, 540, 540, 1.0], [29.9, 540, 520, 1.1]], t), .35 + .4 * clamp((t - 23.2) / 6.5), { extra: (c, X, Y, k) => {
  const p = clamp((t - 26.3) / .5) * (1 - clamp((t - 28.6) / .5)); if (p <= 0) return; const hx = X + 260 - 120 * p, hy = Y - 160 * k;
  AQ.pieza(c, () => AQ.capsula(c, 1200, hy + 60, hx + 40, hy, 70, 56), '#e8b72a', { caja: [hx, hy - 40, 800, 140] }); AQ.pieza(c, () => { c.beginPath(); c.ellipse(hx + 8, hy - 4, 34, 28, -.3, 0, 6.3); }, '#6b4430', { caja: [hx - 30, hy - 40, 80, 70] });
  const tap = Math.max(0, Math.sin((t - 26.8) * 18)) * (t > 26.8 && t < 28.2 ? 1 : 0); c.strokeStyle = AQ.rgba('#2a1f1b', .6 * tap); c.lineWidth = 2; c.beginPath(); c.arc(X + 70, hy, 20 + 10 * tap, -1, 1); c.stroke(); } }));
// 6 · un día en una toma: madrugada a mediodía
plano(29.93, (c, t) => {
  const hh = HORA(t), cam = camK([[29.9, 520, 410, 1.0], [35.7, 600, 420, 1.06]], t), wr = tLect.findIndex(x => Math.abs(t - x) < .7);
  setEstacion(c, t, cam, { hora: hh, lluvia: lluviaHora(hh), nivel: .1 + .55 * clamp((hh - 6) / 6), luces: hh < 7 ? .7 : 0, extra: c => DAYANA(c, { x: 340, y: 668, sc: 1.02, face: 1, mood: 0, mira: wr >= 0 ? .3 : -.2, manoR: [34 + (wr >= 0 ? 8 * Math.sin(t * 20) : 0), 46], sostiene: tabla }, t) });
  if (hh < 7) tinte(c, '#c8b0b8', .25 * (7 - hh));
});
// 7 · el patio: escampa, la abuela cuelga la ropa, vuelven las nubes y la lluvia
const WA7 = andar([[35.9, 36.7, 1800, 1490], [36.95, 37.2, 1490, 1380], [37.35, 37.6, 1380, 1270], [39.1, 39.32, 1270, 1380], [39.5, 39.72, 1380, 1490], [39.9, 40.9, 1490, 1850]], 1800);
plano(35.67, (c, t) => {
  const hh = HORA(t), cam = camK([[35.7, 1400, 430, 1.08], [42.5, 1330, 420, 1.0]], t), sol = clamp((hh - 12.2) / .6) * (1 - clamp((hh - 14.8) / .5));
  const colg = [[37.7, 39.35], [37.3, 39.75], [36.9, 40.15]], wa = WA7(t);
  setEstacion(c, t, cam, { hora: hh, lluvia: lluviaHora(hh), nubes: .8 - .7 * sol, sol, tend: [1150], luces: hh > 17 ? clamp(hh - 17) : 0, extra: c => {
    colg.forEach(([a, b], i) => { if (t < a || t > b) return; const x = 1230 + i * 110, sw = Math.sin(t * 2 + i) * .06; prenda(c, ['camisa', 'toalla', 'vestido'][i], ['#e07a5f', '#7ab0c8', '#f2c230'][i], x, 650 + cuerdaY(x - 1150), .9, sw); });
    if (t > 35.9 && t < 41.1) ABUELA(c, { x: wa.x, y: 690, sc: 1.05, face: wa.face, d: wa.d, moving: wa.moving, mood: sol > .5 ? 1 : 0, manoR: !wa.moving ? [30, -60] : [20, 40], manoL: [10, 50], sostiene: canasta(t < 37.8 || t > 39.3) }, t);
  } });
});
// 8 · Yeiner llega corriendo con la cartelera
const WY8 = andar([[42.5, 44.1, -120, 560]], -120);
plano(42.47, (c, t) => {
  const cam = camK([[42.47, 520, 420, 1.06], [45.2, 600, 430, 1.12]], t), w = WY8(t), sac = t > 44.3 && t < 45.1 ? Math.sin((t - 44.3) * 40) * 6 : 0;
  setEstacion(c, t, cam, { hora: 18.2, lluvia: .8, nivel: .9, luces: 1, extra: c => { DAYANA(c, { x: 840, y: 534, sc: .9, face: -1, mood: 2, sostiene: tabla, manoR: [30, 50] }, t); c.save(); c.translate(sac, 0); YEINER(c, { x: w.x, y: 690, sc: 1.1, face: 1, d: w.d * 1.4, moving: w.moving, mood: 1, manoR: [26, 30], sostiene: rollo }, t); c.restore();
    if (t > 44.3) for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28, r = 40 + (t - 44.3) * 160; c.fillStyle = `rgba(140,170,200,${.7 * (1 - clamp((t - 44.3) / .8))})`; c.beginPath(); c.ellipse(w.x + Math.cos(a) * r, 560 + Math.sin(a) * r * .6, 4, 7, a, 0, 6.3); c.fill(); } } });
  tinte(c, '#8f88a6', .18);
});
// 9 · la mesa: Yeiner desenrolla la cartelera; Dayana escribe
plano(45.17, (c, t) => { const cam = camK([[45.2, 520, 480, 1.3], [54.3, 570, 480, 1.38]], t);
  setInterior(c, t, cam, c => { YEINER(c, { x: 300, y: 745, sc: 1.32, face: 1, mood: t > 49 ? 3 : 1, mira: .2, manoR: [100, 92], manoL: [76, 100] }, t); cartelera(c, 395, 615, .95 * clamp((t - 45.8) / .6 + .3), { rot: -.04 });
    DAYANA(c, { x: 780, y: 760, sc: 1.3, face: -1, mood: 0, mira: .4, manoR: [40, 40 + 6 * Math.sin(t * 9)] }, t); }, { cuaderno: clamp((t - 45.2) / 9) }); });
// 10 · primer plano del radio
plano(54.31, (c, t) => { const cam = camK([[54.3, 800, 470, 1.55], [62.7, 760, 450, 1.7]], t), cr = t > 55.6 && t < 57.6;
  setInterior(c, t, cam, c => DAYANA(c, { x: 990, y: 790, sc: 1.25, face: -1, mood: cr ? 2 : -1, mira: .5, manoR: [-10, 70] }, t), { extra: c => { if (cr) { c.strokeStyle = 'rgba(42,31,27,.7)'; c.lineWidth = 3; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(860, 460, 30 + k * 18 + ((t * 40) % 18), -2.2, -1); c.stroke(); } } } }); });
// 11 · Paso 1: Dayana escribe bajo la lámpara
plano(64.29, (c, t) => { const cam = camK([[64.3, 640, 470, 1.38], [74.1, 600, 470, 1.3]], t);
  setInterior(c, t, cam, c => { YEINER(c, { x: 450, y: 745, sc: 1.28, face: 1, mood: 0, mira: -.3 + .3 * Math.sin(t), manoR: [30, 20] }, t); DAYANA(c, { x: 790, y: 760, sc: 1.3, face: -1, mood: 0, mira: .5, manoR: [40, 40 + 6 * Math.sin(t * 8)] }, t); }, { cuaderno: .4 + .6 * clamp((t - 64.3) / 9) }); });
// 12 · Paso 2: la quebrada al atardecer
plano(74.12, (c, t) => setQuebrada(c, t, camK([[74.1, 420, 480, 1.08], [82.3, 640, 480, 1.08]], t), { nivel: .75, noche: .3, ramas: [[0, 130, 1], [500, 160, 2], [1000, 110, 3]] }));
// 13 · Paso 3: Dayana toma el radio; Yeiner se asoma
plano(82.3, (c, t) => { const cam = camK([[82.3, 700, 470, 1.38], [91.3, 740, 460, 1.5]], t), coge = t > 84;
  setInterior(c, t, cam, c => { YEINER(c, { x: 650, y: 745, sc: 1.2, face: 1, mood: t > 88 ? 2 : 0, mira: -.2 }, t); DAYANA(c, { x: 800, y: 760, sc: 1.3, face: -1, mood: 0, mira: .3, habla: t > 88.3 && t < 91 ? .8 : 0, manoR: coge ? [30, -6] : [40, 50], sostiene: coge ? radio : null }, t); }, { radio: !coge, cuaderno: 1 }); });
// 14 · TURNO: el aguacero de 11 a 12 en el pluviómetro (arriba despejado)
plano(91.31, (c, t) => { const cam = camK([[91.3, 540, 540, 1.04], [97.3, 540, 520, 1.14]], t);
  setPluvio(c, t, cam, .35 + .4 * smooth(clamp((t - 92.4) / 4.2)), { cielo: '#7f8b96', lluvia: 1.4, gotas: 30, extra: (c, X, Y, k) => { AQ.nota(c, '11:00 → 12:00', X - 400, 330, clamp((t - 92.4) / .8), { tam: 50, col: '#2b2320' }); AQ.nota(c, '20 mm en 1 hora', X + 90, 470, clamp((t - 94.6) / .9), { tam: 54, col: '#c8342e', a: [X + 30, 560], desde: 0 }); } });
  tinte(c, '#b9a888', .22); vineta(c, '#3a3040', .4); });
// 15 · la alcaldía sale a la quebrada con linternas
const WH = andar([[97.4, 100.8, 1250, 760]], 1250);
plano(97.34, (c, t) => { const cam = camK([[97.3, 700, 480, 1.0], [100.9, 760, 480, 1.08]], t), w = WH(t);
  setQuebrada(c, t, cam, { nivel: .8, noche: .55, ramas: [[200, 140, 1]], extra: c => { HOMBRE1(c, { x: w.x, y: 470, sc: .9, face: w.face, d: w.d, moving: w.moving, manoR: [24, 20], sostiene: linterna }, t); HOMBRE2(c, { x: w.x + 110, y: 470, sc: .9, face: w.face, d: w.d + 13, moving: w.moving, manoR: [24, 20], sostiene: linterna }, t); } }); });
// 16 · Yeiner muestra la cartelera; Dayana levanta una ceja
plano(100.92, (c, t) => { const cam = camK([[100.9, 560, 470, 1.28], [107.8, 600, 470, 1.38]], t), up = smooth(clamp((t - 101.2) / .8));
  setInterior(c, t, cam, c => { YEINER(c, { x: 300, y: 745, sc: 1.3, face: 1, mood: 3, mira: .2, manoR: [100, 96 - 30 * up], manoL: [76, 104 - 30 * up] }, t); cartelera(c, 395, 630 - 30 * up, .95, { rot: .03 * Math.sin(t * 2) });
    DAYANA(c, { x: 800, y: 760, sc: 1.3, face: -1, mood: t > 104.4 ? 4 : 0, mira: .1 }, t); }, { cuaderno: 1 }); });
// 17 · Yeiner imagina lluvia de 12 a 3 y la idea se borra
plano(107.78, (c, t) => { const cam = camK([[107.8, 330, 360, 1.3], [114.1, 300, 350, 1.42]], t), b = clamp((t - 108.2) / .6), borra = clamp((t - 111.9) / 1.6);
  setInterior(c, t, cam, c => YEINER(c, { x: 470, y: 760, sc: 1.32, face: -1, mood: borra > .2 ? 2 : 3, mira: -.4 }, t), { cuaderno: 1, extra: c => {
    if (b <= 0 || borra >= 1) return; c.save(); c.globalAlpha = b * (1 - borra); c.beginPath(); for (let i = 0; i < 9; i++) c.ellipse(240 + Math.cos(i / 9 * 6.28) * 120, 230 + Math.sin(i / 9 * 6.28) * 70, 70, 50, 0, 0, 6.3); c.fillStyle = '#f6efe0'; c.fill(); c.strokeStyle = AQ.TINTA; c.lineWidth = 2.4; c.stroke();
    c.beginPath(); c.ellipse(240, 230, 150, 90, 0, 0, 6.3); c.clip(); c.fillStyle = '#9aa6ae'; c.fillRect(80, 140, 330, 190); put(c, SPR.casas[0], 160, 330, .5); put(c, SPR.casas[1], 290, 330, .45); AQ.lluvia(c, t, { a: .8, n: 50, x0: 90, x1: 400, y0: 140, y1: 330, len: 20 });
    c.restore(); for (let i = 0; i < 3; i++) { c.fillStyle = `rgba(246,239,224,${b * (1 - borra)})`; c.beginPath(); c.arc(390 + i * 30, 330 + i * 30, 12 - i * 3, 0, 6.3); c.fill(); }
    if (borra > 0) { c.save(); c.globalAlpha = borra; c.fillStyle = '#e9dcc4'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(120 + i * 50, 330 - borra * 220 + Math.sin(i) * 20, 80, 40, 0, 0, 6.3); c.fill(); } c.restore(); } } }); });
// 18 · HUMOR: la abuela entra con la ropa seca y tibia
const WA18 = andar([[114.2, 115.6, -100, 200]], -100);
plano(114.11, (c, t) => { const cam = camK([[114.1, 400, 470, 1.32], [117.9, 390, 460, 1.42]], t), w = WA18(t), cara = clamp((t - 116.4) / .35);
  setInterior(c, t, cam, c => {
    YEINER(c, { x: 470, y: 760, sc: 1.32, face: -1, mood: cara > .5 ? 2 : -1, mira: cara > .5 ? .3 : 0 }, t);
    ABUELA(c, { x: w.x, y: 770, sc: 1.32, face: 1, d: w.d, moving: w.moving, mood: 1, mira: t > 115.6 && t < 116.4 ? -.5 : 0, manoR: t > 115.7 ? [70 + 20 * cara, 30] : [30, 30], manoL: [20, 40], sostiene: t > 115.7 ? (c2) => { if (cara < 1) prenda(c2, 'camisa', '#e07a5f', 0, -10, .8, 0); } : canasta(true) }, t);
    if (t > 115.7) { c.strokeStyle = 'rgba(255,240,210,.8)'; c.lineWidth = 3; for (let k = 0; k < 3; k++) { c.beginPath(); for (let i = 0; i < 10; i++) c.lineTo(250 + k * 22 + Math.sin(t * 4 + i) * 5, 450 - i * 9); c.stroke(); } }
    if (cara >= 1) prenda(c, 'camisa', '#e07a5f', 452, 500, .85, .45 + .05 * Math.sin(t * 6));   // la camisa tibia queda sobre el hombro de Yeiner
  }, { cuaderno: 1 }); });
// 19 · la alcaldía saca el tronco atascado
plano(117.86, (c, t) => { const cam = camK([[117.9, 560, 480, 1.0], [123, 600, 470, 1.06]], t), tir = smooth(clamp((t - 119.4) / 2.2));
  setQuebrada(c, t, cam, { nivel: .8 - .15 * tir, noche: .6, extra: (c, top) => { c.save(); c.translate(560 + 180 * tir, top + 30 - 30 * tir); c.rotate(-.2 * tir); AQ.pieza(c, () => { c.beginPath(); c.roundRect(-150, -16, 300, 32, 14); }, '#5e4632', { caja: [-150, -16, 300, 32] }); c.restore();
    HOMBRE1(c, { x: 820 + 40 * tir, y: 470, sc: .9, face: -1, crouch: .4, manoR: [40, 60], mood: tir > .9 ? 1 : 0 }, t); HOMBRE2(c, { x: 930 + 40 * tir, y: 470, sc: .9, face: -1, crouch: .3, manoR: [30, 50], sostiene: linterna }, t); } }); });
// 20 · Yeiner tacha su frase
plano(123.32, (c, t) => { const cam = camK([[123.3, 560, 470, 1.55], [128.5, 560, 470, 1.62]], t);
  setInterior(c, t, cam, c => { cartelera(c, 560, 470, 1.25, { tacha: (t - 123.8) / 1.6 + (t > 125.6 ? (t - 125.6) / 1.4 : 0) }); const p = clamp((t - 123.8) / 1.6);
    AQ.pieza(c, () => AQ.capsula(c, 1100, 700, 400 + 320 * p, 470, 60, 40), '#3f9a5a', { caja: [380, 400, 760, 320] }); AQ.pieza(c, () => { c.beginPath(); c.ellipse(400 + 320 * p, 470, 26, 22, 0, 0, 6.3); }, '#7a4b34', { caja: [370, 440, 60, 60] }); }, { radio: false }); });
// 21 · Yeiner pinta un pluviómetro en la cartelera
plano(128.5, (c, t) => { const cam = camK([[128.5, 560, 470, 1.32], [134.4, 590, 470, 1.4]], t);
  setInterior(c, t, cam, c => { YEINER(c, { x: 360, y: 745, sc: 1.3, face: 1, mood: t > 132.5 ? 1 : 0, mira: .3, manoR: [80, -20 + 10 * Math.sin(t * 6)] }, t); cartelera(c, 560, 470, 1.1, { tacha: 2.2, dibujo: (t - 129) / 3.6 }); DAYANA(c, { x: 830, y: 760, sc: 1.28, face: -1, mood: t > 132.5 ? 1 : 0, mira: .3 }, t); }, { cuaderno: 1 }); });
// 22 · el pueblo de noche, la lluvia amaina
plano(134.38, (c, t) => setPueblo(c, t, camK([[134.4, 640, 420, 1.14], [141.3, 560, 410, 1.0]], t), { noche: .75, luces: 1, lluvia: .35 }));
// 23 · cierre en el porche con tinto; la cámara se aleja y el papel se lava
plano(141.28, (c, t) => { const cam = camK([[141.3, 760, 330, 1.45], [147, 700, 380, 1.1], [155.4, 640, 400, .92]], t);
  setEstacion(c, t, cam, { hora: 18.5, lluvia: .3, nivel: 1, luces: 1, cielo: '#7c7f98', extra: c => { const yb = 640 - 92 - 14; YEINER(c, { x: 720, y: yb, sc: .62, face: 1, mood: 1, manoR: [30, 10], sostiene: taza }, t); DAYANA(c, { x: 800, y: yb, sc: .62, face: -1, mood: 1, manoR: [30, 10], sostiene: taza, habla: t > 142 && t < 145 ? .5 : 0 }, t); ABUELA(c, { x: 900, y: yb, sc: .62, face: -1, mood: 1, manoR: [30, 10], sostiene: taza }, t); } });
  tinte(c, '#7f7aa0', .2); AQ.niebla(c, clamp((t - 152.6) / 2.6)); });

/* =================== ARMADO =================== */
boot(VIDEO);
const { BG, Z } = buildStage('linear-gradient(180deg,#e9ece4 0%,#f4efe2 55%,#ece6dc 100%)');
const gc = DV.lienzo(Z);
const mc = AQ.pelicula();
// la zona de arriba cambia con la hora del día: tarde nublada; durante el día en una toma, la luz sigue a la hora
CUSTOM.push(t0 => { const t = mtime(t0); let top = '#e3e4e2', mid = '#f3eee2';
  if (t > 29.9 && t < 42.5) { const hh = HORA(t); top = mixc('#e3e4e2', hh > 12.2 && hh < 14.8 ? '#e4eef0' : '#dfe2e2', .8); mid = hh > 12.2 && hh < 14.8 ? '#f7f2e2' : '#f2eee3'; }
  if (t > 134) { top = mixc('#e3e4e2', '#dcdae4', clamp((t - 134) / 4)); }
  BG.style.background = `linear-gradient(180deg,${top} 0%,${mid} 55%,#ece6dc 100%)`; });
CUSTOM.push(t0 => {
  const t = mtime(t0); mc.setTransform(1, 0, 0, 1, 0, 0); mc.drawImage(PAPEL, 0, 0);
  let k = 0; for (let i = 0; i < PL.length; i++) if (t >= PL[i].a) k = i;
  const P = PL[k], tr = .55, u = (t - P.a) / tr;
  if (k > 0 && u < 1) { PL[k - 1].fn(mc, t); AQ.barrido(mc, u, () => { mc.drawImage(PAPEL, 0, 0); P.fn(mc, t); }, k % 2 ? 1 : -1); }
  else P.fn(mc, t);
  AQ.grano(mc, .42);
});

/* =================== ARRIBA: la gráfica de la lluvia acumulada =================== */
const GX = h => 175 + (h - 6) / 12 * 815, GY = v => 790 - v * 4.4;
const PTS = HORAS.map((hh, i) => [GX(hh), GY(MM[i])]);
const RIT = [5, 10, 20, 0, 12], SUBE = [10, 30, 20, 0, 36];
const tEje = palabra('acumulada', 26), tMan = palabra('manana', 27) || F(5).t1 - .8;
const vis = (t, a, b, f = .35) => Math.min(clamp((t - a) / f), clamp((b - t) / f));
function ejes(g, t, a) {
  if (a <= 0) return; g.save(); g.globalAlpha = a;
  DV.rejilla(g, 170, 340, 990, 790, 41, .3);
  const py = clamp((t - (F(5).t0 + .2)) / 1.4), px = clamp((t - (F(5).t0 + 1.2)) / 1.4);
  DV.lapiz(g, DV.linea([170, 800], [170, 330]), { progress: py, width: 3.2, color: DV.P.tinta, seed: 2 });
  DV.lapiz(g, DV.linea([160, 790], [1000, 790]), { progress: px, width: 3.2, color: DV.P.tinta, seed: 3 });
  for (let v = 0; v <= 100; v += 20) { const q = clamp((py - v / 110) * 4); DV.tipo(g, String(v), 152, GY(v) + 11, { al: 'right', tam: 32, a: q }); DV.lapiz(g, DV.linea([164, GY(v)], [176, GY(v)]), { progress: q, width: 2, seed: v }); }
  HORAS.forEach((hh, i) => { const q = clamp((px - (hh - 6) / 13) * 4); DV.tipo(g, `${hh}:00`, GX(hh) + (hh === 11 ? -14 : hh === 12 ? 16 : 0), hh === 12 ? 868 : 834, { tam: 30, a: q }); DV.lapiz(g, DV.linea([GX(hh), 784], [GX(hh), 796]), { progress: q, width: 2, seed: hh }); });
  DV.mano(g, 'lluvia acumulada (mm)', 175, 316, clamp((t - tEje + .3) / .9), { tam: 50, col: DV.P.azul });
  DV.mano(g, 'hora del día', 1000, 905, clamp((t - (F(5).t0 + 2.4)) / .8), { tam: 36, col: DV.P.suave, der: true });
  g.restore();
}
function serie(g, t, a, n = 6, grosor = 4) {
  if (a <= 0) return; g.save(); g.globalAlpha = a;
  for (let i = 1; i < n; i++) { const p = clamp((t - tLect[i] - .05) / .4); if (p > 0) DV.lapiz(g, DV.linea(PTS[i - 1], PTS[i], 12), { progress: p, width: grosor, color: '#3a5f8c', seed: 10 + i, wobble: .3 }); }
  for (let i = 0; i < n; i++) { DV.punto(g, PTS[i][0], PTS[i][1], 11, t, tLect[i], DV.P.rojo); if (t >= tLect[i]) DV.tipo(g, String(MM[i]), PTS[i][0] + (i === 3 ? -26 : i === 4 ? 26 : 0), PTS[i][1] - 22, { tam: 40, peso: 500, col: DV.P.rojo, halo: 'rgba(245,240,228,.9)', a: clamp((t - tLect[i]) / .25) }); }
  g.restore();
}
const tC1 = F(1).t0, tFuera = F(12).t0, tVuelve = F(22).t0, tTurno0 = F(32).t0, tTurno1 = F(34).t0, tResp = F(41).t0;
CUSTOM.push(t0 => {
  const t = mtime(t0), g = gc; g.clearRect(0, 0, 1080, 960);
  if (t < 5) return;
  // 1 · la pregunta primero (gráfica vacía, una línea plana alta con «?»)
  const a1 = vis(t, 5.1, F(5).t0 + .2, .4), aH = vis(t, 5.1, F(3).t0 + .4, .4);
  if (a1 > 0) { g.save(); g.globalAlpha = a1; DV.rejilla(g, 170, 340, 990, 790, 41, .3); DV.lapiz(g, DV.linea([170, 800], [170, 330]), { width: 3, seed: 2 }); DV.lapiz(g, DV.linea([160, 790], [1000, 790]), { width: 3, seed: 3 });
    g.setLineDash([14, 12]); g.strokeStyle = '#3a5f8c'; g.lineWidth = 5; g.beginPath(); g.moveTo(GX(12), GY(60)); g.lineTo(GX(15), GY(60)); g.stroke(); g.setLineDash([]);
    if (aH > 0) { g.save(); g.globalAlpha = aH * a1; DV.mano(g, '¿línea plana = lluvia pareja?', 540, 260, clamp((t - 5.3) / 1.4), { tam: 64, centro: true, col: DV.P.tinta }); g.restore(); }
    DV.mano(g, '?', GX(13.5) - 10, GY(60) - 40, clamp((t - 6.8) / .4), { tam: 90, col: DV.P.rojo });
    DV.lapizCuerpo(g, GX(13.5) + 50, GY(60) - 30 + 6 * Math.sin(t * 3), { alza: 18 + 10 * Math.sin(t * 2.3), punta: 'rojo' }); g.restore(); }
  // nota clavada del reporte (zona de memoria)
  const aN = vis(t, F(3).t0 + .5, tFuera, .4);
  if (aN > 0) { g.save(); g.globalAlpha = aN; DV.mano(g, 'Reporte: ¿a qué hora llovió más fuerte?', 540, 215, clamp((t - F(3).t0 - .6) / 1.6), { tam: 50, centro: true, col: DV.P.azul }); g.restore(); }
  // 2 · ejes y lecturas
  const a2 = vis(t, F(5).t0, tFuera + .2, .3);
  if (a2 > 0) { ejes(g, t, a2); serie(g, t, a2);
    const ti = tLect.findIndex((x, i) => t > x - .45 && t < x + .2); if (ti >= 0) { const [x, y] = PTS[ti]; DV.lapizCuerpo(g, x + 8, y - 4, { alza: 30 * Math.abs(t - tLect[ti]) / .45 }); }
    if (t > tMan - .2) { g.save(); g.globalAlpha = a2 * clamp((t - tMan + .2) / .5); DV.mano(g, 'desde las 6:00', GX(6) + 24, GY(0) - 22, clamp((t - tMan + .2) / .8), { tam: 40, col: DV.P.azul }); g.restore(); } }
  // 3 · pasos
  const a3 = vis(t, tVuelve, tTurno0, .4);
  if (a3 > 0) {
    ejes(g, 99, a3);
    const enP3 = t > F(29).t0;
    serie(g, 99, a3 * (enP3 ? 1 - .7 * clamp((t - F(29).t0) / .8) : 1));
    g.save(); g.globalAlpha = a3;
    if (t < F(26).t0) {   // Paso 1: altura = todo desde las 6; un tramo = final − inicial
      const q1 = clamp((t - palabra('toda', F(23).t0) + .1) / .8), q2 = clamp((t - palabra('final', F(25).t0) + .3) / .8);
      DV.lapiz(g, DV.llaveV(GX(18) + 24, GY(96), GY(0)), { progress: q1, width: 3, color: DV.P.azul, seed: 41 });
      DV.mano(g, 'todo desde las 6:00', GX(18) - 4, GY(20), q1, { tam: 40, col: DV.P.azul, der: true });
      DV.lapiz(g, DV.llaveV(GX(12) + 22, GY(60), GY(40), 12), { progress: q2, width: 3, color: DV.P.rojo, seed: 42 });
      DV.mano(g, 'final − inicial', GX(12) + 44, GY(50) + 14, q2, { tam: 40, col: DV.P.rojo });
    } else if (t < F(29).t0) {   // Paso 2: cada subida
      for (let i = 0; i < 5; i++) { const q = clamp((t - tSub[i] + .15) / .4); if (q <= 0) continue; const x = PTS[i + 1][0], y0 = PTS[i][1], y1 = PTS[i + 1][1];
        g.save(); g.globalAlpha = .85 * q; g.fillStyle = 'rgba(47,93,138,.28)'; g.fillRect(x - 12, y1, 24, y0 - y1); g.restore();
        DV.lapiz(g, DV.linea([x, y0], [x, lerp(y0, y1, q)], 8), { width: 4, color: DV.P.azul, seed: 50 + i });
        DV.tipo(g, SUBE[i] === 0 ? '0' : '+' + SUBE[i], x + (i === 3 ? 0 : -34), (y0 + y1) / 2 + (i === 3 ? -30 : 10), { tam: 40, peso: 500, col: DV.P.azul, halo: 'rgba(245,240,228,.9)', a: q }); }
      DV.mano(g, 'lo que cayó en cada tramo (mm)', 990, 280, clamp((t - F(27).t0) / 1), { tam: 40, col: DV.P.azul, der: true });
    } else {   // Paso 3: barras de mm por hora; el ancho es la duración del tramo
      const BY = v => 790 - v * 20;
      for (let i = 0; i < 5; i++) { const q = clamp((t - tRit[i] + .15) / .45); if (q <= 0) continue; const x0 = GX(HORAS[i]) + 4, x1 = GX(HORAS[i + 1]) - 4, hh = RIT[i] * 20 * backOut(q), col = i === 2 ? DV.P.rojo : DV.P.azul;
        g.save(); g.fillStyle = col; g.globalAlpha = .78; g.fillRect(x0, 790 - hh, x1 - x0, hh); g.globalAlpha = 1; g.strokeStyle = DV.P.tinta; g.lineWidth = 2.4; g.strokeRect(x0, 790 - hh, x1 - x0, hh); g.restore();
        DV.tipo(g, String(RIT[i]), (x0 + x1) / 2, 790 - hh - 14, { tam: 42, peso: 500, col, halo: 'rgba(245,240,228,.9)', a: q }); }
      DV.mano(g, 'mm por hora', 990, 280, clamp((t - F(29).t0 - .3) / .8), { tam: 44, col: DV.P.rojo, der: true });
      if (t > tRit[2] + .2) DV.lapiz(g, DV.aro((GX(11) + GX(12)) / 2, BY(20) + 60, 70, 3), { progress: clamp((t - tRit[2] - .2) / .6), width: 3, color: DV.P.rojo, seed: 61 });
    }
    g.restore();
  }
  // 4 · el tramo más empinado; el tramo plano; 60 − 60 = 0
  const a4 = vis(t, tTurno1, tResp - .2, .4);
  if (a4 > 0) { ejes(g, 99, a4); serie(g, 99, a4); g.save(); g.globalAlpha = a4;
    DV.lapiz(g, DV.linea(PTS[2], PTS[3], 10), { width: 9, color: DV.P.rojo, seed: 70, progress: clamp((t - tTurno1) / .6) });
    DV.mano(g, 'el más empinado', GX(11) - 300, GY(50) - 20, clamp((t - palabra('empinado', 97) + .4) / .9), { tam: 42, col: DV.P.rojo });
    if (t > F(35).t0) DV.lapiz(g, DV.aro(GX(13.5), GY(60), 110, 5, 1.12), { progress: clamp((t - F(35).t0 - .2) / .7), width: 3, color: DV.P.azul, seed: 71 });
    if (t < F(38).t0) DV.mano(g, '¿?', GX(13.5) - 22, GY(60) - 40, clamp((t - F(35).t0 - .6) / .4), { tam: 56, col: DV.P.azul });
    DV.mano(g, '60 − 60 = 0', GX(13.5), GY(60) + 186, clamp((t - F(38).t0) / 1.0), { tam: 64, centro: true, col: DV.P.rojo });
    DV.mano(g, 'ni una gota', GX(13.5), GY(60) + 236, clamp((t - F(39).t0) / .9), { tam: 46, centro: true, col: DV.P.azul });
    g.restore(); }
});
/* opciones en tarjetas (dos rondas) con el texto completo, letra en círculo */
function tarjetas(L, y, gap, tam, a, b, cfg = {}) {
  return L.map(([l, txt], i) => {
    const d = h('div', { class: 'abs', style: `left:50px;width:980px;top:${y + i * gap}px;display:flex;justify-content:center;z-index:14` }, Z);
    const e = h('div', { class: 'strip frs', style: `position:relative;white-space:normal;display:flex;gap:.45em;align-items:flex-start;font:600 ${tam}px/1.16 Poppins;padding:.3em .6em;border:3px solid #2B2723;border-radius:16px;max-width:980px;background:#fffaf0` }, d,
      `<span style="flex:none;display:inline-block;width:1.25em;height:1.25em;line-height:1.25em;border-radius:50%;background:#2B2723;color:#fbf3e3;text-align:center;font-size:.9em">${l}</span><span>${txt}</span>`);
    const ent = cfg.tIn ? cfg.tIn[i] : a;
    pc(d, ent, b, { extra: t => { if (!cfg.desc) return ''; const tj = cfg.desc[l], k = clamp((t - tj) / .35);
      if (l === cfg.ok) { e.style.background = k > 0 ? '#F2C230' : '#fffaf0'; return ` scale(${1 + .04 * k})`; }
      e.style.background = k > .5 ? '#f6c9c2' : '#fffaf0'; const f = clamp((t - tj - 2.4) / .5); e.style.opacity = 1 - .45 * f; return ` scale(${1 - .06 * f})`; } });
    return d;
  });
}
const OPC = [['A', 'De 12:00 a 15:00 llovió sin parar y con fuerza pareja.'], ['B', 'El tramo con más lluvia por hora fue de 11:00 a 12:00.'], ['C', 'De 6:00 a 18:00 cayeron 266 mm de lluvia en total.'], ['D', 'De 15:00 a 18:00 cayeron 96 mm de lluvia en el pueblo.']];
pc(strip(Z, '¿Qué conclusión sale de la gráfica?', 540, 150, 54, 'teal'), F(12).t0, tP0 - .1);
tarjetas(OPC, 270, 160, 46, 0, tP0 - .1, { tIn: [F(13).t0, F(15).t0, F(17).t0, F(19).t0] });
const tDesc = { A: F(43).t0, B: tResp, C: F(45).t0, D: F(47).t0 };
tarjetas(OPC, 150, 118, 36, tResp - .1, F(49).t0 - .3, { tIn: [0, 1, 2, 3].map(i => tResp - .1 + i * .08), desc: tDesc, ok: 'B' });
razones(Z, [['A · Línea plana: 60 − 60 = 0 mm', F(44).t0, F(45).t0 - .15], ['C · El total es la última lectura: 96 mm', F(46).t0, F(47).t0 - .15], ['D · De 15:00 a 18:00: 96 − 60 = 36 mm', F(48).t0, F(49).t0 - .3]], 690, 46);
chip(Z, 'PASO 1 · lo que mide la altura', F(22).t0, F(26).t0 - .15, '#2F5D8A', '#fbf3e3', 60, 150, 36);
chip(Z, 'PASO 2 · resta cada tramo', F(26).t0, F(29).t0 - .15, '#2F5D8A', '#fbf3e3', 60, 150, 36);
chip(Z, 'PASO 3 · divide entre las horas', F(29).t0, tTurno0 - .2, '#A8283A', '#fbf3e3', 60, 150, 36);
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);

/* =================== sonidos de la matemática y de la película (marcas para la hoja de sonido) =================== */
tLect.forEach(x => sfx('pop', x, .6)); tSub.forEach(x => sfx('pop', x, .5)); tRit.forEach(x => sfx('pop', x, .5));

finish({
  EN, tOut: F(49).t0,
  tema: 'Lectura de tablas y gráficas estadísticas',
  portada: { bg0: '#e3e6e0', bg1: '#f4efe2', tema1: 'Lectura de tablas', tema2: 'y gráficas estadísticas', historieta: 'El pueblo de la lluvia',
    gancho1: '¿Línea plana es', gancho2: 'lluvia pareja?', pregunta: 'RETO 12 · PREGUNTA 01', viva: { dir: 'caja', sello: '¿LLOVIÓ?' } },
});
