/* =====================================================================
   Reto 12 · Video 08 · «¿Coseno, seno… o lo que falta?» (Londres, mañana gris sobre el Támesis)
   Abajo: formato Serigrafía de viaje (motor/formatos/silkscreen-poster/seri.js) — cada plano es un cartel en tintas planas
   Arriba: formato Tablero de ingeniería (motor/formatos/briefing-board/tablero.js) — grafito, azul para medidas, rojo para decidir
   Guion de rodaje: rodaje.md
   ===================================================================== */
const VIDEO = { dur: 155.9, css: { '--ink': '#1F2D3A', '--inkrgb': '31,45,58', '--shadow': '31,45,58', '--cream': '#F2EADB', '--data': '#D93A2B', '--hi': '#E2B33C' } };
const EN = ['Cosine, sine… or what\'s missing?', 'The typical mistake is believing that the cosine already gives the gap.', 'London, a grey morning over the Thames.', 'A tall-masted sailboat asks to pass.',
  'Abigail, the operator, runs the bascule bridge:', '2 equal leaves of 30 meters.', 'Closed, the leaves lie horizontal and their tips touch in the middle of the river.', 'To open, each leaf turns on its fixed end and rises by an angle θ.',
  'Kwame, the apprentice, must write on the board the gap between the 2 tips.', 'Which expression gives that gap, in meters?', 'A:', '60 times cosine of θ.', 'B:', '60 times sine of θ.', 'C:', '60 minus 60 times sine of θ.', 'D:', '60 minus 60 times cosine of θ.',
  'Pause and try it.', 'Step 1:', 'each raised leaf forms a right triangle.', 'The leaf, 30 meters long, is the hypotenuse.', 'What it still covers over the river is the leg next to the angle:', '30 times cosine of θ.',
  'Step 2:', 'the 2 leaves cover 60 times cosine of θ.', 'Step 3:', 'between the fixed ends there are 60 meters.', 'The gap is what is not covered:', '60 minus 60 times cosine of θ.', 'On the bridge:',
  'for example, with θ of 60 degrees, each leaf covers 15 meters and there is a 30-meter passage.', 'Closed, with θ zero, the expression gives zero:', 'the tips touch.', 'But Kwame writes 60 times cosine of θ.',
  'The leaves are only at 20 degrees, and his formula shows a 56-meter passage.', 'He signals the sailboat to move ahead.', 'In reality there are less than 4.', 'The captain brakes hard and honks 3 times.', 'Abigail takes the microphone:',
  '"That formula gives what the leaves cover, not the gap."', 'The answer is D.', 'A fails:', 'it is what is covered, not what is open; with the bridge closed it would give a 60-meter gap.', 'B fails:',
  'the sine measures how much the tip rises, not how far it moves from the other.', 'And C swaps the cosine for the sine:', 'closed, it would also give 60.', 'What topic do you want solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
const F = i => SENTS[i];
const tP0 = F(18).t0, tP1 = F(18).t1 + .3;
const mtime = congelar(tP0, tP1);
// verificado en Python: 60 − 60·cos 60° = 30 (cada hoja cubre 15); 60·cos 20° = 56,38; 60 − 56,38 = 3,62 < 4; cerrado: A y C dan 60
const tTurno = F(31).t0 - .1, tTurno1 = F(31).t1 + .3;

/* =================== tintas del cartel (mañana gris) y reparto =================== */
const K = { c1: '#E6E8E4', c2: '#BCC7CC', lejos: '#93A1AA', medio: '#536879', cerca: '#1F2D3A', rojo: '#D93A2B', ocre: '#E2B33C', rio: '#7E96A4', piedra: '#CDBFA9', piedraS: '#A89A84', papel: '#F2EADB' };
const ABIGAIL = { piel: '#7A4A33', pielS: '#5F3727', pelo: '#1E1A1C', peloL: '#3A2E2C', peinado: 'trenzas', moño: true, ropa: '#2A4157', ropaS: '#1F3245', manga: '#2A4157', pantalon: '#1F2D3A', zapatos: '#141C24', corbata: K.rojo, rasgo: '#1B1416' };
const KWAME = { piel: '#6B4030', pielS: '#523022', pelo: '#16131A', peinado: 'rapado', ropa: '#F4EFE4', ropaS: '#D8CCB6', chaleco: K.ocre, manga: '#F4EFE4', pantalon: '#3A4B5C', zapatos: '#1F2D3A', rasgo: '#140F12' };
const CAPITAN = { piel: '#E8C0A2', pielS: '#CFA085', pelo: '#ECE8E1', peinado: 'gorra', gorra: '#1F2D3A', gorraS: '#141E28', barba: '#ECE8E1', bigote: true, ropa: K.rojo, ropaS: '#B02A20', manga: K.rojo, pantalon: '#1F2D3A', panza: true };
const S = SP, T8 = (p, c, o) => S.tinta(p, c, o);

/* =================== piezas del cartel =================== */
function cielo(y1 = 560) { S.franjas(-900, 3000, -700, y1, K.c1, K.c2, 6); }
function ciudad(x0 = 0) { const P = []; for (let k = -6; k < 16; k++) { const x = x0 + k * 110, h = 60 + hash(k * 3.7) * 120; P.push(S.rect(x, 560 - h, 96, h)); }
  P.push(S.poli([[x0 + 640, 560], [x0 + 700, 230], [x0 + 760, 560]])); { const d = new Path2D(); d.arc(x0 - 260, 470, 70, Math.PI, 0); P.push(d); P.push(S.rect(x0 - 340, 470, 160, 90)); P.push(S.rect(x0 - 268, 370, 16, 40)); }
  T8(S.union(P), K.lejos); }
function rio(t, y0 = 560) { T8(S.rect(-900, y0, 3000, 900), K.rio); const B = []; for (let k = 0; k < 16; k++) { const x = ((k * 173 + t * 22) % 2200) - 600, y = y0 + 20 + (k * 47 % 9) * 22, w = 50 + (k * 31 % 5) * 30; B.push(S.rect(x, y, w, 5)); } T8(S.union(B), K.papel, { brillo: 0 }); }
/* el puente levadizo: torres de piedra, pasarela alta, cadenas y dos hojas que giran sobre su extremo fijo (pivotes en 265 y 815) */
const PIV = [265, 815], LH = 275, DY = 470;
function hojas(th) { const P = [], c = Math.cos(th), sn = Math.sin(th), tk = 24; for (const [i, sx] of [[0, 1], [1, -1]]) { const ax = PIV[i], ay = DY, bx = ax + sx * c * LH, by = ay - sn * LH, nx = sx * sn * tk, ny = c * tk;
    P.push(S.poli([[ax, ay], [bx, by], [bx + nx, by + ny], [ax + nx, ay + ny]])); } return P; }
function puente(t, th, o = {}) {
  // cubiertas exteriores y cadenas
  T8(S.union([S.rect(-900, DY, 1035, 24), S.rect(945, DY, 1500, 24)]), K.cerca);
  const cad = (x0, y0, x1, y1, hund) => { const P = [], Q = []; for (let k = 0; k <= 20; k++) { const u = k / 20, x = lerp(x0, x1, u), y = lerp(y0, y1, u) + Math.sin(u * Math.PI) * hund; P.push([x, y - 5]); Q.unshift([x, y + 5]); } return S.poli(P.concat(Q)); };
  T8(S.union([cad(135, 140, -500, 470, 60), cad(945, 140, 1580, 470, 60)]), K.cerca);
  for (let k = 0; k < 6; k++) { const x = 100 - k * 90; T8(S.rect(x - 3, 170 + k * 52, 6, DY - (170 + k * 52)), K.medio, { brillo: 0 }); const x2 = 980 + k * 90; T8(S.rect(x2 - 3, 170 + k * 52, 6, DY - (170 + k * 52)), K.medio, { brillo: 0 }); }
  // pasarela alta
  T8(S.rect(260, 118, 560, 34), K.medio); const H = []; for (let k = 0; k < 10; k++) H.push(S.rect(276 + k * 55, 126, 30, 18)); T8(S.union(H), K.c2, { brillo: 0 });
  // torres
  for (const cx of [200, 880]) { T8(S.rect(cx - 65, 70, 130, 500), K.piedra); T8(S.rect(cx + 18, 70, 47, 500), K.piedraS, { brillo: 0 }); T8(S.poli([[cx - 75, 72], [cx, -40], [cx + 75, 72]]), K.medio);
    T8(S.union([S.poli([[cx - 75, 72], [cx - 64, 20], [cx - 53, 72]]), S.poli([[cx + 53, 72], [cx + 64, 20], [cx + 75, 72]])]), K.medio); const V = []; for (let j = 0; j < 4; j++) { V.push(S.rect(cx - 30, 120 + j * 95, 14, 46)); V.push(S.rect(cx + 2, 120 + j * 95, 14, 46)); } T8(S.union(V), K.cerca, { brillo: 0 });
    T8(S.rect(cx - 80, 540, 160, 60), K.piedraS); }
  // hojas
  T8(S.union(hojas(th)), K.cerca);
  if (o.bus) o.bus(); }
function bus(x, s = 1, th = 0) { const P = (dx, dy) => [x + dx * s, DY - 4 + dy * s]; T8(S.poli([P(-60, 0), P(60, 0), P(60, -80), P(-60, -80)]), K.rojo); const V = []; for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) V.push(S.poli([P(-52 + i * 28, -70 + j * 36), P(-30 + i * 28, -70 + j * 36), P(-30 + i * 28, -52 + j * 36), P(-52 + i * 28, -52 + j * 36)]));
  T8(S.union(V), K.c1, { brillo: 0 }); T8(S.union([S.circ(...P(-34, 0), 11 * s), S.circ(...P(34, 0), 11 * s)]), K.cerca); }
function velero(x, y, s = 1, t = 0, o = {}) { const cab = o.cabeceo || 0, P = (dx, dy) => { const c = Math.cos(cab), sn = Math.sin(cab); return [x + (dx * c - dy * sn) * s, y + (dx * sn + dy * c) * s + Math.sin(t * 1.6) * 3]; };
  T8(S.poli([P(-150, -20), P(170, -20), P(120, 30), P(-120, 30)]), K.cerca); T8(S.poli([P(-150, -20), P(170, -20), P(166, -12), P(-148, -12)]), K.rojo, { brillo: 0 });
  T8(S.poli([P(-6, -20), P(6, -20), P(4, -430), P(-4, -430)]), K.cerca); T8(S.poli([P(-2, -410), P(-2, -40), P(-130, -40)]), K.papel); T8(S.poli([P(8, -390), P(8, -40), P(120, -40)]), K.papel);
  T8(S.poli([P(-2, -200), P(-2, -170), P(-92, -170), P(-80, -200)]), K.rojo, { brillo: 0 }); T8(S.poli([P(4, -430), P(40, -420), P(4, -410)]), K.rojo);
  if (o.capitan !== false) S.persona(...P(60, -20), .28 * s, CAPITAN, { t, dir: -1, ges: o.ges || 'neutra', bR: o.bR, bL: o.bL }); }
function gaviota(x, y, s = 1, t = 0) { const a = Math.sin(t * 9 + x) * 14; T8(S.poli([[x - 30 * s, y - a * s], [x, y + 6 * s], [x + 30 * s, y - a * s], [x + 28 * s, y - a * s + 6 * s], [x, y + 14 * s], [x - 28 * s, y - a * s + 6 * s]]), K.cerca, { brillo: 0 }); }
function cabina(t, o = {}) { T8(S.rect(-900, -700, 3000, 1600), K.c2); T8(S.rect(-900, 520, 3000, 700), K.medio);
  // ventana con el puente al fondo
  T8(S.rect(560, 60, 460, 300), K.c1); T8(S.union([S.rect(600, 250, 40, 110), S.rect(940, 250, 40, 110), S.rect(560, 290, 460, 8)]), K.lejos, { brillo: 0 }); const th = o.th || 0, c = Math.cos(th), s = Math.sin(th);
  T8(S.union([S.poli([[640, 290], [640 + 145 * c, 290 - 145 * s], [640 + 145 * c, 298 - 145 * s], [640, 298]]), S.poli([[940, 290], [940 - 145 * c, 290 - 145 * s], [940 - 145 * c, 298 - 145 * s], [940, 298]])]), K.lejos, { brillo: 0 });
  T8(S.union([S.rect(550, 50, 480, 12), S.rect(550, 358, 480, 12), S.rect(550, 50, 12, 320), S.rect(1018, 50, 12, 320), S.rect(784, 50, 12, 320)]), K.cerca);
  // pizarrita de Kwame (de canto: no se lee) y lámpara
  T8(S.rect(60, 90, 300, 200), K.papel); T8(S.union([S.rect(52, 82, 316, 10), S.rect(52, 288, 316, 10), S.rect(52, 82, 10, 216), S.rect(358, 82, 10, 216)]), K.lejos);
  if (o.garabato) T8(S.union([S.rect(100, 150, 150 * o.garabato, 10), S.rect(100, 190, 90 * o.garabato, 10)]), K.medio, { brillo: 0 });
  T8(S.poli([[300, -40], [330, -40], [360, 20], [270, 20]]), K.ocre); }
function consola(t, o = {}) { T8(S.poli([[-200, 520], [1300, 520], [1300, 900], [-200, 900]]), K.cerca); T8(S.poli([[-200, 500], [1300, 500], [1300, 528], [-200, 528]]), K.medio);
  const P = []; for (let k = 0; k < 3; k++) { const x = 600 + k * 120, a = (o.palanca || 0) * (k === 1 ? 1 : 0); P.push(S.poli([[x - 4, 505], [x + 4, 505], [x + 4 + Math.sin(a) * 80, 505 - Math.cos(a) * 80], [x - 4 + Math.sin(a) * 80, 505 - Math.cos(a) * 80]])); } T8(S.union(P), K.lejos);
  const Kn = []; for (let k = 0; k < 3; k++) { const a = (o.palanca || 0) * (k === 1 ? 1 : 0); Kn.push(S.circ(600 + k * 120 + Math.sin(a) * 80, 505 - Math.cos(a) * 80, 16)); } T8(S.union(Kn), K.rojo); }
function taza(x, y, s = 1) { T8(S.poli([[x - 22 * s, y - 30 * s], [x + 22 * s, y - 30 * s], [x + 18 * s, y + 20 * s], [x - 18 * s, y + 20 * s]]), K.rojo); T8(S.poli([[x + 20 * s, y - 18 * s], [x + 36 * s, y - 14 * s], [x + 34 * s, y + 4 * s], [x + 18 * s, y + 6 * s], [x + 20 * s, y - 4 * s], [x + 26 * s, y - 6 * s], [x + 26 * s, y - 12 * s], [x + 20 * s, y - 12 * s]]), K.rojo); }
function bandaInfo(txt, sub, o = {}) { S.g.save(); S.g.setTransform(1, 0, 0, 1, 0, 0); const y = o.y ?? 640, h = 130; S.g.restore(); S.pon(); const c = S.cam, X = c.x - 540 / c.s, Y = c.y + (y - 385) / c.s, Wd = 1080 / c.s;
  T8(S.rect(X - 10, Y, Wd + 20, h / c.s + 400), K.cerca); S.texto(txt, c.x, Y + 52 / c.s, 66 / c.s, K.papel, { track: 6 / c.s }); if (sub) S.texto(sub, c.x, Y + 104 / c.s, 28 / c.s, K.ocre, { fuente: 'Outfit', peso: 600, track: 8 / c.s }); }
function engranes(t, cx, cy) { const G = (x, y, r, n, a) => { const P = []; for (let k = 0; k < n * 2; k++) { const q = a + k / (n * 2) * Math.PI * 2, rr = k % 2 ? r : r * .86; P.push([x + Math.cos(q) * rr, y + Math.sin(q) * rr]); P.push([x + Math.cos(q + Math.PI / n * .9) * rr, y + Math.sin(q + Math.PI / n * .9) * rr]); } const p = S.poli(P); p.addPath(S.circ(x, y, r * .25)); return p; };
  T8(G(cx, cy, 170, 20, t * .4), K.medio, { regla: 'evenodd' }); T8(G(cx + 270, cy - 40, 110, 13, -t * .62), K.lejos, { regla: 'evenodd' }); T8(G(cx - 200, cy + 150, 80, 10, -t * .85), K.cerca, { regla: 'evenodd' }); }

/* =================== PLANOS =================== */
const PL = [], plano = (a, fn) => PL.push({ a, fn }), tw = (t, a, d = .5) => clamp((t - a) / d);
const C = (t, Kk) => ({ x: keys(Kk.map(k => [k[0], k[1]]), t), y: keys(Kk.map(k => [k[0], k[2]]), t), s: keys(Kk.map(k => [k[0], k[3]]), t) });
let g0 = null, kPl = 0; const usar = (t, Kk) => S.usar(g0, C(t, Kk), t, kPl + 1);
const sube = (t, a, b, th0, th1) => lerp(th0, th1, smooth(clamp((t - a) / (b - a))));
const R35 = 35 * Math.PI / 180, R60 = Math.PI / 3, R20 = Math.PI / 9;
// 1 · Kwame con el marcador en la mano, dudando
plano(5, t => { usar(t, [[5, 300, 300, 1.6], [F(2).t0, 300, 290, 1.75]]); cabina(t); S.persona(300, 720, 1, KWAME, { t, dir: 1, ges: 'duda', bR: [2.0, 2.7], mira: [1, -.5] }); });
// 2 · LONDRES: el cartel del puente cerrado, el nombre impreso en el cielo
plano(F(2).t0, t => { usar(t, [[F(2).t0, 540, 300, .86], [F(3).t0, 540, 320, .92]]); cielo(); ciudad(); rio(t); puente(t, 0); S.texto('LONDRES', 540, 18, 130, K.cerca, { track: 16 }); bandaInfo('TÁMESIS', 'MAÑANA GRIS · PUENTE LEVADIZO'); });
// 3 · un velero de mástil alto pide paso
plano(F(3).t0, t => { usar(t, [[F(3).t0, 640, 330, 1], [F(4).t0, 600, 320, 1.06]]); cielo(); ciudad(-300); rio(t); const x = lerp(1120, 960, tw(t, F(3).t0, 2.6)); velero(x, 610, 1, t, { bR: [2.6, 2.9] }); gaviota(300, 160, 1, t); gaviota(420, 120, .7, t + 1); });
// 4 · Abigail en la cabina: la palanca del puente
plano(F(4).t0, t => { usar(t, [[F(4).t0, 560, 330, 1.15], [F(5).t0, 600, 330, 1.22]]); cabina(t); consola(t, { palanca: t > F(4).t0 + 2 ? -.5 * tw(t, F(4).t0 + 2, .4) : 0 }); S.persona(380, 760, 1, ABIGAIL, { t, dir: 1, ges: 'neutra', bR: [1.3, 1.6], mira: [1, 0] }); });
// 5 · dos hojas iguales: la cámara recorre una hoja; luego las puntas se tocan y pasa un bus rojo
plano(F(5).t0, t => { if (t < F(6).t0) { usar(t, [[F(5).t0, 300, 420, 1.6], [F(6).t0, 700, 420, 1.6]]); cielo(); ciudad(); rio(t); puente(t, 0); }
  else { usar(t, [[F(6).t0, 540, 400, 1.3], [F(7).t0, 540, 420, 1.45]]); cielo(); ciudad(); rio(t); puente(t, 0, { bus: () => bus(lerp(-100, 1200, (t - F(6).t0) / 4.7), 1) }); } });
// 6 · para abrir: cada hoja gira sobre su extremo fijo; el bus espera en la barrera; las gaviotas se van
plano(F(7).t0, t => { usar(t, [[F(7).t0, 540, 330, .95], [F(8).t0, 540, 320, 1.0]]); cielo(); ciudad(); rio(t); const th = sube(t, F(7).t0 + .3, F(7).t1, 0, R35); puente(t, th, { bus: () => bus(60, 1) }); for (let k = 0; k < 3; k++) gaviota(480 + k * 60 + (t - F(7).t0) * 40, 400 - (t - F(7).t0) * 50 - k * 20, .8, t + k); });
// 7 · Kwame frente a la pizarrita; Abigail le señala
plano(F(8).t0, t => { usar(t, [[F(8).t0, 420, 330, 1.05], [F(9).t0, 400, 320, 1.15]]); cabina(t, { th: R35 }); S.persona(240, 760, 1, KWAME, { t, dir: 1, ges: 'preocupa', bR: [2.2, 2.6], mira: [-1, -.4] }); S.persona(640, 760, 1, ABIGAIL, { t, dir: -1, ges: 'neutra', bR: [1.5, 1.5], mira: [1, 0] });
  if (t > F(8).t0 + 3) { const u = ((t - F(8).t0 - 3) * .8) % 1; T8(S.elip(330, 380 + u * 60, 7, 11), '#8FC6E6', { brillo: 0 }); } });
// 8 · el capitán espera con los binoculares
plano(F(9).t0, t => { usar(t, [[F(9).t0, 540, 330, 1.7], [F(14).t0 - 1, 560, 320, 1.85]]); cielo(); rio(t, 640); const m = S.persona(540, 760, 1, CAPITAN, { t, dir: -1, ges: 'serio', bR: [2.6, 3.0], bL: [2.4, 3.1] }); T8(S.union([S.rect(m.R[0] - 30, m.R[1] - 10, 26, 34), S.rect(m.L[0] + 4, m.L[1] - 10, 26, 34)]), K.cerca); });
// 9 · Abigail toma té en su taza roja y mira de reojo a Kwame
plano(F(14).t0 - 1, t => { usar(t, [[F(14).t0 - 1, 480, 330, 1.05], [tP0, 520, 330, 1.12]]); cabina(t, { th: R35 }); const m = S.persona(640, 760, 1, ABIGAIL, { t, dir: -1, ges: 'desconfia', bR: [2.1, 2.9], mira: [1, 0] }); taza(m.R[0], m.R[1] - 14, 1); S.persona(240, 760, 1, KWAME, { t, dir: 1, ges: 'duda', bR: [2.3, 2.9] }); });
// 10 · PASO 1: la maquinaria del pivote gira (engranes y contrapeso)
plano(F(19).t0, t => { usar(t, [[F(19).t0, 540, 380, 1.05], [F(22).t0, 560, 360, 1.18]]); T8(S.rect(-600, -500, 2400, 1700), K.piedraS); T8(S.rect(-600, 600, 2400, 600), K.cerca); engranes(t, 470, 380); T8(S.rect(770, 160, 120, 300), K.medio); });
// 11 · contrapicado bajo una hoja levantada, contra el cielo escalonado
plano(F(22).t0, t => { usar(t, [[F(22).t0, 400, 280, 1.4], [F(24).t0, 460, 260, 1.5]]); cielo(700); ciudad(); rio(t, 600); puente(t, R35); gaviota(420, 120, 1, t); gaviota(520, 80, .7, t + 2); });
// 12 · PASO 2: las dos hojas arriba, el velero chiquito al fondo
plano(F(24).t0, t => { usar(t, [[F(24).t0, 540, 320, .9], [F(26).t0, 540, 330, .96]]); cielo(); ciudad(); rio(t); puente(t, R35); velero(1180, 600, .45, t); });
// 13 · PASO 3: travelling por el río de torre a torre; luego Kwame se rasca la cabeza
plano(F(26).t0, t => { if (t < F(28).t0) { usar(t, [[F(26).t0, 200, 380, 1.4], [F(28).t0, 880, 380, 1.4]]); cielo(); ciudad(); rio(t); puente(t, R35); }
  else { usar(t, [[F(28).t0, 420, 330, 1.1], [tTurno, 440, 320, 1.16]]); cabina(t, { th: R35 }); S.persona(260, 760, 1, KWAME, { t, dir: 1, ges: 'duda', bR: [2.5, 3.0], mira: [1, -1] }); S.persona(660, 760, 1, ABIGAIL, { t, dir: -1, ges: 'neutra', bL: [.3, .2] }); } });
// 14 · TURNO (arriba despejado): el cartel con el puente a 60°: 15 m cubiertos, 30 m de paso, 15 m cubiertos
plano(tTurno, t => { usar(t, [[tTurno, 540, 330, .92], [tTurno1, 540, 340, .98]]); cielo(); ciudad(); rio(t); const th = sube(t, tTurno + .2, tTurno + 1.6, R35, R60); puente(t, th);
  if (t > palabra('cubre', F(31).t0) - .2) { const M = [[265, 265 + LH * .5, '15 m'], [265 + LH * .5, 815 - LH * .5, '30 m'], [815 - LH * .5, 815, '15 m']]; M.forEach(([a, b, txt], i) => { const p = tw(t, palabra('cubre', F(31).t0) - .2 + i * .5, .3); if (p <= 0) return; const col = i === 1 ? K.rojo : K.ocre; T8(S.rect(a + 4, 520, (b - a - 8) * p, 14), col); if (p >= 1) S.texto(txt, (a + b) / 2, 500, 44, col === K.ocre ? K.cerca : K.rojo); }); }
  bandaInfo('15 m · 30 m · 15 m', 'CON θ = 60°'); });
// 15 · cerrado, θ = 0: las puntas se tocan («¡CLAC!») y el bus vuelve a pasar
plano(tTurno1, t => { usar(t, [[tTurno1, 540, 400, 1.25], [F(34).t0, 540, 410, 1.35]]); cielo(); ciudad(); rio(t); const th = sube(t, tTurno1, F(33).t0, R60, 0); puente(t, th, { bus: t > F(33).t0 + .3 ? () => bus(lerp(-100, 300, (t - F(33).t0 - .3) / 1.6), 1) : null });
  if (t > F(33).t0 && t < F(33).t0 + 1.2) S.texto('¡CLAC!', 540, 330, 90, K.rojo, { track: 4 }); });
// 16 · Kwame escribe orgulloso; por la ventana las hojas apenas van en 20°
plano(F(34).t0, t => { if (t < F(35).t0) { usar(t, [[F(34).t0, 380, 330, 1.1], [F(35).t0, 360, 320, 1.15]]); cabina(t, { th: R20, garabato: tw(t, F(34).t0, 2) }); S.persona(330, 760, 1, KWAME, { t, dir: -1, ges: 'feliz', bL: [2.1, 2.5], bR: [.9, 2.6] }); }
  else { usar(t, [[F(35).t0, 540, 360, 1.1], [F(36).t0, 540, 350, 1.2]]); cielo(); ciudad(); rio(t); puente(t, R20); velero(1180, 600, .5, t); } });
// 17 · el error en cámara lenta y viñeta roja: Kwame le hace señas al velero para que avance
plano(F(36).t0, t => { const tl = F(36).t0 + (t - F(36).t0) * .5; usar(tl, [[F(36).t0, 540, 330, 1.2], [F(36).t0 + 2.5, 560, 330, 1.3]]); cielo(); rio(tl, 640); const sw = Math.sin(tl * 6);
  const m = S.persona(540, 760, 1, KWAME, { t: tl, dir: 1, ges: 'feliz', bR: [2.4 + sw * .3, 2.8 + sw * .3], bL: [2.4 - sw * .3, 2.8 - sw * .3] }); T8(S.union([S.rect(m.R[0] - 4, m.R[1] - 90, 8, 90), S.rect(m.L[0] - 4, m.L[1] - 90, 8, 90)]), K.cerca); T8(S.union([S.rect(m.R[0], m.R[1] - 90, 60, 44), S.rect(m.L[0] - 60, m.L[1] - 90, 60, 44)]), K.rojo);
  S.g.save(); S.g.setTransform(1, 0, 0, 1, 0, 0); const gr = S.g.createRadialGradient(540, 385, 250, 540, 385, 700); gr.addColorStop(0, 'rgba(217,58,43,0)'); gr.addColorStop(1, `rgba(217,58,43,${.5 * tw(t, F(36).t0, .4)})`); S.g.fillStyle = gr; S.g.fillRect(0, 0, 1080, 770); S.g.restore(); S.pon(); });
// 18 · el velero avanza… menos de 4 m entre las puntas; frena en seco y pita tres veces
plano(F(37).t0, t => { usar(t, [[F(37).t0, 600, 330, 1.0], [F(38).t0, 620, 330, 1.05], [F(39).t0, 660, 300, 1.25]]); cielo(); ciudad(); rio(t); puente(t, R20);
  const fr = F(38).t0, x = t < fr ? lerp(1250, 1000, tw(t, F(37).t0, 1.9)) : 1000, cab = t > fr && t < fr + .8 ? Math.sin((t - fr) / .8 * Math.PI) * .12 : 0; velero(x, 610, .85, t, { cabeceo: cab, ges: t > fr ? 'enojo' : 'neutra', bR: t > fr + 1 ? [2.6, 3.0] : undefined });
  for (let k = 0; k < 3; k++) { const tk = fr + 1 + k * .55; if (t > tk && t < tk + .5) S.texto('¡TUUUT!', 960 - k * 40, 150 + k * 70, 64, K.rojo, { track: 3 }); } });
// 19 · Abigail toma el micrófono; Kwame, avergonzado, detrás
plano(F(39).t0, t => { usar(t, [[F(39).t0, 520, 300, 1.35], [F(41).t0, 520, 290, 1.45]]); cabina(t, { th: R20 }); S.persona(330, 760, .9, KWAME, { t, dir: 1, ges: 'preocupa', bR: [.4, .3] });
  const m = S.persona(640, 760, 1, ABIGAIL, { t, dir: -1, ges: 'serio', ab: t > F(40).t0 ? Math.abs(Math.sin(t * 9)) * .6 : 0, bR: [2.2, 2.8] }); T8(S.union([S.rect(m.R[0] - 5, m.R[1] - 40, 10, 50), S.circ(m.R[0], m.R[1] - 48, 14)]), K.cerca); });
// 20 · la respuesta: el puente se abre del todo y el velero pasa entre las torres; el capitán saluda
plano(F(41).t0, t => { usar(t, [[F(41).t0, 540, 320, .88], [F(44).t0 - .5, 560, 320, .95]]); cielo(); ciudad(); rio(t); puente(t, sube(t, F(41).t0, F(41).t0 + 2.5, R20, 80 * Math.PI / 180)); velero(lerp(1250, -200, tw(t, F(41).t0 + 1.5, 7)), 610, .85, t, { ges: 'feliz', bR: [2.7, 3.0] }); });
// 21 · en la cabina: Kwame y Abigail chocan las manos; el té
plano(F(44).t0 - .5, t => { usar(t, [[F(44).t0 - .5, 460, 330, 1.1], [F(46).t0, 470, 320, 1.18]]); cabina(t, { th: 80 * Math.PI / 180 }); const ch = tw(t, F(44).t0 + .8, .3); S.persona(300, 760, 1, KWAME, { t, dir: 1, ges: 'feliz', bR: [2.4 + ch * .2, 2.6] }); const m = S.persona(640, 760, 1, ABIGAIL, { t, dir: -1, ges: 'feliz', bR: [2.4 + ch * .2, 2.6], bL: [.9, 2.4] }); taza(m.L[0], m.L[1] - 14, 1); });
// 22 · la pared de carteles: el mismo puente cerrado, a 20° y abierto
plano(F(46).t0, t => { usar(t, [[F(46).t0, 540, 385, 1.25], [F(48).t0, 540, 385, .95]]); T8(S.rect(-900, -900, 3000, 2600), K.c2); const ang = [0, R20, R60];
  for (let k = 0; k < 3; k++) { const x0 = 70 + k * 330; T8(S.rect(x0, 120, 280, 400), K.papel); S.g.save(); S.g.beginPath(); S.g.rect(x0 + 14, 134, 252, 300); S.g.clip(); S.g.translate(x0 + 14, 134); S.g.scale(.23, .23); S.g.translate(0, 200); cielo(); rio(t); puente(t, ang[k]); S.g.restore(); T8(S.rect(x0 + 14, 440, 252, 66), K.cerca); S.texto(['CERRADO', 'A 20°', 'ABIERTO'][k], x0 + 140, 474, 36, K.papel, { track: 4 }); } });
// 23 · cierre: el cartel de Londres
plano(F(48).t0, t => { usar(t, [[F(48).t0, 540, 300, .92], [VIDEO.dur, 540, 300, .86]]); cielo(); ciudad(); rio(t); puente(t, 0); S.texto('LONDRES', 540, 18, 130, K.cerca, { track: 16 }); bandaInfo('TÁMESIS', 'MAÑANA GRIS · PUENTE LEVADIZO'); });

/* =================== ARMADO =================== */
boot(VIDEO);
const { BG, Z } = buildStage('linear-gradient(180deg,#B9B3A8 0%,#B9B3A8 60%,#E6E8E4 70%,#BCC7CC 100%)');
const gb = TB.lienzo(Z, { w: 2400, h: 1900 });
g0 = S.pelicula();
CUSTOM.push(t0 => {
  const t = mtime(t0); let k = 0; for (let i = 0; i < PL.length; i++) if (t >= PL[i].a) k = i; kPl = k;
  if (t < 5) { kPl = 0; PL[0].fn(6.5); } else PL[k].fn(t);
  S.acabado();
  const dt = t - PL[k].a; if (t >= 5 && k > 0 && dt < .32) S.rasero(dt / .32, [K.rojo, K.ocre, K.medio][k % 3]);
});

/* =================== ARRIBA: el tablero de ingeniería =================== */
const B = TB, tw2 = (t, a, d = .5) => clamp((t - a) / d);
// tablero 2400 × 1900: A = alzado del puente (0–1300, 0–850); B = triángulo (1300–2400, 0–850); C = opciones (izquierda, 900–1450);
// D = la fórmula de Kwame (derecha, 900–1450); E = ejemplos (abajo, 1500–1880)
const PA = [250, 1150], DA = 560, LA = 450, RIO = 640;
const ZONA = { D: [1800, 1060, 1.0], A: [700, 420, 1.0], A2: [700, 500, .9], B: [1850, 440, .9], C: [830, 1200, .78], Dk: [1850, 1170, .9], E: [800, 1700, .8], Eblanco: [1750, 1700, .9], TODO: [1200, 950, .425] };
const camT = [[5, 'D'], [7.0, 'D'], [7.8, 'A'], [F(9).t0, 'A'], [F(9).t0 + 1, 'C'], [F(19).t0, 'C'], [F(19).t0 + .8, 'B'], [F(24).t0, 'B'], [F(24).t0 + .8, 'A'], [F(26).t0, 'A'], [F(26).t0 + .6, 'A2'], [tTurno - .3, 'A2'], [tTurno + .5, 'Eblanco'], [tTurno1 - .2, 'Eblanco'], [tTurno1 + .5, 'E'], [F(34).t0, 'E'], [F(34).t0 + .8, 'Dk'], [F(41).t0, 'Dk'], [F(41).t0 + 1, 'TODO'], [F(42).t0, 'TODO'], [F(42).t0 + .9, 'C']];
const camB = t => { const v = i => keys(camT.map(([a, z]) => [a, ZONA[z][i]]), t, p => { const a = 1.8, b = 2.6; return p < .5 ? .5 * Math.pow(2 * p, a) : 1 - .5 * Math.pow(2 - 2 * p, b); }); return { x: v(0), y: v(1), s: v(2) }; };
const hoja = (i, th) => { const sx = i ? -1 : 1, px = PA[i]; return [[px, DA], [px + sx * Math.cos(th) * LA, DA - Math.sin(th) * LA]]; };
const OP = [['A', '60·cos θ'], ['B', '60·sen θ'], ['C', '60 − 60·sen θ'], ['D', '60 − 60·cos θ']], YO = [960, 1110, 1260, 1410];
CUSTOM.push(t0 => {
  const t = mtime(t0); if (t < 5) { gb.setTransform(1, 0, 0, 1, 0, 0); gb.clearRect(0, 0, 1080, 960); return; }
  B.usar(gb, camB(t)); B.tablero(t); const g = B.g;
  if (t > F(48).t0 - .3) { B.luz(t); B.fin(); return; }
  const th = R35, abre = t > F(7).t0;
  // A · alzado: río, pilares, hojas (cerradas → fantasma → levantadas), θ
  B.trazo(Array.from({ length: 30 }, (_, i) => [60 + i * 42, RIO + Math.sin(i * 1.3) * 8]), 'azul', 8, tw2(t, 7.6, 1.2));
  B.etiqueta('TÁMESIS', 640, RIO + 60, 46, tw2(t, 8.2, .5));
  for (const [i, x] of PA.entries()) { B.trazo([[x - 40, DA + 10], [x - 40, RIO + 80], [x + 40, RIO + 80], [x + 40, DA + 10]], 'grafito', 10, tw2(t, 8.8 + i * .4, .6)); }
  if (t > F(4).t0) { B.etiqueta('extremo fijo', PA[0], DA + 170, 38, tw2(t, F(4).t0 + .8, .5), { iman: false }); B.etiqueta('extremo fijo', PA[1], DA + 170, 38, tw2(t, F(4).t0 + 1.2, .5), { iman: false }); }
  const cerrado = (i, a) => B.trazo(hoja(i, 0), 'grafito', 16, tw2(t, F(5).t0 + i * .4, .7), { alpha: a });
  if (!abre) { cerrado(0, 1); cerrado(1, 1); } else { cerrado(0, .1); cerrado(1, .1); B.trazo(hoja(0, th), 'grafito', 16, tw2(t, F(7).t0 + .4, .8)); B.trazo(hoja(1, th), 'grafito', 16, tw2(t, F(7).t0 + .7, .8)); }
  if (t > palabra('treinta', F(5).t0) - .2 && t < F(7).t0 + .2) { B.cota([PA[0], DA - 40], [700, DA - 40], '30 m', tw2(t, palabra('treinta', F(5).t0) - .2, .5)); B.cota([700, DA - 40], [PA[1], DA - 40], '30 m', tw2(t, palabra('treinta', F(5).t0), .5)); }
  if (t > F(6).t0 + 1.5 && !abre) { B.iman(700, DA, 24, 'gris', tw2(t, F(6).t0 + 1.5, .3)); B.letra('las puntas se tocan', 700, DA - 150, 50, 'grafito', tw2(t, F(6).t0 + 2, 1.2), { align: 'center' }); }
  if (abre && t > palabra('theta', F(7).t0) - .4) { for (const i of [0, 1]) { const sx = i ? -1 : 1, P = []; for (let k = 0; k <= 12; k++) { const a = k / 12 * th; P.push([PA[i] + sx * Math.cos(a) * 150, DA - Math.sin(a) * 150]); } B.trazo(P, 'grafito', 6, tw2(t, palabra('theta', F(7).t0) - .4 + i * .2, .4)); B.letra('θ', PA[i] + sx * 185 - 18, DA - 30, 64, 'grafito', tw2(t, palabra('theta', F(7).t0) + i * .2, .3)); } }
  const tipL = hoja(0, th)[1], tipR = hoja(1, th)[1];
  if (t > F(8).t0 + 2 && t < F(24).t0) { B.cota(tipL, tipR, '?', tw2(t, palabra('separacion', F(8).t0) - .2, .5), { size: 80 }); B.etiqueta('separación', 700, tipL[1] - 220, 44, tw2(t, palabra('separacion', F(8).t0), .5), { imanCol: 'azul' }); }
  // B · el triángulo rectángulo de una hoja (paso 1)
  const P0 = [1480, 720], HB = 620, Tp = [P0[0] + Math.cos(th) * HB, P0[1] - Math.sin(th) * HB], Pc = [Tp[0], P0[1]];
  if (t > F(19).t0) { B.circulo(1420, 150, 50, 50, 'grafito', tw2(t, F(19).t0 + .5, .5), 7); B.letra('1', 1405, 175, 80, 'grafito', tw2(t, F(19).t0 + .5, .3));
    B.trazo([P0, Tp], 'grafito', 14, tw2(t, F(20).t0 + .3, .8)); B.trazo([Tp, Pc], 'gris', 6, tw2(t, F(20).t0 + 1.1, .5), { raya: [14, 12] }); B.trazo([P0, Pc], 'grafito', 6, tw2(t, F(20).t0 + 1.5, .6));
    B.trazo([[Pc[0] - 40, Pc[1]], [Pc[0] - 40, Pc[1] - 40], [Pc[0], Pc[1] - 40]], 'grafito', 5, tw2(t, F(20).t0 + 2.1, .3));
    { const P = []; for (let k = 0; k <= 10; k++) { const a = k / 10 * th; P.push([P0[0] + Math.cos(a) * 130, P0[1] - Math.sin(a) * 130]); } B.trazo(P, 'grafito', 6, tw2(t, F(20).t0 + 2.2, .3)); B.letra('θ', P0[0] + 150, P0[1] - 28, 60, 'grafito', tw2(t, F(20).t0 + 2.4, .2)); }
    if (t > F(21).t0) { B.letra('hoja: 30 m', (P0[0] + Tp[0]) / 2 - 190, (P0[1] + Tp[1]) / 2 - 30, 60, 'grafito', tw2(t, F(21).t0, .8), { rot: -th }); B.letra('= hipotenusa', (P0[0] + Tp[0]) / 2 - 120, (P0[1] + Tp[1]) / 2 + 40, 50, 'grafito', tw2(t, palabra('hipotenusa', F(21).t0) - .2, .6), { rot: -th }); }
    if (t > F(22).t0 + 1) B.cota(P0, Pc, null, tw2(t, F(22).t0 + 1, .6), { off: 60 });
    if (t > F(23).t0) B.letra('30·cos θ', (P0[0] + Pc[0]) / 2, P0[1] + 140, 72, 'azul', tw2(t, F(23).t0, .8), { align: 'center' }); }
  // A · paso 2: lo que cubren las dos hojas; paso 3: 60 m entre extremos fijos y la separación en rojo
  if (t > F(24).t0 + .8) { const cx0 = PA[0] + Math.cos(th) * LA, cx1 = PA[1] - Math.cos(th) * LA;
    B.cota([PA[0], DA + 40], [cx0, DA + 40], null, tw2(t, F(25).t0, .5)); B.cota([cx1, DA + 40], [PA[1], DA + 40], null, tw2(t, F(25).t0 + .3, .5));
    B.letra('30·cos θ', (PA[0] + cx0) / 2, DA + 110, 46, 'azul', tw2(t, F(25).t0 + .4, .5), { align: 'center' }); B.letra('30·cos θ', (PA[1] + cx1) / 2, DA + 110, 46, 'azul', tw2(t, F(25).t0 + .6, .5), { align: 'center' });
    if (t > palabra('sesenta', F(25).t0) - .2) B.letra('cubren 60·cos θ', 700, 120, 60, 'azul', tw2(t, palabra('sesenta', F(25).t0) - .2, .8), { align: 'center' });
    if (t > F(27).t0) B.cota([PA[0], RIO + 165], [PA[1], RIO + 165], '60 m', tw2(t, F(27).t0 + .3, .7), { tx: 250 });
    if (t > F(28).t0) { B.cota([cx0, tipL[1] + 6], [cx1, tipL[1] + 6], null, tw2(t, F(28).t0 + .4, .5), { color: 'rojo' }); B.letra('60 − 60·cos θ', 700, 250, 72, 'rojo', tw2(t, F(29).t0, 1.2), { align: 'center' }); B.circulo(700, 228, 280, 70, 'rojo', tw2(t, F(29).t1, .6), 7); } }
  // C · la pregunta y las cuatro opciones (etiquetas)
  if (t > F(9).t0 + .5) { B.letra('¿Qué expresión da la separación (m)?', 160, 905, 66, 'grafito', tw2(t, F(9).t0 + .6, 1.4));
    OP.forEach(([l, ex], i) => B.etiqueta(l + '   ' + ex, 160, YO[i], 70, tw2(t, F(10 + 2 * i).t0, .5), { izq: true, banda: '#8C9298', imanCol: 'gris' })); }
  // E · ejemplos: θ = 60° y θ = 0°
  if (t > tTurno1) { B.letra('θ = 60°  →  15 + 15 cubiertos  →  paso 30 m', 140, 1640, 56, 'grafito', tw2(t, tTurno1 + .1, 1.0)); B.letra('θ = 0°  →  60 − 60·cos 0° = 60 − 60 = 0', 140, 1740, 56, 'grafito', tw2(t, F(32).t0 + .4, 1.4)); if (t > F(33).t0) B.letra('las puntas se tocan', 140, 1830, 50, 'grafito', tw2(t, F(33).t0, .6)); }
  // D · la fórmula de Kwame: se escribe al inicio (el error típico) y vuelve con θ = 20°
  { const x = 1400; B.letra('Kwame:', x, 990, 50, 'gris', tw2(t, 5.1, .3)); B.letra('separación = 60·cos θ', x, 1080, 64, 'grafito', tw2(t, 5.3, 1.0)); if (t < 7.6) B.letra('?', x + 760, 1080, 90, 'rojo', tw2(t, 6.3, .2));
    if (t > F(34).t0) { B.circulo(x + 330, 1060, 380, 60, 'rojo', tw2(t, F(34).t0 + 1, .5), 6);
      B.letra('θ = 20°  →  60·cos 20° ≈ 56 m', x, 1190, 56, 'grafito', tw2(t, F(35).t0 + .5, 1.6));
      if (t > F(37).t0) { B.letra('hueco real: 60 − 56,4 ≈ 3,6 m', x, 1290, 56, 'rojo', tw2(t, F(37).t0, 1.2)); }
      B.sello('¡ALTO!', x + 640, 1400, 70, tw2(t, F(38).t0 + .2, .3), -.12);
      if (t > F(40).t0) { B.letra('cubierto ≠ hueco', x, 1520, 64, 'grafito', tw2(t, F(40).t0 + .4, 1.2)); B.trazo([[x + 300, 1535], [x + 520, 1535]], 'rojo', 7, tw2(t, F(40).t1 - .4, .4)); } } }
  // respuesta: D en rojo (círculo y sello); A, B y C tachadas con su razón
  if (t > F(41).t0) { B.circulo(530, YO[3] + 58, 420, 90, 'rojo', tw2(t, F(41).t0 + .4, .6), 9); B.sello('RESPUESTA', 1220, YO[3] + 58, 52, tw2(t, F(41).t0 + .9, .3), -.08);
    const RZ = [['cerrado daría 60', F(43).t0], ['sen θ: cuánto sube', F(45).t0], ['cerrado daría 60', F(47).t0]];
    RZ.forEach(([txt, a], i) => { const tA = i === 0 ? F(42).t0 : i === 1 ? F(44).t0 : F(46).t0; B.tacha(170, YO[i] + 14, 900, YO[i] + 104, tw2(t, tA, .5)); B.letra(txt, 930, YO[i] + 80, 48, 'rojo', tw2(t, a, 1)); }); }
  B.luz(t); B.fin();
});
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);
(window.ESPERAR = window.ESPERAR || []).push(Promise.all([document.fonts.load('800 40px BigShoulders'), document.fonts.load('600 40px Outfit'), document.fonts.load('800 40px Outfit'), document.fonts.load('700 40px Kalam')]));

finish({
  EN, tOut: F(48).t0,
  tema: 'Razones trigonométricas',
  portada: { bg0: '#E6E8E4', bg1: '#BCC7CC', tema1: 'Razones', tema2: 'trigonométricas', historieta: 'El puente del Támesis',
    gancho1: '¿Coseno, seno…', gancho2: 'o lo que falta?', pregunta: 'RETO 12 · PREGUNTA 08', viva: { dir: 'caja', sello: '¡TUUUT!' } },
});
