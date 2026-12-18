/* =====================================================================
   Reto 12 · Video 05 · «El diez que se fue a la caneca» (Roma, final de clavados, mediodía)
   Abajo: formato Risografía (motor/formatos/risograph/riso.js) — tintas azul, amarillo y rosa fluorescente sobre papel tibio
   Arriba: formato Hoja de cálculo (motor/formatos/spreadsheet/celdas.js)
   Guion de rodaje: rodaje.md
   ===================================================================== */
const VIDEO = { dur: 155.4, css: { '--ink': '#2a2f6c', '--inkrgb': '42,47,108', '--shadow': '20,20,40', '--cream': '#f1f0eb', '--data': '#ffb21f', '--hi': '#ffb21f' } };
const EN = ['How much can a 10 change?', "The typical mistake is believing that a 10 from the last judge shoots the score up.", 'Rome, diving final.', 'Isaac, a 21-year-old Colombian diver, has just entered the water on his last dive, of difficulty 3.',
  'The Italian in first place has 61 points.', 'Seven judges score from 0 to 10.', 'The two highest and the two lowest scores are dropped; the three left are added and multiplied by the difficulty.',
  'On the scoreboard:', '6.5, 7, 6, 7.5, 6.5, 7… and the seventh judge\'s score is missing.', 'What is the highest score that dive can get?', 'A:', '61.5.', 'B:', '73.5.', 'C:', '103.5.', 'D:', '151.5.',
  'Pause and try it.', 'Step 1:', 'we sort the six scores:', '6, 6.5, 6.5, 7, 7, 7.5.', 'Step 2:', 'for the highest score, the seventh judge gives a 10.', 'We cross out two from each side:',
  'at the bottom, the 6 and one 6.5; at the top, the 7.5 and the 10.', '6.5, 7 and 7 remain.', 'Step 3:', 'we add, 20.5, and multiply by 3:', '61.5.', 'On the scoreboard:',
  "it makes no difference if the seventh judge gives a 7 or a 10; the score lands at the top and gets crossed out.", 'In the best case, 61.5:', 'half a point over the Italian.',
  'But Isaac sees a 10 on the screen and is already putting on the flag.', 'He counts the three highest scores:', '7, 7.5 and 10, times 3, 73.5.', 'Massimo, his coach, pulls the flag down:',
  '"That 10 went in the trash."', 'He still wins, but by half a point.', 'The answer is A.', 'B fails:', 'it drops four scores, but all from the bottom, and keeps the 10.', 'C fails:',
  'it crosses out only one from each side and leaves five scores.', 'And D fails:', "it doesn't cross out any; it adds all seven and multiplies.", 'What topic do you want solved?', 'Write it in the comments.',
  'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
const F = i => SENTS[i];
const tP0 = F(18).t0, tP1 = F(18).t1 + .3;
const mtime = congelar(tP0, tP1);
// verificado en Python: con 10 → 6; 6,5; 6,5; 7; 7; 7,5; 10 → quedan 6,5 + 7 + 7 = 20,5 → × 3 = 61,5 (con 7 también 61,5); B 73,5; C 103,5; D 151,5

/* =================== tintas (azul, amarillo, rosa) y reparto =================== */
const TN = { cielo: [.3, 0, 0], cielo2: [.45, .02, 0], sol: [0, 1, 0], ladrillo: [0, .62, .55], muro: [0, .42, .3], cupula: [.28, .05, .3], cipres: [.85, .9, 0], tribuna: [.18, .1, .16], torre: [.12, .2, .1],
  borde: [0, .3, .12], agua: [.85, .12, 0], aguaL: [.55, .05, 0], oscuro: [.85, .85, .85], papel: [0, 0, 0], mesa: [0, .4, .2], tablero: [.7, .6, .7], verde: [.8, .9, 0] };
const ISAAC = { piel: [.06, .5, .33], pelo: [.85, .85, .85], peloLados: true, slip: [0, 1, 0] };
const MASSIMO = { piel: [0, .38, .24], pelo: [.28, .28, .28], bigote: [.32, .32, .32], top: [.9, 0, .05], manga: true, short: [0, .5, .15], piernas: [0, .38, .24], zapato: [.85, .85, .85], gorra: [0, 0, 0] };
const ITALO = { piel: [0, .4, .26], pelo: [.85, .85, .85], gorroNado: [0, 0, .9], slip: [.8, .9, 0] };
const JUEZ = (k) => ({ piel: [0, .32 + (k % 3) * .06, .2 + (k % 2) * .05], pelo: k % 3 === 1 ? [.3, .3, .3] : [.85, .85, .85], top: [.9, 0, .15], manga: true, short: [.9, 0, .15], piernas: [.9, 0, .15], zapato: [.85, .85, .85] });

/* =================== SET · la piscina olímpica de Roma =================== */
const AGUA = 640;
function cielo() { RS.rect(-400, -400, 3200, 560, TN.cielo2); RS.rect(-400, 120, 3200, 230, TN.cielo); RS.circulo(1650, 120, 62, TN.sol); }
function roma(t) {
  // edificios de ladrillo con arcos (reserva de papel), cúpulas y cipreses
  for (let i = 0; i < 14; i++) { const x = -300 + i * 190, w = 150 + (i * 37) % 60, h = 90 + (i * 53) % 70; RS.rect(x, 350 - h, w, h, i % 3 === 0 ? TN.muro : TN.ladrillo);
    for (let k = 0; k < Math.floor(w / 34); k++) { RS.rrect(x + 12 + k * 34, 350 - h + 22, 18, 30, [9, 9, 0, 0], TN.papel); } }
  for (const [x, r] of [[420, 70], [1260, 56], [2050, 64]]) { RS.g.beginPath(); RS.g.arc(x, 300, r, Math.PI, 0); RS.g.closePath(); RS.g.fillStyle = RS.tinta(...TN.cupula); RS.g.fill(); RS.rect(x - r * .9, 296, r * 1.8, 30, TN.muro); RS.rect(x - 6, 300 - r - 24, 12, 26, TN.cupula); }
  for (const x of [130, 700, 980, 1520, 1820, 2300]) RS.mancha([[x, 360], [x - 18, 300], [x - 10, 230], [x, 190], [x + 10, 230], [x + 18, 300]], TN.cipres);
}
function tribuna(t, o = {}) { RS.rect(-400, 350, 3200, 250, TN.tribuna);
  for (let f = 0; f < 6; f++) for (let i = 0; i < 70; i++) { const x = -360 + i * 40 + (f % 2) * 20, y = 380 + f * 36, h = hash(i * 13 + f * 7), sube = (o.ola || 0) * Math.max(0, Math.sin(t * 5 - i * .3 + f)) * 10;
    RS.circulo(x, y - sube, 6, h < .33 ? [.7, 0, .15] : h < .66 ? [0, .7, .6] : [.1, .85, 0]); if (o.banderas && i % 9 === f % 9) { RS.rect(x - 2, y - 40 - sube, 3, 36, TN.oscuro); RS.rect(x + 1, y - 40 - sube, 26, 6, [0, 1, 0]); RS.rect(x + 1, y - 34 - sube, 26, 3, [1, 0, 0]); RS.rect(x + 1, y - 31 - sube, 26, 3, [0, 1, 1]); } } }
function tablero(t, modo) { RS.rect(880, 330, 460, 180, TN.oscuro); RS.rect(900, 350, 420, 140, [.75, .3, .7]);
  if (modo === 'carga') for (let i = 0; i < 3; i++) { const on = Math.floor(t * 3) % 3 === i; RS.circulo(1070 + i * 40, 420, 10, on ? [0, 1, 0] : [.4, .4, .5]); }
  else if (modo === 'brillo') { RS.sobre(() => RS.elipse(1110, 420, 150 + Math.sin(t * 8) * 10, 50, 0, [0, .6, .8])); }
  RS.rect(1080, 510, 40, 90, TN.oscuro); }
function torre() { RS.rect(300, 150, 90, 490, TN.torre); RS.rect(250, 142, 170, 14, [.2, .3, .15]); for (let y = 200; y < 630; y += 34) RS.rect(392, y, 18, 4, TN.oscuro); RS.rect(390, 170, 4, 470, TN.oscuro); RS.rect(408, 170, 4, 470, TN.oscuro); }
function piscina(t) { RS.rect(-400, 600, 3200, 40, TN.borde); RS.rect(-400, AGUA, 3200, 400, TN.agua);
  for (const y of [700, 770, 840]) for (let x = -380; x < 2800; x += 40) RS.circulo(x, y, 6, Math.floor(x / 40) % 2 ? [0, .9, .1] : [0, .1, .9]); }
function jueces(t, carta = []) { RS.rect(1300, 560, 520, 40, TN.mesa); const M = [];
  RS.capa(() => { for (let k = 0; k < 7; k++) M.push(RS.persona(1340 + k * 72, 600, 78, JUEZ(k), { brazos: carta[k] ? [[12, 8], [150, 20]] : [[12, 8], [12, 8]], cara: 'neutra' })); }, 3);
  M.forEach((m, k) => { if (carta[k]) RS.rect(m.mD[0] - 9, m.mD[1] - 22, 18, 16, [.8, .75, .8]); });
  RS.rect(1300, 600, 520, 40, [0, .45, .25]); }
function escena(t, o = {}) { RS.limpia(); cielo(); roma(t); tribuna(t, o); tablero(t, o.tablero || 'nada'); torre(); piscina(t); jueces(t, o.cartas || []); if (o.mas) o.mas(t); }

/* =================== PLANOS =================== */
const PL = [], plano = (a, fn) => PL.push({ a, fn });
const C = (t, K) => ({ x: keys(K.map(k => [k[0], k[1]]), t), y: keys(K.map(k => [k[0], k[2]]), t), s: keys(K.map(k => [k[0], k[3]]), t) });
const dos = t => Math.floor(t * 12) / 12;                 // personas a 12 cuadros por segundo (en dos)
const tw = (t, a, d = .5) => clamp((t - a) / d);
let GOLPES = [], AGUAV = null;
// el clavado: cae desde la plataforma de 10 m (49 px por metro) en 1,4 s y gira dos vueltas y media
const tSalto = F(3).t0 + .9;
function clavado(t) { const u = t - tSalto; if (u < 0) return { x: 345, y: 142, giro: 0, fase: 'arriba' }; const y = 142 - 160 * u + .5 * 480 * u * u; if (y >= AGUA) return { x: 345 + 70 * 1.43, y: AGUA, giro: 0, fase: 'agua', dentro: u - 1.43 }; return { x: 345 + 70 * u, y, giro: Math.min(1, u / 1.3) * Math.PI * 5, fase: 'vuelo' }; }
function buzoVolando(t) { const c = clavado(t), g = RS.g;
  if (c.fase === 'arriba') { RS.capa(() => RS.persona(c.x, c.y, 70, ISAAC, { brazos: t > tSalto - .6 ? [[170, 5], [170, 5]] : [[12, 8], [12, 8]], cara: 'neutra' })); return c; }
  if (c.fase === 'vuelo') { g.save(); g.translate(c.x, c.y - 30); g.rotate(c.giro); RS.capa(() => { RS.persona(0, 30, 70, ISAAC, { brazos: [[150, 70], [150, 70]], piernas: [-2, -2], cara: 'cierra' }); }); g.restore(); return c; }
  return c; }
function salpica(t, x) { const u = t - (tSalto + 1.43); if (u < 0 || u > 2.5) return; for (let i = 0; i < 14; i++) { const a = -Math.PI / 2 + (i - 6.5) * .16, v = 260 + 80 * hash(i), px = x + Math.cos(a) * v * u, py = AGUA + Math.sin(a) * v * u + 420 * u * u; if (py < AGUA + 10) RS.circulo(px, py, 7 - u * 2, TN.papel); }
  for (let k = 0; k < 3; k++) { const r = (u - k * .3) * 120; if (r > 0) RS.elipse(x, AGUA + 6, r, r * .18, 0, TN.aguaL); } }
const aguaFx = (t, yScreen) => ({ y: yScreen, b: 1e5, amp: 6, t, sep: .35, refl: .5 });
// 1 · el horizonte, el sol y la torre: Isaac arriba, pequeño
plano(5, (c, t) => { RS.usar(C(t, [[5, 520, 400, 1.0], [F(2).t0, 540, 390, 1.04]])); escena(t, { mas: tt => buzoVolando(tt) }); AGUAV = RS.aPant(0, AGUA)[1]; });
// 2 · Roma, final de clavados: travelling lateral por la ciudad y la tribuna
plano(F(2).t0, (c, t) => { RS.usar(C(t, [[F(2).t0, 800, 380, 1.15], [F(3).t0, 1250, 380, 1.15]])); escena(t, { ola: .6 }); AGUAV = RS.aPant(0, AGUA)[1]; });
// 3 · el último salto: cae, gira y entra al agua (golpe de registro en la entrada)
plano(F(3).t0, (c, t) => { const tt = dos(t), cv = clavado(Math.min(t, tSalto + 1.43)); RS.usar(t < tSalto + 1.6 ? { x: 360 + (cv.x - 345) * .8, y: clamp(cv.y + 20, 200, 560), s: 2.1 } : C(t, [[tSalto + 1.6, 440, 560, 2.1], [F(4).t0, 470, 560, 1.8]])); GOLPES = [tSalto + 1.43];
  escena(tt, { mas: u => { const cc = buzoVolando(u); salpica(u, 345 + 70 * 1.43); if (cc.fase === 'agua' && cc.dentro > 1.4) { const k = clamp((cc.dentro - 1.4) / 2); RS.capa(() => { RS.circulo(445 + k * 80, AGUA + 4, 9, ISAAC.piel); RS.elipse(445 + k * 80, AGUA - 2, 9.5, 6, 0, ISAAC.pelo); }); } } }); AGUAV = RS.aPant(0, AGUA)[1]; });
// 4 · el italiano que va primero saluda a la tribuna
plano(F(4).t0, (c, t) => { const tt = dos(t); RS.usar(C(t, [[F(4).t0, 2000, 470, 2.1], [F(5).t0, 2005, 468, 2.25]])); escena(tt, { ola: 1, mas: u => { RS.capa(() => RS.persona(1960, 600, 86, ITALO, { brazos: [[12, 8], [150 + Math.sin(u * 8) * 15, 10]], cara: 'feliz' })); RS.rect(1935, 527, 50, 10, [0, .2, .9]); } }); AGUAV = RS.aPant(0, AGUA)[1]; });
// 5 · los siete jueces
plano(F(5).t0, (c, t) => { RS.usar(C(t, [[F(5).t0, 1560, 540, 1.75], [F(6).t0, 1570, 545, 1.85]])); escena(dos(t)); AGUAV = RS.aPant(0, AGUA)[1]; });
// 6 · Isaac sale del agua; Massimo le pasa la toalla
plano(F(6).t0, (c, t) => { const tt = dos(t), u = tw(t, F(6).t0, 4); RS.usar(C(t, [[F(6).t0, 2000, 500, 1.9], [F(7).t0, 2030, 495, 2.05]]));
  escena(tt, { mas: v => { RS.capa(() => RS.persona(2120, 600, 92, MASSIMO, { brazos: [[12, 8], [u > .7 ? 80 : 12, 8]], cara: 'neutra' })); RS.capa(() => RS.persona(lerp(1900, 2050, UK_ss(u)), lerp(660, 600, clamp(u * 3)), 88, ISAAC, { brazos: [[20, 30], [20, 30]], piernas: [Math.sin(v * 10) * 3 * (u < 1), -Math.sin(v * 10) * 3 * (u < 1)], cara: 'neutra' })); if (u > .7) RS.rect(2068, 512, 30, 46, [0, .1, .8]); } }); AGUAV = RS.aPant(0, AGUA)[1]; });
// 7 · el tablero de notas: los jueces levantan sus cartas una por una (las vemos por detrás); el séptimo duda
const tCarta = k => palabra(['seis', 'siete', 'seis', 'siete', 'seis', 'siete'][k], k ? tCartaPrev(k) : F(8).t0);
const _tc = []; function tCartaPrev(k) { return (_tc[k - 1] ?? tCarta(k - 1)) + .3; }
for (let k = 0; k < 6; k++) _tc[k] = tCarta(k);
function juecesEspalda(t, n, duda, alza7) { RS.limpia(); cielo(); roma(t); tribuna(t, {}); piscina(t);
  RS.rect(-200, 640, 1500, 200, TN.mesa); const M = [];
  RS.capa(() => { for (let k = 0; k < 7; k++) { const x = 90 + k * 150, al = k === 6 ? alza7 : (k < n ? 1 : 0);
    M.push(RS.persona(x, 900, 300, JUEZ(k), { brazos: [[12, 8], [lerp(12, 160, al), lerp(8, 15, al)]], cara: 'nuca' }));
    if (k === 6 && duda) RS.linea([[x + 22, 640], [x + 40, 616]], 5, [.85, .85, .85]); } }, 4);
  M.forEach((m, k) => { const al = k === 6 ? alza7 : (k < n ? 1 : 0); if (al > .3) RS.rect(m.mD[0] - 34, m.mD[1] - 64, 68, 56, [.8, .75, .8]); }); }
plano(F(7).t0, (c, t) => { RS.usar(C(t, [[F(7).t0, 560, 560, 1.02], [F(9).t0, 560, 556, 1.06]])); const n = [0, 1, 2, 3, 4, 5].filter(k => t > _tc[k]).length; GOLPES = _tc.slice(); juecesEspalda(dos(t), n, t > palabra('falta', F(8).t0) - .3, 0); AGUAV = null; });
// 8 · Isaac muerde la toalla; Massimo mira el reloj
plano(F(9).t0, (c, t) => { const tt = dos(t); RS.usar(C(t, [[F(9).t0, 2075, 540, 3.4], [F(12).t0, 2076, 536, 3.6]]));
  escena(tt, { mas: v => { RS.capa(() => RS.persona(2120, 600, 92, MASSIMO, { brazos: [[12, 8], [40, -120]], cara: 'preocupa' })); RS.capa(() => RS.persona(2030, 600, 88, ISAAC, { brazos: [[30, 140], [30, 140]], cara: 'preocupa' })); RS.rect(2018, 512, 24, 14, [0, .1, .8]); } }); AGUAV = RS.aPant(0, AGUA)[1]; });
// 9 · el séptimo juez piensa con el lápiz en la boca
plano(F(12).t0, (c, t) => { const tt = dos(t); RS.usar(C(t, [[F(12).t0, 1772, 548, 3.6], [F(16).t0, 1772, 546, 3.9]])); escena(tt, { mas: v => { RS.linea([[1781, 528], [1795, 512 + Math.sin(v * 6) * 2]], 3, [.85, .85, .85]); } }); AGUAV = null; });
// 10 · el tablero «cargando» y la tribuna en vilo
plano(F(16).t0, (c, t) => { RS.usar(C(t, [[F(16).t0, 1110, 430, 1.9], [tP0, 1110, 430, 2.0]])); escena(dos(t), { tablero: 'carga', ola: .4 }); AGUAV = null; });
// 11 · PASO 1: el agua se calma; el reflejo de la torre tiembla
plano(F(19).t0, (c, t) => { RS.usar(C(t, [[F(19).t0, 420, 470, 1.25], [F(22).t0, 440, 500, 1.35]])); escena(dos(t)); AGUAV = RS.aPant(0, AGUA)[1]; });
// 12 · PASO 2: el séptimo juez levanta su carta (de espaldas) con todo el brazo
plano(F(22).t0, (c, t) => { RS.usar(C(t, [[F(22).t0, 820, 560, 1.4], [F(24).t0, 860, 560, 1.5]])); GOLPES = [palabra('diez', F(23).t0)]; juecesEspalda(dos(t), 6, false, tw(t, palabra('diez', F(23).t0) - .4, .5)); AGUAV = null; });
plano(F(24).t0, (c, t) => { RS.usar(C(t, [[F(24).t0, 1960, 500, 2.8], [F(26).t0, 1965, 498, 3]])); escena(dos(t), { mas: v => { RS.capa(() => RS.persona(1960, 600, 86, ITALO, { brazos: [[30, 140], [30, 140]], cara: 'preocupa' })); RS.rect(1935, 527, 50, 10, [0, .2, .9]); } }); AGUAV = null; });
plano(F(26).t0, (c, t) => { RS.usar(C(t, [[F(26).t0, 2075, 540, 3.4], [F(27).t0, 2076, 536, 3.6]])); escena(dos(t), { mas: v => { RS.capa(() => RS.persona(2120, 600, 92, MASSIMO, { brazos: [[40, -90], [40, -90]], cara: 'neutra' })); RS.capa(() => RS.persona(2030, 600, 88, ISAAC, { brazos: [[25, -150], [25, -150]], cara: 'cierra' })); } }); AGUAV = null; });
// 13 · PASO 3: la tribuna ondea banderas
plano(F(27).t0, (c, t) => { RS.usar(C(t, [[F(27).t0, 700, 440, 1.6], [F(30).t0, 1100, 440, 1.6]])); escena(dos(t), { ola: 1, banderas: true }); AGUAV = null; });
// 14 · TURNO (arriba despejado): las siete cartas ordenadas sobre la mesa; la séptima cambia de 7 a 10 y siempre cae arriba y se tacha
function cartas(t) { RS.limpia([0, .25, .12]); const tt = t - F(30).t0, N = ['6', '6,5', '6,5', '7', '7', '7,5'], sie = Math.floor(tt * 1.2) % 2 ? '10' : '7', g = RS.g;
  const xs = k => 80 + k * 132; for (let k = 0; k < 6; k++) { RS.rrect(xs(k), 280, 112, 150, 10, [0, 0, 0]); RS.texto(N[k], xs(k) + 56, 380, "700 56px Poppins", [.9, .9, .9], 'center'); }
  const k7 = 6; RS.rrect(xs(k7), 280 - Math.abs(Math.sin(tt * 3.8)) * 30, 112, 150, 10, [0, 0, .25]); RS.texto(sie, xs(k7) + 56, 380 - Math.abs(Math.sin(tt * 3.8)) * 30, "700 56px Poppins", [.9, .9, .9], 'center');
  const x1 = tw(t, palabra('tacha', F(31).t0), .5); for (const k of [0, 1, 5, 6]) if (x1 > 0) { RS.linea([[xs(k) + 6, 286], [xs(k) + 6 + 100 * x1, 286 + 138 * x1]], 12, [0, 0, 1]); RS.linea([[xs(k) + 106, 286], [xs(k) + 106 - 100 * x1, 286 + 138 * x1]], 12, [0, 0, 1]); }
  RS.texto('cae arriba', xs(6) + 56, 520, "700 38px Poppins", [.85, 0, .1], 'center'); }
plano(F(30).t0, (c, t) => { RS.usar({ x: 540, y: 385, s: 1 }); GOLPES = []; cartas(t); AGUAV = null; });
// 15 · medio punto: Isaac y el italiano lado a lado; Isaac apenas en puntas de pie
plano(F(32).t0, (c, t) => { const tt = dos(t); RS.usar(C(t, [[F(32).t0, 1995, 540, 3.4], [F(34).t0, 1996, 536, 3.6]])); escena(tt, { mas: v => { RS.capa(() => RS.persona(1950, 600, 86, ITALO, { cara: 'enojo' })); RS.capa(() => RS.persona(2040, 600, 88, ISAAC, { cara: 'feliz', salto: tw(t, F(33).t0, .4) * 6 })); } }); AGUAV = null; });
// 16 · HUMOR: Isaac ve un 10 en la pantalla… y ya se pone la bandera
plano(F(34).t0, (c, t) => { const tt = dos(t), f = t > F(34).t0 + 2; RS.usar(C(t, [[F(34).t0, 1110, 470, 1.8], [F(35).t0, 1120, 480, 1.9]])); GOLPES = [F(34).t0 + 2];
  escena(tt, { tablero: 'brillo', mas: v => RS.capa(() => RS.persona(1110, 600, 120, Object.assign({}, ISAAC, { bandera: f }), { cara: 'sorpresa', brazos: f ? [[150, 20], [150, 20]] : [[12, 8], [12, 8]], t: v })) }); AGUAV = null; });
plano(F(35).t0, (c, t) => { const tt = dos(t), n = t < palabra('siete', F(36).t0) ? 0 : t < palabra('siete', F(36).t0 + .4) + .4 ? 1 : 3; RS.usar(C(t, [[F(35).t0, 2040, 540, 3.6], [F(37).t0, 2042, 536, 3.9]]));
  escena(tt, { ola: 1, mas: v => RS.capa(() => RS.persona(2040, 600, 90, Object.assign({}, ISAAC, { bandera: true }), { cara: 'feliz', brazos: [[150 + Math.sin(v * 10) * 12, 20], [150 - Math.sin(v * 10) * 12, 20]], salto: Math.abs(Math.sin(v * 7)) * 8, t: v })) }); AGUAV = null; });
// 17 · Massimo le baja la bandera… «ese 10 se fue a la caneca» (y tira un papel arrugado a la caneca)
plano(F(37).t0, (c, t) => { const tt = dos(t), b = tw(t, F(37).t0 + 1, .6), tiro = tw(t, F(38).t0 + .3, .7); RS.usar(C(t, [[F(37).t0, 2090, 540, 3.3], [F(39).t0, 2095, 536, 3.5]])); GOLPES = [F(37).t0 + 1.4, F(38).t0 + 1];
  escena(tt, { mas: v => { RS.rect(2160, 560, 36, 40, [.6, .6, .7]); RS.rect(2156, 556, 44, 8, [.75, .75, .8]);
    RS.capa(() => RS.persona(2030, 600, 88, Object.assign({}, ISAAC, { bandera: b < 1 }), { cara: b > .5 ? 'preocupa' : 'feliz', brazos: b < 1 ? [[150 - 130 * b, 20], [150 - 130 * b, 20]] : [[12, 8], [12, 8]], t: v }));
    RS.capa(() => RS.persona(2110, 600, 92, MASSIMO, { cara: 'enojo', brazos: tiro > 0 && tiro < 1 ? [[12, 8], [100, -30]] : [[12, 8], [b < 1 ? 120 : 30, b < 1 ? 20 : 60]] }));
    if (tiro > 0 && tiro < 1) RS.circulo(lerp(2135, 2178, tiro), lerp(530, 556, tiro) - Math.sin(tiro * Math.PI) * 30, 6, [0, 0, .9]); } }); AGUAV = null; });
// 18 · igual gana: abrazo
plano(F(39).t0, (c, t) => { RS.usar(C(t, [[F(39).t0, 2075, 540, 3.6], [F(40).t0, 2076, 536, 3.8]])); escena(dos(t), { mas: v => { RS.capa(() => RS.persona(2050, 600, 88, ISAAC, { cara: 'feliz', brazos: [[60, 60], [60, 60]] })); RS.capa(() => RS.persona(2100, 600, 92, MASSIMO, { cara: 'feliz', brazos: [[60, 60], [60, 60]] })); } }); AGUAV = null; });
// 19 · el podio: medalla, confeti y la bandera que sube
function podio(t, o = {}) { RS.limpia(); cielo(); roma(t); tribuna(t, { ola: 1 }); RS.rect(-400, 600, 3200, 400, TN.borde);
  RS.rect(880, 520, 120, 80, [0, .2, .1]); RS.rect(1000, 470, 120, 130, [0, .35, .15]); RS.rect(1120, 545, 120, 55, [0, .2, .1]);
  RS.capa(() => { RS.persona(940, 520, 86, ITALO, { cara: 'sonrie' }); RS.persona(1060, 470, 88, ISAAC, { cara: 'feliz', brazos: [[12, 8], [165, 5]] }); RS.persona(1180, 545, 84, Object.assign({}, ITALO, { gorroNado: [.8, .2, 0] }), { cara: 'sonrie' }); RS.circulo(1060, 404, 5, [0, 1, 0]); });
  if (o.confeti) for (let i = 0; i < 40; i++) { const x = 820 + hash(i) * 480, y = 200 + ((t * 120 + hash(i * 3) * 400) % 420); RS.rect(x + Math.sin(t * 4 + i) * 10, y, 8, 5, i % 2 ? [0, 1, 0] : [0, 0, 1]); }
  if (o.bandera != null) { const h = o.bandera; RS.rect(1340, 220, 6, 380, TN.oscuro); const y0 = 560 - 300 * h; RS.rect(1346, y0, 90, 22, [0, 1, 0]); RS.rect(1346, y0 + 22, 90, 11, [1, 0, 0]); RS.rect(1346, y0 + 33, 90, 11, [0, 1, 1]); } }
plano(F(40).t0, (c, t) => { RS.usar(C(t, [[F(40).t0, 1060, 470, 2.3], [F(43).t0, 1065, 465, 2.5]])); GOLPES = [F(40).t0 + .2]; podio(dos(t), { confeti: true, bandera: tw(t, F(40).t0 + .5, 6) }); AGUAV = null; });
plano(F(43).t0, (c, t) => { RS.usar(C(t, [[F(43).t0, 1370, 330, 2.8], [F(45).t0, 1380, 310, 3]])); podio(dos(t), { confeti: true, bandera: 1 }); AGUAV = null; });
plano(F(45).t0, (c, t) => { RS.usar(C(t, [[F(45).t0, 1060, 430, 3.4], [F(47).t0, 1060, 426, 3.6]])); podio(dos(t), { confeti: true, bandera: 1 }); AGUAV = null; });
// 20 · cierre: Roma a mediodía, la piscina quieta
plano(F(47).t0, (c, t) => { RS.usar(C(t, [[F(47).t0, 900, 420, 1.4], [155.4, 1000, 420, .98]])); escena(dos(t), { ola: .5 }); AGUAV = RS.aPant(0, AGUA)[1]; });

/* =================== ARMADO =================== */
function UK_ss(u) { u = clamp(u); return u * u * (3 - 2 * u); }
boot(VIDEO);
const { BG, Z } = buildStage('linear-gradient(180deg,#f1f0eb 0%,#f1f0eb 55%,#f4eee2 70%,#f6f1e6 100%)');
const gh = HC.lienzo(Z);
RS.pelicula();
CUSTOM.push(t0 => {
  const t = mtime(t0); let k = 0; for (let i = 0; i < PL.length; i++) if (t >= PL[i].a) k = i;
  GOLPES = []; AGUAV = null;
  if (t < 5) { RS.usar({ x: 520, y: 400, s: 1 }); escena(t); AGUAV = RS.aPant(0, AGUA)[1]; } else PL[k].fn(null, t);
  RS.imprime({ seed: Math.floor(t * 12), sheet: k, off: RS.registro(k, t, GOLPES), agua: AGUAV != null && AGUAV < 770 ? aguaFx(t, AGUAV) : null });
});

/* =================== ARRIBA: la hoja de cálculo =================== */
const L = HC.P, notas = ['6,5', '7', '6', '7,5', '6,5', '7'], ord = ['6', '6,5', '6,5', '7', '7', '7,5'];
const tE = (txt, t0) => t0 + Math.min(1.3, txt.length / 22) + .1;      // momento del Enter
CUSTOM.push(t0 => {
  const t = mtime(t0), g = gh; g.clearRect(0, 0, 1080, 960); if (t < 5) return;
  const E = { cam: { x: 189, y: 121, z: 2.6 }, celdas: {}, unidas: [], refs: [], t, pestana: 'Final Roma', estado: 'Listo', barra: { ref: 'A1', txt: '' } };
  const turno = t > F(30).t0 - .15 && t < F(32).t0 - .1;
  if (t > F(47).t0 - .3 || turno) { E.cam = { x: 189, y: 121, z: 2.6 }; HC.dibuja(g, E); return; }   // turno: la hoja vacía
  const U = (c0, r0, c1, r1, v, o = {}) => E.unidas.push(Object.assign({ c0, r0, c1, r1, v }, o)), Ce = (k, v, o = {}) => E.celdas[k] = Object.assign({ v }, o);
  // título y la marca del italiano
  if (t > 5.4) U(0, 0, 6, 0, 'Final de clavados · Roma', { fill: L.indigo, col: '#fff', size: 12, peso: 700, flash: 5.4 });
  if (t > F(3).t0 + 4) U(0, 1, 3, 1, 'Isaac (COL) · dificultad 3', { fill: '#eef', size: 10.5, peso: 600, align: 'left', borde: true });
  if (t > F(4).t0 + .3) { U(4, 1, 5, 1, 'Italia', { size: 10.5, peso: 600 }); Ce('G2', '61', { peso: 800, size: 12, fill: L.ambar, pop: palabra('sesenta', F(4).t0), flash: palabra('sesenta', F(4).t0) }); }
  // los siete jueces y sus notas
  if (t > F(5).t0) for (let k = 0; k < 7; k++) Ce('ABCDEFG'[k] + '3', 'J' + (k + 1), { fill: '#e9e8e2', peso: 700, align: 'center', size: 10.5, flash: F(5).t0 + k * .12 });
  if (t > F(6).t0 && t < F(19).t0) { const tf = F(6).t0 + .3, fx = '=SUMA(K.ESIMO.MENOR(A4:G4;{3;4;5}))*3'; E.barra = { ref: 'I4', txt: HC.escrito(fx, tf, t, 26), caret: t < tf + fx.length / 26 + .4, colores: [['A4:G4', '#1f6fd1'], ['{3;4;5}', '#c2185b']] };
    if (t > tf) E.refs.push({ c0: 0, r0: 3, c1: 6, r1: 3, col: '#1f6fd1' }); if (t > F(6).t0 + 2.5) U(0, 4, 6, 4, 'se tachan 2 altas y 2 bajas · (suma de 3) × 3', { size: 10, peso: 600, col: '#c2185b' }); }
  if (t > F(8).t0) { for (let k = 0; k < 6; k++) if (t > _tc[k]) Ce('ABCDEF'[k] + '4', notas[k], { flash: _tc[k], pop: _tc[k], size: 12, peso: 700 }); Ce('G4', t > palabra('diez', F(23).t0) && t > F(22).t0 ? '10' : '?', { size: 12, peso: 800, align: 'center', pop: palabra('diez', F(23).t0) });
    if (t < F(22).t0) E.sel = { c: 6, r: 3 }; }
  // la pregunta y las opciones (como celdas)
  if (t > F(9).t0 && t < F(19).t0) { U(0, 5, 6, 5, '¿mayor puntaje posible del salto?', { size: 11, peso: 700, fill: '#fff6d6', flash: F(9).t0 + .3 });
    ['A', 'B', 'C', 'D'].forEach((l, i) => { const ti = F(10 + 2 * i).t0; if (t > ti) { Ce('A' + (7 + i), l, { fill: L.indigo, col: '#fff', peso: 800, align: 'center', size: 12, flash: ti }); U(1, 6 + i, 2, 6 + i, ['61,5', '73,5', '103,5', '151,5'][i], { size: 12, peso: 700, pop: F(11 + 2 * i).t0, align: 'right' }); } }); }
  // PASO 1: ordenar
  if (t > F(19).t0 - .2) { const fx = '=ORDENAR(A4:F4)', tf = F(20).t0; if (t < F(22).t0) { E.barra = { ref: 'A7', txt: HC.escrito(fx, tf, t), caret: t < tE(fx, tf), colores: [['A4:F4', '#1f6fd1']] }; E.sel = { c: 0, r: 6, c1: 5 }; }
    U(0, 5, 6, 5, 'paso 1 · ordenadas', { size: 10.5, peso: 700, fill: '#e9e8e2', borde: true });
    if (t > tE(fx, tf)) for (let k = 0; k < 6; k++) { const tk = palabra(['seis', 'seis', 'seis', 'siete', 'siete', 'siete'][k], F(21).t0 + (k ? .25 * k : 0)); if (t > Math.min(tk, F(21).t1)) Ce('ABCDEF'[k] + '7', ord[k], { size: 12, peso: 700, pop: tk, flash: tk }); } }
  // PASO 2: el séptimo juez pone 10; se tachan dos de cada lado
  if (t > F(22).t0 - .2) { const t10 = palabra('diez', F(23).t0); if (t < F(27).t0) { E.barra = { ref: 'G4', txt: t > t10 - .6 ? '10' : '', caret: t < t10 }; E.sel = { c: 6, r: 3 }; }
    U(0, 5, 6, 5, t < F(22).t0 ? 'paso 1 · ordenadas' : 'paso 2 · el 7.º juez pone 10', { size: 10.5, peso: 700, fill: '#e9e8e2', borde: true });
    if (t > t10 + .2) Ce('G7', '10', { size: 12, peso: 800, pop: t10 + .2, flash: t10 + .2 });
    const tb = palabra('abajo', F(25).t0), ta = palabra('arriba', F(25).t0);
    for (const [k, t1] of [[0, tb], [1, tb + .5], [5, ta], [6, ta + .5]]) if (t > t1) { const kk = 'ABCDEFG'[k] + '7'; if (E.celdas[kk]) Object.assign(E.celdas[kk], { fill: L.rojo, col: '#fff', tacha: tw(t, t1, .3) }); }
    if (t > F(26).t0) for (const k of [2, 3, 4]) { const kk = 'ABCDEFG'[k] + '7'; if (E.celdas[kk]) Object.assign(E.celdas[kk], { fill: L.lima, flash: F(26).t0 + k * .15 }); } }
  // PASO 3: sumar y multiplicar
  if (t > F(27).t0 - .2) { const f1 = '=SUMA(C7:E7)', f2 = '=C9*3', t1 = F(28).t0, t2 = palabra('multiplicamos', F(28).t0);
    if (t < F(30).t0) { E.barra = t < t2 ? { ref: 'C9', txt: HC.escrito(f1, t1, t), caret: t < tE(f1, t1), colores: [['C7:E7', '#2e7d32']] } : { ref: 'C10', txt: HC.escrito(f2, t2, t), caret: t < tE(f2, t2), colores: [['C9', '#1f6fd1']] }; E.sel = t < t2 ? { c: 2, r: 8, c1: 4 } : { c: 2, r: 9, c1: 4 }; }
    if (t < t2 && t > t1) E.refs.push({ c0: 2, r0: 6, c1: 4, r1: 6, col: '#2e7d32' });
    U(0, 5, 6, 5, t < F(27).t0 ? 'paso 2 · el 7.º juez pone 10' : 'paso 3 · suma × dificultad', { size: 10.5, peso: 700, fill: '#e9e8e2', borde: true });
    U(0, 8, 1, 8, 'suma', { size: 10.5, peso: 600, align: 'left' }); U(0, 9, 1, 9, '× 3', { size: 10.5, peso: 600, align: 'left' });
    if (t > tE(f1, t1)) U(2, 8, 4, 8, '20,5', { size: 13, peso: 700, pop: tE(f1, t1), flash: tE(f1, t1) });
    if (t > tE(f2, t2)) U(2, 9, 4, 9, '61,5', { size: 15, peso: 800, fill: L.ambar, pop: tE(f2, t2), flash: tE(f2, t2) }); }
  // el giro: «en el mejor caso, 61,5: medio punto sobre el italiano»
  if (t > F(32).t0 && t < F(34).t0) { U(4, 8, 6, 8, 'Italia 61', { size: 11, peso: 700, align: 'right' }); U(4, 9, 6, 9, '+0,5', { size: 15, peso: 800, fill: L.lima, pop: palabra('medio', F(33).t0), flash: palabra('medio', F(33).t0) }); E.sel = { c: 4, r: 9, c1: 6 }; E.barra = { ref: 'E10', txt: '=C10-G2' }; }
  // el error de Isaac: cuenta las tres más altas → 73,5 (rojo) … y el 10 se va a la caneca
  if (t > F(34).t0 && t < F(40).t0) { const fx = '=SUMA(E7:G7)*3', tf = F(35).t0 + .2, tr = tE(fx, tf);
    if (t < F(37).t0) { E.barra = { ref: 'E11', txt: HC.escrito(fx, tf, t), caret: t < tr, colores: [['E7:G7', '#c2185b']] }; if (t > tf) E.refs.push({ c0: 4, r0: 6, c1: 6, r1: 6, col: '#c2185b' }); }
    U(0, 10, 3, 10, 'la cuenta de Isaac', { size: 10.5, peso: 600, align: 'left' });
    const tc = F(38).t0 + .2, kc = clamp((t - tc) / .9);
    if (t > palabra('setenta', F(36).t0)) U(4, 10, 6, 10, '73,5', { size: 15, peso: 800, fill: L.rojo, col: '#fff', pop: palabra('setenta', F(36).t0), flash: palabra('setenta', F(36).t0), tacha: 0 });
    if (t > F(37).t0) U(7, 2, 8, 2, 'caneca', { size: 10.5, peso: 700, fill: '#e9e8e2' });
    if (t > F(39).t0) { E.unidas = E.unidas.filter(m => m.v !== '73,5'); U(4, 10, 6, 10, '61,5 gana', { size: 13, peso: 800, fill: L.lima, flash: F(39).t0 }); }
    // el 10 salta celda por celda hasta la caneca
    if (t > tc) { const ruta = [[6, 6], [6, 5], [7, 4], [7, 3]], k = Math.min(ruta.length - 1, Math.floor(kc * ruta.length)); delete E.celdas.G7; const [c, r] = ruta[k]; Ce('ABCDEFGHI'[c] + (r + 1), '10', { size: 12, peso: 800, fill: '#ffd6d6', tacha: kc >= 1 ? 1 : 0 }); E.sel = { c, r }; } }
  // la respuesta y los descartes
  if (t > F(40).t0 - .2) { E.unidas = E.unidas.filter(m => m.r0 < 5); for (const kk of Object.keys(E.celdas)) if (+kk.slice(1) >= 6) delete E.celdas[kk]; E.barra = { ref: 'B7', txt: '=61,5' };
    U(0, 5, 6, 5, 'respuesta', { size: 10.5, peso: 700, fill: '#e9e8e2', borde: true });
    const RZ = [null, ['B: deja el 10: tacha 4, todas abajo', F(42).t0], ['C: tacha 1 por lado: suma 5 notas', F(44).t0], ['D: no tacha: suma las 7', F(46).t0]];
    ['A', 'B', 'C', 'D'].forEach((l, i) => { const ok = i === 0, td = RZ[i] ? RZ[i][1] : 0; Ce('A' + (7 + i), l, { fill: ok ? L.ambar : (t > td && td ? L.rojo : L.indigo), col: ok ? L.tinta : '#fff', peso: 800, align: 'center', size: 12, flash: ok ? F(40).t0 + .3 : td });
      U(1, 6 + i, 2, 6 + i, ['61,5', '73,5', '103,5', '151,5'][i], { size: 12, peso: 700, align: 'right', fill: ok ? L.ambar : null, pop: ok ? F(40).t0 + .3 : null, tacha: 0 });
      if (RZ[i] && t > td) U(3, 6 + i, 6, 6 + i, RZ[i][0].slice(3), { size: 10, peso: 700, align: 'left', col: L.rojo }); });
    E.sel = { c: 0, r: 6, c1: 2 }; }
  // cámara: plano general de la tabla; en el paso 3 y el giro se acerca a la suma
  const z = t > F(27).t0 && t < F(30).t0 ? lerp(2.6, 2.9, tw(t, F(28).t0, .8)) : t > F(37).t0 && t < F(40).t0 ? 2.35 : 2.6, cx = t > F(37).t0 && t < F(40).t0 ? 230 : 189;
  E.cam = { x: cx, y: t > F(27).t0 && t < F(30).t0 ? 150 : 121, z };
  if (t > F(6).t0 && t < F(19).t0) E.estado = 'Listo · 7 jueces'; if (t > F(27).t0 && t < F(30).t0) E.suma = 'Suma: 20,5';
  HC.dibuja(g, E);
});
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);
(window.ESPERAR = window.ESPERAR || []).push(Promise.all([document.fonts.load('700 30px Inter'), document.fonts.load('500 30px Inter'), document.fonts.load('800 30px Inter'), document.fonts.load('700 40px Poppins')]));

finish({
  EN, tOut: F(47).t0,
  tema: 'Promedio, mediana y moda',
  portada: { bg0: '#e6f1f6', bg1: '#f6f0e4', tema1: 'Promedio,', tema2: 'mediana y moda', historieta: 'El diez que se fue a la caneca',
    gancho1: '¿Cuánto puede', gancho2: 'cambiar un 10?', pregunta: 'RETO 12 · PREGUNTA 05', viva: { dir: 'caja', sello: '¡61,5!' } },
});
