/* =====================================================================
   Reto 12 · Video 02 · «La campana del lunes» (Nobsa, Boyacá)
   Abajo: formato Caricatura años 50 (motor/formatos/midcentury-toon/toon50.js + personas de acuarela.js en modo cel)
   Arriba: formato Pictogramas (motor/formatos/pictogram-motion/pictos.js)
   Guion de rodaje: rodaje.md
   ===================================================================== */
const VIDEO = { dur: 153.3, css: { '--ink': '#2a2320', '--inkrgb': '42,35,32', '--shadow': '70,50,40', '--cream': '#fbf3e3', '--data': '#2f8f8a', '--hi': '#E3B23C' } };
const EN = ['Why is there metal left over?', 'The typical mistake is thinking the heaviest bell uses all the metal in the workshop.', 'Nobsa, Boyacá.', 'The furnace is already red-hot.',
  'Don Teodoro, a lifelong bell maker, must cast today the bell for a rural school that opens on Monday.', "His bronze recipe doesn't change:", '4 kilograms of copper for each kilogram of tin.',
  'On the table there are 60 kilos of copper and 18 of tin.', 'No metal is lost when melting.', 'How many kilograms will the heaviest bell weigh that can be cast without breaking the recipe?',
  'A:', '90.', 'B:', '78.', 'C:', '75.', 'D:', '72.', 'Pause and try it.', 'Step 1:', 'we check how much copper all the tin needs.', '18 times 4, 72 kilos.', 'And there are only 60:', 'the copper runs out first.',
  'Step 2:', 'copper rules.', '60 divided by 4, 15 kilos of tin.', 'Step 3:', 'we add what goes into the mix.', '60 + 15, 75 kilograms.', 'In the workshop:', '15 groups of 4 copper ingots with one of tin.',
  'The bell weighs 75 kilos, and 3 tin ingots are left on the table.', "But Yesid, the 19-year-old apprentice, can't stand seeing leftover metal.", 'While don Teodoro stokes the fire, he tosses the 3 ingots into the crucible:', '78 kilos.',
  'There are no longer 4 parts of copper for each part of tin.', 'They cast the test bell, don Teodoro strikes it… and it sounds like a soup pot.', 'They need more copper or must start over.',
  'The answer is C:', '75 kilograms.', 'A fails:', '90 assumes 72 kilos of copper, and there are only 60.', 'B fails:', '78 uses all the metal and breaks the recipe.', 'And D fails:',
  'it takes tin as a quarter of the bell, when 4 parts copper and one part tin make 5:', 'tin is one fifth.', 'The trick:', 'divide each metal by its part of the recipe.', 'The smaller one rules:', '15 groups of 5 kilos.',
  'What topic do you want solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
const F = i => SENTS[i];
const tP0 = F(18).t0, tP1 = F(18).t1 + .3;
const mtime = congelar(tP0, tP1);
// verificado: 18·4 = 72 > 60 → manda el cobre; 60/4 = 15 kg de estaño; 60 + 15 = 75 kg; sobran 3 kg; 60 + 18 = 78 rompe 4:1 (60/18 ≈ 3,33)

/* =================== PALETA «Fragua de Nobsa» (tarde) =================== */
const C = { coral: '#e07a5f', mostaza: '#e3b23c', turquesa: '#3fa7a3', azul: '#8fb8d8', crema: '#f4ead5', tinta: '#2b2420', cobre: '#c8643c', estano: '#9fb3bf', bronce: '#d39b3a',
  ladrillo: '#b5553a', fuego: '#ff9d3b', brasa: '#ffd36b', barro: '#c9a27a', verde: '#7fb069', rojo: '#c8102e', madera: '#9a6a43' };
const R = AQ.rnd, Fm = T5.forma;
AQ.modo = 'cel';

/* =================== REPARTO =================== */
const TEO = AQ.persona({ piel: '#c98e6a', pelo: '#d6d0c6', peinado: 'corto', camisa: C.turquesa, delantal: '#7a4a2a', pantalon: '#4a4a5a', zapato: '#3a2a20', arrugas: true, bigote: '#d6d0c6', iris: '#3a2a1a', labios: '#9a5a4a', seed: 21 });
const YES = AQ.persona({ piel: '#b07a55', pelo: '#1c1512', peinado: 'corto', camisa: C.mostaza, delantal: '#8a5a3a', pantalon: '#3d5a80', zapato: '#2a2a2a', alto: .97, iris: '#2a1a10', labios: '#8a4a3c', seed: 23 });
const NINA = AQ.persona({ piel: '#9a6a4a', pelo: '#2a1a12', peinado: 'trenzas', camisa: '#f4f1ea', falda: '#2f4f8a', pantalon: '#9a6a4a', zapato: '#222222', alto: .66, cabeza: 1.12, seed: 31 });
const NINO = AQ.persona({ piel: '#c08a62', pelo: '#3a2516', peinado: 'corto', camisa: '#f4f1ea', pantalon: '#2f4f8a', zapato: '#222222', alto: .68, cabeza: 1.12, seed: 33 });

/* =================== OBJETOS (todos con tinta cerrada y sombra plana) =================== */
const P = (c, L) => T5.poli(c, L), Rc = (c, x, y, w, h, r) => T5.rect(c, x, y, w, h, r), E = (c, x, y, a, b, r) => T5.elipse(c, x, y, a, b, r);
function lingote(c, x, y, s, col, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); Fm(c, P(c, [[-34, 0], [34, 0], [26, -18], [-26, -18]]), col, { caja: [-34, -18, 68, 18], lw: 2.6 }); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-18, -14, 22, 4); c.restore(); }
function pila(c, x, y, n, col, seed, ancho = 160) { for (let i = 0; i < n; i++) { const fila = Math.floor(i / 5), k = i % 5; lingote(c, x - ancho / 2 + 18 + k * (ancho - 36) / 4 + (fila % 2) * 14 + (hash(seed + i) - .5) * 8, y - fila * 16, .62, col, (hash(seed * 3 + i) - .5) * .12); } }
function mesa(c, x, y, w) { Fm(c, Rc(c, x - w / 2, y, w, 18, 4), C.madera, { caja: [x - w / 2, y, w, 18] }); for (const dx of [-w / 2 + 20, w / 2 - 34]) Fm(c, Rc(c, x + dx, y + 18, 14, 92), AQ.osc(C.madera, .1), { caja: [x + dx, y + 18, 14, 92], lw: 2.6 }); }
function horno(c, x, y, t, k = 1) {
  c.save(); c.translate(x, y); c.scale(k, k);
  Fm(c, Rc(c, 70, -330, 44, 140, 4), C.ladrillo, { caja: [70, -330, 44, 140] });
  Fm(c, () => { c.beginPath(); c.moveTo(-150, 0); c.lineTo(-150, -140); c.quadraticCurveTo(-150, -230, 0, -232); c.quadraticCurveTo(150, -230, 150, -140); c.lineTo(150, 0); c.closePath(); }, C.ladrillo, { caja: [-150, -232, 300, 232] });
  c.strokeStyle = AQ.osc(C.ladrillo, .35); c.lineWidth = 2; for (let yy = -200; yy < 0; yy += 26) for (let xx = -140 + ((yy / 26) % 2 ? 0 : 20); xx < 140; xx += 44) { c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + 30, yy); c.stroke(); }
  const fl = .75 + .25 * Math.sin(t * 13) * Math.sin(t * 7.1);
  Fm(c, () => { c.beginPath(); c.moveTo(-70, 0); c.lineTo(-70, -70); c.quadraticCurveTo(0, -140, 70, -70); c.lineTo(70, 0); c.closePath(); }, '#3a1a10', { sombra: false });
  c.save(); c.beginPath(); c.moveTo(-64, -4); c.lineTo(-64, -70); c.quadraticCurveTo(0, -132, 64, -70); c.lineTo(64, -4); c.closePath(); c.clip();
  c.fillStyle = C.fuego; c.globalAlpha = fl; c.fillRect(-70, -140, 140, 140); c.fillStyle = C.brasa; for (let i = 0; i < 5; i++) { const h = 40 + 30 * Math.abs(Math.sin(t * 6 + i * 1.7)); c.beginPath(); c.moveTo(-60 + i * 28, 0); c.quadraticCurveTo(-50 + i * 28, -h, -40 + i * 28 + 6, 0); c.fill(); } c.restore();
  const g = c.createRadialGradient(0, -40, 10, 0, -40, 240); g.addColorStop(0, `rgba(255,170,80,${.32 * fl})`); g.addColorStop(1, 'rgba(255,170,80,0)'); c.fillStyle = g; c.fillRect(-260, -300, 520, 400);
  for (let i = 0; i < 6; i++) { const ph = ((t * .9 + hash(i)) % 1), sx = (hash(i * 3.1) - .5) * 120, sy = -90 - ph * 220; T5.chispa(c, sx + Math.sin(t * 3 + i) * 12, sy, 7 + 5 * hash(i), '#ffe08a', t * 2 + i, 1 - ph); }
  c.restore();
}
function crisol(c, x, y, s, metal = C.fuego, nivel = .8, t = 0) { c.save(); c.translate(x, y); c.scale(s, s);
  Fm(c, P(c, [[-46, -96], [46, -96], [36, 0], [-36, 0]]), '#4a4f55', { caja: [-46, -96, 92, 96] });
  c.save(); c.beginPath(); c.ellipse(0, -96, 46, 12, 0, 0, 6.3); c.fillStyle = metal; c.fill(); for (let i = 0; i < 3; i++) { const ph = (t * 1.3 + i * .33) % 1; c.fillStyle = AQ.rgba('#fff2b0', .6 * (1 - ph)); c.beginPath(); c.arc(-20 + i * 20, -96, 4 + 6 * ph, 0, 6.3); c.fill(); } c.restore();
  c.strokeStyle = T5.TINTA; c.lineWidth = 3; c.beginPath(); c.ellipse(0, -96, 46, 12, 0, 0, 6.3); c.stroke(); c.restore(); }
function campanaG(c, x, y, s, rot = 0, col = C.bronce, badajo = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  Fm(c, Rc(c, -14, -132, 28, 26, 8), AQ.osc(col, .2), { caja: [-14, -132, 28, 26] });
  Fm(c, () => { c.beginPath(); c.moveTo(-80, 0); c.bezierCurveTo(-74, -40, -70, -112, 0, -114); c.bezierCurveTo(70, -112, 74, -40, 80, 0); c.quadraticCurveTo(96, 6, 96, 14); c.lineTo(-96, 14); c.quadraticCurveTo(-96, 6, -80, 0); c.closePath(); }, col, { caja: [-96, -114, 192, 128] });
  c.strokeStyle = AQ.osc(col, .35); c.lineWidth = 3; c.beginPath(); c.moveTo(-70, -30); c.quadraticCurveTo(0, -38, 70, -30); c.stroke(); c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.roundRect(-52, -92, 14, 74, 7); c.fill();
  Fm(c, E(c, badajo, 26, 12, 12), AQ.osc(col, .45), { sombra: false, lw: 2.4 }); c.restore(); }
function molde(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); Fm(c, () => { c.beginPath(); c.moveTo(-110, 0); c.bezierCurveTo(-104, -60, -96, -150, 0, -154); c.bezierCurveTo(96, -150, 104, -60, 110, 0); c.closePath(); }, C.barro, { caja: [-110, -154, 220, 154] });
  c.strokeStyle = AQ.osc(C.barro, .3); c.lineWidth = 2; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-90 + i * 34, -20); c.lineTo(-80 + i * 34, -120 + Math.abs(i - 2.5) * 14); c.stroke(); } c.restore(); }
function fuelle(c, x, y, s, p) { c.save(); c.translate(x, y); c.scale(s, s); const ab = 18 + 26 * p;
  Fm(c, P(c, [[-90, -ab], [60, -8], [60, 8], [-90, ab]]), '#8a5a3a', { caja: [-90, -ab, 150, 2 * ab] }); Fm(c, Rc(c, 60, -6, 50, 12, 6), '#4a4f55', { caja: [60, -6, 50, 12], lw: 2.4 });
  Fm(c, Rc(c, -150, -ab - 8, 70, 12, 6), C.madera, { caja: [-150, -ab - 8, 70, 12], lw: 2.4 }); Fm(c, Rc(c, -150, ab - 4, 70, 12, 6), C.madera, { caja: [-150, ab - 4, 70, 12], lw: 2.4 }); c.restore(); }
function balanza(c, x, y, s, ang) { c.save(); c.translate(x, y); c.scale(s, s); Fm(c, Rc(c, -10, -180, 20, 180), '#6a6f75', { caja: [-10, -180, 20, 180] }); Fm(c, Rc(c, -60, -6, 120, 14, 6), '#6a6f75', { caja: [-60, -6, 120, 14] });
  c.save(); c.translate(0, -180); c.rotate(ang); Fm(c, Rc(c, -150, -6, 300, 12, 6), '#8a8f95', { caja: [-150, -6, 300, 12] });
  for (const sx of [-1, 1]) { c.save(); c.translate(sx * 140, 0); c.rotate(-ang); c.strokeStyle = T5.TINTA; c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, 0); c.lineTo(-40, 70); c.moveTo(0, 0); c.lineTo(40, 70); c.stroke(); Fm(c, () => { c.beginPath(); c.ellipse(0, 74, 52, 12, 0, 0, Math.PI); c.closePath(); }, '#8a8f95', { caja: [-52, 74, 104, 12], lw: 2.4 });
    if (sx < 0) pila(c, 0, 72, 7, C.cobre, 5, 90); else { Fm(c, Rc(c, -22, 44, 44, 28, 4), '#4a4f55', { caja: [-22, 44, 44, 28], lw: 2.4 }); } c.restore(); } c.restore(); c.restore(); }
function escuela(c, x, y, t, o = {}) { c.save(); c.translate(x, y);
  Fm(c, Rc(c, -260, -200, 520, 200), '#f6f1e6', { caja: [-260, -200, 520, 200] }); Fm(c, P(c, [[-290, -196], [0, -290], [290, -196]]), C.coral, { caja: [-290, -290, 580, 94] });
  Fm(c, Rc(c, -50, -420, 100, 150), '#f6f1e6', { caja: [-50, -420, 100, 150] }); Fm(c, P(c, [[-70, -416], [0, -480], [70, -416]]), C.coral, { caja: [-70, -480, 140, 64] });
  Fm(c, () => { c.beginPath(); c.moveTo(-32, -282); c.lineTo(-32, -360); c.quadraticCurveTo(0, -396, 32, -360); c.lineTo(32, -282); c.closePath(); }, '#3a3530', { sombra: false });
  if (o.campana) { const sw = o.sw || 0; c.save(); c.translate(0, -370 + (o.sube || 0)); c.rotate(sw); campanaG(c, 0, 80, .34, 0, C.bronce, -sw * 30); c.restore(); }
  for (const dx of [-200, -110, 110, 200]) { Fm(c, Rc(c, dx - 30, -150, 60, 70, 4), C.azul, { caja: [dx - 30, -150, 60, 70], lw: 2.6 }); }
  Fm(c, Rc(c, -36, -110, 72, 110, 4), C.turquesa, { caja: [-36, -110, 72, 110] });
  T5.letrero(c, 'ESCUELA RURAL', 0, -230, 26, '#fbf3e3'); c.restore(); }
function olla(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); Fm(c, P(c, [[-60, -50], [60, -50], [50, 20], [-50, 20]]), '#9aa3a8', { caja: [-60, -50, 120, 70] }); Fm(c, Rc(c, -70, -62, 140, 16, 8), '#7a8388', { caja: [-70, -62, 140, 16], lw: 2.4 });
  c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 3; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(-24 + k * 24, -70); c.quadraticCurveTo(-34 + k * 24, -90, -24 + k * 24, -110); c.stroke(); } c.restore(); }
const martillo = (c, a) => { c.rotate(-.6); Fm(c, Rc(c, -4, -70, 8, 76, 3), C.madera, { caja: [-4, -70, 8, 76], lw: 2 }); Fm(c, Rc(c, -22, -84, 44, 18, 4), '#4a4f55', { caja: [-22, -84, 44, 18], lw: 2 }); };
const cepillo = (c, a) => { c.rotate(-.3); Fm(c, Rc(c, -6, -50, 12, 56, 4), C.madera, { caja: [-6, -50, 12, 56], lw: 2 }); Fm(c, Rc(c, -16, -64, 32, 16, 3), '#e3d3b0', { caja: [-16, -64, 32, 16], lw: 2 }); };
const saco = (c, a) => { Fm(c, () => { c.beginPath(); c.moveTo(-26, -10); c.quadraticCurveTo(-40, 50, -20, 70); c.lineTo(24, 70); c.quadraticCurveTo(44, 50, 26, -10); c.closePath(); }, '#d8c49a', { caja: [-40, -10, 84, 80], lw: 2.4 }); };
const lingoteMano = col => (c, a) => { lingote(c, 6, 10, .6, col, .2); };
const pinzas = (c, a) => { c.rotate(.3); c.strokeStyle = T5.TINTA; c.lineWidth = 7; c.beginPath(); c.moveTo(0, 0); c.lineTo(120, 40); c.moveTo(0, 6); c.lineTo(120, 56); c.stroke(); };
const calendario = (c, x, y, s, p) => { c.save(); c.translate(x, y); c.scale(s, s); Fm(c, Rc(c, -90, -110, 180, 220, 8), '#fbf3e3', { caja: [-90, -110, 180, 220] }); Fm(c, Rc(c, -90, -110, 180, 46, 8), C.coral, { caja: [-90, -110, 180, 46], lw: 2.6 });
  c.fillStyle = T5.TINTA; c.font = "22px 'Alfa Slab One'"; c.textAlign = 'center'; c.fillText('DICIEMBRE', 0, -80); c.font = "20px 'Alfa Slab One'"; ['LUN', 'MAR', 'MIÉ'].forEach((d, i) => c.fillText(d, -56 + i * 56, -36));
  c.strokeStyle = 'rgba(43,36,32,.35)'; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-80, -20 + i * 32); c.lineTo(80, -20 + i * 32); c.stroke(); }
  if (p > 0) { c.strokeStyle = C.rojo; c.lineWidth = 5; c.beginPath(); c.ellipse(-56, 26, 32, 22, 0, -1.4, -1.4 + 6.3 * clamp(p)); c.stroke(); c.fillStyle = C.rojo; c.font = "26px 'Alfa Slab One'"; if (p > .6) c.fillText('ESTRENO', 0, 92); } c.restore(); };

/* =================== PLANOS =================== */
const camK = (K, t) => ({ x: keys(K.map(k => [k[0], k[1]]), t), y: keys(K.map(k => [k[0], k[2]]), t), z: keys(K.map(k => [k[0], k[3]]), t) });
const PL = [], plano = (a, fn, tr = { tipo: 'corte' }) => PL.push({ a, fn, tr });
const yH = 600, yP = 700;   // horizonte y pies
const cielo = (c, col, cerros = true) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = col; c.fillRect(0, 0, 1080, 770); c.restore(); };
// 1 · la escuela rural sin campana
plano(5.0, (c, t) => { const cam = camK([[5, 540, 380, 1.0], [7.7, 540, 320, 1.12]], t);
  cielo(c, C.azul); AQ.capa(c, cam, .5, c => { Fm(c, () => { c.beginPath(); c.moveTo(-600, 560); c.quadraticCurveTo(-100, 380, 300, 520); c.quadraticCurveTo(700, 400, 1700, 540); c.lineTo(1700, 900); c.lineTo(-600, 900); c.closePath(); }, C.verde, { sombra: false }); });
  AQ.capa(c, cam, 1, c => { T5.plano(c, 'rgba(0,0,0,0)', '#9fc27f', yH + 40, { cortes: [[-800, 200], [260, 820], [880, 2000]] }); escuela(c, 540, yH + 40, t); T5.estallido(c, 540, 280, 44, 9, C.mostaza, '?', clamp((t - 6) / .3), { tam: 40 }); }); }, { tipo: 'iris', cx: 540, cy: 400 });
// 2 · el horno al rojo
plano(F(2).t0, (c, t) => { const cam = camK([[F(2).t0, 540, 420, 1.12], [F(4).t0, 560, 400, 1.2]], t);
  AQ.capa(c, cam, 1, c => { T5.plano(c, C.mostaza, AQ.osc(C.mostaza, .18), yH, {}); T5.bumeran(c, 200, 200, 1.4, C.coral, -.3); T5.bumeran(c, 900, 160, 1.1, C.turquesa, .4); horno(c, 540, yH + 60, t, 1.2); T5.letrero(c, 'TALLER DE CAMPANAS', 540, 215, 34, '#fbf3e3'); }); }, { tipo: 'cortina', col: C.coral });
// 3 · don Teodoro cepilla el molde
plano(F(4).t0, (c, t) => { const cam = camK([[F(4).t0, 560, 420, 1.15], [14.4, 600, 410, 1.22]], t);
  AQ.capa(c, cam, 1, c => { T5.plano(c, C.turquesa, AQ.osc(C.turquesa, .2), yH, { lunares: true }); molde(c, 380, yP, 1.3); TEO(c, { x: 640, y: yP, sc: 1.25, face: -1, mood: 0, mira: .2, manoR: [70 + 10 * Math.sin(t * 6), 40 + 20 * Math.sin(t * 6)], sostiene: cepillo }, t); }); });
// 4 · el calendario: estreno el lunes
plano(14.4, (c, t) => { const cam = camK([[14.4, 540, 400, 1.2], [18.1, 520, 380, 1.28]], t);
  AQ.capa(c, cam, 1, c => { T5.plano(c, C.turquesa, AQ.osc(C.turquesa, .2), yH, { lunares: true }); TEO(c, { x: 300, y: yP, sc: 1.25, face: 1, mood: -1, mira: -.2, manoR: [90, -60] }, t); T5.llamada(c, 700, 330, 190, clamp((t - 14.6) / .35), c => calendario(c, 0, 0, 1.25, clamp((t - 15.6) / .8)), [430, 300]); }); }, { tipo: 'cortina', col: C.mostaza, dir: 'abajo' });
// 5 · la receta del abuelo (cuaderno con el dibujo de la campana, sin cifras)
plano(F(5).t0, (c, t) => { const cam = camK([[F(5).t0, 540, 410, 1.18], [F(7).t0, 560, 400, 1.26]], t);
  AQ.capa(c, cam, 1, c => { T5.plano(c, C.coral, AQ.osc(C.coral, .2), yH); TEO(c, { x: 360, y: yP, sc: 1.28, face: 1, mood: 1, mira: .4, manoR: [70, 30], manoL: [60, 40] }, t);
    T5.llamada(c, 720, 330, 200, clamp((t - F(5).t0 - .3) / .35), c => { c.fillStyle = '#fbf3e3'; c.fillRect(-200, -200, 400, 400); c.strokeStyle = 'rgba(80,60,40,.3)'; c.lineWidth = 2; for (let y = -150; y < 170; y += 26) { c.beginPath(); c.moveTo(-180, y); c.lineTo(180, y); c.stroke(); }
      c.fillStyle = T5.TINTA; c.font = "italic 700 38px Caveat"; c.textAlign = 'center'; c.fillText('Receta del abuelo', 0, -120); c.save(); c.globalAlpha = .9; campanaG(c, 0, 90, .95, 0, '#f0d9a8'); c.restore(); T5.chispa(c, 120, -40, 18, C.mostaza, t); }, [440, 330]); }); });
// 6 · Yesid trae los lingotes en la carretilla y los descarga (montones sin contar)
const WY6 = walker([[F(7).t0 + .1, F(7).t0 + 2.2, -180, 300]], -180);
plano(F(7).t0, (c, t) => { const cam = camK([[F(7).t0, 600, 420, 1.08], [30.4, 620, 420, 1.12]], t), w = WY6(t), car = Math.min(w.x + 120, 420);
  AQ.capa(c, cam, 1, c => { T5.plano(c, C.azul, AQ.osc(C.azul, .2), yH); mesa(c, 760, 560, 360);
    pila(c, 680, 556, t > F(7).t0 + 2.6 ? 12 : 4, C.cobre, 7); pila(c, 850, 556, t > F(7).t0 + 3.4 ? 8 : 2, C.estano, 9, 120);
    Fm(c, () => { c.beginPath(); c.moveTo(car - 90, yP - 80); c.lineTo(car + 50, yP - 80); c.lineTo(car + 30, yP - 30); c.lineTo(car - 80, yP - 30); c.closePath(); }, C.turquesa, { caja: [car - 90, yP - 80, 140, 50] }); Fm(c, E(c, car + 20, yP - 18, 20, 20), '#4a4f55', { lw: 2.6 });
    if (t < F(7).t0 + 2.6) pila(c, car - 20, yP - 82, 5, C.cobre, 11, 110);
    YES(c, { x: w.x, y: yP, sc: 1.2, face: 1, d: w.d, moving: w.moving, mood: 1, manoR: w.moving ? [60, 30] : [90, -40], manoL: w.moving ? [50, 34] : [70, -20], sostiene: !w.moving ? lingoteMano(t % 1.6 < .8 ? C.cobre : C.estano) : null }, t);
    TEO(c, { x: 930, y: yP, sc: 1.2, face: -1, mood: 0, mira: .3 }, t); }); });
// 7 · la pregunta: el molde vacío
plano(F(9).t0, (c, t) => { const cam = camK([[F(9).t0, 540, 420, 1.15], [36.2, 540, 400, 1.24]], t);
  AQ.capa(c, cam, 1, c => { T5.plano(c, C.mostaza, AQ.osc(C.mostaza, .18), yH); molde(c, 540, yP, 1.25); TEO(c, { x: 300, y: yP, sc: 1.2, face: 1, mood: -1, mira: .3, manoR: [30, -80 + 10 * Math.sin(t * 5)] }, t); YES(c, { x: 790, y: yP, sc: 1.18, face: -1, mood: 2, manoR: [60, -40], manoL: [50, -40] }, t);
    T5.estallido(c, 540, 260, 60, 10, C.coral, '?', clamp((t - F(9).t0 - 1) / .3), { tam: 54 }); }); }, { tipo: 'cortina', col: C.turquesa });
// 8 · opciones: Yesid sopla el fuelle
plano(F(10).t0, (c, t) => { const cam = camK([[F(10).t0, 560, 430, 1.15], [44.1, 600, 420, 1.2]], t), p = .5 + .5 * Math.sin(t * 5);
  AQ.capa(c, cam, 1, c => { T5.plano(c, C.coral, AQ.osc(C.coral, .2), yH); horno(c, 760, yP, t, 1); fuelle(c, 540, yP - 110, 1, p); YES(c, { x: 330, y: yP, sc: 1.2, face: 1, mood: 0, mira: .2, manoR: [100, -10 - 30 * p], manoL: [96, 20 + 20 * p] }, t); }); });
// 9 · PASO 1: don Teodoro pesa el cobre y frunce el ceño
plano(F(19).t0, (c, t) => { const cam = camK([[F(19).t0, 560, 420, 1.12], [57, 600, 410, 1.22]], t), ang = -.18 * smooth(clamp((t - 48) / 1.5)) + .03 * Math.sin(t * 2);
  AQ.capa(c, cam, 1, c => { T5.plano(c, C.azul, AQ.osc(C.azul, .2), yH, { lunares: true }); balanza(c, 600, yP, 1.15, ang); TEO(c, { x: 300, y: yP, sc: 1.25, face: 1, mood: t > F(23).t0 ? -1 : 0, mira: .2, manoR: [80, -10], manoL: [70, 0] }, t); }); }, { tipo: 'iris', cx: 600, cy: 420 });
// 10 · PASO 2: la mano echa estaño al crisol, una barra a la vez (llamada redonda)
plano(F(24).t0, (c, t) => { const cam = camK([[F(24).t0, 540, 420, 1.15], [63.2, 560, 420, 1.2]], t), ciclo = (t * 1.25) % 1;
  AQ.capa(c, cam, 1, c => { T5.plano(c, C.mostaza, AQ.osc(C.mostaza, .18), yH); crisol(c, 620, yP, 1.4, C.fuego, .8, t); TEO(c, { x: 330, y: yP, sc: 1.25, face: 1, mood: 0, mira: .3, manoR: [100 + 30 * Math.sin(ciclo * 6.28), -30 - 20 * Math.cos(ciclo * 6.28)], sostiene: ciclo < .55 ? lingoteMano(C.estano) : null }, t);
    T5.llamada(c, 860, 230, 120, clamp((t - F(24).t0 - .4) / .35), c => { crisol(c, 0, 70, .9, C.fuego, .8, t); if (ciclo > .55) lingote(c, 0, -60 + (ciclo - .55) * 200, .7, C.estano, .4); }, [640, 540]); }); });
// 11 · PASO 3: las pinzas bajan el crisol al horno
plano(F(27).t0, (c, t) => { const cam = camK([[F(27).t0, 560, 420, 1.12], [70.2, 600, 400, 1.22]], t), b = smooth(clamp((t - 64.6) / 2.4));
  AQ.capa(c, cam, 1, c => { T5.plano(c, C.coral, AQ.osc(C.coral, .2), yH); horno(c, 720, yP, t, 1.1); crisol(c, 480 + 220 * b, 520 + 140 * b, .9, C.fuego, .8, t); TEO(c, { x: 250 + 60 * b, y: yP, sc: 1.2, face: 1, mood: 0, mira: .2, manoR: [100, -40 + 60 * b], sostiene: pinzas }, t); T5.rayos(c, 720, 600, 420, C.brasa, .18 * b, t * .2); }); }, { tipo: 'cortina', col: C.mostaza });
// 12 · TURNO: 15 grupos de 4 + 1 se ordenan como un estampado; sobran 3 de estaño; la campana pesa 75 kg (arriba despejado)
plano(F(30).t0, (c, t) => { const cam = camK([[F(30).t0, 540, 400, 1.0], [80, 540, 400, 1.06]], t);
  AQ.capa(c, cam, 1, c => { T5.plano(c, '#efe3c8', '#e2d2b0', 900); T5.rayos(c, 540, 380, 900, C.mostaza, .12, t * .05);
    for (let gi = 0; gi < 15; gi++) { const p = clamp((t - F(31).t0 - gi * .14) / .35), col = gi % 5, fil = Math.floor(gi / 5), x = 150 + col * 190, y = 150 + fil * 150; if (p <= 0) continue; c.save(); c.translate(x, y); c.scale(backOut(p), backOut(p));
      c.save(); c.translate(3, 3); c.fillStyle = ['#f6d6c8', '#d7ecea', '#f6e7bf'][fil]; c.beginPath(); c.roundRect(-82, -60, 164, 120, 20); c.fill(); c.restore(); c.strokeStyle = T5.TINTA; c.lineWidth = 3; c.beginPath(); c.roundRect(-82, -60, 164, 120, 20); c.stroke();
      for (let k = 0; k < 4; k++) lingote(c, -44 + (k % 2) * 52, -24 + Math.floor(k / 2) * 26, .62, C.cobre); lingote(c, 4 + 36, 40, .5, C.estano); c.restore(); }
    for (let k = 0; k < 3; k++) { const p = clamp((t - F(32).t0 - 2.6 - k * .15) / .35); if (p > 0) lingote(c, 380 + k * 140, 640 - 20 * (1 - backOut(p)), .9, C.estano); }
    T5.llamada(c, 900, 610, 120, clamp((t - F(32).t0 - .2) / .35), c => { campanaG(c, 0, 50, .7); T5.letrero(c, '75 kg', 0, -60, 34, C.mostaza); });
    if (t > F(32).t0 + 3.2) T5.letrero(c, 'SOBRAN 3', 520, 720, 34, '#fbf3e3'); }); }, { tipo: 'iris', cx: 540, cy: 400 });
// 13 · Yesid no soporta el metal sobrante (primer plano: dedos que tamborilean, ojos que se van de lado)
plano(F(33).t0, (c, t) => { const cam = camK([[F(33).t0, 540, 390, 1.7], [85.6, 560, 380, 1.85]], t);
  AQ.capa(c, cam, 1, c => { T5.plano(c, C.azul, AQ.osc(C.azul, .2), yH, { lunares: true }); YES(c, { x: 540, y: yP, sc: 1.25, face: 1, mood: -1, mira: .15 * Math.sin(t * 3), manoR: [60, 10 + 6 * Math.sin(t * 22)], manoL: [50, 14] }, t); T5.chispa(c, 820, 200, 22, '#fff2c0', t * 3, .5 + .5 * Math.sin(t * 6)); }); }, { tipo: 'cortina', col: C.coral });
// 14 · don Teodoro aviva el fuego de espaldas; Yesid echa los 3 lingotes (cámara lenta con viñeta roja)
plano(F(34).t0, (c, t) => { const cam = camK([[F(34).t0, 560, 420, 1.12], [91.9, 600, 420, 1.2]], t), lanza = clamp((t - 88.4) / 1.8), lento = clamp(1 - Math.abs(t - 89.3) / 1);
  AQ.capa(c, cam, 1, c => { T5.plano(c, C.coral, AQ.osc(C.coral, .2), yH); horno(c, 300, yP, t, 1); fuelle(c, 470, yP - 100, .8, .5 + .5 * Math.sin(t * 5)); TEO(c, { x: 560, y: yP, sc: 1.15, face: -1, mood: 0, manoR: [96, -20 - 30 * (.5 + .5 * Math.sin(t * 5))], manoL: [92, 20] }, t);
    crisol(c, 780, yP - 4, 1.1, C.fuego, .8, t); YES(c, { x: 930, y: yP, sc: 1.15, face: -1, mood: t > 89 ? 3 : 0, mira: .2, manoR: [80 - 60 * lanza, -60 + 40 * lanza], sostiene: lanza < .5 ? lingoteMano(C.estano) : null }, t);
    for (let k = 0; k < 3; k++) { const q = clamp((lanza - .4 - k * .12) / .4); if (q > 0 && q < 1) lingote(c, lerp(880, 790, q), lerp(560, 600, q) - Math.sin(q * Math.PI) * 120, .7, C.estano, q * 4); } });
  T5.vinetaRoja(c, lento); });
// 15 · el metal se pone opaco
plano(F(36).t0, (c, t) => { const cam = camK([[F(36).t0, 540, 420, 1.35], [95.7, 540, 410, 1.5]], t), op = clamp((t - F(36).t0) / 2.2);
  AQ.capa(c, cam, 1, c => { T5.plano(c, C.mostaza, AQ.osc(C.mostaza, .18), yH); crisol(c, 540, yP - 20, 1.8, mixc(C.fuego, '#8a8f80', op), .8, t); for (let i = 0; i < 3; i++) T5.estallido(c, 420 + i * 120, 330 - i * 20, 20, 7, '#9aa3a8', '', clamp((t - F(36).t0 - .5 - i * .4) / .3)); }); }, { tipo: 'iris', cx: 540, cy: 380 });
// 16 · HUMOR: la campanita de prueba suena como olla de sancocho
const tGolpe = palabra('golpea', 97), tOlla = palabra('olla', 99);
plano(F(37).t0, (c, t) => { const cam = camK([[F(37).t0, 540, 420, 1.15], [102, 560, 420, 1.25]], t), gol = clamp((t - tGolpe + .15) / .3), vib = t > tGolpe ? Math.sin((t - tGolpe) * 40) * Math.exp(-(t - tGolpe) * 3) * .05 : 0;
  AQ.capa(c, cam, 1, c => { T5.plano(c, C.turquesa, AQ.osc(C.turquesa, .2), yH, { lunares: true }); mesa(c, 600, 560, 300); campanaG(c, 600, 540, .55, vib, '#a8a48e');
    TEO(c, { x: 330, y: yP, sc: 1.22, face: 1, mood: t > tOlla + .3 ? -1 : 0, mira: .1, manoR: [110 - 30 * gol, -70 + 60 * gol], sostiene: martillo }, t); YES(c, { x: 880, y: yP, sc: 1.15, face: -1, mood: t > tOlla + .2 ? -1 : 2, mira: t > tOlla + .3 ? .4 : 0 }, t);
    if (t > tGolpe) T5.estallido(c, 620, 300, 110, 12, C.mostaza, '¡CLONC!', clamp((t - tGolpe) / .25), { tam: 44, rot: .1 });
    if (t > tOlla) T5.llamada(c, 860, 220, 100, clamp((t - tOlla) / .35), c => olla(c, 0, 30, .9), [700, 330]); }); });
// 17 · toca conseguir más cobre: Yesid sale con el saco
const WY17 = walker([[103.0, 105.3, 700, 1250]], 700);
plano(F(38).t0, (c, t) => { const cam = camK([[F(38).t0, 560, 420, 1.12], [105.4, 640, 420, 1.12]], t), w = WY17(t);
  AQ.capa(c, cam, 1, c => { T5.plano(c, C.azul, AQ.osc(C.azul, .2), yH); TEO(c, { x: 450, y: yP, sc: 1.2, face: 1, mood: 0, mira: .2, manoR: t < 103 ? [90, 0] : [20, 40] }, t); YES(c, { x: w.x, y: yP, sc: 1.15, face: 1, d: w.d, moving: w.moving, mood: -1, manoR: [30, 40], sostiene: saco }, t); }); }, { tipo: 'cortina', col: C.mostaza });
// 18 · la respuesta: la campana buena sale del molde, dorada
plano(F(39).t0, (c, t) => { const cam = camK([[F(39).t0, 540, 400, 1.1], [116.6, 560, 380, 1.2]], t), sube = smooth(clamp((t - F(39).t0 - .3) / 2.5));
  AQ.capa(c, cam, 1, c => { T5.plano(c, C.mostaza, AQ.osc(C.mostaza, .18), yH); T5.rayos(c, 540, 380, 700, '#fff2c0', .25, t * .1);
    c.strokeStyle = T5.TINTA; c.lineWidth = 5; c.beginPath(); c.moveTo(540, -200); c.lineTo(540, 300 - 120 * sube); c.stroke(); campanaG(c, 540, 470 - 120 * sube, 1.05, .03 * Math.sin(t * 2)); molde(c, 540, yP + 10, 1.25 * (1 - sube * .0));
    for (let i = 0; i < 5; i++) T5.chispa(c, 380 + i * 80, 260 + (i % 2) * 90 - 120 * sube, 16, '#fff6d8', t * 2 + i, .5 + .5 * Math.sin(t * 4 + i));
    TEO(c, { x: 240, y: yP, sc: 1.18, face: 1, mood: 3, mira: -.3 }, t); YES(c, { x: 860, y: yP, sc: 1.12, face: -1, mood: 1, mira: -.3, manoR: [40, -110], manoL: [30, -110] }, t); }); }, { tipo: 'iris', cx: 540, cy: 400 });
// 19 · el lunes: la campana sube al campanario de la escuela
plano(F(43).t0, (c, t) => { const cam = camK([[F(43).t0, 540, 380, 1.1], [F(45).t0, 540, 360, 1.16]], t), sube = smooth(clamp((t - F(43).t0) / 4));
  cielo(c, C.azul); AQ.capa(c, cam, .5, c => Fm(c, () => { c.beginPath(); c.moveTo(-600, 560); c.quadraticCurveTo(-100, 380, 300, 520); c.quadraticCurveTo(700, 400, 1700, 540); c.lineTo(1700, 900); c.lineTo(-600, 900); c.closePath(); }, C.verde, { sombra: false }));
  AQ.capa(c, cam, 1, c => { T5.plano(c, 'rgba(0,0,0,0)', '#9fc27f', yH + 40); escuela(c, 540, yH + 40, t, { campana: sube > .05, sube: 160 * (1 - sube) }); TEO(c, { x: 250, y: yH + 120, sc: .8, face: 1, mood: 1, manoR: [60, -100] }, t); YES(c, { x: 840, y: yH + 120, sc: .78, face: -1, mood: 1, manoR: [60, -100] }, t); }); }, { tipo: 'cortina', col: C.coral, dir: 'abajo' });
// 20 · los niños llegan y la niña toca la campana
const WN = walker([[F(45).t0, F(45).t0 + 2.4, -200, 330]], -200), WN2 = walker([[F(45).t0 + .4, F(45).t0 + 2.6, 1300, 760]], 1300);
plano(F(45).t0, (c, t) => { const cam = camK([[F(45).t0, 540, 385, 1.08], [F(48).t0, 540, 365, 1.14]], t), toca = t > F(46).t0 + .5, sw = toca ? .28 * Math.sin((t - F(46).t0) * 4.2) : 0;
  cielo(c, '#a8cde6'); AQ.capa(c, cam, .5, c => Fm(c, () => { c.beginPath(); c.moveTo(-600, 560); c.quadraticCurveTo(-100, 380, 300, 520); c.quadraticCurveTo(700, 400, 1700, 540); c.lineTo(1700, 900); c.lineTo(-600, 900); c.closePath(); }, C.verde, { sombra: false }));
  AQ.capa(c, cam, 1, c => { T5.plano(c, 'rgba(0,0,0,0)', '#9fc27f', yH + 40); escuela(c, 540, yH + 40, t, { campana: true, sw });
    if (toca) { for (let k = 0; k < 3; k++) { const ph = ((t * 1.4 + k / 3) % 1); c.strokeStyle = `rgba(43,36,32,${.6 * (1 - ph)})`; c.lineWidth = 4; c.beginPath(); c.arc(540, 220, 70 + ph * 220, -2.6, -.5); c.stroke(); } c.strokeStyle = T5.TINTA; c.lineWidth = 3; c.beginPath(); c.moveTo(540, 250); c.lineTo(600 + sw * 80, yH + 40 - 70); c.stroke(); }
    const w = WN(t), w2 = WN2(t); NINA(c, { x: toca ? 600 : w.x, y: yH + 120, sc: .95, face: 1, d: w.d, moving: w.moving && !toca, mood: 1, manoR: toca ? [20, -100 + 30 * Math.sin((t - F(46).t0) * 4.2)] : null }, t); NINO(c, { x: w2.x, y: yH + 130, sc: .95, face: -1, d: w2.d, moving: w2.moving, mood: 1, manoR: !w2.moving ? [40, -120] : null }, t); }); });
// 21 · el truco y el cierre: los cuatro celebran; iris final sobre la campana
plano(F(48).t0, (c, t) => { const cam = camK([[F(48).t0, 540, 395, 1.12], [F(52).t0, 540, 385, 1.18], [153.3, 540, 330, 1.32]], t), sw = .2 * Math.sin(t * 4.2), irisOut = clamp((t - 150.6) / 2.4);
  cielo(c, '#a8cde6'); AQ.capa(c, cam, .5, c => Fm(c, () => { c.beginPath(); c.moveTo(-600, 560); c.quadraticCurveTo(-100, 380, 300, 520); c.quadraticCurveTo(700, 400, 1700, 540); c.lineTo(1700, 900); c.lineTo(-600, 900); c.closePath(); }, C.verde, { sombra: false }));
  AQ.capa(c, cam, 1, c => { T5.plano(c, 'rgba(0,0,0,0)', '#9fc27f', yH + 40); escuela(c, 540, yH + 40, t, { campana: true, sw }); T5.rayos(c, 540, 220, 500, '#fff2c0', .22, t * .15);
    TEO(c, { x: 260, y: yH + 120, sc: .9, face: 1, mood: 3, manoR: [60, -110 + 20 * Math.sin(t * 5)] }, t); YES(c, { x: 360, y: yH + 125, sc: .88, face: -1, mood: 1, manoR: [60, -110 + 20 * Math.sin(t * 5 + 1)] }, t);
    NINA(c, { x: 720, y: yH + 120, sc: .95, face: -1, mood: 1, manoR: [30, -110 * (.5 + .5 * Math.sin(t * 6))] }, t); NINO(c, { x: 840, y: yH + 130, sc: .95, face: -1, mood: 1, manoR: [40, -120] }, t); });
  if (irisOut > 0) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.beginPath(); c.rect(0, 0, 1080, 770); c.arc(540, 250, Math.max(0, 900 * (1 - inOut(irisOut))), 0, 6.3, true); c.fillStyle = T5.PAPEL; c.fill('evenodd'); c.restore(); } }, { tipo: 'cortina', col: C.turquesa });

/* =================== ARMADO =================== */
boot(VIDEO);
const { BG, Z } = buildStage('linear-gradient(180deg,#f3e8de 0%,#f6efe2 55%,#efe5d8 100%)');
const gc = PG.lienzo(Z);
const mc = AQ.pelicula();
CUSTOM.push(t0 => {
  const t = mtime(t0); mc.setTransform(1, 0, 0, 1, 0, 0); mc.fillStyle = T5.PAPEL; mc.fillRect(0, 0, 1080, 770);
  let k = 0; for (let i = 0; i < PL.length; i++) if (t >= PL[i].a) k = i;
  const Pn = PL[k], tr = Pn.tr || {}, u = (t - Pn.a) / .5, nueva = () => { mc.fillStyle = T5.PAPEL; mc.fillRect(0, 0, 1080, 770); Pn.fn(mc, t); };
  if (k > 0 && u < 1 && tr.tipo === 'iris') { PL[k - 1].fn(mc, t); T5.iris(mc, u, tr.cx, tr.cy, nueva); }
  else if (k > 0 && u < 1.2 && tr.tipo === 'cortina') { PL[k - 1].fn(mc, t); T5.cortina(mc, u / 1.2, tr.col, nueva, tr.dir || 'lado'); }
  else Pn.fn(mc, t);
  T5.acabado(mc);
});

/* =================== ARRIBA: pictogramas =================== */
const CO = '#c8643c', ES = '#6f8b9b', BR = '#c98a2c', TI = PG.TINTA;
const vis = (t, a, b, f = .3) => Math.min(clamp((t - a) / f), clamp((b - t) / f));
const tCol = (i, n, x0, x1) => x0 + (x1 - x0) * (n === 1 ? .5 : i / (n - 1));
const t60 = palabra('sesenta', F(7).t0), t18 = palabra('dieciocho', F(7).t0);
CUSTOM.push(t0 => {
  const t = mtime(t0), g = gc; g.clearRect(0, 0, 1080, 960); if (t < 5) return;
  PG.fondo(g, CO, 0, 120, 820, 135, t, { a: .55, claro: .7, v: 8, seed: 3, saltos: 2.2 });
  const hud = (i, a = 1) => { PG.meta(g, 'NOBSA · BOYACÁ · RETO 12 / 02', 40, 912, 1, { tam: 22, a: .8 * a }); PG.avance(g, 900, 918, 5, i, TI, a); };
  // A · la campana más pesada (5 → 7,6)
  let a = vis(t, 5.05, F(2).t0);
  if (a > 0) { g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(251,243,227,.85)'; g.beginPath(); g.arc(540, 470, 230, 0, 6.3); g.fill(); PG.campana(g, 540, 520, 2.3, BR, { rot: .05 * Math.sin(t * 3) });
    PG.titulo(g, 'LA CAMPANA', 540, 300, 96, TI, (t - 5.1) / .5); PG.titulo(g, '¿todo el metal?', 540, 820, 72, CO, (t - 5.5) / .5); g.restore(); hud(0, a); }
  // B · bronce = cobre + estaño (7,6 → 18,1)
  a = vis(t, F(2).t0, F(5).t0);
  if (a > 0) { g.save(); g.globalAlpha = a; PG.meta(g, 'TALLER DE CAMPANAS', 540, 210, (t - F(2).t0) / .8, { al: 'center', tam: 28 });
    PG.titulo(g, 'BRONCE', 540, 380, 150, TI, (t - F(2).t0 - .2) / .5);
    const m = smooth(clamp((t - F(4).t0 - 1) / 1.5)); g.fillStyle = 'rgba(251,243,227,.9)'; g.beginPath(); g.arc(540, 620, 150, 0, 6.3); g.fill();
    PG.lingote(g, 380 + 160 * m, 610, 2.6, CO, { a: 1 - m }); PG.lingote(g, 700 - 160 * m, 610, 2.6, ES, { a: 1 - m }); PG.campana(g, 540, 640, 1.45 * m, BR);
    PG.titulo(g, 'cobre', 300, 800, 64, CO, (t - F(3).t0) / .5); PG.titulo(g, '+', 540, 800, 64, TI, (t - F(3).t0 - .1) / .5); PG.titulo(g, 'estaño', 780, 800, 64, ES, (t - F(3).t0 - .2) / .5); g.restore(); hud(0, a); }
  // C · la receta 4 : 1 (18,1 → 24)
  a = vis(t, F(5).t0, F(7).t0);
  if (a > 0) { g.save(); g.globalAlpha = a; PG.titulo(g, 'RECETA', 540, 250, 92, TI, (t - F(5).t0) / .5);
    const tc = palabra('cobre', F(6).t0), te = palabra('estano', F(6).t0);
    for (let i = 0; i < 4; i++) { const p = clamp((t - tc + .3 - i * .12) / .3); if (p > 0) PG.lingote(g, 300, 640 - i * 70, 2.2 * backOut(p), CO); }
    const p1 = clamp((t - te + .2) / .3); if (p1 > 0) PG.lingote(g, 780, 640, 2.2 * backOut(p1), ES);
    PG.titulo(g, '4 kg', 300, 790, 86, CO, (t - tc) / .4); PG.titulo(g, '1 kg', 780, 790, 86, ES, (t - te) / .4); PG.titulo(g, ':', 540, 560, 160, TI, (t - te) / .4);
    PG.meta(g, 'COBRE', 300, 850, (t - tc) / .6, { al: 'center' }); PG.meta(g, 'ESTAÑO', 780, 850, (t - te) / .6, { al: 'center' }); g.restore(); hud(0, a); }
  // D · lo que hay: 60 kg de cobre (15 barras de 4 kg) y 18 kg de estaño (18 barras de 1 kg) (24 → 30,4)
  a = vis(t, F(7).t0, F(9).t0);
  if (a > 0) { g.save(); g.globalAlpha = a; PG.titulo(g, 'EN LA MESA', 540, 230, 80, TI, (t - F(7).t0) / .5);
    for (let i = 0; i < 15; i++) { const p = clamp((t - t60 + .2 - i * .05) / .25); if (p > 0) PG.lingote(g, 110 + (i % 5) * 86, 400 + Math.floor(i / 5) * 84, 1.35 * backOut(p), CO); }
    for (let i = 0; i < 18; i++) { const p = clamp((t - t18 + .2 - i * .04) / .25); if (p > 0) PG.lingote(g, 640 + (i % 6) * 64, 410 + Math.floor(i / 6) * 70, .78 * backOut(p), ES); }
    PG.golpe(g, 60, 280, 720, 110, CO, (t - t60) / .8, { suf: ' kg' }); PG.golpe(g, 18, 800, 720, 110, ES, (t - t18) / .8, { suf: ' kg' });
    PG.meta(g, '▬ = 4 kg', 280, 790, (t - t60) / .6, { al: 'center' }); PG.meta(g, '▬ = 1 kg', 800, 790, (t - t18) / .6, { al: 'center' });
    PG.meta(g, 'AL FUNDIR NO SE PIERDE METAL', 540, 860, (t - F(8).t0) / 1, { al: 'center', tam: 26 }); g.restore(); hud(0, a); }
  // E · los pasos: columnas de 1 estaño (1 kg) + 1 barra de cobre (4 kg); faltan 3 barras de cobre
  a = vis(t, F(19).t0, F(30).t0 - .1);
  if (a > 0) { g.save(); g.globalAlpha = a; const X = i => 72 + i * 55, p3 = smooth(clamp((t - F(29).t0) / 1.2));
    const tLl = palabra('dieciocho', F(21).t0), t72 = palabra('setenta', F(21).t0), tSolo = F(22).t0, tEnt = palabra('entre', F(26).t0), t15 = palabra('quince', F(26).t0), tSum = palabra('sesenta', F(29).t0), t75 = palabra('setenta', F(29).t0);
    for (let i = 0; i < 18; i++) {
      const sobra = i >= 15, off = sobra ? smooth(clamp((t - t15) / .8)) : 0, x = X(i), y0 = 640;
      PG.lingote(g, x, y0 + (sobra ? off * 70 : 0), .92, sobra && off > 0 ? mixc(ES, '#c8c3bb', off) : ES, { a: clamp((t - F(20).t0 - i * .04) / .25) });
      const pc = clamp((t - F(20).t0 - .8 - i * .06) / .3);
      if (!sobra) { if (pc > 0) PG.lingote(g, x, y0 - 62, .92, CO, { a: pc }); }
      else if (t > tSolo - .2 && off < .5) { g.save(); g.setLineDash([6, 6]); g.strokeStyle = C.rojo; g.lineWidth = 3; g.beginPath(); g.roundRect(x - 26, y0 - 78, 52, 30, 8); g.stroke(); g.restore(); }
    }
    if (t < F(24).t0) { PG.titulo(g, '18 × 4 = 72 kg', 540, 330, 100, CO, (t - tLl) / .5); PG.meta(g, 'COBRE QUE PIDE TODO EL ESTAÑO', 540, 385, (t - tLl) / .8, { al: 'center', tam: 26 });
      PG.titulo(g, 'solo hay 60 kg', 540, 770, 74, C.rojo, (t - tSolo) / .5); PG.titulo(g, 'el cobre se acaba primero', 540, 862, 50, TI, (t - F(23).t0) / .5, { ajusta: 980 }); }
    else if (t < F(27).t0) { PG.titulo(g, 'EL COBRE MANDA', 540, 290, 80, CO, (t - F(25).t0) / .5); PG.titulo(g, '60 ÷ 4 = 15 kg', 540, 420, 100, TI, (t - tEnt) / .5); PG.meta(g, 'DE ESTAÑO', 540, 470, (t - t15) / .6, { al: 'center', tam: 28 });
      PG.titulo(g, '15 parejas', 420, 800, 62, CO, (t - t15 - .3) / .5); PG.titulo(g, 'sobran 3', X(16), 800, 54, ES, (t - t15 - .5) / .5); }
    else { PG.titulo(g, 'TODO LO QUE ENTRA', 540, 290, 70, TI, (t - F(28).t0) / .5); PG.titulo(g, '60 + 15 = 75 kg', 540, 420, 100, BR, (t - tSum) / .5); if (t > t75 - .3) { PG.campana(g, 540, 830, 1.05 * backOut(clamp((t - t75 + .3) / .4)), BR); } }
    g.restore(); hud(t < F(24).t0 ? 1 : t < F(27).t0 ? 2 : 3, a); }
  // F · el giro: 60 + 18 = 78 kg rompe la receta (60 : 18 ≈ 3,3 : 1)
  a = vis(t, F(33).t0, F(39).t0 - .1);
  if (a > 0) { g.save(); g.globalAlpha = a; const tEcha = F(34).t0, t78 = F(35).t0, tRompe = F(36).t0;
    PG.titulo(g, 'SOBRAN 3 kg', 540, 280, 90, ES, (t - F(33).t0 - .3) / .5); for (let k = 0; k < 3; k++) { const d = smooth(clamp((t - tEcha - 2 - k * .2) / .6)); PG.lingote(g, 400 + k * 140 + d * (140 - k * 140), 450 + d * 60, 1.8, ES, { a: t > F(36).t0 ? 1 - clamp((t - F(36).t0) / .3) : 1 }); }
    if (t > t78 - .2) PG.titulo(g, '60 + 18 = 78 kg', 540, 640, 92, C.rojo, (t - t78 + .2) / .5);
    if (t > tRompe) { g.fillStyle = 'rgba(251,243,227,.92)'; g.beginPath(); g.roundRect(60, 690, 960, 215, 26); g.fill(); PG.titulo(g, '60 : 18 ≈ 3,3 : 1', 540, 780, 78, C.rojo, (t - tRompe) / .5); PG.titulo(g, '≠ 4 : 1', 540, 885, 88, TI, (t - tRompe - .6) / .5); }
    g.restore(); hud(3, a); }
  // G · el truco (130,6 → 138,9)
  a = vis(t, F(48).t0, F(52).t0 - .2);
  if (a > 0) { g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(251,243,227,.94)'; g.beginPath(); g.roundRect(60, 600, 960, 300, 30); g.fill();
    PG.meta(g, 'EL TRUCO', 540, 650, (t - F(48).t0) / .5, { al: 'center', tam: 28 }); PG.titulo(g, '60 ÷ 4 = 15  ·  18 ÷ 1 = 18', 540, 740, 66, TI, (t - F(49).t0) / .5, { ajusta: 940 });
    PG.titulo(g, 'manda el menor: 15 × 5 = 75 kg', 540, 850, 58, BR, (t - F(50).t0) / .5, { ajusta: 940 }); g.restore(); }
  if (t > F(39).t0 && t < F(52).t0) hud(4);
});
/* opciones en fichas de 2 × 2 con la cifra grande */
function fichas(y, w, hh, tam, a, b, cfg = {}) {
  return [['A', '90 kg'], ['B', '78 kg'], ['C', '75 kg'], ['D', '72 kg']].map(([l, v], i) => {
    const d = h('div', { class: 'abs', style: `left:${60 + (i % 2) * (w + 40)}px;top:${y + Math.floor(i / 2) * (hh + 30)}px;width:${w}px;height:${hh}px;z-index:14` }, Z);
    const e = h('div', { class: 'strip frs', style: `position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center;gap:.4em;font:${tam}px/1 'Poppins Black';border:4px solid #2a2320;border-radius:24px;background:#fbf3e3;color:#2a2320` }, d,
      `<span style="font:600 .42em IBM Plex Mono;opacity:.75">${l}</span><span>${v}</span>`);
    pc(d, cfg.tIn ? cfg.tIn[i] : a, b, { extra: t => { if (!cfg.desc) return ''; const tj = cfg.desc[l], k = clamp((t - tj) / .3);
      if (l === cfg.ok) { e.style.background = k > 0 ? '#E3B23C' : '#fbf3e3'; return ` scale(${1 + .05 * k})`; }
      e.style.background = k > .5 ? '#f3c6bd' : '#fbf3e3'; const f = clamp((t - tj - 2.6) / .5); e.style.opacity = 1 - .5 * f; return ` scale(${1 - .08 * f})`; } });
  });
}
pc(strip(Z, '¿Cuántos kg pesa la campana más pesada?', 540, 150, 40, 'teal'), F(9).t0, tP0 - .1);
fichas(300, 460, 190, 110, 0, tP0 - .1, { tIn: [F(10).t0, F(12).t0, F(14).t0, F(16).t0] });
const tResp = F(39).t0, tDesc = { A: F(41).t0, B: F(43).t0, C: tResp, D: F(45).t0 };
fichas(150, 460, 150, 92, tResp - .1, F(48).t0 - .2, { tIn: [0, 1, 2, 3].map(i => tResp - .1 + i * .08), desc: tDesc, ok: 'C' });
razones(Z, [['A · 90 kg pide 72 kg de cobre: solo hay 60', F(42).t0, F(43).t0 - .15], ['B · 78 kg rompe la receta: 60 : 18 ≠ 4 : 1', F(44).t0, F(45).t0 - .15], ['D · el estaño es 1/5 de la campana, no 1/4', F(46).t0, F(48).t0 - .2]], 690, 46);
chip(Z, 'PASO 1 · cobre que pide el estaño', F(19).t0, F(24).t0 - .15, '#c8643c', '#fbf3e3', 60, 150, 34);
chip(Z, 'PASO 2 · el cobre manda', F(24).t0, F(27).t0 - .15, '#c8643c', '#fbf3e3', 60, 150, 34);
chip(Z, 'PASO 3 · suma lo que entra', F(27).t0, F(30).t0 - .2, '#c98a2c', '#fbf3e3', 60, 150, 34);
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);
(window.ESPERAR = window.ESPERAR || []).push(Promise.all([document.fonts.load("40px 'Poppins Black'"), document.fonts.load("40px 'Alfa Slab One'"), document.fonts.load("500 24px 'IBM Plex Mono'"), document.fonts.load('700 40px Caveat')]));

finish({
  EN, tOut: F(52).t0,
  tema: 'Fracciones, decimales y razones',
  portada: { bg0: '#f3e2d6', bg1: '#f6efe2', tema1: 'Fracciones, decimales', tema2: 'y razones', historieta: 'La campana del lunes',
    gancho1: '¿Por qué sobra', gancho2: 'metal?', pregunta: 'RETO 12 · PREGUNTA 02', viva: { dir: 'caja', sello: '¡CLONC!' } },
});
